# BETWEEN

*You're not stuck, you're in between.*

A free, accessible civic navigation web app for Toronto and Ontario, built on City of Toronto open data. It was built for the 2026 Toronto Open Data Awards (Open Data Applications).

## Sections

- **Home**: ask what you're trying to do (typed or spoken); it opens an Ask Between conversation. Eight starting points, Continue where you left off, Your next step, Near you, **Places of worship** (1,368 places from the City's Places of Worship open data, filterable by faith tradition, nearest first, with links to Maps and directions; contact names and phone numbers in the source are never shown), and essential numbers.
- **Journey**: 67 verified guides by area (Work and school is grouped into six sections: jobs and income, school registration, child care, educational support, school transportation and costs, and education and career development), 8 **Guided tools** (step-by-step plans with key dates, formerly the Navigator page), and My progress.
- **Maps**: City of Toronto open data on a map and list (formerly called Resources).
- **Resources**: a calm landing page (title, welcome, search, quick links, Featured tools, then 9 categories). Each category opens its own page with a back arrow; larger ones list topics first (Education keeps its five subsections), smaller ones show their resources directly. A resource can appear in more than one category, so category counts are listings. The 9 categories only regroup the existing services and tools by id (`RES_HOME` at the end of `src/content.js`). Back arrows and scroll memory apply only to the Resources section. Resource cards show cost, fees, availability, sign-up needs and sources. Education and learning has five subsections and labels each listing as a public program, a non-profit or a paid business. It includes a Flexible work explainer. **Featured tools** at the top holds the built-in **resume builder** (`#/resume`): 10 guided steps for people with any background (first job, students, newcomers, returning to work, career changers, freelance and informal work), on-device writing help that turns plain notes into bullet points, job-posting tailoring, 4 templates, a live preview and a real text PDF download. The resume is stored only in this browser, is never included in Progress Codes, and is sent nowhere unless the person presses an AI improvement button and agrees to send the text shown. Those buttons are hidden when no AI service is set up. The builder's own text is in English.
- **Ask Between** (`#/ai`, the fifth tab): three sections (Tell us what's going on, Help Me Understand, Help me find my next step) above a chat with voice input and read-aloud. On the public site it runs as a free **basic helper** that matches words to verified guides and Benefits & Grants pages; it is clearly labelled as not AI. The sections shrink to compact shortcuts once a conversation starts.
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
| `tools/fixtures/` | Made-up sample files used by the tests |
| `netlify/functions/chat.mjs` | The optional AI endpoint for Ask Between, which keeps the API key on the server |
| `netlify/functions/instructions.mjs` | Ask Between AI's instructions, generated from `src/content.js` by the build script (don't edit by hand) |
| `netlify.toml` | Hosting configuration and security headers |
| `sw.js`, `manifest.webmanifest`, `icon*`, `apple-touch-icon.png`, `screenshots/` | Lets people install the app to their home screen (iPhone and Android) and use it on weak connections. The Profile page explains how to install it. If the design changes, retake the screenshots at 780×1688 (phone) and 1280×800 (wide) |
| `src/` | Source files: `content.js` (verified guides), `app.js`, `resume.js` (resume builder and PDF writer, inlined into `app.js` at build time), `pdf-widths.js` (standard PDF font metrics), `map.js`, `i18n.js`, `styles.css` |
| `tools/build_site.sh` | Copies only the public files into `dist/` for Netlify (run automatically on each deploy) |
| `tools/` | The data pipeline (`build_data.py`, `shpread.py`), the build script and the browser test suite |

## Publish it for free on Netlify

1. Create a free account at netlify.com.
2. Choose **Add new site → Import an existing project → GitHub**, give Netlify access to the private `between` repository only, and select it. Netlify reads `netlify.toml` and fills in the settings itself (build command `sh tools/build_site.sh`, publish folder `dist`). Every push to GitHub then redeploys automatically.
   - **Don't use drag-and-drop deploys.** They skip the build step, so the whole folder, including the source code and AI instructions, would be published.
   - Only the 7 public items in `dist/` are served: `index.html`, `sw.js`, `manifest.webmanifest`, the icons, `screenshots/`, `data/` and `vendor/pdfjs/`. The source code (`src/`), the AI function and its instructions (`netlify/functions/`), `tools/`, this README, `.github/` and `.env.example` are never on the website.
3. **Optional, paid: turn on AI for Ask Between** (not used on the free public site): go to **Site configuration → Environment variables** and add `ANTHROPIC_API_KEY`, with a key from console.anthropic.com as its value. Then redeploy (**Deploys → Trigger deploy**).
   - Set a monthly spending limit in the Anthropic console.
   - Optional: `ALLOWED_ORIGIN` set to your site URL, and `BETWEEN_MODEL` to change the model.
4. Until a key is added, everything works except AI conversations. The chat screen clearly says it is in **basic mode**, which matches your words to verified guides and is not AI.
   - **Running free, with no key:** don't create `ANTHROPIC_API_KEY` at all, or delete it. A blank, placeholder or invalid value is treated the same as no key, and so is a key Anthropic refuses (for example, no credit). In basic mode the app doesn't ask the AI consent question, because nothing is sent to Anthropic.
   - If the AI has a passing fault, Between answers that message from basic mode instead of showing an error.

