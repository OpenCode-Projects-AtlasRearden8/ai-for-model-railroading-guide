# AI for Model Railroading: A Beginner's Manual

A clear, warm, step-by-step manual for model railroaders who want practical help from AI without giving up their privacy, their common sense, or the good habits that keep a layout reliable. Written for people who keep a binder of wiring diagrams, a folder of forum printouts, and a shelf of half-finished projects.

Created and published by **Asdale Dynamics, LLC**.

## Quick start

```bash
npm run build
npm test
python3 -m http.server 8000 --directory site
```

Then open <http://localhost:8000>. There is no install step and no network connection is required to build or test.

## Who this is for

This manual is written for beginner-to-intermediate model railroaders, especially:

- A returning hobbyist with a box of track and a fresh desire to build, but no clear plan.
- A club member who keeps the newsletter, the treasury spreadsheet, and the safety binder.
- A retiree who is comfortable with email and a smartphone but has never used an AI chat.
- A parent or grandparent building a first layout with a young engineer.
- A modeler who tried AI once, got a confident but wrong answer, and understandably stopped.

You do not need to know how AI works internally. You need a repeatable way to ask, check, and record. That is what the chapters give you.

## What is inside

- **Six substantial chapters** covering AI basics, layout planning, DCC troubleshooting, historical research, club newsletters, budgets, NMRA verification, and safety.
- **Seven printable forms** for the layout room, workbench, and club table: a track-plan grid, an inventory sheet, a DCC troubleshooting log, a research source log, a safety checklist, a budget worksheet, and a newsletter planner.
- **A static HTML site** built from the same Markdown chapters, with working local links and a clean print stylesheet.
- **Offline automated tests** that check word counts, links, required sections, printable forms, the built site, and the copyright notice. No network connection is needed to build or test.

The tone is plain English. Every chapter explains the idea, shows a realistic example, gives copy-ready AI prompts, and ends with a short checklist. The manual never asks you to trust an AI answer about track, wiring, or history without checking it against a reliable source.

## What you need

- Node.js 20 or newer for the build and tests.
- Python 3 is useful for a local preview, but it is not required for the build.
- A modern browser for reading the site and printing the forms.
- A binder or a folder for the completed forms.
- Your layout notes, photos, or club records. Keep private details out of any AI chat.

You do not need a paid AI subscription to read the manual. The prompts work with any chat tool that lets you type a question and read an answer.

## Usage

### Build the static site

```bash
npm run build
```

This writes the site to `site/`, including `site/index.html`, one page per chapter, and copies of every printable form.

### Run the automated tests

```bash
npm test
```

The tests rebuild the site and check the manual offline: chapter count, total word count, internal links, printable forms, required safety and NMRA language, and the copyright notice. They must pass before the manual is published.

### Preview the site locally

```bash
python3 -m http.server 8000 --directory site
```

Then open <http://localhost:8000> in a browser. Stop the server with `Ctrl+C`.

### Open the prebuilt site without a server

The generated site also works from the filesystem. Open `site/index.html` directly in a browser, or use one of these commands:

```bash
xdg-open site/index.html
```

On macOS, use `open site/index.html`. On Windows, use `start site/index.html`.

### Run the full check

```bash
npm run check
```

This is the same as `npm test`. Use it before committing a change.

## How to use the manual with a binder

1. **Read Chapter 1 first.** It sets up the SAFE prompt recipe, the privacy rules, and the verification habit.
2. **Pick one real problem.** A stall on a turnout, a room that needs a plan, or a newsletter that is due next week.
3. **Print the matching form.** The track-plan grid, DCC log, research log, safety checklist, budget worksheet, and newsletter planner are all designed for a three-ring binder.
4. **Write down what you checked.** A short source note is more valuable than a saved chat transcript.
5. **Do the smallest next step.** Test one turnout, measure one room, or draft one newsletter item. Finish something small before starting the next chapter.

## Chapters

