# AI for Model Railroading: A Beginner's Manual

A clear, warm, step-by-step manual for model railroaders who want practical help from AI without giving up their privacy, their common sense, or the good habits that keep a layout reliable. Written for people who keep a binder of wiring diagrams, a folder of forum printouts, and a shelf of half-finished projects.

Created and published by **Asdale Dynamics, LLC**.

## What is inside

- **Six substantial chapters** covering AI basics, layout planning, DCC troubleshooting, historical research, club newsletters, budgets, NMRA verification, and safety.
- **Five printable forms** you can copy for the layout room or club table: a track-plan grid, an inventory sheet, a safety checklist, a budget worksheet, and a newsletter planner.
- **A static HTML site** built from the same Markdown chapters, with working local links and a clean print stylesheet.
- **Offline automated tests** that check word counts, links, required sections, printable forms, and the built site. No network connection is needed to build or test.

The tone is plain English. Every chapter explains the idea, shows a realistic example, gives copy-ready AI prompts, and ends with a short checklist. The manual never asks you to trust an AI answer about track, wiring, or history without checking it against a reliable source.

## Usage

Requirements: Node.js 20 or newer for the build and tests. Python 3 is useful for a local preview, but it is not required for the build.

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

### Run the full check

```bash
npm run check
```

This is the same as `npm test`. Use it before committing a change.

## Chapters

1. [Start Here: AI Without the Hype](docs/01-start-here.md)
2. [Layout Planning with AI](docs/02-layout-planning.md)
3. [DCC Troubleshooting with AI](docs/03-dcc-troubleshooting.md)
4. [Historical Research with AI](docs/04-historical-research.md)
5. [Club Newsletters and Budgets](docs/05-club-newsletters-and-budgets.md)
6. [NMRA Verification, Printables, and Safety](docs/06-nmra-verification-and-safety.md)

## Printable forms

- [Track-plan grid](printables/track-plan-grid.html) — two letter-size grids: a room sheet at one major square equals two feet, and a detail sheet at one major square equals one foot.
- [Inventory sheet](printables/inventory-sheet.html) — rolling stock, locomotives, electronics, and tools in one place.
- [Safety checklist](printables/safety-checklist.html) — electrical, tool, chemical, and workspace checks for a home or club layout.
- [Budget worksheet](printables/budget-worksheet.html) — planned versus actual spending for a project, a year, or a club treasury.
- [Newsletter planner](printables/newsletter-planner.html) — a one-page assignment and deadline sheet for a club editor.

Open any printable in a browser and use the **Print this form** button, or print directly with `Ctrl+P` (`Cmd+P` on a Mac). The forms are designed for US Letter paper and also print cleanly on A4 with the browser's fit-to-page setting.

## How the manual is checked against NMRA guidance

Model railroading has authoritative standards, and this manual treats them as the final word. Each chapter that touches track, clearances, electrical work, or DCC includes a verification step that points to the relevant NMRA Standards & Recommended Practices:

- **S-1** for general definitions, including standard scales in S-1.2.
- **S-3** for trackwork.
- **S-4** for wheels.
- **S-9** for electrical, DCC, and LCC topics.
- **RP-7** for track centers and obstacle clearances.
- **RP-11** for curvature and rolling stock.
- **RP-2** for standard gauges, and **RP-12** for turnouts.

The official documents are maintained by the National Model Railroad Association at <https://www.nmra.org/>. Standards are revised over time, so always check the current version before cutting, wiring, or buying parts. This manual is educational; it summarizes good practice and shows you how to verify, but the official NMRA documents control.

## Privacy and safety

The manual teaches a simple rule: describe the problem, not the people. Do not paste club rosters, home addresses, gate codes, private emails, or member photos into an AI chat. Use stand-in labels such as "Locomotive A" and "Turnout 3." For electrical work, disconnect power before inspecting wiring, and treat every layout as capable of carrying more current than you expect. The safety checklist in Chapter 6 is a starting point, not a substitute for local electrical codes or a qualified electrician.

## License

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

## Credit

This manual was created by **Asdale Dynamics, LLC**, which publishes beginner-friendly AI education, books, guides, and practical tools.
