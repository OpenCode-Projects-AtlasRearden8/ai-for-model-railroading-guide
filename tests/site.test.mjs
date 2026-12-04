import { test } from "node:test";
import assert from "node:assert/strict";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(root, "docs");
const printablesDir = path.join(root, "printables");
const siteDir = path.join(root, "site");

async function read(file) {
  return fs.readFile(path.join(root, file), "utf8");
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

function words(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function linksInMarkdown(text) {
  return [...text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((match) => match[1]);
}

function linksInHtml(text) {
  return [...text.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
}

function isExternal(link) {
  return (
    link.startsWith("http://") ||
    link.startsWith("https://") ||
    link.startsWith("mailto:") ||
    link.startsWith("#") ||
    link.startsWith("data:") ||
    link.startsWith("javascript:")
  );
}

function cleanLink(link) {
  return link.split("#")[0].split("?")[0];
}

async function exists(file) {
  try {
    await fs.access(file);
    return true;
  } catch {
    return false;
  }
}

test("idea.md states a concrete problem and a BUILD verdict", async () => {
  const idea = await read("idea.md");
  const lines = idea.trim().split("\n");
  assert.equal(lines.length, 6, "idea.md should contain exactly six labeled lines");
  assert.match(lines[0], /^Problem: .{40,}/);
  assert.match(lines[1], /^Who: .{20,}/);
  assert.match(lines[2], /^Today: .{40,}/);
  assert.match(lines[3], /^Alternatives: .{40,}/);
  assert.match(lines[4], /^Why this wins: .{40,}/);
  assert.equal(lines[5], "VERDICT: BUILD");
});

test("LICENSE has the exact MIT copyright line", async () => {
  const license = await read("LICENSE");
  assert.match(license, /^MIT License$/m);
  assert.match(license, /^Copyright \(c\) 2026 Asdale Dynamics, LLC$/m);
  assert.match(license, /Permission is hereby granted, free of charge/);
});

test("README has a beginner on-ramp, Usage, commands, credit, and the copyright notice", async () => {
  const readme = await read("README.md");
  for (const heading of ["Quick start", "Who this is for", "What you need", "Usage", "Project layout", "What this manual is not", "Testing and verification"]) {
    assert.match(readme, new RegExp(`^## ${heading}$`, "m"), `README missing ${heading}`);
  }
  assert.match(readme, /Seven printable forms/);
  assert.match(readme, /npm run build/);
  assert.match(readme, /npm test/);
  assert.match(readme, /python3 -m http\.server 8000 --directory site/);
  assert.match(readme, /Asdale Dynamics, LLC/);
  assert.match(readme, /Copyright \(c\) 2026 Asdale Dynamics, LLC/);
  assert.match(readme, /STATUS\.md/);
});

test("the manual has at least three substantial chapters and 3000+ words", async () => {
  const files = (await fs.readdir(docsDir)).filter((file) => file.endsWith(".md")).sort();
  assert.ok(files.length >= 3, "expected at least three chapters");

  let total = 0;
  for (const file of files) {
    const text = await fs.readFile(path.join(docsDir, file), "utf8");
    const count = words(text);
    total += count;
    assert.ok(count >= 700, `${file} should have at least 700 words, found ${count}`);
    assert.match(text, /^# .+/m, `${file} should start with a title`);
  }
  assert.ok(total >= 3000, `expected at least 3000 words, found ${total}`);
});

test("the manual covers every promised topic", async () => {
  const files = (await fs.readdir(docsDir)).filter((file) => file.endsWith(".md"));
  const all = (await Promise.all(files.map((file) => fs.readFile(path.join(docsDir, file), "utf8")))).join("\n");
  for (const term of [
    "layout planning",
    "DCC",
    "historical",
    "newsletter",
    "budget",
    "NMRA",
    "S-1",
    "S-3",
    "S-4",
    "S-9",
    "RP-2",
    "RP-7",
    "RP-11",
    "RP-12",
    "safety",
    "privacy",
  ]) {
    assert.ok(all.toLowerCase().includes(term.toLowerCase()), `missing topic: ${term}`);
  }
});

test("every chapter ends with a practical checklist", async () => {
  const files = (await fs.readdir(docsDir)).filter((file) => file.endsWith(".md"));
  for (const file of files) {
    const text = await fs.readFile(path.join(docsDir, file), "utf8");
    assert.match(text, /^## (Chapter checklist|Final verification checklist)$/m, `${file} needs a closing checklist`);
  }
});

test("every local Markdown link resolves", async () => {
  const markdownFiles = [
    path.join(root, "README.md"),
    ...(await fs.readdir(docsDir))
      .filter((file) => file.endsWith(".md"))
      .map((file) => path.join(docsDir, file)),
  ];

  for (const file of markdownFiles) {
    const text = await fs.readFile(file, "utf8");
    for (const link of linksInMarkdown(text)) {
      if (isExternal(link)) {
        continue;
      }
      const target = path.resolve(path.dirname(file), cleanLink(link));
      assert.ok(await exists(target), `${path.relative(root, file)} links to missing ${link}`);
    }
  }
});

test("printable forms exist, link their stylesheet, and contain working controls", async () => {
  const expected = [
    "track-plan-grid.html",
    "inventory-sheet.html",
    "dcc-troubleshooting-log.html",
    "research-source-log.html",
    "safety-checklist.html",
    "budget-worksheet.html",
    "newsletter-planner.html",
    "index.html",
  ];
  for (const file of expected) {
    const target = path.join(printablesDir, file);
    assert.ok(await exists(target), `missing printable: ${file}`);
    const html = await fs.readFile(target, "utf8");
    assert.match(html, /^<!doctype html>/i);
    assert.match(html, /lang="en"/);
    assert.match(html, /<title>.+<\/title>/);
    assert.match(html, /assets\/(site|print)\.css/);
  }

  const forms = expected.filter((file) => file !== "index.html");
  for (const file of forms) {
    const html = await fs.readFile(path.join(printablesDir, file), "utf8");
    assert.match(html, /window\.print\(\)/, `${file} needs a print button`);
    assert.match(html, /assets\/print\.css/, `${file} needs the print stylesheet`);
    assert.match(html, /Asdale Dynamics, LLC/, `${file} needs the publisher credit`);
  }
});

test("the required printable content is present", async () => {
  const grid = await fs.readFile(path.join(printablesDir, "track-plan-grid.html"), "utf8");
  assert.match(grid, /two feet/);
  assert.match(grid, /one foot/);
  assert.match(grid, /class="grid"/);

  const inventory = await fs.readFile(path.join(printablesDir, "inventory-sheet.html"), "utf8");
  for (const heading of ["ID", "Description", "Scale", "Condition", "Location", "Value", "Notes"]) {
    assert.match(inventory, new RegExp(`>${heading}<`), `inventory missing ${heading}`);
  }

  const dcc = await fs.readFile(path.join(printablesDir, "dcc-troubleshooting-log.html"), "utf8");
  for (const term of ["Symptom", "Test or check", "Source checked", "Stop and ask a qualified human"]) {
    assert.ok(dcc.includes(term), `DCC log missing ${term}`);
  }

  const research = await fs.readFile(path.join(printablesDir, "research-source-log.html"), "utf8");
  for (const term of ["Research question", "Source / citation", "Confidence", "Permission / credit"]) {
    assert.ok(research.includes(term), `research log missing ${term}`);
  }

  const safety = await fs.readFile(path.join(printablesDir, "safety-checklist.html"), "utf8");
  for (const term of ["Electrical", "Fire extinguisher", "Stop work", "Accessibility"]) {
    assert.ok(safety.includes(term), `safety checklist missing ${term}`);
  }

  const budget = await fs.readFile(path.join(printablesDir, "budget-worksheet.html"), "utf8");
  for (const term of ["Total income", "Total expenses", "Net balance", "Reserve remaining"]) {
    assert.ok(budget.includes(term), `budget worksheet missing ${term}`);
  }

  const newsletter = await fs.readFile(path.join(printablesDir, "newsletter-planner.html"), "utf8");
  for (const term of ["Privacy check", "Photo / consent", "Publish checklist"]) {
    assert.ok(newsletter.includes(term), `newsletter planner missing ${term}`);
  }
});

test("the static site is built and every local link resolves", async () => {
  assert.ok(await exists(path.join(siteDir, "index.html")), "run npm run build first");
  assert.ok(await exists(path.join(siteDir, "docs", "01-start-here.html")));
  for (const file of [
    "track-plan-grid.html",
    "inventory-sheet.html",
    "dcc-troubleshooting-log.html",
    "research-source-log.html",
    "safety-checklist.html",
    "budget-worksheet.html",
    "newsletter-planner.html",
  ]) {
    assert.ok(await exists(path.join(siteDir, "printables", file)), `site missing ${file}`);
  }

  const htmlFiles = (await walk(siteDir)).filter((file) => file.endsWith(".html"));
  assert.ok(htmlFiles.length >= 8, `expected a complete site, found ${htmlFiles.length} pages`);

  for (const file of htmlFiles) {
    const html = await fs.readFile(file, "utf8");
    assert.match(html, /^<!doctype html>/i, `${path.relative(root, file)} needs a doctype`);
    assert.match(html, /lang="en"/, `${path.relative(root, file)} needs a language`);
    for (const link of linksInHtml(html)) {
      if (isExternal(link)) {
        continue;
      }
      const target = path.resolve(path.dirname(file), cleanLink(link));
      assert.ok(await exists(target), `${path.relative(root, file)} links to missing ${link}`);
    }
  }
});

test("the site index links all seven printable forms", async () => {
  const index = await fs.readFile(path.join(siteDir, "index.html"), "utf8");
  for (const file of [
    "track-plan-grid.html",
    "inventory-sheet.html",
    "dcc-troubleshooting-log.html",
    "research-source-log.html",
    "safety-checklist.html",
    "budget-worksheet.html",
    "newsletter-planner.html",
  ]) {
    assert.ok(index.includes(file), `site index missing ${file}`);
  }
});

test("the built site includes the manual's safety, NMRA, and copyright language", async () => {
  const index = await fs.readFile(path.join(siteDir, "index.html"), "utf8");
  assert.match(index, /NMRA/);
  assert.match(index, /Copyright \(c\) 2026 Asdale Dynamics, LLC/);

  const chapter = await fs.readFile(path.join(siteDir, "docs", "06-nmra-verification-and-safety.html"), "utf8");
  assert.match(chapter, /NMRA/);
  assert.match(chapter, /safety/i);
  assert.match(chapter, /S-1/);
  assert.match(chapter, /S-9/);
});

test("there are no stubs, unfinished markers, or obvious secrets", async () => {
  const files = [
    path.join(root, "README.md"),
    ...(await walk(docsDir)),
    ...(await walk(printablesDir)),
    ...(await walk(siteDir)),
  ].filter((file) => /\.(md|html)$/.test(file));

  const forbidden = /\b(TODO|TBD|FIXME|XXX)\b|lorem ipsum|placeholder|coming soon|not implemented/i;
  const email = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
  const secret = /sk-[A-Za-z0-9]{10,}|BEGIN (RSA |OPENSSH |EC )?PRIVATE KEY|AKIA[0-9A-Z]{16}|api[_-]?key\s*[:=]\s*["'][^"']+/i;

  for (const file of files) {
    const text = await fs.readFile(file, "utf8");
    assert.doesNotMatch(text, forbidden, `${path.relative(root, file)} contains an unfinished marker`);
    assert.doesNotMatch(text, email, `${path.relative(root, file)} contains an email address`);
    assert.doesNotMatch(text, secret, `${path.relative(root, file)} contains a possible secret`);
  }
});

test("STATUS.md records the build, run steps, verification, and gaps", async () => {
  const status = await read("STATUS.md");
  for (const heading of ["What was built", "How to run it", "Verification results", "Known gaps"]) {
    assert.ok(status.includes(heading), `STATUS.md missing ${heading}`);
  }
  assert.match(status, /npm test/);
  assert.match(status, /\d+ tests passed/);
});

test("no GitHub Actions workflow is present", async () => {
  assert.equal(await exists(path.join(root, ".github", "workflows")), false);
});
