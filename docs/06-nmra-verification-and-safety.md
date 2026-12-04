# NMRA Verification, Printables, and Safety

A good manual should tell you where its advice comes from and where it stops. This chapter does both. It explains how to check layout and DCC decisions against the National Model Railroad Association's published guidance, how to use the printable forms in this manual, and how to keep the workbench and the club layout safe.

The short version: use AI to plan and organize, use NMRA documents and manufacturer manuals to verify, and use your own eyes and hands to check the physical work. No chat window can inspect a feeder wire or measure a clearance.

## Why the NMRA matters

The National Model Railroad Association is a volunteer organization that publishes Standards and Recommended Practices for scale, track, wheels, clearances, electrical systems, and digital command control. The point is interoperability: a wheel built to the standard should run on track built to the standard, and a DCC decoder built to the standard should respond to a command station built to the standard.

Two of the document types matter most here:

- **Standards** are the mandatory technical requirements for interoperability.
- **Recommended Practices** describe good methods and dimensions that go beyond the minimum.

The NMRA also publishes Technical Notes, Technical Information, and Technical References. TN-9, for example, is a useful wiring reference.

The NMRA does not replace local electrical codes, manufacturer instructions, or your own judgment. It also does not certify a specific layout. It gives you a common language and a baseline. The official documents are maintained at <https://www.nmra.org/>; start at the Standards & Recommended Practices index at <https://www.nmra.org/index-nmra-standards-and-recommended-practices>. Standards are revised, so always check the current version.

## The standards and practices used in this manual

This manual points to a small set of NMRA documents. Each one answers a different kind of question.

### S-1: General definitions and scales

Use S-1 for the overview and for the standard scale definitions in S-1.2. When you need to confirm what a scale means or how a manufacturer's "HO" or "N" is defined, start here.

### S-3: Trackwork

Use S-3 when you are checking track geometry, flangeways, and the trackwork dimensions that keep wheels on the rails. If a locomotive derails at a turnout, S-3 is one of the places to check after cleaning and inspection.

### S-4: Wheels

Use S-4 when you are checking wheel profiles, wheel gauge, and the wheel dimensions that interact with the track. A wheelset that is out of specification can derail on track that is otherwise fine.

### RP-7: Track centers and obstacle clearances

Use RP-7 when you are placing a station platform, a bridge, a tunnel portal, a signal, or any structure near the track. Clearance problems can look like derailments or damage that appears for no obvious reason. Check the current practice for your scale before you glue the structure down.

### RP-11: Curvature and rolling stock

Use RP-11 when you are choosing a minimum radius or checking whether a long car or locomotive will negotiate a curve. Pair it with the manufacturer's stated minimum radius for the specific model.

### RP-2 and RP-12: Gauges and turnouts

Use RP-2 for standard gauges and RP-12 for turnout geometry and construction guidance. These are especially useful when you are mixing track from different manufacturers or building your own turnouts.

### S-9: Electrical and DCC

Use S-9 for electrical and digital command control. The S-9 family covers the electrical and communications side of DCC, and TN-9 covers wiring for DC and DCC. It is not a troubleshooting guide for a specific decoder, so pair it with the manufacturer's manual for your command station and decoder.

The exact document numbers and titles can change, so search the current NMRA site rather than relying on an old forum citation.

## How to read a standard without an engineering degree

You do not need to memorize the documents. You need to find the answer to one question and record it.

1. **Find the scope.** The first page usually says what the document covers and what it does not.
2. **Note the revision date.** Write it down. "NMRA RP-7, current version as of April 2026" is a useful citation; "the NMRA says" is not.
3. **Find the measurement or requirement.** Look for the table, diagram, or paragraph that applies to your scale and situation.
4. **Check the tolerance.** A dimension without a tolerance may be a nominal value. The tolerance tells you how much variation is allowed.
5. **Compare with your equipment.** Measure the model, the track, or the structure. Do not assume the manufacturer hit the nominal value.
6. **Write down what you checked and what you changed.** This is your verification log.

If the standard and the manufacturer's instructions conflict, stop and ask the manufacturer or a knowledgeable modeler. Do not guess. If the question involves household wiring or a power supply you do not understand, stop and consult a qualified electrician.

## A verification log you will actually use

Keep a simple log in your `06-Verification` folder. A page per topic is enough. Use these fields:

