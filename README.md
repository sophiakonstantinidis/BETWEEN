# BETWEEN

*You're not stuck, you're in between.*

A free, accessible civic navigation web app for Toronto and Ontario, built on City of Toronto open data. It was built for the 2026 Toronto Open Data Awards (Open Data Applications).

## Documentation

| File | What it's for |
|---|---|
| `README.md` | This file: what Between does, folder layout, publishing, data refresh and maintenance |
| `AGENTS.md` | Rules for AI coding assistants (`CLAUDE.md` loads it for Claude Code) |
| `DECISIONS.md` | Decisions already made, and why |
| `PLAN.md` | Current work, next steps, known limitations and the backlog |
| `SECURITY.md` | What Between protects, known weaknesses, secrets and the publishing checklist |

**Working on the code:** edit `src/`, then rebuild with `python -I tools/build_app.py .` and commit the new `index.html` too. Check formatting with `npm run format:check` (Prettier) and `python -m ruff format --check tools` (Ruff). Details are in `AGENTS.md`.

## Sections

- **Home**: ask what you're trying to do (typed or spoken); it opens an Ask Between conversation. Eight starting points, Continue where you left off, Your next step, Near you, **Places of worship** (1,368 places from the City's Places of Worship open data, filterable by faith tradition, nearest first, with links to Maps and directions; contact names and phone numbers in the source are never shown), and essential numbers.
- **Journey**: 67 verified guides by area (Work and school is grouped into six sections: jobs and income, school registration, child care, educational support, school transportation and costs, and education and career development), 8 **Guided tools** (step-by-step plans with key dates, formerly the Navigator page), and My progress.
- **Maps**: City of Toronto open data on a map and list (formerly called Resources).
- **Resources**: a calm landing page (title, welcome, search, quick links, Featured tools, then 9 categories). Each category opens its own page with a back arrow; larger ones list topics first (Education keeps its five subsections), smaller ones show their resources directly. A resource can appear in more than one category, so category counts are listings. The 9 categories only regroup the existing services and tools by id (`RES_HOME` at the end of `src/content.js`). Back arrows and scroll memory apply only to the Resources section. Resource cards show cost, fees, availability, sign-up needs and sources. Education and learning has five subsections and labels each listing as a public program, a non-profit or a paid business. It includes a Flexible work explainer. **Featured tools** at the top holds the built-in **resume builder** (`#/resume`): 10 guided steps for people with any background (first job, students, newcomers, returning to work, career changers, freelance and informal work), on-device writing help that turns plain notes into bullet points, job-posting tailoring, 4 templates, a live preview and a real text PDF download. The resume is stored only in this browser, is never included in Progress Codes, and is sent nowhere unless the person presses an AI improvement button and agrees to send the text shown. Those buttons are hidden when no AI service is set up. The builder's own text is in English.
- **Ask Between** (`#/ai`, the fifth tab): four sections (Tell us what's going on, Help Me Understand, Help me find my next step, Verify Before You Trust) above a dividing line and a chat with voice input and read-aloud. On the public site it runs as a free **basic helper** that matches words to verified guides and Benefits & Grants pages; it is clearly labelled as not AI. The sections shrink to compact shortcuts once a conversation starts.
- **Help Me Understand** (`#/ai/understand`, inside Ask Between): free and entirely on the device. Photo, upload (image or PDF) or paste. PDFs with a text layer are read in the browser by PDF.js (self-hosted in `vendor/pdfjs/`, loaded only when a PDF is chosen); scanned pages and photos are shown so iPhone Live Text can copy their words. The person checks the words, can hide numbers that look like a SIN, card or bank number, then gets: dates (possible deadlines flagged by wording, never calculated), time limits, amounts, sentences that ask for something, documents requested and contact details, all quoted from the text; plus, labelled as general guidance, term explanations written from official sources (`HU_GLOSS` in `src/understand.js`, checked 2026-12-02), matching Between guides, benefit pages and guided tools, next steps from those guides, a scam warning, and fill-in reply letters in English and French. Nothing is sent, saved or cached; leaving the page or pressing Remove document clears it. It is a pattern finder, not AI, and says so.
- **Languages**: 21 interface languages. English, French, Spanish, Mandarin and Portuguese are fully translated; the others translate the main navigation and home screen and fall back to English elsewhere. Arabic and Farsi display right to left. Ask Between and Help Me Understand are translated in all 21 languages (machine-assisted; a native-speaker review is recommended). Reply letters are offered in English and French.
- **Profile**: tasks with deadlines, saved items, notes with calendar reminders, accessibility, language, privacy, Progress Codes (optionally password-encrypted), Shared Computer Mode and Delete everything.

Old links keep working: `#/navigator` goes to Journey → Guided tools, and old map links (`#/resources?layers=…`) go to Maps.

## What's in this folder

| Path | What it is |
|---|---|
| `index.html` | The whole app in one file, built from `src/` |
| `data/layers/*.json` | 12 map layers converted from the City of Toronto files (4,147 records) |
| `data/sources.json` | Provenance for every dataset: source, download date, counts, exclusions, limitations |
| `data/postal.json` | Postal-code and neighbourhood lookup, worked out from the open data itself |
| `src/understand.js` | Help Me Understand (inlined into `index.html` by the build) |
| `vendor/pdfjs/` | PDF.js 6.2.108 (Apache 2.0), served from Between's own site for Help Me Understand |
| `vendor/fonts/` | The Atkinson Hyperlegible Next typeface (SIL Open Font License, `OFL.txt`), served from Between's own site |
| `tools/fixtures/` | Made-up sample files used by the tests |
| `server/chat.mjs` | The optional AI endpoint for Ask Between, which keeps the API key on the server |
| `server/instructions.mjs` | Ask Between AI's instructions, generated from `src/content.js` by the build script (don't edit by hand) |
| `functions/api/chat.js` | Cloudflare Pages runs the AI endpoint from here, at `/api/chat` |
| `_headers` | Security headers (copied into `dist/`; read by Cloudflare Pages and Netlify) |
| `netlify.toml`, `netlify/functions/chat.mjs` | Netlify settings, kept until Between has fully moved to Cloudflare Pages |
| `sw.js`, `manifest.webmanifest`, `icon*`, `apple-touch-icon.png`, `screenshots/` | Lets people install the app to their home screen (iPhone and Android) and use it on weak connections. The Profile page explains how to install it. If the design changes, retake the screenshots at 780×1688 (phone) and 1280×800 (wide) |
| `src/` | Source files: `content.js` (verified guides), `app.js`, `resume.js` (resume builder and PDF writer, inlined into `app.js` at build time), `pdf-widths.js` (standard PDF font metrics), `map.js`, `i18n.js`, `styles.css` |
| `tools/build_site.sh` | Copies only the public files into `dist/` (the host runs it automatically on each deploy) |
| `tools/` | The data pipeline (`build_data.py`, `shpread.py`), the build script and the browser test suite |

