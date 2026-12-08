# AGENTS.md — rules for AI coding assistants working on Between

Between is a free, accessible civic navigation web app for Toronto and Ontario. The owner is not a
professional developer: explain changes in plain language and keep answers short.

Read this file first. Other documents (each has one job, so don't copy their content here):
- `README.md`: what the app does, folder layout, publishing, data refresh and maintenance steps
- `DECISIONS.md`: decisions already made and why. Don't reopen them without the owner
- `PLAN.md`: current work and what comes next
- `SECURITY.md`: what Between protects, known weaknesses, the publishing checklist

## Ground rules (never break these)

1. **Ask before acting outward.** Never commit, push, merge, deploy, delete branches or publish
   anything without the owner's explicit approval for that specific action.
2. **Between stays free with no mandatory account.** Everything must keep working without signing in.
3. **No new paid services or external dependencies** (APIs, packages, fonts, trackers, CDNs) without
   the owner's approval. Record approved ones in `DECISIONS.md`.
4. **Privacy first.** Help Me Understand, Verify Before You Trust and the resume builder run on the
   device. Nothing a person types or uploads leaves the device unless they press a button that
   clearly says so and agree. Never log message content. Never store location.
5. **Official, checked information only.** Never invent or guess phone numbers, hours, addresses,
   eligibility rules or links. Every fact needs an official source and a checked date.
6. **Protect accessibility and offline use.** Keyboard access, screen-reader labels, high contrast,
   large text, right-to-left languages and the service worker must keep working.
7. **Work on a branch, never directly on `main`.** One topic per branch and per commit.

## How the code is built

- Edit the sources in `src/`, never `index.html`. `index.html` is generated:
  `python -I tools/build_app.py .` combines `src/index.template.html`, `styles.css`, `content.js`,
  `i18n.js`, `map.js` and `app.js` (with `resume.js`, `pdf-widths.js`, `understand.js`, `verify.js`
  and `sync.js` inserted at their `/*__NAME__*/` markers) and also writes
  `server/instructions.mjs` from `AI_INSTRUCTIONS` in `src/content.js`.
- **Rebuild and commit `index.html` after every change in `src/`.** The host does not run
  `build_app.py`; it publishes the committed `index.html` (`tools/build_site.sh` only copies files).
- Generated sections inside source files: edit their generator, not the section.
  - `src/content.js` between `BENEFITS:BEGIN` and `BENEFITS:END`: `tools/benefits_data.py`
    (data in `tools/benefits_batch*.py`)
  - `src/i18n.js` between `VERIFY:BEGIN` and `VERIFY:END`: `tools/build_verify_i18n.py`
    (strings in `tools/i18n/verify_*.json`)
- Don't edit `vendor/` (PDF.js), `data/` (written by the `tools/` scripts) or `dist/` (build output).

## Formatting

- JavaScript, CSS, JSON: Prettier (settings in `.prettierrc.json`, exclusions in `.prettierignore`).
  Check: `npm run format:check`. Format one file: `npx prettier --write <file>`.
- Python in `tools/`: Ruff (`ruff.toml`). `python -m ruff format tools`.
- `src/verify.js` and `src/index.template.html` contain build placeholders and are not formatted.
- After formatting a JS file, confirm the code structure is unchanged (Prettier `--debug-check`).

## Testing

- Serve the folder locally: `python -I -m http.server 8080 --bind 127.0.0.1`, open
  http://localhost:8080/.
- Browser tests: `python -E -P tools/e2e.py` with the local server running (Playwright, about 700
  checks). It finds the project folder and Chrome by itself on Windows, macOS and Linux; set
  `BETWEEN_CHROME` to use another browser. Use `-E -P`, not `-I`, which hides the user-installed
  Playwright package. Screenshots go to `shots/` (ignored by Git). Known: "Copy letter puts the
  reply on the clipboard" fails on Windows, on the original code too.
- For CSS changes, compare computed styles before and after, or take screenshots at phone and desktop
  widths, with large text and high contrast.
- Hosting: Cloudflare Pages (see `DECISIONS.md`). Never delete or rebuild the old Netlify site
  (betweenapp.netlify.app): it was submitted to the Toronto Open Data Awards (see `PLAN.md`). Security headers are in
  `_headers`. The AI chat (`server/chat.mjs`, run by `functions/api/chat.js`) only runs on the host;
  check it on a preview.

## Environment notes (owner's Windows computer)

- Git Bash and PowerShell are available. `gh` (GitHub CLI) is not installed: the owner opens and
  merges pull requests on github.com. The host builds a preview for each pull request.
- Node.js LTS, Python 3, Prettier (in `node_modules/`), Ruff and Playwright are installed.