GitHub Pages is not suitable: it can't run the AI function, and on most plans it requires the repository to be public.

## Why the AI needs a server

A static website sends all of its code to every visitor, so an API key in the page could be copied and misused. The Netlify Function runs on Netlify's servers and reads the key from a hidden setting.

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

### Future maintenance task: native-speaker translation review

The 2026-12-02 Maps labels and notices (49 strings) were translated into 20 languages without a native speaker's review. The 911 and 9-8-8 numbers are checked automatically in every language. Before the next major release, ask a community reviewer for each language to read the Maps page (and Ask Between, Help Me Understand and Verify Before You Trust), starting with the less common ones: Punjabi, Tamil, Telugu, Malayalam, Somali, Tagalog, Farsi and Arabic. Record who reviewed which language and when, and fix any wording in `src/i18n.js` (the `MAPS_TR` and `MAPS_DESC` blocks).

Known data issues the script fixes: street spelling mistakes (Bathrust, Stelles, Eglington and others), wrong postal codes (hidden when they don't match the pin), Scarborough General's address (3050 Lawrence Ave E, per Scarborough Health Network), and 3 pharmacies left out (2 outside Toronto, 1 pin about 6 km from its address).

## Testing

The test suite, `tools/e2e.py`, runs in headless Chrome with Playwright and covers 330 checks. They include:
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

- **Shelters:** the shelter files provided are from 2012, so they aren't mapped. Adding *Daily Shelter & Overnight Service Occupancy & Capacity* would allow a current layer. It would show last-reported dates and never claim a bed is available.
- **Food programs, warming centres, showers:** there's no official dataset for these among the files used, so BETWEEN points to 211 and Daily Bread instead. A permission request to Daily Bread Food Bank for its agency locations is drafted, not sent.
- **Walk-in clinics and Employment Ontario offices:** no reliable, freely usable location data, so Maps links to Health811 and the Employment Ontario finder instead.
- **Translations:** the interface is in English, French, Spanish, Chinese and Portuguese. Guides are English only, and the app says so.
- **Dataset links:** some source links point to the Open Data catalogue search, because their exact dataset page addresses haven't been confirmed. The Data Sources page marks which ones.
- **Typeface:** loaded from Google Fonts, with a system-font fallback. Self-host it for extra privacy.
- **Apartment Building Registration:** reviewed and planned as a tenant building lookup; not built yet.

Guides were checked against official pages on 2026-11-25. Map data © City of Toronto (Open Government Licence – Toronto). Map tiles © OpenStreetMap contributors.


## Before you publish (checked 2026-11-27)

- **Netlify badge:** free Netlify projects show a "Powered by Netlify" badge in the bottom-right corner. Between keeps a clear band for it under the bottom navigation and the chat box, set by `--badge-gap` (60px) at the top of `src/styles.css`. If the badge is ever turned off, set it to `0px` and rebuild.
- **Secrets:** no API keys or passwords are in this repository. `.gitignore` blocks `.env` files; `.env.example` lists the setting names only. Put the real `ANTHROPIC_API_KEY` in Netlify's environment variables and set a monthly spending limit in the Anthropic Console.
- **Raw Open Data files are not in the repository** (`raw/` is ignored): the Places of Worship file includes contact names and phone numbers of individuals. Keep the source-data backup private.
- **Ask Between AI consent:** on the public site, people are told that messages go to Anthropic and asked once before their first message.
- **Map tiles** come from OpenStreetMap's public tile server, which is meant for light use. Before heavy traffic or the app-store versions, switch to a tile provider (several have free tiers) and update `src/map.js` and the `img-src` line in `netlify.toml`.
- **Monthly link check:** `.github/workflows/link-check.yml` runs on the 1st of each month (or any time from the repository's **Actions** tab). It tests the checker offline (`tools/test_links.py`), confirms the City-data website corrections still match (`tools/apply_link_corrections.py --check`), then runs `tools/check_links.py --data` with a 30-minute budget inside the 45-minute job limit (16 requests at a time, at most 4 per website, progress every 20 seconds, report saved every minute so a partial report is uploaded even if the run stops early). The run fails (GitHub emails the owner) only when a link is confirmed **broken**; sites that block robots, slow sites and temporary outages are listed in the report without failing. Download the `link-report` artifact from the run page to read `link-report.md`. Run it locally with `python3 tools/check_links.py`.
- **City-data website corrections:** `data/link-corrections.json` lists every website in the City map data that Between replaced with a verified official page or hid because it no longer works (with the reason and date). The City's original value is kept in each record's `urlSource`. `tools/build_data.py` applies the file automatically after rebuilding the layers.
- **Private and proprietary:** Between is closed-source. The GitHub repository must stay **private**, and no licence is granted: all rights are reserved by the owner. Don't add a LICENSE file or make the repository public. Visitors can use the website, but they have no right to copy or reuse the code.
- **What visitors can and can't see:** any website has to send its page code to the browser, so the published `index.html` (the built, combined app) can be viewed by a visitor, as with every website. Nothing else is published: the source files, the AI instructions, the server code and the data tools stay private, and the API key never leaves Netlify's servers.
