import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(root, "docs");
const printablesDir = path.join(root, "printables");
const assetsDir = path.join(root, "assets");
const siteDir = path.join(root, "site");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function rewriteHref(href) {
  if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:") || href.startsWith("#")) {
    return href;
  }
  return href.replace(/\.md(?=#|$)/, ".html");
}

function renderInline(text) {
  const codeSpans = [];
  let value = escapeHtml(text);
  value = value.replace(/`([^`]+)`/g, (_, code) => {
    const token = `\u0000CODE${codeSpans.length}\u0000`;
    codeSpans.push(`<code>${code}</code>`);
    return token;
  });
  value = value.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    return `<a href="${rewriteHref(href)}">${label}</a>`;
  });
  value = value.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  value = value.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  value = value.replace(/\u0000CODE(\d+)\u0000/g, (_, index) => codeSpans[Number(index)]);
  return value;
}

function isBlockStart(line) {
  return (
    /^#{1,6}\s+/.test(line) ||
    /^```/.test(line) ||
    /^>\s?/.test(line) ||
    /^\s*[-*]\s+/.test(line) ||
    /^\s*\d+\.\s+/.test(line) ||
    /^\s*---+\s*$/.test(line) ||
    /^\s*\*\*\*+\s*$/.test(line)
  );
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (line.trim() === "") {
      index += 1;
      continue;
    }

    if (/^```/.test(line)) {
      const language = line.replace(/^```/, "").trim();
      index += 1;
      const code = [];
      while (index < lines.length && !/^```/.test(lines[index])) {
        code.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) {
        index += 1;
      }
      const className = language ? ` class="language-${escapeHtml(language)}"` : "";
      out.push(`<pre><code${className}>${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      out.push(`<h${level} id="${slugify(text)}">${renderInline(text)}</h${level}>`);
      index += 1;
      continue;
    }

    if (/^\s*---+\s*$/.test(line) || /^\s*\*\*\*+\s*$/.test(line)) {
      out.push("<hr>");
      index += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quote.push(lines[index].replace(/^>\s?/, ""));
        index += 1;
      }
      out.push(`<blockquote><p>${quote.map(renderInline).join("<br>\n")}</p></blockquote>`);
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^\s*[-*]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*[-*]\s+/, ""));
        index += 1;
      }
      out.push(`<ul>\n${items.map((item) => `  <li>${renderInline(item)}</li>`).join("\n")}\n</ul>`);
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^\s*\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*\d+\.\s+/, ""));
        index += 1;
      }
      out.push(`<ol>\n${items.map((item) => `  <li>${renderInline(item)}</li>`).join("\n")}\n</ol>`);
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() !== "" && !isBlockStart(lines[index])) {
      paragraph.push(lines[index]);
      index += 1;
    }
    out.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
  }

  return out.join("\n");
}

function extractTitle(markdown, fallback) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : fallback;
}