- **Date:**
- **Topic:** trackwork, wheels, clearance, curvature, DCC wiring, decoder setting, historical claim.
- **Document:** NMRA S-1, S-3, S-4, S-9, RP-2, RP-7, RP-11, RP-12, or the manufacturer manual.
- **Version or date:**
- **What it says:** a short quote or paraphrase.
- **What I measured or changed:**
- **Result:**
- **Follow-up:**

An example entry:

> **Date:** 2026-04-12
> **Topic:** Station platform clearance.
> **Document:** NMRA RP-7, current version checked on the NMRA site.
> **What it says:** the platform must clear the obstacle clearance envelope for the scale.
> **What I measured or changed:** the platform edge was too close at the curve; moved it back 1/4 inch.
> **Result:** a test car with the widest body clears without touching.
> **Follow-up:** check the second platform after the scenery is installed.

That entry is short, specific, and useful. It also gives you something to show a club member who asks why the platform is where it is.

## The printable forms

The forms are plain HTML pages with a print stylesheet. Open them in a browser and use the **Print this form** button, or press `Ctrl+P` (`Cmd+P` on a Mac). Print at 100 percent, not "fit to page," when you need the grid to be accurate. The forms are designed for US Letter paper and also print on A4 with the browser's fit-to-page setting.

### Track-plan grid

The [track-plan grid](../printables/track-plan-grid.html) has a title block, a 1/4 inch minor grid, a 1 inch major grid, a scale note, and a planning checklist. Page 1 is a room sheet where one major square equals two feet. Page 2 is a detail sheet where one major square equals one foot. Draw the room, the door swing, the aisle, the benchwork, the main line, the turnouts, and the access points.

### Inventory sheet

The [inventory sheet](../printables/inventory-sheet.html) has columns for item ID, description, scale, road name and number, condition, location, acquired date, value, and notes. Use it for locomotives, rolling stock, electronics, tools, and club equipment. Update it when equipment moves or is sold. A current inventory helps with insurance, estate planning, and the annual club audit.

### DCC troubleshooting log

The [DCC troubleshooting log](../printables/dcc-troubleshooting-log.html) records the symptom, the tests, the readings, what each result points to, and the source you checked. Use it for a stall, a programming problem, or a booster trip. Keep it with the decoder manual so the next session starts with history instead of guesswork.

### Research source log

The [research source log](../printables/research-source-log.html) records the research question, each source, the source type, the date accessed, what it proves, the confidence level, and image permission. Use it when a historical detail will appear on the layout or in a club newsletter. It also separates documented, inferred, and invented details.

### Safety checklist

The [safety checklist](../printables/safety-checklist.html) covers electrical, tool, chemical, workspace, club, and accessibility checks. Use it for a monthly walkthrough and before a public open house. It is a prompt for your eyes, not a substitute for a licensed inspection.

### Budget worksheet

The [budget worksheet](../printables/budget-worksheet.html) lists income and expense categories with planned and actual columns. Use it for a club year or a personal project. Review it monthly, and keep receipts with it.

### Newsletter planner

The [newsletter planner](../printables/newsletter-planner.html) tracks each item, the owner, the word count, the photo status, the due date, and the privacy check. Use it to run a monthly issue without losing an assignment.

## Safety on the layout

Model railroading is a workshop hobby. The risks are real but manageable. The habits below apply to a home layout, a club layout, and a modular setup at a show.

### Electrical safety

- **Unplug the command station or booster before touching wiring.** A stop button is not a disconnect.
- **Do not work on household wiring, outlets, or a power supply unless you are qualified.** Use a licensed electrician for mains work.
- **Use a ground-fault circuit interrupter for tools and outlets in damp areas**, and follow local code.
- **Inspect cords and plugs.** Replace damaged cords instead of taping them.
- **Do not overload power strips.** A daisy chain of strips is a fire risk.
- **Keep boosters and power supplies ventilated.** Do not cover them with scenery or paper.
- **If you smell burning, see smoke, or feel unusual heat, disconnect power and stop.** Do not investigate while energized.
- **Keep a fire extinguisher rated for electrical fires near the layout**, and know how to use it.
- **Keep children and pets away from exposed wiring and tools.**

### Tools and benchwork

