# Plan

What's being worked on and what comes next. Tick items off as they're merged into `main`, and move
finished phases to the "Done" list at the bottom. Decisions behind these items are in `DECISIONS.md`.

## Now: security and guardrails (no new paid services)

Order approved 2026-12-06: tests first (so later changes are checked automatically), then headers,
then the font. The rate limit and AI guardrails wait until the paid AI is switched on.

- [ ] Rate limit for the AI function that works across all of Netlify's servers (needs a shared
      counter, for example Netlify Blobs: free with the existing account, but needs owner approval)
- [ ] AI guardrails: stricter input checks, refuse attempts to override Between's instructions,
      confirm AI replies are always shown as plain text
- [ ] Self-host the Atkinson Hyperlegible Next font (removes the Google Fonts request on every visit)
- [ ] Review security headers; plan for removing `'unsafe-inline'` from the Content Security Policy
- [ ] Run the browser tests on GitHub Actions for every pull request
- [x] Make `tools/e2e.py` work on Windows and Linux without editing paths

## Later: optional sign-in (Profile tab)

Requirements: optional; Google, Microsoft and email sign-in; local-first; works offline; synced data
encrypted on the device (server can't read it); download and delete account at any time; resume and
documents stay on the device unless the person chooses otherwise.

- [ ] Compare sign-in providers (cost, free-tier limits, privacy, effort); owner chooses; record in
      `DECISIONS.md`
- [ ] Build behind a switch that is off by default; test accessibility, offline use and privacy
- [ ] Deploy preview review, then switch on

## Backlog

- [ ] Check the Ministry address for "Don Mills Surgical Unit" (listed at 830 Dixon Road, Etobicoke)
- [ ] Format `src/verify.js` (needs its build placeholder filled during formatting)
- [ ] Investigate the clipboard test failure in Help Me Understand (fails on the original code too)
- [ ] Split `src/app.js` (about 3,900 lines) into smaller files by feature
- [ ] Switch map tiles from OpenStreetMap's public server to a tile provider before heavy traffic
- [ ] Shelters: add *Daily Shelter & Overnight Service Occupancy & Capacity* as a current layer
      (show last-reported dates; never claim a bed is available)
- [ ] Food programs, warming centres, showers: no official dataset yet; a permission request to
      Daily Bread Food Bank for its agency locations is drafted, not sent
- [ ] Employment Ontario offices: no reliable open location data; Maps links to the official finder
- [ ] Translations: guides are English only. Native-speaker review of machine-assisted strings
      (Maps labels and notices, Ask Between, Help Me Understand, Verify Before You Trust), starting
      with Punjabi, Tamil, Telugu, Malayalam, Somali, Tagalog, Farsi and Arabic. Record who reviewed
      which language and when; fix wording in `src/i18n.js` and `tools/i18n/`
- [ ] Dataset links: some point to the Open Data catalogue search; confirm exact dataset pages
- [ ] Apartment Building Registration: tenant building lookup (reviewed, not built)

## Done

- 2026-12-06: Documentation structure (`AGENTS.md`, `CLAUDE.md`, `DECISIONS.md`, `PLAN.md`, `SECURITY.md`)
- 2026-12-06: Dividing line on the Ask Between page
- 2026-12-06: Code cleanup (Prettier, Ruff, dead CSS removed), map pin position fix, test fixes