## Publish it for free on Cloudflare Pages

Cloudflare Pages' free plan has no limit on visitors or bandwidth (Netlify's free plan uses credits;
see `DECISIONS.md`).

1. Create a free account at cloudflare.com.
2. Go to **Workers & Pages → Create → Pages → Connect to Git**, give Cloudflare access to the private `between` repository only, and select it. Settings:
   - Production branch: `main`. Framework preset: **None**.
   - Build command: `sh tools/build_site.sh`. Build output directory: `dist`. Root directory: leave empty.

   Every merge into `main` then publishes automatically, and each pull request gets a preview address.
   - **Don't use direct upload (drag-and-drop).** It skips the build step, so the whole folder, including the source code and AI instructions, would be published.
   - Only the public files in `dist/` are served: `index.html`, `_headers`, `sw.js`, `manifest.webmanifest`, the icons, `screenshots/`, `data/` and `vendor/`. The source code (`src/`), the AI endpoint and its instructions (`server/`, `functions/`), `tools/`, this README, `.github/` and `.env.example` are never on the website.
3. In Firebase (Authentication → Settings → Authorized domains), add the new address so sign-in works there.
4. **Optional, paid: turn on AI for Ask Between** (not used on the free public site): in the Pages project go to **Settings → Variables and Secrets** and add `ANTHROPIC_API_KEY` (type **Secret**), with a key from console.anthropic.com as its value. Then redeploy (**Deployments → Retry deployment**).
   - Set a monthly spending limit in the Anthropic console.
   - Optional: `ALLOWED_ORIGIN` set to your site URL, and `BETWEEN_MODEL` to change the model.
5. Until a key is added, everything works except AI conversations. The chat screen clearly says it is in **basic mode**, which matches your words to verified guides and is not AI.
   - **Running free, with no key:** don't create `ANTHROPIC_API_KEY` at all, or delete it. A blank, placeholder or invalid value is treated the same as no key, and so is a key Anthropic refuses (for example, no credit). In basic mode the app doesn't ask the AI consent question, because nothing is sent to Anthropic.
   - If the AI has a passing fault, Between answers that message from basic mode instead of showing an error.

