# Plan

What's being worked on and what comes next. Tick items off as they're merged into `main`, and move
finished phases to the "Done" list at the bottom. Decisions behind these items are in `DECISIONS.md`.

## Now: security and guardrails (no new paid services)

Order approved 2026-12-06: tests first (so later changes are checked automatically), then headers,
then the font. The rate limit and AI guardrails wait until the paid AI is switched on.

- [ ] Rate limit for the AI function that works across all of the host's servers (needs a shared
      counter, for example Cloudflare KV or Durable Objects; needs owner approval)
- [ ] AI guardrails: stricter input checks, refuse attempts to override Between's instructions,
      confirm AI replies are always shown as plain text
- [x] Self-host the Atkinson Hyperlegible Next font in `vendor/fonts/` (no Google Fonts request)
- [ ] Review security headers; plan for removing `'unsafe-inline'` from the Content Security Policy
- [ ] Run the browser tests on GitHub Actions for every pull request
- [x] Make `tools/e2e.py` work on Windows and Linux without editing paths

## Done: moved hosting from Netlify to Cloudflare Pages (see `DECISIONS.md`, 2026-12-07)

- [x] Pause Netlify builds (owner); merge the sign-in work (PR #6)
- [x] Security headers in `_headers`; AI endpoint shared in `server/chat.mjs` (Cloudflare:
      `functions/api/chat.js`); offline cache uses `./` (Cloudflare redirects `/index.html`)
- [x] Owner: Cloudflare account and Pages project; live at https://betweenapp.pages.dev
- [x] New address added to Firebase's authorized domains
- [x] Preview checked (headers, pages, map, Ask Between basic mode); merged (PR #7)
- [x] `--badge-gap` set to `0px` (no badge on Cloudflare)
- [x] Netlify files removed from the code. No own domain for now (owner's choice)
- [ ] **Keep the Netlify project (betweenapp.netlify.app) online, unchanged, with builds off:** it is the
      address submitted to the Toronto Open Data Awards (deadline 2026-12-04). Don't delete it or turn
      builds back on (the code no longer has Netlify's settings) until judging is over. Watch its
      credits: if they run out, Netlify may pause the site

## Optional sign-in

Provider: Firebase (see `DECISIONS.md`, 2026-12-06). Code: `src/sync.js`, off by default.

- [x] Compare sign-in providers; owner chose Firebase
- [x] Stage 1: Profile card, encrypted sync with three-way merge, download and delete, tests with a
      simulated backend (`window.BETWEEN_SYNC = {enabled: true, backend: "fake"}`)
- [x] Stage 2: owner creates a free Firebase project (Spark plan, no credit card; Firestore in
      `northamerica-northeast2`, Toronto); enable Google and email-link sign-in; paste
      `tools/firebase/firestore.rules`; add the web config to `SYNC_DEFAULT` in `src/sync.js`
- [x] Stage 2: self-host the Firebase compat SDK in `vendor/firebase/` (copy it in
      `tools/build_site.sh`); update `netlify.toml`: `connect-src` and `frame-src` for Firebase, and
      `Cross-Origin-Opener-Policy: same-origin-allow-popups` (sign-in popups need it); `script-src`
      `https://apis.google.com` (approved; Google's sign-in helper)
- [x] Slim sign-in bar at the top of Profile (Google, and email with a box in the bar); try it by
      adding ?synctest to the address (https://betweenapp.pages.dev/?synctest#/profile)
- [ ] Check the security headers on a deploy preview (local test server sends none)
- [ ] Later, only if people ask: Microsoft sign-in (free app in Microsoft Entra; secret expires)
- [ ] Translate the card's text (English only for now, like the resume builder)
- [ ] Google brand verification (free, a few days): Google Auth Platform > Branding (name "Between",
      logo, home page, privacy link, authorized domain: the final address; prove ownership in
      Search Console), so the sign-in window says "Between" instead of `between-app-51779.firebaseapp.com`
- [x] Tried on the live site with `?synctest`, then switched on for everyone (2026-12-07)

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
