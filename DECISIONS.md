# Decisions

A short record of decisions about Between and why they were made. Add new entries at the top.
Don't change a decision without the owner; write a new entry that replaces the old one instead.

Format: **date — decision.** Why. *Alternatives considered.*

---

**2026-12-07 — Host on Cloudflare Pages instead of Netlify.**
Netlify's free plan now runs on monthly credits; Between used them up, which paused publishing and
could take the site offline when busy. Cloudflare Pages' free plan has no limit on visitors or
bandwidth, works the same way with GitHub (previews for pull requests, publishing on merge), sends
the same security headers (`_headers`) and runs the AI endpoint (`functions/api/chat.js`). Free
address `*.pages.dev` first; an own domain is optional. Saved information is per address, so people
move it with a Progress Code (no real users yet). *Alternatives: stay on Netlify (credits); GitHub
Pages (no headers, no functions, private repositories need a paid plan); Vercel (free plan for
non-commercial use with limits); Firebase Hosting (small daily transfer limit).*

**2026-12-07 — Sign-in offers Google and an email link only (no Microsoft or Apple for now).**
The email link works with any address, including Outlook and Hotmail, so a Microsoft button adds
little. It would need a Microsoft app registration whose secret expires every 1–2 years. Sign in with
Apple needs Apple's paid developer program (about US$99 a year). *Alternative: add Microsoft later if
people ask for it (the code still supports it).*

**2026-12-06 — Optional sign-in uses Firebase (Google), with end-to-end encrypted sync.**
Sign-in with Google, Microsoft (Outlook, Hotmail, Live, work and school) or an email link; no passwords
are stored. Firebase sends the sign-in emails, has a free plan with no credit card, doesn't pause when
unused and doesn't use Netlify credits (the browser talks to Firebase directly). Saved items, tasks,
notes and settings are encrypted on the device with the person's sync passphrase before upload, so
Firebase stores only unreadable data plus the email address (sign-in records may be kept outside
Canada; synced data in the Toronto region). Never synced: resume, documents, chat, name, location.
Switched on for everyone on 2026-12-07 (`SYNC.enabled` in `src/sync.js`); the Firebase files are self-hosted and load only for
people who use sign-in. *Alternatives: Supabase (free projects pause after a week unused; email needs
another service); building on Netlify alone (more security-sensitive code; uses Netlify credits).*
Signing in with a mailbox-reading permission was rejected: Between never reads people's email.
Approved with it: Google's sign-in script from `apis.google.com` (loaded only when someone clicks
Google sign-in; Firebase's popup sign-in can't work without it). Phone sign-in was
declined: it needs the paid plan, charges per text and would collect phone numbers.

**2026-12-06 — Security phase order: tests, headers, font; AI protections when the AI is switched on.**
While no API key is set, the AI function stops before anything that costs money, so a shared rate
limit and stricter AI guardrails protect nothing yet. They must be done before the paid AI is
switched on. Approved: GitHub Actions for automatic tests (free minutes for private repositories)
and downloading the font files to self-host them.

**2026-12-06 — Ask Between keeps the free basic helper; the paid AI stays off.**
The full AI costs money per message. The basic helper is free, private (nothing leaves the device)
and points people to verified guides and 211. Revisit after the security phase adds a rate limit
that can't be bypassed (see `PLAN.md`). *Alternative: turn on the Anthropic API with a spending limit.*

**2026-12-06 — Documentation structure.**
`README.md` (the app and how to run it), `AGENTS.md` (rules for AI assistants; `CLAUDE.md` loads it),
`DECISIONS.md` (this file), `PLAN.md` (roadmap), `SECURITY.md` (security and publishing checklist).
Each file has one job, to avoid repeating the same information in several places.

**2026-12-06 — Future sign-in must be optional, local-first and end-to-end encrypted.**
Everything keeps working without an account. Data stays on the device; sync is an extra. Synced data
is encrypted on the device so the server can't read it. The sign-in provider is not chosen yet.
*Alternatives: managed sign-in service (Supabase, Firebase) or Google/Microsoft sign-in built on
Netlify alone. Needs a comparison and the owner's approval.*

**2026-12-05 — Prettier and Ruff format the code; generated files are excluded.**
One consistent style makes the code easier to read and changes easier to review. Settings match the
existing style (double quotes, semicolons, 2-space indent for JS/CSS, 4 for Python, 120-character
lines). Generated, third-party and data files are listed in `.prettierignore`.

**2026-12-05 — Map pins are positioned with the CSS `translate` property.**
With `transform: translate()` the pin's tilt (`rotate: -45deg`) also rotated its position, drawing pins
up to 750 px from their real location. `translate` is applied after `rotate`, so the tip sits on the
spot. Keep it this way.

**2026-12-05 — No walk-in clinic layer; point to Health811 instead.**
There is no official open dataset of walk-in clinics in Ontario, and clinics change often.
Health811 (the Ministry of Health's service) has a searchable directory and a nurse line.
*Alternatives: hand-checked clinic list (large, needs re-checking every few months); Ministry
Nurse Practitioner-Led Clinics (mostly registered patients only, so "walk-in" would mislead).*

**2026-12-03 — Verify Before You Trust runs entirely on the device.**
It never opens links, never looks anything up online and never stores what people type. Its contact
directory is hand-checked against official pages, and results turn into "unable to verify" when the
directory is more than 12 months old.

**2026-12-02 — Help Me Understand is a pattern finder on the device, not AI.**
Documents can contain very sensitive information. Nothing is sent, saved or cached. PDF.js is
self-hosted in `vendor/pdfjs/` instead of loaded from a third-party CDN.

**2026-12-02 — Emergency departments are checked by hand.**
No open dataset says which hospitals have an emergency department. Re-check every 3 months.
Between never shows wait times or whether a department is busy.

**2026-11-27 — Free to use, no mandatory account.**
Between is for people in difficult situations; an account would be a barrier and a privacy risk.
Progress moves between devices with Progress Codes (optionally password-encrypted) instead of sync.

**2026-11-27 — Official, checked information only.**
Every guide, service and contact comes from an official source with a checked date. Nothing is
guessed. Open data records keep their source; corrections are documented in
`data/link-corrections.json`.

**2026-11-27 — Private, closed-source repository.**
All rights reserved by the owner. The repository stays private, with no LICENSE file.

**2026-11-27 — One-file app built from `src/`, published from `dist/` only.**
`tools/build_app.py` combines the sources into `index.html`; `tools/build_site.sh` copies only the
public files into `dist/`, so source code, AI instructions and tools are never served.

**2026-11-27 — The AI key lives only on the server.**
The optional AI runs through a Netlify Function, so the API key is never sent to browsers. Without a
key, the app runs its free basic helper and says so.

**2026-11-27 — Places of worship never show contact names or phone numbers.**
The City's file includes individual contacts. Raw downloads stay out of the repository (`raw/` is
ignored).

**2026-11-27 — OpenStreetMap's public tile server for now.**
Free and suitable for light use. Switch to a tile provider before heavy traffic or app-store versions
(update `src/map.js` and `img-src` in `netlify.toml`).