- **Wear eye protection** when cutting, drilling, sanding, or using a rotary tool.
- **Wear a dust mask** when sanding wood, plaster, or resin, and work in a ventilated area.
- **Keep blades sharp.** A dull blade needs more force and slips more easily.
- **Clamp the work.** Do not hold a small piece with your hand while drilling or cutting.
- **Keep a first-aid kit** in the work area and know where it is.
- **Store sharp tools** with the blade guarded or retracted.
- **Lift with your legs**, not your back, when moving benchwork or a module.

### Chemicals and adhesives

- **Read the safety data sheet** for adhesives, paints, solvents, and resin products.
- **Ventilate** when using solvent-based products, and follow the manufacturer's instructions.
- **Wear gloves and eye protection** when the product calls for it.
- **Store chemicals** in their original containers, away from heat, children, and pets.
- **Do not eat or drink at the workbench.**
- **Dispose of waste** according to local rules, not down the drain.

### Workspace

- **Keep aisles clear.** A trip over a box is the most common layout injury.
- **Light the work area well.** Shadows hide small parts and damage.
- **Keep exits and electrical panels clear.**
- **Use a sturdy step stool**, not a chair, for high shelves.
- **Keep the floor dry.** Wipe up spills immediately.
- **Take breaks.** Fatigue causes mistakes with tools and wiring.
- **Label the emergency shutoff** for the layout power.

### Club and show safety

- **Use a lockout note** when you are working under a club layout so no one restores power.
- **Work with a buddy** on risky tasks, especially at a show or a modular setup.
- **Keep a sign-in sheet and an emergency contact list** in a secure place, not in a public newsletter.
- **Brief helpers** on the layout power, the aisles, and the fire exits.
- **Keep the public behind a barrier** at open houses, and do not let visitors handle locomotives or power tools.
- **Have a first-aid kit and a fire extinguisher** at the venue.
- **Follow the venue's rules** for load-in, load-out, and electrical service.

### Accessibility and low-energy days

A layout should fit the person building it. If you have limited reach, arthritis, low vision, or low energy, plan for it:

- **Seat height and task lighting** make long sessions easier.
- **Reach limits** should drive the benchwork depth. A layout you cannot reach is a layout you cannot maintain.
- **Keep frequently used tools within arm's reach.**
- **Break work into short sessions** and stop before fatigue.
- **Use hearing protection** around noisy tools, and protect your eyes even for a "quick" cut.
- **Ask for help** with heavy lifting or overhead work.

### What this manual cannot do

This manual is educational. It is not a substitute for the current NMRA standards, the manufacturer's instructions, local electrical and fire codes, or a qualified electrician. It is not medical advice. If a task feels beyond your training or your comfort, stop and get qualified help.

## A ten-minute monthly safety walkthrough

Use the [safety checklist](../printables/safety-checklist.html) and walk the layout with the power off.

1. Look for damaged cords, loose plugs, and overloaded strips.
2. Check that the command station and booster have ventilation.
3. Clear the aisles and the exit path.
4. Check that the fire extinguisher is in place and charged.
5. Look for loose tools, sharp edges, and spilled liquids.
6. Check that chemical containers are closed and stored properly.
7. Check that children and pets cannot reach exposed wiring.
8. Confirm the emergency shutoff is labeled and accessible.
9. Note anything that needs repair, and fix it before the next session.
10. Date and initial the checklist.

## Final verification checklist

- [ ] I checked the current NMRA document for every track, clearance, scale, and DCC decision that matters.
- [ ] I checked the manufacturer's manual for my specific equipment.
- [ ] I recorded the date, document, and change in a verification log.
- [ ] I printed the forms at 100 percent when accuracy matters.
- [ ] I completed the safety walkthrough before the first run and before a public event.
- [ ] I removed private data from anything I share or publish.
- [ ] I know when to stop and ask a qualified human.

## Chapter checklist

- [ ] I know the difference between an NMRA Standard and a Recommended Practice.
- [ ] I know which of S-1, S-3, S-4, S-9, RP-2, RP-7, RP-11, and RP-12 applies to my question.
- [ ] I have a verification log with at least one entry.
- [ ] I have printed the forms I need.
- [ ] I have a monthly safety habit.
- [ ] I have shared the privacy rules with anyone who helps on the layout.

Return to [Start Here](01-start-here.md), or open the [printables](../printables/track-plan-grid.html) and begin.