GitHub Pages is not suitable: it can't run the AI function or send security headers, and on most plans it requires the repository to be public.

## Why the AI needs a server

A static website sends all of its code to every visitor, so an API key in the page could be copied and misused. The AI endpoint (`server/chat.mjs`) runs on the host's servers and reads the key from a hidden setting.

When someone chats, the browser sends their messages and a short list of matching BETWEEN records. The function adds instructions, calls the AI, and sends back only the reply. It limits each visitor to 20 messages every 5 minutes.

Inside the Claude preview the app uses the viewer's own Claude connection instead, so no key is needed there. The AI can search Between's verified guides and look up the nearest places in the City data. On the public site, without a key, the chat says it is in basic mode and explains what is missing.

## Refreshing the data

1. Download fresh files from open.toronto.ca into one folder.
2. Run `python3 tools/build_data.py <raw-folder> data`.
3. Run `python3 tools/build_app.py .` to rebuild `index.html`.

Every input record is either written to a layer or counted as an exclusion with a reason. The script stops if any record goes missing.

### Health and government-office layers (added 2026-12-02)

These come from `tools/build_health.py`. Its inputs live in `tools/sources/` and are never published:

| Layer | Source | Records | Refresh |
|---|---|---|---|
| Hospitals, Community health centres, Pharmacies | Ontario Ministry of Health Service Provider Locations (Open Government Licence – Ontario) | 39, 53, 1,033 | **Once a year**, after the Ministry's yearly update (the record was last changed Oct 16, 2026) |
| Emergency departments | Checked by hand on each hospital's website (`tools/sources/verified/emergency.json`); coverage checked against Ontario Health atHome's Toronto Central, Central and Central West emergency department directories | 15 | **Every 3 months** |
| ServiceOntario | ontario.ca location pages (`tools/sources/verified/serviceontario.json`) | 20 | **Every 3 months** |
| Service Canada | Service Canada office finder (`tools/sources/verified/servicecanada.json`) | 9 | **Every 3 months** |

To refresh:
1. **Ministry data:** in a normal browser, open the Ministry map service query for Toronto (Hospital, Community Health Centre, Retail Pharmacy), save the JSON, and replace `tools/sources/moh/mohserlo-toronto.json` (same field order). The build computer has no internet, which is why this is a browser step.
2. **Checked lists:** open each official page listed in the JSON file. Update anything that changed (address, phone, hours, emergency department status, offices opened or closed), then change `checked` to today's date. Never add hours a page doesn't state.
3. Run `python3 -I tools/build_health.py .`, then the usual `build_app.py`, `build_site.sh` and the tests. Read the printed counts. Any record left out is listed with its reason on the Sources page.
4. Change the dates in `LAYER_SOURCES` in `src/content.js` to match.
5. The Service Canada office finder may block automated browsers, so check it by hand.

### Verify Before You Trust (Scam & Fraud Check) — maintenance

The scam check (Ask Between → Verify Before You Trust, `#/ai/verify`) runs entirely on the visitor's device. It never opens links, never looks anything up online and never stores what people type. Its official contacts live in `tools/sources/verified/contacts.json` (checked 2026-12-03); `tools/build_app.py` copies them into the app.

**Quarterly (every 3 months): re-verify the directory.**
1. Open every `src` link in `contacts.json` (each phone, email, reporting channel and "will never" statement has one).
2. Update anything that changed. Remove anything the official page no longer states. Never add a number, email or domain that an official page doesn't publish.
3. Change `checked` at the top of the file to today's date.
4. Run `python3 -I tools/build_app.py .`, `sh tools/build_site.sh` and the tests.

**Monthly: review fraud alerts.** Read the Canadian Anti-Fraud Centre's recent scams and fraud alerts, CRA's "Recent scams" page, and the Competition Bureau's Little Black Book of Scams updates. If a new scam pattern is officially documented, add it to `VF_PAT` in `src/verify.js` with its official source, and add the wording to `tools/i18n/verify_en.json` (then every language file).

**Stale-entry rules (built into the app).** The app compares today's date with `checked`:
- after 6 months it shows a notice asking people to confirm on the official website;
- after 12 months it stops showing "matches an official contact" or "doesn't match" results and shows "unable to verify" instead, until the directory is re-checked.

**Translations.** The scam-check wording (165 strings) lives in `tools/i18n/verify_<lang>.json`. After editing, run `python3 -I tools/build_verify_i18n.py .` (it checks that every language has every string and the same `{placeholders}`), then rebuild. These translations were written without a native speaker's review and are included in the review task below.