1. [Start Here: AI Without the Hype](docs/01-start-here.md) — the SAFE prompt recipe, privacy rules, and how to verify an answer.
2. [Layout Planning with AI](docs/02-layout-planning.md) — room measurements, a one-page brief, options, aisles, clearances, and the track-plan grid.
3. [DCC Troubleshooting with AI](docs/03-dcc-troubleshooting.md) — a calm eight-step ladder, safe meter habits, CV basics, and a test log.
4. [Historical Research with AI](docs/04-historical-research.md) — research questions, the three-source rule, archives, citations, and image permissions.
5. [Club Newsletters and Budgets](docs/05-club-newsletters-and-budgets.md) — a monthly workflow, privacy checks, budget categories, and treasurer habits.
6. [NMRA Verification, Printables, and Safety](docs/06-nmra-verification-and-safety.md) — how to read the standards, use the forms, and run a safe layout.

## Printable forms

- [Track-plan grid](printables/track-plan-grid.html) — two letter-size grids: a room sheet at one major square equals two feet, and a detail sheet at one major square equals one foot.
- [Inventory sheet](printables/inventory-sheet.html) — locomotives, rolling stock, electronics, tools, and club equipment in one record.
- [DCC troubleshooting log](printables/dcc-troubleshooting-log.html) — a test-by-test record for a stall, a programming problem, or a booster trip.
- [Research source log](printables/research-source-log.html) — citations, confidence, and image permissions for historical research.
- [Safety checklist](printables/safety-checklist.html) — electrical, tool, chemical, workspace, club, and accessibility checks.
- [Budget worksheet](printables/budget-worksheet.html) — planned versus actual spending for a project, a year, or a club treasury.
- [Newsletter planner](printables/newsletter-planner.html) — a one-page assignment and deadline sheet for a club editor.

Open any printable in a browser and use the **Print this form** button, or print directly with `Ctrl+P` (`Cmd+P` on a Mac). The forms are designed for US Letter paper and also print cleanly on A4 with the browser's fit-to-page setting.

## Project layout

```text
docs/          Markdown chapters, one file per chapter
printables/    Printable HTML forms and the forms index
assets/        Site stylesheet and print stylesheet
scripts/       Static site build script
site/          Generated static HTML site
tests/         Offline Node test suite
```

## How the manual is checked against NMRA guidance

Model railroading has authoritative standards, and this manual treats them as the final word. Each chapter that touches track, clearances, electrical work, or DCC includes a verification step that points to the relevant NMRA Standards & Recommended Practices:

- **S-1** for general definitions, including standard scales in S-1.2.
- **S-3** for trackwork.
- **S-4** for wheels.
- **S-9** for electrical, DCC, and LCC topics, with **TN-9** for wiring.
- **RP-7** for track centers and obstacle clearances.
- **RP-11** for curvature and rolling stock.
- **RP-2** for standard gauges, and **RP-12** for turnouts.

The official documents are maintained by the National Model Railroad Association at <https://www.nmra.org/>. The document families and titles above were checked against the [NMRA Standards & Recommended Practices index](https://www.nmra.org/index-nmra-standards-and-recommended-practices). Standards are revised over time, so always check the current version before cutting, wiring, or buying parts. This manual is educational; it summarizes good practice and shows you how to verify, but the official NMRA documents control.

## What this manual is not

- It is not a substitute for the current NMRA standards, the manufacturer's manual, local electrical and fire codes, or a licensed electrician.
- It is not legal, tax, accounting, insurance, or medical advice.
- It is not a review or endorsement of a specific AI product.
- It is not a promise that an AI answer is correct. The manual teaches you how to check.
- It is not a complete history of any railroad. It teaches a research method you can apply to your own prototype.

## Privacy and safety

The manual teaches a simple rule: describe the problem, not the people. Do not paste club rosters, home addresses, gate codes, private emails, or member photos into an AI chat. Use stand-in labels such as "Locomotive A" and "Turnout 3." For electrical work, disconnect power before inspecting wiring, and treat every layout as capable of carrying more current than you expect. The safety checklist in Chapter 6 is a starting point, not a substitute for local electrical codes or a qualified electrician.

## Testing and verification

`npm test` runs the build and the full offline test suite. It checks the chapter count, word count, local links, required topics, printable forms, generated site links, the NMRA and safety language, the copyright notice, and the absence of unfinished markers or obvious secrets. The current results are recorded in [STATUS.md](STATUS.md).

## License

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

## Credit

This manual was created by **Asdale Dynamics, LLC**, which publishes beginner-friendly AI education, books, guides, and practical tools.
