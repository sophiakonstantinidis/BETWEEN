# Security

How Between protects the people who use it, what is still weak, and what to check before publishing.
Planned security work is tracked in `PLAN.md`.

## Reporting a problem

Between's repository is private. If you find a security or privacy problem, contact the owner
through GitHub (github.com/sophiakonstantinidis). Don't post details publicly.

## What Between protects, and how

**People's information stays on their device**
- Help Me Understand, Verify Before You Trust and the resume builder run in the browser. Nothing a
  person types, photographs or uploads is sent, saved or cached by them.
- Saved tasks, notes and settings are stored only in the browser (`localStorage`). Nothing syncs.
- Progress Codes move information between devices by copy and paste. They can be encrypted with a
  password (PBKDF2-SHA256 and AES-GCM, using the browser's built-in Web Crypto).
- Shared Computer Mode keeps a session separate; "Delete everything" removes all saved data.
- The location search result is never stored (checked by the tests).
- Places of worship never show the individual contact names or phone numbers in the City's file.

**Save across devices (optional sign-in, `src/sync.js`; off until switched on)**
- No account is needed for anything. Not offered in Shared Computer Mode.
- Sign-in with Google or an email link (Firebase). Between never stores passwords and never
  asks for access to people's mailboxes.
- Saved items, tasks, notes and settings are encrypted on the device with the person's sync passphrase
  (the same PBKDF2-SHA256 + AES-GCM as locked Progress Codes) before upload. Firebase stores only that
  unreadable copy and the email address. The passphrase never leaves the device; it is remembered in
  this browser only if the person chooses.
- Never synced: the resume, documents, Ask Between conversations, the name and location.
- Firestore rules (`tools/firebase/firestore.rules`) let each person read and write only their own copy.
- People can download their synced information and delete their account at any time.
- The Firebase web settings in `src/sync.js` are public by design (they name the project); the rules
  above decide access. Firebase's own files are self-hosted in `vendor/firebase/` (version 13.4.0).
- Allowed in `_headers` for sign-in: `apis.google.com` (script, only after a Google sign-in
  click), Firebase's three `googleapis.com` addresses, the project's `firebaseapp.com` sign-in frame,
  and `Cross-Origin-Opener-Policy: same-origin-allow-popups` so sign-in windows can report back.
- Email/Password is switched on in Firebase only because the email link needs it; Between never asks
  for a password. Phone sign-in stays off (charged per text message and needs the paid plan).

**The optional AI (`server/chat.mjs`)**
- The API key is a secret setting at the host (Cloudflare Pages) and never reaches the browser.
- People are asked for consent before their first AI message; the resume builder only sends the text
  shown, after the person agrees. Without a key, the free basic helper runs and nothing is sent.
- The function accepts only `user`/`assistant` messages, keeps the last 40, cuts each to 4,000
  characters and allows at most 16 Between records per request.
- Rate limit: 20 requests per 5 minutes per IP address (see the weakness below).
- Message content is never logged. Only the AI provider's error responses are (first 500 characters).
- `ALLOWED_ORIGIN` can restrict which website may call the function.

**What is published**
- Only the files `tools/build_site.sh` copies into `dist/` are on the website: `index.html`, `sw.js`,
  `manifest.webmanifest`, the icons, `screenshots/`, `data/` and `vendor/pdfjs/`.
- Source code, AI instructions, the serverless function code, `tools/`, documentation, `.github/` and
  `.env.example` are never served. Like every website, the built `index.html` can be viewed by visitors.
- Never use the host's drag-and-drop or direct-upload deploy: it skips the build and would publish the whole folder.

**Security headers** (`_headers`, read by Cloudflare Pages and Netlify): `Content-Security-Policy` (only Between's own files, map
tiles and Google Fonts; no plugins: `object-src 'none'`; can't be embedded: `frame-ancestors 'none'`),
`Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`,
`Permissions-Policy` (location and microphone only for Between itself; camera, payments and USB off),
`Cross-Origin-Opener-Policy: same-origin-allow-popups` and `X-Frame-Options: DENY`.

## Known weaknesses

| Weakness | Risk | Plan |
|---|---|---|
| The AI rate limit is counted per server instance | If the paid AI is on, someone could exceed the limit and raise the bill | Shared counter (see `PLAN.md`) before the AI is ever switched on |
| CSP allows `'unsafe-inline'` scripts and styles | Weaker protection if a script injection bug ever appears | Needed by the one-file build today; plan a nonce- or hash-based policy |
| Google Fonts is loaded on every visit | Google learns who visits | Self-host the font |
| OpenStreetMap's public tile server | Not meant for heavy use; tile requests reveal the area viewed | Switch to a tile provider before heavy traffic |
| Browser tests only run by hand | A security regression could be merged unnoticed | Run them on GitHub Actions for every pull request |

## Secrets

- No API keys or passwords are in the repository. `.gitignore` blocks `.env` files; `.env.example`
  lists setting names only.
- Real keys go in the host's settings: Cloudflare Pages **Settings → Variables and Secrets** (type Secret).
- If the paid AI is ever switched on, set a monthly spending limit in the Anthropic Console first.
- Raw City Open Data downloads stay out of the repository (`raw/` is ignored), because the Places of
  Worship file contains individuals' names and phone numbers. Keep that backup private.

## Before you publish: checklist

- [ ] The change was made on a branch and reviewed on a preview (Cloudflare Pages)
- [ ] `index.html` was rebuilt with `tools/build_app.py` and committed
- [ ] No secrets, personal data or raw data files are in the commit
- [ ] Anything new that sends data off the device asks for consent first and is described here
- [ ] No new external service, script, font or tracker without the owner's approval (`DECISIONS.md`)
- [ ] The repository is still private, with no LICENSE file
- [ ] Ask Between still says clearly whether it is the basic helper or AI
