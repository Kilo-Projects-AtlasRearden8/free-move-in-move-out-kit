# STATUS — Free Move-In / Move-Out Renter Kit

## What was built

A free, printable, local-first kit for renters documenting move-in condition, repairs, landlord messages, and security deposits. Published by Asdale Dynamics, LLC. No affiliate links. No personal data collected or stored.

Files:

- `idea.md` — STEP 0 idea record with VERDICT: BUILD
- `README.md` — kit overview, Usage section with copy-paste commands, credit to Asdale Dynamics, LLC
- `LICENSE` — MIT License, copyright line exactly "Copyright (c) 2026 Asdale Dynamics, LLC"
- `package.json` — `npm test` runs `node --test`
- `docs/move-in-checklist.md` — room-by-room move-in condition checklist, photo rules, signing and record-keeping
- `docs/condition-and-repair-log.md` — dated condition/repair log, sample entries, blank log sheet, evidence rules
- `docs/notice-templates.md` — fill-in notice templates (pre-existing damage, repair request, follow-up, deposit demand and move-out notice), plus rights reminders
- `html/move-in-checklist.html`, `html/condition-and-repair-log.html`, `html/notice-templates.html` — print-ready HTML versions (print CSS, local cross-links)
- `test/kit.test.js` — 11 automated offline tests
- `STATUS.md` — this file

## How to run it

Read the guides:

```bash
cat docs/move-in-checklist.md
cat docs/condition-and-repair-log.md
cat docs/notice-templates.md
```

Print a form (open in a browser, then File > Print or print to PDF):

```bash
google-chrome html/move-in-checklist.html
google-chrome html/condition-and-repair-log.html
google-chrome html/notice-templates.html
```

(firefox works the same way.)

Run the automated verification:

```bash
npm install
npm test
```

## Verification results

- `npm test`: 11/11 tests pass (offline, node --test)
- Required files present: docs, HTML, README, LICENSE, package.json, idea.md
- LICENSE contains exact copyright line "Copyright (c) 2026 Asdale Dynamics, LLC"
- README credits Asdale Dynamics, LLC and has a Usage section with copy-paste commands
- Every HTML page credits Asdale Dynamics, LLC
- No stubs, TODOs, FIXMEs, placeholder, or lorem ipsum content
- No affiliate links or affiliate URL indicators
- All local HTML links resolve to existing files; all anchor links resolve to ids
- Markdown guides total 3000+ words
- `npm test` warning eliminated by adding `"type": "module"` to package.json

## Known gaps

- This kit is education only, not legal advice. Deposit deadlines and habitability rules vary by state and city; renters should check local law or contact a tenants' rights organization.
- Print output was not tested across every browser; print CSS is included but rendering may vary.
- No fillable PDF is provided; printing HTML to PDF is the intended workflow.
- No legal review was performed on the notice templates.
- The kit is not a substitute for a signed move-in agreement with the landlord.
