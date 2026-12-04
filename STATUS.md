# STATUS

## What was built

- `idea.md` with a concrete problem, audience, current coping behavior, alternatives, differentiator, and `VERDICT: BUILD`.
- A six-chapter beginner manual in `docs/`:
  1. Start Here: AI Without the Hype
  2. Layout Planning with AI
  3. DCC Troubleshooting with AI
  4. Historical Research with AI
  5. Club Newsletters and Budgets
  6. NMRA Verification, Printables, and Safety
- Seven printable HTML forms in `printables/`:
  - Track-plan grid (two pages: room sheet and detail sheet)
  - Inventory sheet
  - DCC troubleshooting log
  - Research source log
  - Safety checklist
  - Budget worksheet
  - Newsletter planner
- A static HTML site in `site/`, generated from the Markdown chapters by `scripts/build-site.mjs`.
- A dependency-free offline test suite in `tests/site.test.mjs`.
- `README.md` with a quick start, audience, requirements, Usage section, binder workflow, chapter index, printable index, project layout, NMRA verification map, scope limits, privacy notes, MIT license, and Asdale Dynamics, LLC credit.
- `LICENSE` with the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`.

## Review pass changes

- Added two binder-friendly forms that close gaps in the original scope: a DCC troubleshooting log and a historical research source log.
- Added a Chapter 1 section on turning a wiring diagram or forum thread into a safe, private prompt.
- Added a Chapter 3 section on tracing a DCC wiring diagram in plain English.
- Corrected the NMRA reference map to match the current NMRA index: S-1 general and scales, S-3 trackwork, S-4 wheels, S-9 electrical and DCC, RP-2 gauges, RP-7 clearances, RP-11 curvature, RP-12 turnouts, and TN-9 wiring.
- Expanded README from a short overview into a usable on-ramp for a beginner.
- Expanded the test suite from 13 to 15 tests.

## How to run it

Build the static site:

```bash
npm run build
```

Run the offline tests (they rebuild the site first):

```bash
npm test
```

Preview the site locally:

```bash
python3 -m http.server 8000 --directory site
```

Then open <http://localhost:8000>.

You can also open `site/index.html` directly in a browser. Print a form by opening it in a browser and using the **Print this form** button, or press `Ctrl+P` (`Cmd+P` on a Mac). Print the track-plan grids at 100 percent.

## Verification results

- `npm test`: 15 tests passed, 0 failed, offline, no dependencies.
- Manual length: 13,832 words across 6 chapters; every chapter is over 1,800 words.
- Local Markdown and built-site links: all resolve.
- Required topic coverage: layout planning, DCC, historical research, newsletters, budgets, NMRA, S-1, S-3, S-4, S-9, RP-2, RP-7, RP-11, RP-12, safety, and privacy.
- Printable forms: all seven present, all include a print control, print stylesheet, and publisher credit.
- Print layout check with headless Google Chrome:
  - Track-plan grid: 2 pages.
  - Inventory sheet: 1 page.
  - DCC troubleshooting log: 1 page.
  - Research source log: 1 page.
  - Safety checklist: 1 page.
  - Budget worksheet: 1 page.
  - Newsletter planner: 1 page.
- Local HTTP check: `site/index.html`, a chapter page, and a printable page each returned HTTP 200.
- No `.github/workflows` directory was created.
- No stubs, unfinished markers, email addresses, API keys, or private-key blocks were found by the test suite.

## Known gaps

- The manual is educational. It points to the current NMRA documents and manufacturer manuals but does not reproduce them; the official documents control.
- External links such as `https://www.nmra.org/`, the NMRA standards index, `https://www.loc.gov/`, and `https://www.archives.gov/` were not fetched by the offline test suite. The local links are verified.
- The printable forms are HTML and are intended to be printed from a browser. No separate PDF editions are included.
- Print page counts were verified with headless Google Chrome. Other browsers may paginate slightly differently; use the browser preview before printing a batch.
- The manual is tool-agnostic and does not recommend a specific AI service. It does not test any AI product or its privacy settings.
- The budget and club sections are organizational guidance, not legal, tax, accounting, or insurance advice.