**Automated link check.** `contacts.json` and `src/verify.js` are in the monthly link check (`tools/check_links.py`), so a moved or removed official page shows up in the report.

### Translation review

A native-speaker review of the machine-assisted translations is planned: see the Backlog in `PLAN.md`.

Known data issues the script fixes: street spelling mistakes (Bathrust, Stelles, Eglington and others), wrong postal codes (hidden when they don't match the pin), Scarborough General's address (3050 Lawrence Ave E, per Scarborough Health Network), and 3 pharmacies left out (2 outside Toronto, 1 pin about 6 km from its address).

## Testing

The test suite, `tools/e2e.py`, runs in headless Chrome with Playwright and covers about 700 checks (see `AGENTS.md` for running it on Windows). They include:
- Ask Between AI consent on the public website (asked once before the first message, declining sends nothing, remembered on the device);
- Places of worship: section order on Home, faith filter, Show more, postal-code sorting, directions, opening the exact place on Maps, the Maps faith filter, the privacy limits, and the layer's record count (1,368, all with coordinates, no phones or emails);
- the resume builder: Featured tools placement, privacy notice, time away from work, on-device bullet writing, AI consent (declining sends nothing), job tailoring, all 4 templates producing valid text PDFs, the download, saving on the device, exclusion from Progress Codes, and Delete my resume;
- the Resources landing page, 9 categories, topic pages, back arrows and scroll memory, that all 75 resources stay reachable, and that other sections keep their existing Back behaviour; the Resources grid (1 column on phones, 3 or more on desktop), the five education subsections, provider labels, ages and tutoring-centre locations, the six Work and school sections and their jump links, five new school guides, the 21-language selector, and right-to-left Arabic;
- the homepage: the kept introduction, "What is Between?", the six Near you tiles (including cool spaces and warming centres), and tap-to-call essential numbers (911, 211, 311, 811, 988) with 911 shown as emergency-only;
- the new navigation and redirects from old links;
- Phase 2 guides and guided tools: the landlord-notice tool's date checks and key dates (including the September 21, 2026 rule changes), the job-loss tool, the no-OHIP emergency path, and deadlines carried into saved tasks;
- Maps search, filters, pins, keyboard selection, and postal-code and location search (the location is checked to make sure it is never stored);
- the Resources directory search, categories and Flexible work explainer;
- Journey guided tools and My progress;
- Home questions and starting points opening Ask Between AI;
- the AI connected to Claude through a simulated platform, checking that the context is kept, the tools are used and verified cards appear;
- basic-mode disclosure;
- creating, editing and completing tasks, with calendar files for tasks and notes;
- plain and password-encrypted Progress Codes with preview, merge, replace and wrong-password handling;
- Shared Computer Mode isolation and End session;
- Delete everything;
- accessibility settings, French, and mobile layout on six pages.

## Known limitations and next steps

See the Backlog in `PLAN.md`.

Guides were checked against official pages on 2026-11-25. Map data © City of Toronto (Open Government Licence – Toronto). Map tiles © OpenStreetMap contributors.


## Maintenance notes

Before publishing, follow the checklist in `SECURITY.md`.

- **Netlify badge (Netlify only; Cloudflare Pages shows none):** free Netlify projects show a "Powered by Netlify" badge in the bottom-right corner. Between keeps a clear band for it under the bottom navigation and the chat box, set by `--badge-gap` at the top of `src/styles.css`: `0px` on Cloudflare Pages, `60px` if Between is ever back on Netlify's free plan.
- **Monthly link check:** `.github/workflows/link-check.yml` runs on the 1st of each month (or any time from the repository's **Actions** tab). It tests the checker offline (`tools/test_links.py`), confirms the City-data website corrections still match (`tools/apply_link_corrections.py --check`), then runs `tools/check_links.py --data` with a 30-minute budget inside the 45-minute job limit (16 requests at a time, at most 4 per website, progress every 20 seconds, report saved every minute so a partial report is uploaded even if the run stops early). The run fails (GitHub emails the owner) only when a link is confirmed **broken**; sites that block robots, slow sites and temporary outages are listed in the report without failing. Download the `link-report` artifact from the run page to read `link-report.md`. Run it locally with `python3 tools/check_links.py`.
- **City-data website corrections:** `data/link-corrections.json` lists every website in the City map data that Between replaced with a verified official page or hid because it no longer works (with the reason and date). The City's original value is kept in each record's `urlSource`. `tools/build_data.py` applies the file automatically after rebuilding the layers.