function extractSummary(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  let seenTitle = false;
  for (const line of lines) {
    if (!seenTitle) {
      if (/^#\s+/.test(line)) {
        seenTitle = true;
      }
      continue;
    }
    const trimmed = line.trim();
    if (!trimmed || /^#{1,6}\s+/.test(trimmed) || /^```/.test(trimmed) || /^>\s?/.test(trimmed)) {
      continue;
    }
    const plain = trimmed
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`]/g, "")
      .replace(/\s+/g, " ");
    if (plain.length > 20) {
      return plain.length > 185 ? `${plain.slice(0, 182).trim()}...` : plain;
    }
  }
  return "A practical chapter in the beginner manual.";
}

function pageTemplate({ title, content, prev, next, prefix = "" }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} — AI for Model Railroading</title>
  <meta name="description" content="A clear, warm, step-by-step beginner manual for using AI in model railroading.">
  <link rel="stylesheet" href="${prefix}assets/site.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${prefix}index.html"><span class="brand-mark">MR</span> AI for Model Railroading</a>
      <nav class="site-nav" aria-label="Main">
        <a href="${prefix}index.html">Home</a>
        <a href="${prefix}docs/01-start-here.html">Start here</a>
        <a href="${prefix}printables/index.html">Printables</a>
      </nav>
    </div>
  </header>
  <main id="main" class="wrap">
    <article class="prose">
${content}
    </article>
    <nav class="chapter-nav" aria-label="Chapter navigation">
      <span>${prev}</span>
      <span>${next}</span>
    </nav>
  </main>
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <p>Copyright (c) 2026 Asdale Dynamics, LLC.</p>
      <p>AI for Model Railroading: A Beginner's Manual. Verify against current NMRA guidance.</p>
    </div>
  </footer>
</body>
</html>
`;
}

function indexTemplate(docs, printables) {
  const chapterCards = docs
    .map(
      (doc, index) => `      <article class="card">
        <h2><a href="docs/${doc.outputName}">${index + 1}. ${escapeHtml(doc.title)}</a></h2>
        <p>${escapeHtml(doc.summary)}</p>
      </article>`
    )
    .join("\n");

  const printableCards = printables
    .map(
      (item) => `      <article class="card">
        <h3><a href="printables/${item.file}">${escapeHtml(item.title)}</a></h3>
        <p>${escapeHtml(item.description)}</p>
      </article>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>AI for Model Railroading: A Beginner's Manual</title>
  <meta name="description" content="A clear, warm, step-by-step beginner manual for using AI in model railroading, with NMRA verification steps and printable forms.">
  <link rel="stylesheet" href="assets/site.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="index.html"><span class="brand-mark">MR</span> AI for Model Railroading</a>
      <nav class="site-nav" aria-label="Main">
        <a href="index.html" aria-current="page">Home</a>
        <a href="docs/01-start-here.html">Start here</a>
        <a href="printables/index.html">Printables</a>
      </nav>
    </div>
  </header>
  <main id="main">
    <section class="wrap hero">
      <p class="eyebrow">A beginner manual from Asdale Dynamics, LLC</p>
      <h1>Use AI without losing the craft.</h1>
      <p class="lede">Plain-English help for layout planning, DCC troubleshooting, historical research, club newsletters, and budgets. Every chapter shows you how to check the answer against NMRA guidance and your own two eyes.</p>
      <div class="hero-actions">
        <a class="button" href="docs/01-start-here.html">Start reading</a>
        <a class="button secondary" href="printables/index.html">Get the printables</a>
      </div>
    </section>
    <section class="wrap" aria-labelledby="chapters">
      <p class="eyebrow" style="margin-top: 2rem;">Six chapters</p>
      <h2 id="chapters">A path from first prompt to first operating session</h2>
      <div class="grid-cards">
${chapterCards}
      </div>
    </section>
    <section class="wrap" aria-labelledby="forms">
      <p class="eyebrow" style="margin-top: 2.5rem;">Working forms</p>
      <h2 id="forms">Print, fill in, keep in the binder</h2>
      <div class="grid-cards">
${printableCards}
      </div>
    </section>
    <section class="wrap" aria-labelledby="how">
      <p class="eyebrow" style="margin-top: 2.5rem;">How to use it</p>
      <h2 id="how">A small, repeatable habit</h2>
      <div class="grid-cards">
        <article class="card">
          <h3>1. Ask with context</h3>
          <p>Use the SAFE recipe: situation, ask, format, and evidence. Include scale, era, space, and what you already own.</p>
        </article>
        <article class="card">
          <h3>2. Verify the claim</h3>
          <p>Check track, clearances, scale, and DCC against the current NMRA documents and the manufacturer's manual.</p>
        </article>
        <article class="card">
          <h3>3. Record the result</h3>
          <p>Save the prompt, the useful answer, and what you checked. A short note turns a chat into a workshop record.</p>
        </article>
      </div>
      <p class="meta">The manual is educational. The official NMRA documents and manufacturer instructions control. Keep private club and family information out of AI chats.</p>
    </section>
  </main>
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <p>Copyright (c) 2026 Asdale Dynamics, LLC.</p>
      <p>MIT licensed. Built for local, offline reading and printing.</p>
    </div>
  </footer>
</body>
</html>
`;
}

async function main() {
  await fs.rm(siteDir, { recursive: true, force: true });
  await fs.mkdir(path.join(siteDir, "docs"), { recursive: true });
  await fs.cp(assetsDir, path.join(siteDir, "assets"), { recursive: true });
  await fs.cp(printablesDir, path.join(siteDir, "printables"), { recursive: true });

  const entries = await fs.readdir(docsDir, { withFileTypes: true });
  const docFiles = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name)
    .sort();

  if (docFiles.length < 3) {
    throw new Error(`Expected at least 3 chapters, found ${docFiles.length}.`);
  }

  const docs = [];
  for (const file of docFiles) {
    const markdown = await fs.readFile(path.join(docsDir, file), "utf8");
    const title = extractTitle(markdown, file.replace(/\.md$/, ""));
    const outputName = file.replace(/\.md$/, ".html");
    const summary = extractSummary(markdown);
    docs.push({ file, outputName, title, summary, markdown });
  }

  for (let i = 0; i < docs.length; i += 1) {
    const doc = docs[i];
    const prev =
      i === 0
        ? `<a href="../index.html">&larr; Home</a>`
        : `<a href="${docs[i - 1].outputName}">&larr; ${escapeHtml(docs[i - 1].title)}</a>`;
    const next =
      i === docs.length - 1
        ? `<a href="../printables/index.html">Printable forms &rarr;</a>`
        : `<a href="${docs[i + 1].outputName}">${escapeHtml(docs[i + 1].title)} &rarr;</a>`;
    const html = pageTemplate({
      title: doc.title,
      content: renderMarkdown(doc.markdown),
      prev,
      next,
      prefix: "../",
    });
    await fs.writeFile(path.join(siteDir, "docs", doc.outputName), html, "utf8");
  }

  const printables = [
    {
      file: "track-plan-grid.html",
      title: "Track-plan grid",
      description: "Two letter-size grids for room and detail planning.",
    },
    {
      file: "inventory-sheet.html",
      title: "Inventory sheet",
      description: "Locomotives, rolling stock, electronics, tools, and club equipment.",
    },
    {
      file: "dcc-troubleshooting-log.html",
      title: "DCC troubleshooting log",
      description: "A test-by-test record for a stall, a programming problem, or a booster trip.",
    },
    {
      file: "research-source-log.html",
      title: "Research source log",
      description: "Citations, confidence, and image permissions for historical research.",
    },
    {
      file: "safety-checklist.html",
      title: "Safety checklist",
      description: "A monthly electrical, tool, chemical, workspace, club, and accessibility walkthrough.",
    },
    {
      file: "budget-worksheet.html",
      title: "Budget worksheet",
      description: "Planned versus actual income and expenses for a club or a project.",
    },
    {
      file: "newsletter-planner.html",
      title: "Newsletter planner",
      description: "Assignments, deadlines, photo consent, privacy checks, and a publish checklist.",
    },
  ];

  await fs.writeFile(path.join(siteDir, "index.html"), indexTemplate(docs, printables), "utf8");
  console.log(`Built ${docs.length} chapters and ${printables.length} printable forms in ${path.relative(root, siteDir)}/.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
