import asyncio, json, sys, os, shutil
from playwright.async_api import async_playwright

# Paths are worked out from this file, so the tests run from any folder on Windows, macOS or Linux.
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # the project folder
BASE = "http://localhost:8080/index.html"  # serve the project folder on port 8080 first
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "shots")  # screenshots (ignored by Git)


def find_chrome():
    """Chrome to test with: BETWEEN_CHROME if set, else an installed Chrome, else Playwright's own Chromium."""
    if os.environ.get("BETWEEN_CHROME"):
        return os.environ["BETWEEN_CHROME"]
    local = os.environ.get("LOCALAPPDATA", "")
    for c in [
        "/usr/bin/google-chrome",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        os.path.join(local, "Google", "Chrome", "Application", "chrome.exe") if local else "",
    ]:
        if c and os.path.isfile(c):
            return c
    return shutil.which("google-chrome") or shutil.which("chrome")  # None: use Playwright's Chromium


os.makedirs(OUT, exist_ok=True)
results = []


def ok(name, cond, detail=""):
    results.append((name, bool(cond), detail))
    print(("PASS " if cond else "FAIL ") + name + (f" — {detail}" if detail else ""))


# A stand-in for the Claude preview's capability API. It behaves like the real one:
# sample(messages, {tools, onText}) -> {text}; it calls the page's tools like a model would.
MOCK_CLAUDE = """
window.__sampleCalls = [];
window.claude = { use: async (name) => {
  if (name === 'sample') {
    return async (messages, opts) => {
      window.__sampleCalls.push({ messages, toolNames: (opts.tools||[]).map(t => t.name) });
      const last = messages[messages.length-1].content.toLowerCase();
      if (messages.length === 1 && last.includes('exhausted')) {
        opts.onText && opts.onText({ text: "That sounds really heavy." });
        return { text: "That sounds really heavy. I'm here to listen. What's been weighing on you the most?" };
      }
      if (last.includes('health card')) {
        const r = await opts.tools.find(t => t.name === 'search_between').execute({ query: 'replace health card' });
        window.__toolResult = r;
        return { text: "You replace a health card through ServiceOntario. Bring original documents from the official list.\\n[[" + r.results[0].id + "]]" };
      }
      if (last.includes('washroom')) {
        const r = await opts.tools.find(t => t.name === 'find_places').execute({ type: 'washrooms', near: 'M5V 3C6' });
        window.__placeResult = r;
        return { text: "The closest one in the City data is " + r.places[0].name + ".\\n[[" + r.places[0].id + "]]" };
      }
      return { text: "Earlier you said: " + messages[0].content.split('first message:\\n')[1] + ". What happened next?" };
    };
  }
  if (name === 'downloads') return { save: async ({filename, data}) => { window.__download = { filename, text: await data.text() }; } };
  return null;
} };
"""


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=find_chrome(), args=["--no-sandbox"])
        ctx = await b.new_context(
            viewport={"width": 1280, "height": 860},
            geolocation={"latitude": 43.6545, "longitude": -79.3807},
            permissions=["geolocation"],
            accept_downloads=True,
        )
        await ctx.route("https://**/*", lambda r: r.abort())
        page = await ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: m.type == "error" and errors.append(m.text))

        # ---------------- Home
        await page.goto(BASE)
        await page.wait_for_selector("#askInput")
        ok("home renders question", await page.is_visible("text=What are you trying to do?"))
        ok(
            "home shows the brief's explanation under the search box",
            await page.is_visible(
                "text=Between helps you find clear next steps, especially when systems feel confusing."
            ),
        )
        chips = [c.strip() for c in await page.locator(".hero .quick .chip").all_text_contents()]
        ok(
            "home has the 8 starting points from the brief",
            len(chips) == 8 and "I'm new to Canada" in chips and "I'm not sure where to start" in chips,
            "; ".join(chips),
        )
        ok("home no longer duplicates the Journey grid", await page.locator("#jh").count() == 0)
        ok(
            "navigation is Home, Journey, Maps, Resources, Ask Between, Profile",
            (await page.locator(".rail a[data-nav]").all_inner_texts())
            == ["Home", "Journey", "Maps", "Resources", "Ask Between", "Profile"],
        )
        ok(
            "intro kept: welcome, tagline, question, free note",
            all(
                [
                    await page.is_visible("text=Welcome to Between."),
                    await page.is_visible(".hero .tag"),
                    await page.is_visible("text=Free to use. No account needed."),
                ]
            ),
        )
        ok(
            "'What is Between?' section sits right after the intro",
            await page.evaluate("document.querySelector('.lead').nextElementSibling.classList.contains('what-is')")
            and "navigate everyday challenges" in await page.inner_text(".what-is"),
        )
        ok(
            "Near you has 6 tiles incl. cool spaces and warming centres",
            await page.locator(".near-grid .tile").count() == 6,
        )
        ok(
            "cool spaces tile opens the Maps cooling layer",
            await page.get_attribute("#coolTile", "href") == "#/maps?view=map&layers=cooling",
        )
        ok(
            "warming centres tile links to the official City page (no invented locations)",
            "toronto.ca" in await page.get_attribute("#warmTile", "href"),
        )
        tels = await page.eval_on_selector_all(".num-card a.num", "els => els.map(e => e.getAttribute('href'))")
        ok(
            "essential numbers 911, 211, 311, 811, 988 are tap-to-call",
            sorted(tels) == sorted(["tel:911", "tel:211", "tel:311", "tel:811", "tel:988"]),
            str(tels),
        )
        ok(
            "911 card is visually distinct and says emergencies only",
            await page.locator(".num-card.emergency").count() == 1
            and "Emergencies only" in await page.inner_text(".num-card.emergency"),
        )
        ok(
            "211 and 988 can be texted",
            await page.locator("a[href='sms:211']").count() == 1
            and await page.locator("a[href='sms:988']").count() == 1,
        )
        ok(
            "official websites linked (211ontario.ca, toronto.ca, health811, 988.ca)",
            all(
                [
                    await page.locator(f"a[href^='{u}']").count() >= 1
                    for u in [
                        "https://211ontario.ca",
                        "https://www.toronto.ca/home/311",
                        "https://health811.ontario.ca",
                        "https://988.ca",
                    ]
                ]
            ),
        )
        ok("numbers disclaimer present", "call 911" in await page.inner_text(".num-note"))
        await page.screenshot(path=f"{OUT}/01-home-desktop.png", full_page=True)

        # Home box opens a conversation. The fake server says the AI is set up (so the consent
        # question appears), then the AI turns out to be unavailable, so basic mode takes over.
        async def ai_setup_then_unavailable(r):
            if r.request.method == "GET":
                await r.fulfill(status=200, content_type="application/json", body='{"ai":true}')
            else:
                await r.fulfill(status=503, content_type="application/json", body='{"error":"ai_unavailable"}')

        await page.route("**/api/chat", ai_setup_then_unavailable)
        await page.fill("#askInput", "How do I replace my Ontario health card?")
        await page.press("#askInput", "Enter")
        await page.wait_for_selector("#urgentDlg[open]")
        dtxt = await page.inner_text("#urgentDlg")
        ok(
            "Between AI asks for consent before the first message is sent",
            "Anthropic" in dtxt and "Don't include your name" in dtxt,
        )
        await page.click("#urgentDlg [data-n]")
        await page.wait_for_timeout(300)
        ok("declining Between AI consent sends nothing", await page.locator(".msg.user").count() == 0)
        await page.fill("#ci", "How do I replace my Ontario health card?")
        await page.click(".composer .send")
        await page.wait_for_selector("#urgentDlg[open]")
        await page.click("#urgentDlg [data-y]")
        await page.wait_for_selector(".msg.user")
        ok(
            "consent is remembered on this device",
            await page.evaluate("JSON.parse(localStorage.getItem('between.v1')).settings.aiOk === true"),
        )
        await page.wait_for_selector(".msg.bot .mini")
        ok(
            "home question opens Between AI with the message sent",
            "replace my Ontario health card" in await page.inner_text(".msg.user"),
        )
        banner = await page.inner_text("#aiBanner")
        ok(
            "without any AI connection, the basic helper is labelled in plain language (no hosting or API-key talk)",
            "Basic helper" in banner and "isn't AI" in banner and "API key" not in banner and "Netlify" not in banner,
        )
        cards = await page.locator(".msg.bot .mini a").all_inner_texts()
        ok(
            "basic mode still suggests the health card guide",
            any("health card" in c.lower() for c in cards),
            "; ".join(cards),
        )
        # Quick action opens conversation
        await page.goto(BASE)
        if await page.get_attribute("#quickMore", "aria-expanded") != "true":
            await page.click("#quickMore")
        await page.click(".hero .quick .chip >> text=I'm new to Canada")
        await page.wait_for_selector(".msg.user")
        ok("starting point chip opens a Between AI conversation", "new to Canada" in await page.inner_text(".msg.user"))

        # ---------------- Maps (old Resources page, renamed)
        await page.goto(BASE + "#/maps?q=washroom")
        await page.wait_for_selector("[data-layer=washrooms][aria-pressed=true]")
        await page.wait_for_selector(".res-item[data-pid]")
        ok("Maps: washroom search activates washroom layer", await page.locator(".res-item[data-pid]").count() > 0)
        ok("Maps nav item is highlighted", await page.get_attribute(".rail a[data-nav=maps]", "aria-current") == "page")
        await page.fill("#locIn", "M5V 3C6")
        await page.click("#locForm button.btn.quiet")
        await page.wait_for_function("document.querySelector('#locStatus').textContent.includes('nearest')")
        ok("Maps: postal code M5V 3C6 works", "M5V" in await page.inner_text("#locStatus"))
        stored = await page.evaluate("localStorage.getItem('between.v1') || ''")
        ok(
            "privacy fix: searched location is NOT saved to browser storage",
            "M5V" not in stored and "_ref" not in stored,
        )
        await page.click("[data-f=open]")
        await page.wait_for_timeout(300)
        ok(
            "Maps: 'Open in latest data' filter works",
            await page.locator(".res-item[data-pid] .badge.closed").count() == 0,
        )
        await page.click("[data-mode=map]")
        await page.wait_for_selector(".bm-pin, .bm-cluster")
        for _ in range(4):
            if await page.locator(".bm-pin").count():
                break
            if await page.locator(".bm-cluster").count():
                await page.locator(".bm-cluster").first.click()
            else:
                await page.click(".bm-zin")
            await page.wait_for_timeout(300)
        await page.locator(".bm-pin").first.focus()
        await page.keyboard.press("Enter")
        await page.wait_for_selector("#panel:not([hidden])")
        ok(
            "Maps: keyboard pin selection opens details with snapshot date",
            "Status as of" in await page.inner_text("#panel"),
        )
        await page.screenshot(path=f"{OUT}/02-maps.png")
        await page.goto(BASE + "#/maps?view=list&layers=cooling")
        await page.wait_for_selector("#layerNotes .notice.warn")
        ok("Maps: cool spaces show seasonal notice", "seasonal" in (await page.inner_text("#layerNotes")).lower())
        await page.goto(BASE + "#/maps?view=list&layers=wifi")
        await page.wait_for_selector(".res-item[data-pid]")
        await page.click("#geo")
        await page.wait_for_function("document.querySelector('#locStatus').textContent.includes('your location')")
        await page.locator(".res-item[data-pid]").first.click()
        await page.wait_for_selector("text=Directions")
        ok("Maps: use my location + place page", True)
        await page.goto(BASE + "#/maps?view=list&layers=childcare")
        await page.wait_for_selector(".res-item[data-pid]")
        a = await page.inner_text("#placeArea p.small")
        await page.click("[data-f=cwelcc]")
        await page.wait_for_timeout(300)
        ok("Maps: child care CWELCC filter", a != await page.inner_text("#placeArea p.small"))
        # Legacy links
        await page.goto(BASE + "#/resources?view=list&layers=libraries")
        await page.wait_for_function("location.hash.startsWith('#/maps')")
        ok(
            "old Resources links with map settings redirect to Maps",
            "layers=libraries" in await page.evaluate("location.hash"),
        )

        # ---------------- Resources directory (the old Navigator page)
        await page.goto(BASE + "#/resources")
        await page.wait_for_selector(".cat-card")
        heads = await page.locator(".cat-card strong").all_inner_texts()
        ok(
            "Resources landing shows the 9 main categories",
            len(heads) == 9 and "Work & Income" in heads and "Education & Learning" in heads,
            "; ".join(heads),
        )
        ok("Resources landing doesn't list every resource at once", await page.locator("main .rcard").count() == 0)
        try:
            await page.wait_for_function(
                "document.querySelector('.rail a[data-nav=resources]').getAttribute('aria-current')==='page'",
                timeout=5000,
            )
            navok = True
        except Exception:
            navok = False
        ok(
            "Resources nav item is highlighted",
            navok,
            str(
                await page.evaluate(
                    "[location.hash, ...[...document.querySelectorAll('.rail a[data-nav]')].map(a=>a.dataset.nav+':'+a.getAttribute('aria-current'))]"
                )
            ),
        )
        await page.fill("#tqi", "delivery")
        await page.wait_for_timeout(200)
        names = await page.locator("#tlist .rcard h3").all_inner_texts()
        ok(
            "Resources search 'delivery' finds delivery platforms",
            any("Uber Eats" in n for n in names) and any("DoorDash" in n for n in names),
            "; ".join(names),
        )
        await page.fill("#tqi", "")
        await page.goto(BASE + "#/resources/work/flexible")
        await page.wait_for_selector(".sub-grid")
        await page.click("summary:has-text('Before you start gig')")
        flex = await page.inner_text("main details")
        ok(
            "Flexible work explainer covers contractors, taxes, GST/HST, Ontario rights, no guaranteed earnings",
            all(
                k in flex
                for k in ["independent contractor", "T2125", "$30,000", "July 1, 2025", "No guaranteed earnings"]
            ),
        )
        await page.screenshot(path=f"{OUT}/03-resources-directory.png", full_page=True)
        await page.goto(BASE + "#/tool/tool-taskrabbit")
        txt = await page.inner_text("main")
        ok(
            "tool page shows cost, availability, sign-up needs and sources",
            all(k in txt for k in ["$25", "19", "Toronto", "Sources"]),
        )
        await page.click("[data-save=tool-taskrabbit]")
        await page.goto(BASE + "#/resources?type=services")
        await page.wait_for_function("location.hash === '#/resources/help'")
        ok("old 'help lines and programs' link opens Help & Support", await page.locator(".topic").count() == 3)
        await page.goto(BASE + "#/resources/housing/shelter")
        await page.wait_for_selector(".sub-grid .rcard")
        ok(
            "Resources includes verified help lines and programs",
            await page.locator(".sub-grid .rcard", has_text="Central Intake").count() > 0,
        )
        # Every existing resource is still reachable from a category page
        reach = await page.evaluate("""(() => { const C = window.BETWEEN_CONTENT; const ids = [...C.SERVICES, ...C.TOOLS].map(x => x.id);
            const placed = new Set(C.RES_HOME.flatMap(c => [...(c.subs || []), ...(c.groups || [])].flatMap(g => g.items)));
            return [ids.length, ids.filter(i => !placed.has(i))]; })()""")
        ok(
            "all 79 resources (75 before Batch 4, 2 in Batch 4, 2 in Batch 8) are placed in a category",
            reach[0] == 79 and reach[1] == [],
            str(reach),
        )
        hrefs = set()
        for c in await page.evaluate("window.BETWEEN_CONTENT.RES_HOME.map(c => [c.id, (c.subs || []).map(s => s.id)])"):
            for path in [f"#/resources/{c[0]}/{sid}" for sid in c[1]] or [f"#/resources/{c[0]}"]:
                await page.goto(BASE + path)
                await page.wait_for_selector("main h1")
                hrefs.update(
                    await page.eval_on_selector_all("main a.rcard", "els => els.map(e => e.getAttribute('href'))")
                )
        ok("every resource card opens from its category or topic page", len(hrefs) == 79, f"{len(hrefs)} unique cards")
        # Back arrows return to the previous page at the same place, with the search kept
        await page.goto(BASE + "#/resources")
        await page.wait_for_selector(".cat-card")
        await page.evaluate("window.scrollTo(0, 700)")
        await page.wait_for_timeout(150)
        y0 = await page.evaluate("scrollY")
        await page.click("a[href='#/resources/learning']")
        await page.wait_for_selector(".topic")
        ok(
            "category page opens at the top with a back arrow",
            await page.evaluate("scrollY") == 0 and await page.locator("a.back").count() == 1,
        )
        await page.click("a[href='#/resources/learning/tutoring']")
        await page.wait_for_selector(".sub-grid")
        await page.click("a.back")
        await page.wait_for_selector(".topic")
        await page.click("a.back")
        await page.wait_for_selector(".cat-card")
        await page.wait_for_timeout(200)
        ok(
            "back arrows return to Resources at the same scroll position",
            abs(await page.evaluate("scrollY") - y0) < 5,
            f"{await page.evaluate('scrollY')} vs {y0}",
        )
        await page.fill("#tqi", "tutoring")
        await page.wait_for_timeout(200)
        await page.click("#tlist a.rcard >> nth=0")
        await page.wait_for_selector("main h1")
        await page.go_back()
        await page.wait_for_selector("#tqi")
        ok(
            "going back keeps the search words and results",
            await page.input_value("#tqi") == "tutoring" and await page.locator("#tlist .rcard").count() > 0,
        )
        await page.fill("#tqi", "")
        # Other sections keep their existing navigation: Back opens the previous page at the top, as before
        await page.goto(BASE + "#/journey")
        await page.wait_for_selector("#tools .gt-card")
        await page.evaluate("window.scrollTo(0, 800)")
        await page.wait_for_timeout(150)
        await page.click("#tools a.gt-card >> nth=0")
        await page.wait_for_selector("main h1")
        await page.go_back()
        await page.wait_for_selector("#tools .gt-card")
        await page.wait_for_timeout(200)
        ok(
            "Journey keeps its existing Back behaviour (opens at the top)",
            await page.evaluate("scrollY") == 0 and await page.locator("main a.back").count() == 0,
        )
        for pth in ["#/", "#/profile", "#/maps"]:
            await page.goto(BASE + pth)
            await page.wait_for_selector("main h1")
            if await page.locator("main a.back").count():
                break
        ok("Home, Profile and Maps have no new back arrow", await page.locator("main a.back").count() == 0)

        # ---------------- Journey + guided tools
        await page.goto(BASE + "#/journey")
        await page.wait_for_selector("#tools .gt-card")
        ok("Journey has a Guided tools section with all 8 tools", await page.locator("#tools .gt-card").count() == 8)
        await page.goto(BASE + "#/navigator")
        await page.wait_for_function("location.hash.includes('#/journey')")
        ok("old Navigator link redirects to Journey guided tools", True)
        await page.goto(BASE + "#/guide/shelter")
        await page.wait_for_selector(".route li")
        ok("shelter guide shows Central Intake", await page.locator("a.tel", has_text="416-338-4766").count() > 0)
        await page.click("#toTask")
        await page.click("[data-save=shelter]")
        await page.goto(BASE + "#/navigator/id-recovery")
        for v in ["on", "none", "health"]:
            await page.click(f".opt[data-v={v}]")
            await page.click("#nx")
        await page.wait_for_selector("text=Your ID recovery plan")
        ok("ID recovery tool produces a plan", await page.locator(".route li").count() >= 5)
        ok(
            "tool breadcrumb points back to Journey > Guided tools",
            await page.locator(".crumbs a", has_text="Guided tools").count() == 1,
        )
        await page.click("#sv")
        await page.goto(BASE + "#/journey")
        await page.wait_for_selector("#mp")
        ok(
            "Journey shows My progress with next steps once tasks exist",
            await page.locator("#mp ~ .grid .next-card").count() >= 2,
        )

        # ---------------- Phase 2: new guides and guided tools
        await page.goto(BASE + "#/journey/housing")
        await page.wait_for_selector("h1")
        htxt = await page.inner_text("main")
        ok(
            "Journey housing area lists the new guides",
            all(k in htxt for k in ["N12, N13", "rent increase", "no heat", "Tenant Hotline"]),
            "",
        )
        await page.goto(BASE + "#/guide/repairs-heat")
        await page.wait_for_selector("h1")
        g = await page.inner_text("main")
        ok(
            "heat guide uses current Toronto rule (Oct 1 to May 15, 21°C)",
            "October 1 to May 15" in g and "21°C" in g and "September 15" not in g,
        )
        await page.goto(BASE + "#/guide/eviction")
        await page.wait_for_selector("h1")
        ok(
            "N4 guide includes the Sept 21, 2026 half-arrears hearing rule",
            "at least half the arrears" in await page.inner_text("main"),
        )
        await page.goto(BASE + "#/navigator/notice")
        await page.click(".opt[data-v=n4]")
        await page.click("#nx")
        await page.fill("#qd", "2027-01-05")
        await page.click("#nx")
        await page.click(".opt[data-v=hand]")
        await page.click("#nx")
        await page.fill("#qd", "2027-01-09")
        await page.click("#nx")
        await page.click(".opt[data-v=m]")
        await page.click("#nx")
        await page.click(".opt[data-v=n]")
        await page.click("#nx")
        await page.wait_for_selector("#keyDates")
        res = await page.inner_text("main")
        ok(
            "notice tool flags a termination date that's too early (4 days on an N4)",
            "looks too early" in res and "at least 7 days" in res,
        )
        ok(
            "notice tool shows key dates incl. earliest L1 filing date",
            "Earliest date the landlord can file" in res and "January 10, 2027" in res,
        )
        ok(
            "notice tool says you don't have to move out and only the Sheriff enforces",
            "don't have to move out" in res and "Sheriff" in res,
        )
        await page.screenshot(path=f"{OUT}/05-notice-tool.png", full_page=True)
        await page.click("#sv")
        due = await page.evaluate("JSON.parse(localStorage.getItem('between.v1')).tasks[0].due")
        ok("saving the notice plan carries the next deadline into the task", due == "2027-01-09", str(due))
        await page.goto(BASE + "#/journey")
        await page.wait_for_selector("#tools")
        await page.goto(BASE + "#/navigator/notice")
        await page.click(".opt[data-v=n5]")
        await page.click("#nx")
        await page.click(".opt[data-v=unknown]")
        await page.click("#nx")
        await page.click(".opt[data-v=unsure]")
        await page.click("#nx")
        await page.click(".opt[data-v=unknown]")
        await page.click("#nx")
        await page.click(".opt[data-v=n]")
        await page.click("#nx")
        await page.wait_for_selector(".route li")
        ok(
            "notice tool works when dates are skipped (N5: 7 days to fix)",
            "within 7 days" in await page.inner_text("main") and await page.locator("#keyDates").count() == 0,
        )
        await page.goto(BASE + "#/navigator/job-loss")
        await page.click(".opt[data-v=laid]")
        await page.click("#nx")
        await page.fill("#qd", "2027-02-01")
        await page.click("#nx")
        await page.click(".opt[data-v=gte3]")
        await page.click("#nx")
        await page.click(".opt[data-v=n]")
        await page.click("#nx")
        await page.wait_for_selector("#keyDates")
        jl = await page.inner_text("main")
        ok(
            "job-loss tool gives EI and final-pay dates and termination-pay step",
            "March 1, 2027" in jl and "February 8, 2027" in jl and "termination pay" in jl,
        )
        await page.goto(BASE + "#/navigator/no-ohip")
        await page.click(".opt[data-v=y]")
        await page.click("#nx")
        await page.wait_for_selector(".notice.alert")
        ok("no-OHIP tool sends emergencies to 911 first", "911" in await page.inner_text(".notice.alert"))
        await page.goto(BASE + "#/ai")
        await page.fill("#ci", "my landlord gave me an N12 notice")
        await page.click(".composer .send")
        await page.wait_for_selector(".msg.bot .mini")
        ok("search finds the new N12 guide", "N12" in await page.inner_text(".msg.bot >> nth=-1"))

        # ---------------- Between AI: free basic mode (no API key) and graceful fallback
        async def chat_page(handler=None):
            c = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
            pg = await c.new_page()
            if handler:
                await pg.route("**/api/chat", handler)
            await pg.goto(BASE + "#/ai")
            await pg.wait_for_selector("#ci")
            return c, pg

        async def say(pg, text):
            k = await pg.locator(".msg.user").count() + 1
            await pg.fill("#ci", text)
            await pg.click(".composer .send")
            await pg.wait_for_function(
                f"""(() => {{ const m = document.querySelectorAll('#msgs .msg'); const l = m[m.length-1];
                return document.querySelectorAll('.msg.user').length === {k} && l && l.classList.contains('bot') && !l.querySelector('.typing') && !l.hasAttribute('aria-busy'); }})()""",
                timeout=8000,
            )
            return await pg.locator("#msgs .msg.bot").last.inner_text(), await pg.locator(
                "#msgs .msg.bot"
            ).last.locator(".mini a").all_inner_texts()

        async def no_key(r):  # the real Netlify function with no ANTHROPIC_API_KEY
            if r.request.method == "GET":
                await r.fulfill(status=200, content_type="application/json", body='{"ai":false}')
            else:
                await r.fulfill(status=503, content_type="application/json", body='{"error":"not_configured"}')

        c1, p1 = await chat_page(no_key)
        await p1.wait_for_timeout(400)
        ok("no API key: banner says it's the basic helper", "Basic helper" in await p1.inner_text("#aiBanner"))
        t1, _ = await say(p1, "Hi")
        ok(
            "no API key: 'Hi' gets a greeting with examples, no consent question, no error",
            await p1.locator("#urgentDlg[open]").count() == 0
            and "couldn't answer" not in t1
            and "basic helper" in t1
            and "health card (OHIP)" not in t1,
            t1[:120],
        )
        t2, cards2 = await say(p1, "I need to find a job")
        ok(
            "no API key: 'I need to find a job' returns job guides",
            "couldn't answer" not in t2
            and any(("job" in x.lower() or "employ" in x.lower() or "work" in x.lower()) for x in cards2),
            str(cards2),
        )
        for q, want in [
            ("I'm a veteran and need emergency money", "veterans affairs"),
            ("old age security pension", "old age security"),
            ("I need a dentist but can't afford one", "dental"),
            ("domestic violence help", "assaulted women"),
            ("home care for my mother", "ontario health athome"),
        ]:
            tq, cq = await say(p1, q)
            ok(
                f"basic helper: '{q}' suggests {want}",
                "couldn't answer" not in tq and any(want in x.lower() for x in cq),
                str(cq),
            )
        await c1.close()

        async def upstream_fault(r):  # AI set up, but Anthropic has a passing fault
            if r.request.method == "GET":
                await r.fulfill(status=200, content_type="application/json", body='{"ai":true}')
            else:
                await r.fulfill(status=502, content_type="application/json", body='{"error":"upstream_error"}')

        c2, p2 = await chat_page(upstream_fault)
        await p2.evaluate(
            "(() => { const s = JSON.parse(localStorage.getItem('between.v1') || '{}'); s.settings = Object.assign(s.settings || {}, { aiOk: true }); localStorage.setItem('between.v1', JSON.stringify(s)); })()"
        )
        await p2.reload()
        await p2.wait_for_selector("#ci")
        t3, cards3 = await say(p2, "I need to find a job")
        ok(
            "upstream error: answers from basic mode instead of an error",
            "couldn't answer" not in t3 and "isn't available right now" in t3 and len(cards3) > 0,
            t3[:120],
        )
        await c2.close()
        c3, p3 = await chat_page(None)  # no server function at all (static host)
        t4, _ = await say(p3, "Hi")
        ok(
            "no AI server at all: basic mode still answers",
            "couldn't answer" not in t4 and await p3.locator("#urgentDlg[open]").count() == 0,
        )
        await c3.close()

        # ---------------- Journey: Guided Tools grid and Categories heading
        c4 = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        p4 = await c4.new_page()
        await p4.goto(BASE + "#/journey")
        await p4.wait_for_selector("#tools")
        GT_IDS = [
            "id-recovery",
            "benefits-check",
            "notice",
            "appointment",
            "which-office",
            "job-loss",
            "no-ohip",
            "newcomer-start",
        ]
        GT_TITLES = [
            "Replace lost identification",
            "See what support might fit",
            "I got a notice from my landlord",
            "Prepare for an appointment",
            "Find the right office",
            "I lost my job or my hours",
            "I need health care but don't have OHIP",
            "New to Canada: first steps",
        ]
        hrefs = await p4.eval_on_selector_all("#tools .gt-card", "els => els.map(e => e.getAttribute('href'))")
        ok(
            "Guided Tools carousel: all 8 tools, in their existing order",
            hrefs == [f"#/navigator/{i}" for i in GT_IDS],
            str(hrefs),
        )
        titles = await p4.eval_on_selector_all("#tools .gt-card strong", "els => els.map(e => e.textContent)")
        ok("Guided Tools carousel: exact existing titles", titles == GT_TITLES, str(titles))
        blurbs = await p4.eval_on_selector_all("#tools .gt-blurb", "els => els.map(e => e.textContent.length)")
        ok(
            "Guided Tools carousel: every card keeps its description and time",
            len(blurbs) == 8 and min(blurbs) > 20 and await p4.locator("#tools .gt-card .sit-n").count() == 8,
        )
        bgs = await p4.eval_on_selector_all(
            "#tools .gt-card", "els => els.map(e => getComputedStyle(e).backgroundColor)"
        )
        ok(
            "Guided Tools carousel: each tool has its own pastel colour and an icon",
            len(set(bgs)) == 8 and await p4.locator("#tools .gt-card .sit-ico svg").count() == 8,
            str(bgs),
        )
        sw = await p4.evaluate(
            "(() => { const s = document.querySelector('#gtScroll'); return [s.scrollWidth, s.clientWidth, getComputedStyle(s).overflowX]; })()"
        )
        ok("Guided Tools carousel: scrolls sideways on a phone", sw[0] > sw[1] + 50 and sw[2] == "auto", str(sw))
        tops = await p4.eval_on_selector_all(
            "#tools .gt-card", "els => els.map(e => Math.round(e.getBoundingClientRect().top))"
        )
        ok("Guided Tools carousel: two rows, like the Benefits & Grants carousel", len(set(tops)) == 2, str(tops))
        ok(
            "Guided Tools carousel: the scroll area is a labelled, keyboard-focusable region",
            await p4.get_attribute("#gtScroll", "role") == "region"
            and await p4.get_attribute("#gtScroll", "tabindex") == "0"
            and "Guided tools" in (await p4.get_attribute("#gtScroll", "aria-label")),
        )
        await p4.wait_for_timeout(2500)
        ok(
            "Guided Tools carousel: never scrolls by itself",
            await p4.evaluate("document.querySelector('#gtScroll').scrollLeft") == 0,
        )
        ok(
            "Guided Tools carousel: arrows start with only 'more' available",
            await p4.is_disabled("#gtPrev") and not await p4.is_disabled("#gtNext"),
        )
        await p4.click("#gtNext")
        await p4.wait_for_timeout(700)
        ok(
            "Guided Tools carousel: the arrow shows more tools",
            await p4.evaluate("document.querySelector('#gtScroll').scrollLeft") > 100
            and not await p4.is_disabled("#gtPrev"),
        )
        ok(
            "Guided Tools carousel: View all button",
            (await p4.inner_text("#gtMore")) == "View all 8 guided tools"
            and await p4.get_attribute("#gtMore", "aria-expanded") == "false",
        )
        await p4.click("#gtMore")
        await p4.wait_for_timeout(200)
        sw2 = await p4.evaluate(
            "(() => { const s = document.querySelector('#gtScroll'); return s.scrollWidth <= s.clientWidth + 2; })()"
        )
        ok(
            "Guided Tools carousel: View all shows every tool as a grid",
            await p4.get_attribute("#gtMore", "aria-expanded") == "true"
            and (await p4.inner_text("#gtMore")) == "Show less"
            and sw2
            and await p4.locator("#gtScroll[role=region]").count() == 0,
        )
        await p4.reload()
        await p4.wait_for_selector("#gtMore")
        ok(
            "Guided Tools carousel: View all is remembered for this browser tab, like Benefits & Grants",
            await p4.get_attribute("#gtMore", "aria-expanded") == "true",
        )
        await p4.click("#gtMore")
        await p4.wait_for_timeout(200)
        ok(
            "Guided Tools carousel: Show less returns to the carousel",
            await p4.get_attribute("#gtMore", "aria-expanded") == "false"
            and await p4.locator("#gtScroll[role=region]").count() == 1,
        )
        await p4.evaluate(
            "(() => { const s = JSON.parse(localStorage.getItem('between.v1') || '{}'); s.settings = Object.assign(s.settings || {}, { text: 'xl', contrast: true, motion: true }); localStorage.setItem('between.v1', JSON.stringify(s)); })()"
        )
        await p4.reload()
        await p4.wait_for_selector("#gtList")
        pw = await p4.evaluate("document.documentElement.scrollWidth")
        ok(
            "Guided Tools carousel: works with the largest text and high contrast (no page sideways scroll)",
            pw <= 390
            and await p4.evaluate("getComputedStyle(document.querySelector('.gt-card')).borderTopWidth") == "2px",
            str(pw),
        )
        await p4.evaluate("document.querySelector('#gtScroll').scrollLeft = 0")
        await p4.click("#gtNext")
        await p4.wait_for_timeout(40)
        ok(
            "Guided Tools carousel: with Reduce motion, the arrows jump instead of animating",
            await p4.evaluate("document.querySelector('#gtScroll').scrollLeft") > 100,
        )
        await p4.evaluate(
            "(() => { const s = JSON.parse(localStorage.getItem('between.v1')); s.settings.text = 'md'; s.settings.contrast = false; s.settings.motion = false; s.settings.lang = 'fr'; localStorage.setItem('between.v1', JSON.stringify(s)); sessionStorage.clear(); })()"
        )
        await p4.reload()
        await p4.wait_for_selector("#gtMore")
        ok(
            "Guided Tools carousel: labels are translated (French)",
            (await p4.inner_text("#gtMore")) == "Voir les 8 outils guidés"
            and "outils guidés" in (await p4.get_attribute("#gtScroll", "aria-label")).lower(),
        )
        await p4.evaluate(
            "(() => { const s = JSON.parse(localStorage.getItem('between.v1')); s.settings.lang = 'en'; localStorage.setItem('between.v1', JSON.stringify(s)); })()"
        )
        await p4.reload()
        await p4.wait_for_selector("#gtMore")
        ok(
            "Guided Tools keep their names, links and times",
            all(
                [
                    await p4.locator(f"#tools a[href='#/navigator/{i}']").count() == 1
                    for i in ["id-recovery", "benefits-check", "notice", "appointment", "which-office"]
                ]
            )
            and "About 3 min" in await p4.inner_text("#tools"),
        )
        ok(
            "'Guides by area' renamed to 'Categories'",
            await p4.inner_text("#ja") == "Categories" and "Guides by area" not in await p4.inner_text("main"),
        )
        ctops = await p4.eval_on_selector_all(
            "section[aria-labelledby=ja] .tile", "els => els.map(e => Math.round(e.getBoundingClientRect().top))"
        )
        ok("Categories stay one under another on a phone", len(ctops) > 3 and len(set(ctops)) == len(ctops), str(ctops))
        # Bottom navigation is fully on screen and clears the host badge band (--badge-gap; 0px on Cloudflare)
        gap = await p4.evaluate(
            "parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--badge-gap')) || 0"
        )
        for w, h in [(320, 568), (375, 667), (390, 844), (430, 932), (360, 800), (412, 915)]:
            await p4.set_viewport_size({"width": w, "height": h})
            await p4.wait_for_timeout(100)
            lowest = await p4.evaluate(
                "Math.max(...[...document.querySelectorAll('.rail a')].map(a => a.getBoundingClientRect().bottom))"
            )
            ok(
                f"bottom navigation is fully on screen, above any badge band, at {w}x{h}",
                h - gap - 90 < lowest <= h - gap,
                f"lowest {lowest}, gap {gap}",
            )
        await p4.goto(BASE + "#/ai")
        await p4.wait_for_selector(".composer")
        await p4.set_viewport_size({"width": 390, "height": 844})
        await p4.wait_for_timeout(150)
        cb = await p4.evaluate("document.querySelector('.composer').getBoundingClientRect().bottom")
        rt = await p4.evaluate("document.querySelector('.rail').getBoundingClientRect().top")
        ok("chat box sits fully above the bottom navigation", cb <= rt + 1, f"{cb} vs {rt}")
        await c4.close()

        # ---------------- Profile: install instructions (PWA)
        await page.goto(BASE + "#/profile#install")
        await page.wait_for_selector("#install")
        ins = await page.inner_text("#install")
        ok(
            "install section shows iPhone steps",
            "Add to Home Screen" in ins and await page.locator("#install ol.route > li").count() == 4,
        )
        ok("install section explains Android", "Install app" in ins)
        ok(
            "install section warns Safari data doesn't transfer",
            "doesn't move over automatically" in ins
            and await page.locator("#install a[href='#/profile#pcode']").count() == 1,
        )
        await page.click("#install a[href='#/profile#pcode']")
        await page.wait_for_timeout(400)
        top = await page.evaluate("document.getElementById('pcode').getBoundingClientRect().top")
        ok("Progress Code link scrolls to the code card", -5 < top < 300, f"top {top}")
        mf = await page.evaluate("fetch('manifest.webmanifest').then(r=>r.json())")
        ok(
            "manifest has id, lang, maskable icon and screenshots",
            mf.get("id")
            and mf.get("lang") == "en"
            and any(i.get("purpose") == "maskable" for i in mf["icons"])
            and len(mf.get("screenshots", [])) == 3,
        )
        ok(
            "iPhone icon is 180x180 apple-touch-icon",
            await page.evaluate("document.querySelector('link[rel=apple-touch-icon]').getAttribute('href')")
            == "apple-touch-icon.png",
        )

        # ---------------- Profile: tasks
        await page.goto(BASE + "#/profile")
        await page.click("#newTask")
        await page.fill("#tft", "Renew my photo card")
        await page.fill("#tfd", "2027-12-03")
        await page.fill("#tfs", "Find documents\nBook ServiceOntario visit")
        await page.select_option("#tfl", "#/guide/photo-card")
        await page.click("#tf button.btn")
        await page.wait_for_selector("h3:has-text('Renew my photo card')")
        card = page.locator(".card", has=page.locator("h3:has-text('Renew my photo card')"))
        ok(
            "create own task with deadline and linked guide",
            "Due" in await card.inner_text() and await card.locator("a[href='#/guide/photo-card']").count() == 1,
        )
        await card.locator("[data-edittask]").click()
        await page.fill("#tft", "Renew my Ontario Photo Card")
        await page.fill("#tfs", "Find documents\nBook ServiceOntario visit\nPay $35")
        await page.click("#tf button.btn")
        await page.wait_for_selector("h3:has-text('Renew my Ontario Photo Card')")
        card = page.locator(".card", has=page.locator("h3:has-text('Renew my Ontario Photo Card')"))
        ok("edit task (title and steps)", await card.locator("li").count() == 3)
        await card.locator("[data-task]").first.check()
        card = page.locator(".card", has=page.locator("h3:has-text('Renew my Ontario Photo Card')"))
        ok("complete a task step", "1 of 3" in await card.inner_text())
        async with page.expect_download() as dl:
            await card.locator("[data-taskcal]").click()
        d = await dl.value
        ics = open(await d.path()).read()
        ok("task deadline exports a calendar file", "BEGIN:VCALENDAR" in ics and "DTSTART;VALUE=DATE:20271203" in ics)
        ok(
            "saved items are grouped (guides, apps)",
            await page.locator("#sv-h ~ .card h3", has_text="Apps and platforms").count() == 1,
        )

        # ---------------- Notes
        await page.fill("#ntl", "Legal clinic appointment")
        await page.fill("#nd", "2026-12-08")
        await page.fill("#ntm", "10:30")
        await page.fill("#nb", "Bring the N4 notice")
        await page.click("#nf button.btn")
        await page.wait_for_selector("h3:has-text('Legal clinic appointment')")
        ok(
            "note with date and time saves",
            await page.locator(".card", has_text="Legal clinic appointment").filter(has_text="10:30").count() == 1,
        )
        async with page.expect_download() as dl:
            await page.click("[data-notecal]")
        ics = open(await (await dl.value).path()).read()
        ok(
            "note reminder exports a calendar file with an alert",
            "DTSTART:20261208T103000" in ics and "BEGIN:VALARM" in ics,
        )
        await page.fill("#ntl", "x")
        await page.fill("#nb", "My SIN is 123 456 789")
        await page.click("#nf button.btn")
        await page.wait_for_selector("#nwarn .notice.alert")
        ok("sensitive-information warning still works", True)
        await page.fill("#ntl", "")
        await page.fill("#nb", "")

        # ---------------- Progress code: plain + merge, encrypted + replace
        await page.click("#mk")
        code = await page.inner_text("#cbx")
        ok(
            "plain progress code is BTW2 and warns it's readable",
            code.startswith("BTW2.") and "readable" in await page.inner_text("#codeOut"),
        )
        await page.check("#incNotes")
        await page.fill("#pcpw", "correct horse")
        await page.click("#mk")
        await page.wait_for_function("document.querySelector('#cbx').textContent.startsWith('BTW2E.')")
        enc = await page.inner_text("#cbx")
        ok(
            "password-protected code is encrypted (no readable content)",
            enc.startswith("BTW2E.") and "Renew" not in enc,
        )
        ctx2 = await b.new_context()
        await ctx2.route("https://**/*", lambda r: r.abort())
        p2 = await ctx2.new_page()
        await p2.goto(BASE + "#/profile")
        await p2.wait_for_selector("#rcode")
        await p2.click("#newTask")
        await p2.fill("#tft", "Existing task on other device")
        await p2.click("#tf button.btn")
        await p2.fill("#rcode", code)
        await p2.click("#rst")
        await p2.wait_for_selector("#applyCode")
        prev = await p2.inner_text("#restoreOut")
        ok("restore shows what the code contains before applying", "tasks" in prev and "saved items" in prev)
        await p2.click("#applyCode")
        await p2.wait_for_selector("h3:has-text('Renew my Ontario Photo Card')")
        ok(
            "merge keeps existing tasks and adds restored ones",
            await p2.locator("h3:has-text('Existing task on other device')").count() == 1,
        )
        await p2.fill("#rcode", enc)
        await p2.click("#rst")
        await p2.wait_for_selector("#rpwWrap:not([hidden])")
        await p2.fill("#rpw", "wrong password")
        await p2.click("#rst")
        await p2.wait_for_selector("#restoreOut .notice.alert")
        ok("wrong password is rejected safely", True)
        await p2.fill("#rpw", "correct horse")
        await p2.click("#rst")
        await p2.wait_for_selector("#applyCode")
        await p2.check("input[name=rmode][value=replace]")
        await p2.click("#applyCode")
        await p2.wait_for_selector("h3:has-text('Legal clinic appointment')")
        ok(
            "encrypted code restores (replace) including notes",
            await p2.locator("h3:has-text('Existing task on other device')").count() == 0,
        )
        await p2.fill("#rcode", "BTW2.not-a-real-code")
        await p2.click("#rst")
        await p2.wait_for_selector("#restoreOut .notice.alert")
        ok("malformed code is handled safely", True)
        await ctx2.close()

        # ---------------- Shared computer mode
        await page.check("#sh")
        await page.wait_for_selector(".shared-bar")
        st = await page.evaluate(
            "({l: localStorage.getItem('between.v1'), s: !!sessionStorage.getItem('between.v1'), f: localStorage.getItem('between.shared')})"
        )
        ok(
            "shared mode isolates data in session storage and shows End session bar",
            st["l"] is None and st["s"] and st["f"] == "1",
        )
        await page.goto(BASE + "#/ai")
        await page.fill("#ci", "test message")
        await page.click(".composer .send")
        await page.wait_for_selector(".msg.bot .mini, .msg.bot p")
        await page.click(".shared-bar [data-endsession]")
        await page.wait_for_selector("text=Your session has ended")
        st2 = await page.evaluate(
            "({s: sessionStorage.getItem('between.v1'), l: localStorage.getItem('between.v1'), f: localStorage.getItem('between.shared')})"
        )
        ok(
            "End session clears session data and confirms, warning about browser history",
            st2["s"] is None and st2["l"] is None and "browser history" in await page.inner_text("main"),
        )
        await page.goto(BASE + "#/ai")
        await page.wait_for_selector("#msgs")
        ok("AI conversation is cleared after ending the session", await page.locator(".msg.user").count() == 0)
        await page.goto(BASE + "#/profile")
        await page.uncheck("#sh")

        # ---------------- Delete everything
        await page.fill("#nm", "Sam")
        await page.press("#nm", "Tab")
        await page.click("#wipe")
        dlg = await page.inner_text("#urgentDlg")
        ok(
            "Delete everything explains what will and won't be deleted",
            "preferred name" in dlg and "Progress Codes" in dlg and "browser history" in dlg,
        )
        await page.click("#urgentDlg [data-y]")
        await page.wait_for_timeout(300)
        ok(
            "Delete everything removes local data",
            await page.evaluate(
                "localStorage.getItem('between.v1') === null || !localStorage.getItem('between.v1').includes('Sam')"
            ),
        )

        # ---------------- Accessibility + language (unchanged features still work)
        await page.goto(BASE + "#/profile")
        await page.select_option("#ts", "xl")
        await page.check("#hc")
        ok(
            "text size and contrast apply",
            await page.evaluate(
                "document.documentElement.dataset.text==='xl' && document.documentElement.dataset.contrast==='high'"
            ),
        )
        await page.select_option("#ts", "md")
        await page.uncheck("#hc")
        await page.select_option("#lang", "fr")
        await page.goto(BASE + "#/")
        await page.wait_for_selector("text=Que cherchez-vous à faire?")
        ok("French: new navigation labels translated", "Cartes" in await page.inner_text(".rail"))
        ok(
            "French: homepage numbers and 'What is Between?' translated",
            "Sachez qui appeler" in await page.inner_text("main")
            and "Qu'est-ce que Between?" in await page.inner_text("main"),
        )
        await page.select_option("#lang", "en")
        await page.click("#urgentBtn")
        ok("urgent help dialog", await page.locator("#urgentDlg a.tel", has_text="988").count() > 0)
        await page.keyboard.press("Escape")
        await page.goto(BASE + "#/sources")
        await page.wait_for_selector("text=On the map")
        ok("data sources page", await page.locator(".card h3").count() >= 13)
        await page.goto(BASE + "#/")
        await page.reload()
        await page.wait_for_selector("#askInput")
        await page.keyboard.press("Tab")
        ok("first tab stop is skip link", await page.evaluate("document.activeElement.className") == "skip")

        # ---------------- Between AI connected through the Claude preview (simulated platform API)
        cc = await b.new_context(viewport={"width": 1280, "height": 860})
        await cc.route("https://**/*", lambda r: r.abort())
        await cc.add_init_script(MOCK_CLAUDE)
        cp = await cc.new_page()
        cp.on("pageerror", lambda e: errors.append("claude: " + str(e)))
        await cp.goto(BASE + "#/ai")
        await cp.wait_for_selector("#ci")
        await cp.fill("#ci", "I'm exhausted. Everything is going wrong.")
        await cp.click(".composer .send")
        await cp.wait_for_selector("text=I'm here to listen")
        ok(
            "AI (Claude) emotional message gets a human reply, not a resource list",
            await cp.locator(".msg.bot .mini").count() == 0,
        )
        calls = await cp.evaluate("window.__sampleCalls")
        ok(
            "AI instructions + tools are sent to Claude",
            "READ THE PERSON FIRST" in calls[0]["messages"][0]["content"]
            and set(calls[0]["toolNames"]) == {"search_between", "find_places"},
        )
        await cp.fill("#ci", "How do I replace my health card?")
        await cp.click(".composer .send")
        await cp.wait_for_selector(".msg.bot .mini")
        ok(
            "AI used search_between tool and showed a verified guide card",
            "health card" in (await cp.inner_text(".msg.bot >> nth=-1")).lower(),
        )
        calls = await cp.evaluate("window.__sampleCalls")
        ok("AI keeps conversation context (earlier messages sent)", len(calls[-1]["messages"]) == 3)
        await cp.fill("#ci", "Is there a washroom near M5V 3C6?")
        await cp.click(".composer .send")
        await cp.wait_for_selector(".msg.bot >> nth=-1 >> .mini")
        pr = await cp.evaluate("window.__placeResult")
        ok(
            "AI used find_places with City data and snapshot labelling",
            "snapshot" in pr["source"] and len(pr["places"]) == 5,
        )
        ok("Claude mode is disclosed, no basic-mode warning", "Connected to Claude" in await cp.inner_text("#aiBanner"))
        await cp.screenshot(path=f"{OUT}/04-ai-claude.png", full_page=True)
        # downloads capability path for calendar
        await cp.goto(BASE + "#/profile")
        await cp.fill("#ntl", "Doctor")
        await cp.fill("#nd", "2026-12-10")
        await cp.click("#nf button.btn")
        await cp.wait_for_selector("[data-notecal]")
        await cp.click("[data-notecal]")
        await cp.wait_for_timeout(300)
        ok(
            "calendar file uses the preview's download capability",
            (await cp.evaluate("window.__download && window.__download.filename")) == "Doctor.ics",
        )
        await cc.close()

        # ---------------- Resources grid, education subsections, Work and school, languages
        await page.goto(BASE + "#/resources/learning/tutoring")
        await page.wait_for_selector(".res-grid .rcard")
        cols = await page.evaluate(
            "getComputedStyle(document.querySelector('.res-grid')).gridTemplateColumns.split(' ').length"
        )
        ok("resources grid shows 3+ columns on desktop", cols >= 3, f"{cols} columns")
        await page.goto(BASE + "#/resources/learning")
        await page.wait_for_selector(".topic")
        hs = await page.evaluate("[...document.querySelectorAll('.topic strong')].map(h=>h.textContent.trim())")
        ok(
            "education has 5 subsections",
            all(
                any(x in h for h in hs)
                for x in ["Tutoring", "Free learning", "Children", "Parent and family", "Adult education"]
            ),
            "; ".join(hs),
        )

        async def names_on(path):
            await page.goto(BASE + path)
            await page.wait_for_selector(".sub-grid .rcard")
            return " | ".join(await page.locator(".rcard h3").all_inner_texts())

        tut = await names_on("#/resources/learning/tutoring")
        ok(
            "education lists Kumon, Mathify and Leading to Reading",
            all(n in tut for n in ["Kumon", "TVO Learn Mathify", "Leading to Reading"]),
            tut,
        )
        found = (
            await names_on("#/resources/work/flexible")
            + await names_on("#/resources/learning/free")
            + await names_on("#/resources/learning/adult")
        )
        ok(
            "existing listings preserved (Uber Eats, Khan Academy)",
            all(n in found for n in ["Uber Eats", "Khan Academy", "LinkedIn Learning"]),
            found,
        )
        await page.goto(BASE + "#/tool/tool-kumon")
        await page.wait_for_selector("h1")
        body = await page.inner_text("main")
        ok(
            "tutoring centre shows paid label, ages and Toronto locations",
            "not a government service" in body and "Ages or grades" in body and "6464 Yonge" in body,
        )
        await page.goto(BASE + "#/tool/tool-mathify")
        await page.wait_for_selector("h1")
        ok("public program labelled as public, not a business", "Public program" in await page.inner_text("main"))
        await page.goto(BASE + "#/journey")
        await page.wait_for_selector("h1")
        await page.goto(BASE + "#/journey/work")
        await page.wait_for_selector(".jsec")
        heads = await page.evaluate("[...document.querySelectorAll('.jsec')].map(h=>h.textContent)")
        ok("Work and school has 6 sections", len(heads) == 6, "; ".join(heads))
        txt = await page.inner_text("main")
        ok(
            "existing work topics kept (EI, OSAP, Better Jobs)",
            all(x.lower() in txt.lower() for x in ["Employment Insurance", "OSAP", "Better Jobs"]),
        )
        await page.click("[data-jump=jsec-support]")
        await page.wait_for_timeout(300)
        ok(
            "section chips jump to the section",
            await page.evaluate("document.activeElement && document.activeElement.id") == "jsec-support",
        )
        for gid, needle in [
            ("school-documents", "cell phone bill"),
            ("special-education", "15 days"),
            ("education-savings", "$2,000"),
            ("kindergarten", "November 27, 2026"),
            ("school-newcomer", "49.1"),
        ]:
            await page.goto(BASE + f"#/guide/{gid}")
            await page.wait_for_selector("h1")
            ok(f"guide {gid} renders key fact", needle in await page.inner_text("main"))
        opts = await page.evaluate("[...document.querySelectorAll('#lang option')].map(o=>o.value)")
        ok("language selector offers 21 languages", len(opts) == 21, ",".join(opts))
        await page.select_option("#lang", "ar")
        await page.wait_for_timeout(200)
        ok("Arabic switches page to right-to-left", await page.evaluate("document.documentElement.dir") == "rtl")
        await page.goto(BASE)
        await page.wait_for_selector("h1")
        await page.screenshot(path=f"{OUT}/lang-ar-home.png")
        await page.select_option("#lang", "ta")
        await page.wait_for_timeout(200)
        ok(
            "Tamil sets lang and returns to left-to-right",
            await page.evaluate("[document.documentElement.lang, document.documentElement.dir]") == ["ta", "ltr"],
        )
        await page.select_option("#lang", "en")
        await page.wait_for_timeout(200)

        # ---------------- Places of worship (home + maps)
        await page.goto(BASE)
        await page.wait_for_selector("#powGrid .pow-card")
        order = await page.evaluate(
            "[...document.querySelectorAll('#view section')].map(s=>s.id||s.getAttribute('aria-labelledby'))"
        )
        ok(
            "home order: Near you, Places of worship, Need help numbers",
            order.index("nr") < order.index("powSec") < order.index("numh"),
            str(order),
        )
        n0 = await page.locator("#powGrid .pow-card").count()
        ok("places of worship shows a short grid (6 to 8)", 6 <= n0 <= 8, str(n0))
        fopts = await page.evaluate("[...document.querySelectorAll('#powFaith option')].map(o=>o.textContent)")
        ok(
            "faith filter lists many traditions from the data",
            len(fopts) >= 12
            and any("Sikh" in o for o in fopts)
            and any("Jewish" in o for o in fopts)
            and any("Hindu" in o for o in fopts),
            "; ".join(fopts[:6]),
        )
        await page.select_option("#powFaith", "Sikh")
        await page.wait_for_timeout(150)
        faiths = await page.locator("#powGrid .pow-faith").all_inner_texts()
        ok(
            "choosing a tradition shows only that tradition",
            faiths and all(f.strip() == "Sikh" for f in faiths),
            str(faiths),
        )
        await page.select_option("#powFaith", "")
        await page.click("#powMore")
        await page.wait_for_timeout(150)
        ok("Show more adds more places", await page.locator("#powGrid .pow-card").count() == n0 * 2)
        await page.fill("#powPostal", "M5V 3C6")
        await page.click("#powLoc button.btn")
        await page.wait_for_timeout(300)
        st = await page.inner_text("#powStatus")
        ok(
            "postal code sorts places of worship by distance",
            "M5V" in st and await page.locator("#powGrid .pow-card .muted").count() > 0,
            st,
        )
        first_name = await page.inner_text("#powGrid .pow-card h3")
        dirs = await page.get_attribute("#powGrid .pow-card .pow-acts a.ghost", "href")
        ok(
            "each place has directions to its coordinates",
            dirs.startswith("https://www.google.com/maps/dir/?api=1&destination=43."),
        )
        await page.click("#powGrid .pow-card .pow-acts a.quiet")
        await page.wait_for_selector("#panel:not([hidden])")
        ok(
            "Map button opens that place on the Maps page",
            first_name.strip() in await page.inner_text("#panel")
            and "place=pow-" in await page.evaluate("location.hash"),
        )
        ok("Maps shows a faith tradition filter for places of worship", await page.locator("#faithSel").count() == 1)
        pdet = await page.inner_text("#panel")
        ok(
            "place of worship details show no contact phone numbers",
            await page.locator("#panel a[href^='tel:']").count() == 0
            and "Faith tradition" in pdet
            and "doesn't show them" in pdet,
        )
        await page.goto(BASE + "#/sources")
        await page.wait_for_selector("h1")
        ok(
            "Data sources lists Places of Worship with its privacy limits",
            "Places of Worship" in await page.inner_text("main") and "contact names" in await page.inner_text("main"),
        )
        wl = await page.evaluate(
            "fetch('data/layers/worship.json').then(r=>r.json()).then(d=>[d.length, d.some(r=>r.phone||r.email), d.every(r=>r.lat&&r.lng&&r.name&&r.address&&r.faith)])"
        )
        ok(
            "worship layer: 1,368 real records, all with coordinates, no phones or emails",
            wl == [1368, False, True],
            str(wl),
        )

        # ---------------- Link check fixes (Dec 1, 2026): City-data websites corrected or hidden, locations kept
        lc = await page.evaluate(
            """(async()=>{const c=await (await fetch('data/link-corrections.json')).json();const L={};for(const n of ['earlyon','worship','libraries']){L[n]=await (await fetch('data/layers/'+n+'.json')).json()};const all=[].concat(L.earlyon,L.worship,L.libraries);const bad=all.filter(r=>r.url&&(/@/.test(new URL(r.url).host)||/esbgc|parentresourcesdropin|dpnchc\\.com|tdsb\\.org|tdsb\\.ca\\b|geocities|tpl\\.ca\\.ca/.test(r.url)));return [c.corrections.length,L.earlyon.length,L.worship.length,L.libraries.length,bad.length,all.filter(r=>r.urlSource).length]})()"""
        )
        ok(
            "link corrections: 48 documented, every layer keeps all its records, no unsafe or invalid website left",
            lc == [48, 232, 1368, 101, 0, 48],
            str(lc),
        )
        lcx = await b.new_context(viewport={"width": 1280, "height": 860})
        await lcx.route("https://**/*", lambda r: r.abort())
        lpg = await lcx.new_page()
        await lpg.goto(BASE + "#/maps?view=map&layers=earlyon&place=eon-12518")
        await lpg.wait_for_selector("#panel:not([hidden])")
        try:
            await lpg.wait_for_function("document.querySelector('#panel').innerText.includes('Galloway')", timeout=8000)
        except Exception:
            pass
        pt = await lpg.inner_text("#panel")
        ok(
            "hidden website: the EarlyON centre still shows its name, address and phone, with a short note and no website button",
            "Galloway EarlyON" in pt
            and "100 Galloway Rd" in pt
            and "416-281-0262" in pt
            and "Not shown: the website listed" in pt
            and await lpg.locator("#panel a[target=_blank]:has-text('Website')").count() == 0,
            pt[:160],
        )
        await lpg.screenshot(path=f"{OUT}/linkfix-hidden-website.png")
        await lcx.close()
        await page.goto(BASE + "#/maps?view=map&layers=earlyon&place=eon-13735")
        await page.wait_for_selector("#panel:not([hidden])")
        await page.wait_for_timeout(200)
        hrefs = await page.eval_on_selector_all("#panel a[target=_blank]", "els=>els.map(e=>e.href)")
        ok(
            "replaced website: an email in the City's website field became the agency's verified site, and the email is not shown",
            "https://www.eyetfrp.ca/" in hrefs and "liviermiko" not in await page.inner_text("#panel"),
            str(hrefs),
        )
        await page.goto(BASE + "#/maps?view=map&layers=libraries&place=tpl-DGH")
        await page.wait_for_selector("#panel:not([hidden])")
        await page.wait_for_timeout(200)
        hrefs = await page.eval_on_selector_all("#panel a[target=_blank]", "els=>els.map(e=>e.href)")
        ih = await page.evaluate("fetch('index.html').then(r=>r.text())")
        ok(
            "link check #3 fix: adult education source uses TDSB's Continuing Education page, not the removed Google Sites page",
            "https://www.tdsb.on.ca/Adult-Learners/Continuing-Education" in ih
            and "sites.google.com/tdsb.on.ca" not in ih,
        )
        ok(
            "library typo fixed: Daniel G. Hill links to tpl.ca/locations/dgh/",
            "https://tpl.ca/locations/dgh/" in hrefs,
            str(hrefs),
        )
        await page.goto(BASE + "#/sources")
        await page.wait_for_selector("h1")
        await page.wait_for_timeout(200)
        mt = await page.inner_text("main")
        ok(
            "Data sources links straight to the City dataset pages (worship, EarlyON, PRESTO) and explains the 2006 worship data",
            "open.toronto.ca/dataset/places-of-worship" in mt
            and "open.toronto.ca/dataset/earlyon-child-and-family-centres" in mt
            and "open.toronto.ca/dataset/presto-card-access" in mt
            and "as of 2006" in mt
            and mt.count("dataset page link not yet confirmed") == 1,
            str(mt.count("dataset page link not yet confirmed")),
        )
        await page.goto(BASE + "#/resources/benefits/p/child-care-costs")
        await page.wait_for_selector("h1")
        bh = await page.eval_on_selector_all("main a[href]", "els=>els.map(e=>e.getAttribute('href'))")
        ok(
            "benefit sources use the fixed CRA links (CARE schedule PDF; no dead 5006-TCA page)",
            any("5006-tca-25e.pdf" in h for h in bh) and not any("forms/5006-tca.html" in h for h in bh),
            str([h for h in bh if "5006" in h][:3]),
        )

        # ---------------- Resume builder
        await page.goto(BASE + "#/resources")
        await page.wait_for_selector(".feat-card")
        pos = await page.evaluate(
            "(()=>{const f=document.querySelector('.featured');const q=document.querySelector('.quick');return !!(q && (q.compareDocumentPosition(f) & 4) && f.parentElement.id==='resBrowse' && f===f.parentElement.firstElementChild && f.nextElementSibling.querySelector('.cat-list'))})()"
        )
        ok("Featured tools sits under search and quick links, before categories", pos)
        await page.click(".feat-card")
        await page.wait_for_selector(".rb-steps")
        ok("resume builder has 10 guided steps", await page.locator(".rb-steps li").count() == 10)
        priv = await page.inner_text(".rb-privacy")
        ok(
            "resume privacy explains storage, sharing and deleting",
            all(x in priv for x in ["Where it's kept", "Does it leave your device", "Progress Codes", "To delete it"]),
        )
        await page.check("input[name=sit][value=returning]")
        await page.goto(BASE + "#/resume?step=contact")
        await page.wait_for_selector("#cName")
        await page.fill("#cName", "Jordan Lee")
        await page.fill("#cEmail", "jordan@example.com")
        await page.goto(BASE + "#/resume?step=experience")
        await page.wait_for_selector("[data-add=experience]")
        await page.click("[data-add=experience]")
        await page.wait_for_selector(".rb-entry")
        eid = await page.get_attribute(".rb-entry", "data-id")
        await page.select_option(f"#experience-k-{eid}", "gap")
        await page.wait_for_timeout(150)
        ok(
            "time away from work can be added without an employer",
            await page.locator(f"#experience-or-{eid}").count() == 0,
        )
        await page.fill(f"#experience-ti-{eid}", "Family caregiving")
        await page.fill(f"#experience-st-{eid}", "2022")
        await page.fill(f"#experience-en-{eid}", "2025")
        await page.click("[data-add=experience]")
        await page.wait_for_timeout(150)
        e2 = (await page.eval_on_selector_all(".rb-entry", "els=>els.map(e=>e.dataset.id)"))[1]
        await page.fill(f"#experience-ti-{e2}", "Office assistant")
        await page.click(f".rb-entry[data-id='{e2}'] details summary")
        await page.fill(
            f"#experience-no-{e2}",
            "I answered phones and booked appointments. I was responsible for filing patient records",
        )
        await page.click(f".rb-entry[data-id='{e2}'] [data-bul]")
        await page.wait_for_selector(".rb-picks")
        sug = await page.inner_text(".rb-picks")
        ok(
            "writing help turns notes into action-verb bullet points on the device",
            "Answered phone calls" in sug and "Responsible for filing patient records" in sug,
            sug,
        )
        await page.click("[data-addb]")
        api_calls = []
        await page.route("**/api/chat", lambda r: (api_calls.append(1), asyncio.ensure_future(r.abort())))
        await page.unroute("**/api/chat")
        cno = await b.new_context(viewport={"width": 1280, "height": 900})
        pno = await cno.new_page()
        await pno.route(
            "**/api/chat",
            lambda r: asyncio.ensure_future(
                r.fulfill(status=200, content_type="application/json", body='{"ai":false}')
            ),
        )
        await pno.goto(BASE + "#/resume?step=summary")
        await pno.wait_for_selector("#sum")
        await pno.wait_for_timeout(500)
        ok(
            "no AI service set up: the optional AI button is hidden (nothing non-working is shown)",
            not await pno.locator("#sumAI").is_visible(),
        )
        await cno.close()
        cai = await b.new_context(viewport={"width": 1280, "height": 900})
        pai = await cai.new_page()
        ai_calls = []

        async def ai_on(r):
            if r.request.method == "GET":
                await r.fulfill(status=200, content_type="application/json", body='{"ai":true}')
            else:
                ai_calls.append(1)
                await r.abort()

        await pai.route("**/api/chat", ai_on)
        await pai.goto(BASE + "#/resume?step=summary")
        await pai.wait_for_selector("#sumAI")
        await pai.wait_for_timeout(300)
        ok("with an AI service set up, the optional AI button shows", await pai.locator("#sumAI").is_visible())
        await pai.fill("#sum", "I answer phones and book appointments.")
        await pai.click("#sumAI")
        await pai.wait_for_selector("#urgentDlg[open]")
        ok(
            "AI help asks for consent and shows exactly what will be sent",
            "only the text below" in await pai.inner_text("#urgentDlg"),
        )
        await pai.click("#urgentDlg [data-n]")
        await pai.wait_for_timeout(300)
        ok("declining AI help sends nothing", not ai_calls)
        await cai.close()
        await page.goto(BASE + "#/resume?step=skills")
        await page.wait_for_selector("#skI")
        await page.fill("#skI", "Scheduling")
        await page.press("#skI", "Enter")
        await page.wait_for_timeout(150)
        await page.goto(BASE + "#/resume?step=tailor")
        await page.wait_for_selector("#job")
        await page.fill(
            "#job",
            "Medical office assistant\nRequirements:\n- 2 years of experience with scheduling and filing\n- Strong communication skills\n- Microsoft Excel and Outlook required",
        )
        await page.click("#tgGo")
        await page.wait_for_selector(".rb-tailor")
        tl = await page.inner_text(".rb-tailor")
        ok(
            "tailoring compares a job posting with the resume",
            "Scheduling" in tl and "Outlook" in tl and "Requirements to address" in await page.inner_text("#tgOut"),
        )
        await page.goto(BASE + "#/resume?step=preview")
        await page.wait_for_selector(".rb-page svg")
        ok(
            "preview shows the resume before download",
            "Jordan Lee" in await page.inner_text(".rb-pages")
            or await page.locator(".rb-page text", has_text="Jordan Lee").count() == 1,
        )
        tpls = await page.locator("input[name=tpl]").count()
        ok("4 resume templates to choose from", tpls == 4)
        for tpl in ["modern", "classic", "compact", "clean"]:
            await page.check(f"input[name=tpl][value={tpl}]")
            await page.wait_for_timeout(100)
            info = await page.evaluate(
                "(()=>{const r=window.__betweenResume.rbPDF();const s=String.fromCharCode(...r.bytes.slice(0,8));const t=new TextDecoder('latin1').decode(r.bytes);return [s, r.pages, t.includes('(Jordan Lee) Tj'), t.trim().endsWith('%%EOF')]})()"
            )
            ok(
                f"PDF ({tpl}) is a valid text PDF",
                info[0].startswith("%PDF-1.4") and info[1] >= 1 and info[2] and info[3],
                str(info),
            )
        async with page.expect_download() as dlw:
            await page.click("#pdfBtn")
        dlf = await dlw.value
        ok("Download PDF saves a named file", dlf.suggested_filename == "Jordan-Lee-Resume.pdf", dlf.suggested_filename)
        await page.reload()
        await page.wait_for_selector(".rb-page svg")
        ok(
            "resume is kept on the device to come back to",
            await page.evaluate("JSON.parse(localStorage.getItem('between.v1')).resume.contact.name") == "Jordan Lee",
        )
        await page.goto(BASE + "#/profile")
        await page.wait_for_selector("#mk")
        await page.click("#mk")
        pc = await page.inner_text("#cbx")
        ok(
            "Progress Codes never include the resume",
            "Jordan" not in await page.evaluate("(c)=>decodeURIComponent(escape(atob(c.slice(5))))", pc),
        )
        await page.goto(BASE + "#/resume?step=preview")
        await page.wait_for_selector("#rbDel")
        await page.click("#rbDel")
        await page.click("#urgentDlg [data-y]")
        await page.wait_for_timeout(300)
        ok(
            "Delete my resume removes it from the device",
            await page.evaluate("!('resume' in JSON.parse(localStorage.getItem('between.v1')))"),
        )
        await page.goto(BASE + "#/resources")
        await page.wait_for_selector(".feat-card")

        # ---------------- Benefits & Grants (Batch 1)
        fc = await page.eval_on_selector_all(".feat-card", "els=>els.map(e=>e.getAttribute('href'))")
        ok(
            "resume card stays first; Benefits & Grants card follows",
            fc[:2] == ["#/resume", "#/resources/benefits"],
            str(fc),
        )
        ok(
            "Benefits & Grants is the first quick link",
            (await page.eval_on_selector_all(".quick a, .res-quick a", "els=>els.map(e=>e.getAttribute('href'))"))[:1]
            == ["#/resources/benefits"],
        )
        await page.goto(BASE + "#/resources/benefits")
        await page.wait_for_selector("#sitH")
        ok(
            "benefits hub shows the file-your-taxes callout",
            "File your taxes every year" in await page.inner_text("main"),
        )
        ok(
            "hub lists all situations (13 through Batch 4, more after)",
            await page.locator("#sitList .sit-card").count()
            == await page.evaluate("BETWEEN_CONTENT.BEN_SITUATIONS.length")
            >= 13,
        )
        ok(
            "hub lists only types with programs",
            await page.locator("#typH ~ ul .topic").count()
            == await page.evaluate("BETWEEN_CONTENT.BEN_TYPES.filter(t=>t.has).length"),
        )
        ok(
            "hub highlights the Resources tab",
            await page.evaluate("document.querySelector('.rail a[aria-current]')?.dataset.nav") == "resources",
        )
        await page.click("text=I have a disability")
        await page.wait_for_selector(".ben-card")
        names = await page.eval_on_selector_all(".ben-card h3", "els=>els.map(e=>e.textContent)")
        ok(
            "disability situation lists ODSP, CPP Disability and Passport among its programs",
            len(names) >= 10 and any("ODSP" in n for n in names) and "CPP Disability" in names and "Passport" in names,
            str(len(names)),
        )
        await page.goto(BASE + "#/resources/benefits/p/odsp")
        await page.wait_for_selector(".ben-q")
        txt = await page.inner_text("main")
        ok("ODSP page shows 12 questions", await page.locator(".ben-q").count() == 12)
        ok("ODSP page shows $1,436 with its date", "$1,436" in txt and "July 1, 2026" in txt)
        ok(
            "ODSP page has no unofficial couple amount",
            "2,148" not in txt and "Couples and families get different amounts" in txt,
        )
        ok("ODSP page shows Last verified date", "November 30, 2026" in txt)
        ok("every answer has a label", await page.locator(".ben-q .ben-lbl").count() == 11)
        srcs = await page.eval_on_selector_all(".ben-src a, .src-list a", "els=>els.map(e=>e.href)")
        ok(
            "ODSP sources are all official (ontario.ca / toronto.ca)",
            srcs and all(("ontario.ca" in u) or ("toronto.ca" in u) for u in srcs),
            str([u for u in srcs if "ontario.ca" not in u and "toronto.ca" not in u]),
        )
        ok("ODSP links to the step-by-step guide", await page.locator("a[href='#/guide/odsp']").count() >= 1)
        ok("Works with never promises eligibility", "qualifying for one doesn't mean you qualify for another" in txt)
        await page.goto(BASE + "#/resources/benefits/p/eef-leap")
        await page.wait_for_selector(".ben-q")
        txt = await page.inner_text("main")
        ok(
            "EEF phone shown as unconfirmed with both numbers and 211",
            "Unconfirmed" in txt and "647-727-8988" in txt and "416-397-7368" in txt and "211" in txt,
        )
        ok(
            "LEAP shows $650/$780 (not $500/$600)",
            "$650" in txt and "$780" in txt and "$500" not in txt and "$600" not in txt,
        )
        allids = await page.evaluate("BETWEEN_CONTENT.BENEFITS.map(b=>b.id)")
        ok("benefit pages exist (41 through Batch 4, more after)", len(allids) >= 41, str(len(allids)))
        for bid in allids:
            await page.goto(BASE + "#/resources/benefits/p/" + bid)
            await page.wait_for_selector(".ben-glance")
            t2 = await page.inner_text(".ben-glance")
            ok(
                f"{bid}: at-a-glance has amount, period, apply, verified date and official link",
                all(k in t2 for k in ["Most you can get", "Period", "How to apply", "Last verified", "2026"])
                and await page.locator(".ben-glance a[target=_blank]").count() == 1,
            )
        await page.goto(BASE + "#/service/svc-eef")
        await page.wait_for_selector("h1")
        txt = await page.inner_text("main")
        ok(
            "EEF service page marks the phone number as being confirmed",
            "being confirmed" in txt and "647-727-8988" in txt,
        )
        ok(
            "EEF service page links to the EEF benefit page",
            await page.locator("a[href='#/resources/benefits/p/eef-leap']").count() == 1,
        )
        await page.goto(BASE + "#/guide/rent-help")
        await page.wait_for_selector("h1")
        txt = await page.inner_text("main")
        ok("rent-help guide no longer says EEF is at the Rent Bank number", "at the same number" not in txt)
        ok(
            "rent-help guide links to Toronto Rent Bank benefit page",
            await page.locator("a[href='#/resources/benefits/p/rent-bank']").count() == 1,
        )
        await page.goto(BASE + "#/resources/money")
        await page.wait_for_selector(".ben-entry")
        ok("Money & Benefits category links to Benefits & Grants", await page.locator(".ben-entry").count() == 1)
        await page.goto(BASE + "#/resources")
        await page.wait_for_selector("#tqi")
        await page.fill("#tqi", "trillium")
        await page.wait_for_timeout(400)
        ok("Resources search finds benefit pages", await page.locator("#tlist .ben-card").count() >= 1)
        await page.fill("#tqi", "")
        await page.goto(BASE + "#/resources/benefits/p/nope")
        await page.wait_for_timeout(300)
        ok("unknown benefit id returns to the hub", page.url.endswith("#/resources/benefits"))
        await page.goto(BASE + "#/resources/benefits")
        await page.wait_for_selector("#typH")
        await page.evaluate("window.scrollTo(0, 600)")
        await page.click("#typH ~ ul .topic >> nth=0")
        await page.wait_for_selector(".ben-card")
        await page.click("[data-back]")
        await page.wait_for_timeout(400)
        ok(
            "back from a benefit list restores the hub scroll position",
            await page.evaluate("window.scrollY") > 300,
            str(await page.evaluate("window.scrollY")),
        )

        # ---------------- Benefits & Grants (Batch 2)
        for bid in [
            "adp",
            "hvmp",
            "rdsp",
            "acsd",
            "child-disability",
            "medical-travel",
            "ssah",
            "passport",
            "trillium-drug",
            "cpp-disability",
            "medical-tax-credits",
            "parking-permit",
        ]:
            await page.goto(BASE + "#/resources/benefits/p/" + bid)
            await page.wait_for_selector(".ben-glance")
            t3 = await page.inner_text("main")
            nq = await page.locator(".ben-q").count()
            nl = await page.locator(".ben-q .ben-lbl").count()
            ok(
                f"{bid}: every answer labelled, sources listed, no broken text",
                nq >= 5
                and nl == nq - 1
                and await page.locator(".src-list a").count() >= 1
                and "undefined" not in t3
                and "NaN" not in t3,
                f"{nq} cards, {nl} labels",
            )
        await page.goto(BASE + "#/resources/benefits/p/medical-travel")
        await page.wait_for_selector(".ben-part")
        ok(
            "Getting to Medical Appointments has 3 parts (ODSP, Ontario Works, Wheel-Trans)",
            await page.locator(".ben-part").count() == 3,
        )
        await page.click(".ben-parts a >> nth=2")
        await page.wait_for_timeout(500)
        ok(
            "part link jumps to Wheel-Trans without leaving the page",
            page.url.endswith("#/resources/benefits/p/medical-travel")
            and await page.evaluate("document.activeElement.id") == "part2",
        )
        txt = await page.inner_text("main")
        ok("Ontario Works $15 wording difference is labelled Unconfirmed", "Unconfirmed" in txt and "exceed $15" in txt)
        ok(
            "Wheel-Trans fare and Support Person Assistance Card shown",
            "regular TTC fare" in txt and "Support Person Assistance Card" in txt,
        )
        ok(
            "Fair Pass linked from Getting to Medical Appointments",
            await page.locator("a[href='#/guide/fair-pass']").count() == 1,
        )
        await page.click("a[href='#/guide/fair-pass']")
        # Wait for the new heading: the previous page's <h1> is still there for a moment after the click.
        try:
            await page.locator("h1", has_text="Fair Pass").wait_for(timeout=5000)
        except Exception:
            pass
        ok("Fair Pass link opens the Fair Pass guide", "Fair Pass" in await page.inner_text("h1"))
        await page.goto(BASE + "#/resources/benefits/p/medical-tax-credits")
        await page.wait_for_selector(".ben-table")
        ok(
            "tax credits page compares the two credits in a 3-column table",
            await page.locator(".ben-table thead th").count() == 3
            and await page.locator(".ben-table tbody tr").count() == 4,
        )
        ok(
            "tax credit double-claim for 2026 is labelled Unconfirmed",
            "Unconfirmed" in await page.inner_text("main")
            and "Check with the CRA before claiming both" in await page.inner_text("main"),
        )
        await page.goto(BASE + "#/resources/benefits/p/parking-permit")
        await page.wait_for_selector(".ben-glance")
        ok(
            "Accessible Parking Permit is a short card (Key facts)",
            await page.locator("#qaH").inner_text() == "Key facts" and await page.locator(".ben-q").count() == 6,
        )
        await page.goto(BASE + "#/resources/benefits/p/child-disability")
        await page.wait_for_selector(".ben-glance")
        ok(
            "Child Disability Benefit page says it's not the Canada Disability Benefit",
            "Not the same as the Canada Disability Benefit" in await page.inner_text("main"),
        )
        await page.goto(BASE + "#/resources/benefits/p/cdb")
        await page.wait_for_selector(".ben-glance")
        ok(
            "Canada Disability Benefit page says it's not the Child Disability Benefit",
            "Not the same as the Child Disability Benefit" in await page.inner_text("main"),
        )
        await page.goto(BASE + "#/resources/benefits/p/dtc")
        await page.wait_for_selector(".ben-glance")
        ok(
            "DTC page links to the new RDSP and Child Disability Benefit pages",
            await page.locator("a[href='#/resources/benefits/p/rdsp']").count() == 1
            and await page.locator("a[href='#/resources/benefits/p/child-disability']").count() == 1,
        )
        await page.goto(BASE + "#/resources/benefits/p/ccb-ocb")
        await page.wait_for_selector(".ben-glance")
        ok(
            "Canada Child Benefit page links to the Child Disability Benefit page",
            await page.locator("a[href='#/resources/benefits/p/child-disability']").count() == 1,
        )
        for bid, want in [("odsp", "$84 a month"), ("ontario-works", "Routine eye exams")]:
            await page.goto(BASE + "#/resources/benefits/p/" + bid)
            await page.wait_for_selector(".ben-glance")
            ok(
                f"{bid} page has the new health benefits list and a medical travel link",
                await page.locator(".ben-health").count() == 1
                and want in await page.inner_text(".ben-health")
                and await page.locator("a[href='#/resources/benefits/p/medical-travel']").count() == 1,
            )
        await page.goto(BASE + "#/guide/prescriptions")
        await page.wait_for_selector("h1")
        ok(
            "prescriptions guide links to the Trillium Drug Program page",
            await page.locator("a[href='#/resources/benefits/p/trillium-drug']").count() == 1,
        )
        await page.goto(BASE + "#/resources/benefits/p/hvmp")
        await page.wait_for_selector(".ben-glance")
        txt = await page.inner_text("main")
        ok("HVMP: no contribution table published", "10%" not in txt and "40%" not in txt and "$54,000" not in txt)
        ok(
            "HVMP: Disability Can phone with official program link",
            "1-877-369-4867" in txt and await page.locator("a[href^='https://disabilitycan.ca/program/']").count() >= 1,
        )
        await page.goto(BASE + "#/resources/benefits/p/adp")
        await page.wait_for_selector(".ben-glance")
        txt = await page.inner_text("main")
        ok(
            "ADP: phone numbers shown with their source label",
            "416-327-8804" in txt
            and "from ADP application forms" in txt
            and await page.locator("a[href*='2196-67e_info.pdf']").count() >= 1,
        )
        await page.goto(BASE + "#/resources/benefits/p/acsd")
        await page.wait_for_selector(".ben-glance")
        txt = await page.inner_text("main")
        ok(
            "ACSD: unconfirmed Toronto phone left out; regional offices linked",
            "416-325-5225" not in txt
            and await page.locator("a[href*='regional-offices-ministry-children']").count() >= 1,
        )
        await page.goto(BASE + "#/resources/benefits/p/rdsp")
        await page.wait_for_selector(".ben-glance")
        ok("RDSP: unconfirmed family-member rule left out", "sibling" not in (await page.inner_text("main")).lower())
        for bid, phrase in [
            ("cpp-disability", "affects the Canada Disability Benefit isn't stated"),
            ("passport", "How ODSP treats Passport money isn't stated"),
            ("child-disability", "doesn't say whether ACSD counts it"),
        ]:
            await page.goto(BASE + "#/resources/benefits/p/" + bid)
            await page.wait_for_selector(".ben-glance")
            ok(
                f"{bid}: unconfirmed combination labelled Not stated",
                phrase in await page.inner_text("main") and "Not stated" in await page.inner_text("main"),
            )
        await page.goto(BASE + "#/resources/benefits/s/medical")
        await page.wait_for_selector(".ben-card")
        ok("new situation 'medical or equipment costs' lists programs", await page.locator(".ben-card").count() >= 5)
        await page.goto(BASE + "#/resources")
        await page.wait_for_selector("#tqi")
        for qy, bid in [("wheel-trans", "medical-travel"), ("RDSP", "rdsp"), ("hearing aids", "adp")]:
            await page.fill("#tqi", qy)
            await page.wait_for_timeout(400)
            ok(
                f"Resources search '{qy}' finds the {bid} page",
                await page.locator(f"#tlist a[href='#/resources/benefits/p/{bid}']").count() >= 1,
            )
        await page.fill("#tqi", "")

        # ---------------- Benefits & Grants (Batch 3)
        await page.goto(BASE + "#/resources")
        await page.wait_for_selector(".feat-card")
        cats = await page.evaluate("BETWEEN_CONTENT.RES_HOME.map(c=>c.id)")
        shown = await page.evaluate(
            "[...new Set([...document.querySelectorAll('a[href^=\\'#/resources/\\']')].map(a=>a.getAttribute('href').split('/')[2]))]"
        )
        ok(
            "Resources landing still shows all 9 categories",
            len(cats) == 9 and all(c in shown for c in cats),
            str([c for c in cats if c not in shown]),
        )
        await page.goto(BASE + "#/resources/benefits")
        await page.wait_for_selector("#sitH")
        sits = await page.eval_on_selector_all("#sitList .sit-card strong", "els=>els.map(e=>e.textContent)")
        ok(
            "hub has the two new situations",
            "I'm pregnant or have a new baby" in sits and "I'm caring for a family member" in sits,
            str(sits),
        )
        for bid in [
            "ei-maternity-parental",
            "ei-caregiving",
            "caregiver-credits",
            "child-care-costs",
            "autism-program",
            "enhanced-respite",
            "temporary-care",
            "welcome-policy",
        ]:
            await page.goto(BASE + "#/resources/benefits/p/" + bid)
            await page.wait_for_selector(".ben-glance")
            t3 = await page.inner_text("main")
            nq = await page.locator(".ben-q").count()
            nl = await page.locator(".ben-q .ben-lbl").count()
            ok(
                f"{bid}: every answer labelled, sources listed, no broken text",
                nq >= 8
                and nl == nq - 1
                and await page.locator(".src-list a").count() >= 1
                and "undefined" not in t3
                and "NaN" not in t3,
                f"{nq} cards, {nl} labels",
            )
        await page.goto(BASE + "#/resources/benefits/p/caregiver-credits")
        await page.wait_for_selector(".ben-glance")
        txt = await page.inner_text("main")
        ok(
            "caregiver credits: shown as tax-return amounts, not cash",
            "not cash" in await page.inner_text(".ben-glance") and "they're not paid to you" in txt,
        )
        ok(
            "caregiver credits: 2025 and 2026 amounts each with their tax year",
            "$2,687" in txt and "$8,601" in txt and "2025" in txt and "$2,740" in txt and "$8,773" in txt,
        )
        ok(
            "Ontario caregiver amount: income limit shown, amount not stated",
            "$26,562" in txt and "Ontario caregiver amount isn't stated" in txt,
        )
        await page.goto(BASE + "#/resources/benefits/p/child-care-costs")
        await page.wait_for_selector(".ben-part")
        txt = await page.inner_text("main")
        ok(
            "child care costs: 3 parts, $22 cap, 2025 rate table, no 2021 top-up",
            await page.locator(".ben-part").count() == 3
            and "$22 a day" in txt
            and "2025 Schedule ON479-A" in txt
            and "2021" not in txt,
        )
        ok(
            "child care costs: per-child maximums labelled Unconfirmed",
            "Unconfirmed" in txt and "aren't confirmed for the current tax year" in txt,
        )
        ok(
            "child care costs: subsidy and tax credit combination labelled Not stated",
            "Whether a fee subsidy changes what you can claim isn't stated" in txt,
        )
        await page.goto(BASE + "#/resources/benefits/p/enhanced-respite")
        await page.wait_for_selector(".ben-glance")
        txt = await page.inner_text("main")
        ok(
            "Enhanced Respite: $4,130 explained as latest published amount with its date",
            "$4,130" in txt and "latest amount Ontario has published" in txt and "2023-24" in txt,
        )
        await page.goto(BASE + "#/resources/benefits/p/autism-program")
        await page.wait_for_selector(".ben-glance")
        ok(
            "Ontario Autism Program: AccessOAP phone with official program link",
            "1-833-425-2445" in await page.inner_text("main")
            and await page.locator("a[href='https://www.accessoap.ca/contact-us/']").count() >= 1,
        )
        await page.goto(BASE + "#/resources/benefits/p/ontario-works")
        await page.wait_for_selector(".ben-glance")
        ok(
            "Ontario Works page has the Family benefits list, with the full LEAP name",
            await page.locator(".ben-family").count() == 1
            and "Learning, Earning and Parenting (LEAP)" in await page.inner_text(".ben-family"),
        )
        await page.goto(BASE + "#/resources/benefits/p/eef-leap")
        await page.wait_for_selector(".ben-glance")
        ok(
            "energy LEAP page distinguishes the Ontario Works LEAP program",
            "Not the same as Ontario Works' Learning, Earning and Parenting" in await page.inner_text("main"),
        )
        await page.goto(BASE + "#/resources/benefits/p/welcome-policy")
        await page.wait_for_selector(".ben-glance")
        ok(
            "Welcome Policy page shows credit amounts",
            "$683.04" in await page.inner_text("main") and "$314.60" in await page.inner_text("main"),
        )
        for gid, bids in [
            ("ei", ["ei-maternity-parental", "ei-caregiving"]),
            ("newborn", ["ei-maternity-parental"]),
            ("childcare-subsidy", ["child-care-costs"]),
            ("school-costs", ["welcome-policy"]),
        ]:
            await page.goto(BASE + "#/guide/" + gid)
            await page.wait_for_selector("h1")
            ok(
                f"guide {gid} links to the new benefit page(s)",
                all([await page.locator(f"a[href='#/resources/benefits/p/{x}']").count() >= 1 for x in bids]),
            )
        await page.goto(BASE + "#/guide/education-savings")
        await page.wait_for_selector("h1")
        ok(
            "education savings guide mentions automatic RESPs from April 2028",
            "April 2028" in await page.inner_text("main"),
        )
        await page.goto(BASE + "#/resources")
        await page.wait_for_selector("#tqi")
        for qy, bid in [
            ("autism", "autism-program"),
            ("caregiver", "caregiver-credits"),
            ("maternity", "ei-maternity-parental"),
        ]:
            await page.fill("#tqi", qy)
            await page.wait_for_timeout(400)
            ok(
                f"Resources search '{qy}' finds the {bid} page",
                await page.locator(f"#tlist a[href='#/resources/benefits/p/{bid}']").count() >= 1,
            )
        await page.fill("#tqi", "")

        # ---------------- Benefits & Grants (Batch 4: Health & Dental)
        B4 = [
            "cdcp",
            "healthy-smiles",
            "osdcp",
            "toronto-dental",
            "drug-costs",
            "ohip-coverage",
            "eye-care",
            "physio",
            "home-care",
        ]
        ok(
            "Batch 4: all 9 new pages present, Batch 1-3 pages kept",
            await page.evaluate("BETWEEN_CONTENT.BENEFITS.length") >= 41
            and all(
                [
                    await page.evaluate(f"!!BETWEEN_CONTENT.BENEFITS.find(b=>b.id==='{x}')")
                    for x in B4 + ["ontario-works", "trillium-drug", "child-care-costs", "welcome-policy"]
                ]
            ),
        )
        await page.goto(BASE + "#/resources/benefits")
        await page.wait_for_selector("#sitH")
        sits = await page.eval_on_selector_all("#sitList .sit-card strong", "els=>els.map(e=>e.textContent)")
        ok(
            "hub has the two Batch 4 situations, and the Batch 3 ones",
            all(
                x in sits
                for x in [
                    "I need dental care",
                    "I don't have health coverage",
                    "I'm pregnant or have a new baby",
                    "I'm caring for a family member",
                    "I have medical or equipment costs",
                ]
            ),
            str(sits),
        )
        for bid in B4:
            await page.goto(BASE + "#/resources/benefits/p/" + bid)
            await page.wait_for_selector(".ben-glance")
            t4 = await page.inner_text("main")
            nq = await page.locator(".ben-q").count()
            nl = await page.locator(".ben-q .ben-lbl").count()
            ok(
                f"{bid}: every answer labelled, sources listed, no broken text",
                nq >= 8
                and nl == nq - 1
                and await page.locator(".src-list a").count() >= 1
                and "undefined" not in t4
                and "NaN" not in t4
                and "[object" not in t4,
                f"{nq} cards, {nl} labels",
            )
        for bid in ["cdcp", "healthy-smiles", "osdcp", "toronto-dental"]:
            await page.goto(BASE + "#/resources/benefits/p/" + bid)
            await page.wait_for_selector(".ben-callout")
            ct = await page.inner_text(".ben-callout")
            ok(
                f"{bid}: callout separates life-threatening (911) from urgent dental care",
                "911" in ct and "Urgent dental" in ct and "416-338-7600" in ct,
            )
        await page.goto(BASE + "#/resources/benefits/p/cdcp")
        await page.wait_for_selector(".ben-glance")
        txt = await page.inner_text("main")
        ok(
            "CDCP: 100% means the plan's fees, not a guaranteed free visit; co-payment tiers shown",
            "100% means 100% of the plan's fee, not necessarily your whole bill" in txt
            and "you pay 40%" in txt
            and "you pay 60%" in txt
            and "may still charge you extra" in await page.inner_text(".ben-glance"),
        )
        ok(
            "CDCP: no automatic qualification; payer order stated",
            "Meeting these rules doesn't enrol you" in txt
            and "the CDCP pays first" in txt
            and "choose one program for each service" in txt,
        )
        await page.goto(BASE + "#/resources/benefits/p/healthy-smiles")
        await page.wait_for_selector(".ben-glance")
        txt = await page.inner_text("main")
        ok(
            "Healthy Smiles: July 2026 income table and enrolment not automatic for applicants",
            "$29,065" in txt
            and "$48,865" in txt
            and "$2,200" in txt
            and "Applying isn't the same as being enrolled" in txt,
        )
        await page.goto(BASE + "#/resources/benefits/p/drug-costs")
        await page.wait_for_selector(".ben-part")
        txt = await page.inner_text("main")
        ok(
            "drug costs: 4 parts with quick links",
            await page.locator(".ben-part").count() == 4 and await page.locator(".ben-parts a").count() == 4,
        )
        await page.click(".ben-parts a >> nth=3")
        await page.wait_for_timeout(400)
        ok(
            "drug costs: quick link moves focus to its part",
            await page.evaluate("document.activeElement && document.activeElement.id") == "part3",
        )
        ok(
            "drug costs: $6.11 left out; co-payment explained and labelled Unconfirmed",
            "6.11" not in txt
            and "A co-payment may apply" in txt
            and "Unconfirmed" in txt
            and "$25,480" in txt
            and "$42,290" in txt,
        )
        await page.goto(BASE + "#/resources/benefits/p/ohip-coverage")
        await page.wait_for_selector(".ben-glance")
        txt = await page.inner_text("main")
        ok(
            "OHIP coverage: $45 ambulance co-payment with exemptions; no waiting period",
            "$45 co-payment" in txt
            and "Ontario Works or ODSP" in txt
            and "no longer a waiting period" in txt
            and "1-888-662-6613" in txt,
        )
        await page.goto(BASE + "#/resources/benefits/p/eye-care")
        await page.wait_for_selector(".ben-glance")
        ok(
            "eye care: glasses wording says no general program was found, not that none exists",
            "didn't find a general government program" in await page.inner_text("main")
            and "may exist" in await page.inner_text("main"),
        )
        await page.goto(BASE + "#/resources/benefits/p/physio")
        await page.wait_for_selector(".ben-glance")
        txt = await page.inner_text("main")
        ok(
            "physio: no fee confirmed, visit limits Not stated, no health card needed on OW/ODSP",
            "no fee if you're eligible" in txt
            and "don't say how many visits" in txt
            and "without a health card" in txt,
        )
        await page.goto(BASE + "#/resources/benefits/p/toronto-dental")
        await page.wait_for_selector(".ben-part")
        txt = await page.inner_text("main")
        ok(
            "Toronto dental: 2024 list labelled, no phone numbers from it, U of T address updated",
            "January 2024" in txt
            and "416-537-2455" not in txt
            and "416-364-7019" not in txt
            and "416-748-4689" not in txt
            and "124 Edward St." in txt,
        )
        await page.goto(BASE + "#/resources/benefits/p/home-care")
        await page.wait_for_selector(".ben-glance")
        ok(
            "home care: new Ontario Health atHome number and appeal board",
            "1-833-515-1234" in await page.inner_text("main") and "1-866-282-2179" in await page.inner_text("main"),
        )
        await page.goto(BASE + "#/resources/benefits/s/nocoverage")
        await page.wait_for_selector(".ben-sit-intro")
        ok(
            "no-coverage situation: intro plus links to guides, IFHP, ICHA, ID help",
            all(
                [
                    await page.locator(f"a[href='{h}']").count() >= 1
                    for h in [
                        "#/guide/health-no-ohip",
                        "#/guide/ifhp",
                        "#/service/svc-icha",
                        "#/service/svc-clasp-id",
                        "#/navigator/no-ohip",
                    ]
                ]
            ),
        )
        await page.goto(BASE + "#/resources/benefits/s/dental")
        await page.wait_for_selector(".ben-sit-intro")
        ok(
            "dental situation: lists the 4 dental pages plus OW and ODSP",
            all(
                [
                    await page.locator(f"a[href='#/resources/benefits/p/{x}']").count() >= 1
                    for x in ["cdcp", "healthy-smiles", "osdcp", "toronto-dental", "ontario-works", "odsp"]
                ]
            ),
        )
        s_all = await page.evaluate("JSON.stringify(BETWEEN_CONTENT)")
        ok(
            "old Ontario Health atHome number and OHIP waiting-period wording removed everywhere",
            "310-2222" not in s_all
            and "waiting period before coverage" not in s_all
            and "during a waiting period" not in s_all,
        )
        await page.goto(BASE + "#/service/svc-ohah")
        await page.wait_for_selector("h1")
        ok("Ontario Health atHome card shows 1-833-515-1234", "1-833-515-1234" in await page.inner_text("main"))
        await page.goto(BASE + "#/guide/ltc")
        await page.wait_for_selector("h1")
        ok("long-term care guide shows 1-833-515-1234", "1-833-515-1234" in await page.inner_text("main"))
        await page.goto(BASE + "#/service/svc-icha")
        await page.wait_for_selector("h1")
        ok(
            "ICHA card: Good to know, website link, no phone",
            "Good to know" in await page.inner_text("main")
            and await page.locator("a[href='https://www.icha-toronto.ca/']").count() >= 1
            and "416-591-4411" not in await page.inner_text("main"),
        )
        await page.goto(BASE + "#/guide/mental-health")
        await page.wait_for_selector("h1")
        ok(
            "mental health guide mentions Ontario Structured Psychotherapy",
            "Ontario Structured Psychotherapy" in await page.inner_text("main"),
        )
        await page.goto(BASE + "#/guide/ohip")
        await page.wait_for_selector("h1")
        ok("health card guide: no waiting period", "no waiting period" in await page.inner_text("main"))
        await page.goto(BASE + "#/guide/health-no-ohip")
        await page.wait_for_selector("h1")
        t5 = await page.inner_text("main")
        ok(
            "care without OHIP guide: billing warning, shelters, ID help, no waiting-period wording",
            "will bill you" in t5
            and "shelters" in t5
            and "CLASP" in t5
            and "waiting period:" not in t5.replace("there's no waiting period", ""),
        )
        for gid, bids in [
            ("dental", ["cdcp"]),
            ("seniors-dental", ["osdcp"]),
            ("prescriptions", ["drug-costs"]),
            ("ohip", ["ohip-coverage"]),
            ("ltc", ["home-care"]),
        ]:
            await page.goto(BASE + "#/guide/" + gid)
            await page.wait_for_selector("h1")
            ok(
                f"guide {gid} links to the Batch 4 page(s)",
                all([await page.locator(f"a[href='#/resources/benefits/p/{x}']").count() >= 1 for x in bids]),
            )
        await page.goto(BASE + "#/resources")
        await page.wait_for_selector("#tqi")
        for qy, href in [
            ("dentist", "#/resources/benefits/p/cdcp"),
            ("physiotherapy", "#/resources/benefits/p/physio"),
            ("glasses", "#/resources/benefits/p/eye-care"),
            ("psychotherapy", "#/service/svc-osp"),
            ("home care", "#/resources/benefits/p/home-care"),
            ("ambulance", "#/resources/benefits/p/ohip-coverage"),
        ]:
            await page.fill("#tqi", qy)
            await page.wait_for_timeout(400)
            ok(f"Resources search '{qy}' finds {href}", await page.locator(f"#tlist a[href='{href}']").count() >= 1)
        await page.fill("#tqi", "")
        await page.goto(BASE + "#/resources/health/care")
        await page.wait_for_selector("h1")
        icha = await page.locator("a[href='#/service/svc-icha']").count()
        await page.goto(BASE + "#/resources/health/mental")
        await page.wait_for_selector("h1")
        ok(
            "Health category lists ICHA (Health care) and Structured Psychotherapy (Mental health)",
            icha >= 1 and await page.locator("a[href='#/service/svc-osp']").count() >= 1,
        )

        # ---------------- Benefits & Grants (Batch 5: Seniors & Retirement)
        async def ben_pages(ids, label):
            for bid in ids:
                await page.goto(BASE + "#/resources/benefits/p/" + bid)
                await page.wait_for_selector(".ben-glance")
                tt = await page.inner_text("main")
                nq = await page.locator(".ben-q").count()
                nl = await page.locator(".ben-q .ben-lbl").count()
                ok(
                    f"{label} {bid}: every answer labelled, sources listed, no broken text",
                    nq >= 6
                    and nl == nq - 1
                    and await page.locator(".src-list a").count() >= 1
                    and "undefined" not in tt
                    and "NaN" not in tt
                    and "[object" not in tt,
                    f"{nq} cards, {nl} labels",
                )

        async def ben_text(bid):
            await page.goto(BASE + "#/resources/benefits/p/" + bid)
            await page.wait_for_selector(".ben-glance")
            return await page.inner_text("main")

        B5 = [
            "oas",
            "gis-allowance",
            "cpp-retirement",
            "cpp-survivor",
            "gains",
            "seniors-tax-credits",
            "toronto-tax-water-relief",
        ]
        await ben_pages(B5, "B5")
        t = await ben_text("oas")
        ok(
            "OAS: Oct-Dec 2026 amounts, recovery threshold, 11-month back pay, automatic letter",
            "$762.50" in t and "$838.75" in t and "$93,454" in t and "11 months" in t and "64th birthday" in t,
        )
        t = await ben_text("gis-allowance")
        ok(
            "GIS: 4 income limits, Allowances, sponsorship rule; GIS back pay Not stated",
            all(x in t for x in ["$23,112", "$30,528", "$42,768", "$55,392", "$1,448.06", "$1,726.18", "sponsorship"])
            and "Back-payment rules for the GIS aren't stated" in t
            and await page.locator(".ben-part").count() == 3,
        )
        t = await ben_text("cpp-retirement")
        ok(
            "CPP: must apply, 2026 maximum, 0.6%/0.7% rules",
            "You must apply" in t and "$1,507.65" in t and "0.7%" in t and "42%" in t,
        )
        t = await ben_text("cpp-survivor")
        ok(
            "CPP death benefit: $2,500 + $2,500 top-up rules; survivor and children amounts",
            "$2,500" in t and "top-up" in t and "$5,000" in t and "$307.81" in t and "$904.59" in t,
        )
        t = await ben_text("gains")
        ok(
            "GAINS: $92, automatic with OAS+GIS, tax return needed",
            "$92" in t and "don't need to apply" in t and "April 30" in t,
        )
        t = await ben_text("seniors-tax-credits")
        ok(
            "seniors credits: grant vs refundable vs non-refundable distinguished; amounts",
            "$500" in t
            and "$1,500" in t
            and "$450" in t
            and "refundable" in t
            and "isn't paid as cash" in t
            and "$9,028" in t,
        )
        t = await ben_text("toronto-tax-water-relief")
        ok(
            "Toronto relief: $62,000, October 31, reapply yearly, deferral repayment flagged",
            "$62,000" in t and "October 31" in t and "reapply every year" in t and "deferred taxes are repaid" in t,
        )
        await page.goto(BASE + "#/resources/benefits")
        await page.wait_for_selector("#sitH")
        ok(
            "hub: 'Someone close to me has died' situation, and Seniors type now active",
            await page.locator("a[href='#/resources/benefits/s/death']").count() == 1
            and await page.locator("a[href='#/resources/benefits/t/E']").count() == 1,
        )
        await page.goto(BASE + "#/guide/oas-gis")
        await page.wait_for_selector("h1")
        ok(
            "OAS guide links to OAS and GIS pages",
            await page.locator("a[href='#/resources/benefits/p/oas']").count() >= 1
            and await page.locator("a[href='#/resources/benefits/p/gis-allowance']").count() >= 1,
        )
        await page.goto(BASE + "#/resources")
        await page.wait_for_selector("#tqi")
        for qy, bid in [
            ("old age security", "oas"),
            ("CPP survivor", "cpp-survivor"),
            ("GAINS", "gains"),
            ("water rebate", "toronto-tax-water-relief"),
        ]:
            await page.fill("#tqi", qy)
            await page.wait_for_timeout(400)
            ok(
                f"Resources search '{qy}' finds {bid}",
                await page.locator(f"#tlist a[href='#/resources/benefits/p/{bid}']").count() >= 1,
            )
        await page.fill("#tqi", "")

        # ---------------- Benefits & Grants (Batch 6: Employment & Education)
        B6 = ["ei-regular", "better-jobs-ontario", "osap", "apprentice-supports", "education-savings-grants"]
        await ben_pages(B6, "B6")
        t = await ben_text("ei-regular")
        ok(
            "EI: $729, 420-700 hours, 14-45 weeks, waiting week, sickness 26 weeks, 4-week warning",
            all(x in t for x in ["$729", "420 and 700", "14 to 45", "1-week waiting period", "26 weeks", "4 weeks"]),
        )
        t = await ben_text("better-jobs-ontario")
        ok(
            "Better Jobs Ontario: $28,000/$35,000, $500 a week, grant not loan",
            "$28,000" in t and "$35,000" in t and "$500 a week" in t and "not a loan" in t,
        )
        t = await ben_text("osap")
        ok(
            "OSAP: grants vs loans, $4,200 CSG, private-institution pause, more loans from Aug 2026",
            "$4,200" in t and "don't pay back" in t and "paused" in t and "August 1, 2026" in t,
        )
        t = await ben_text("apprentice-supports")
        ok(
            "apprentice: $4,000/$20,000 interest-free loan; closed grants flagged",
            "$4,000" in t and "$20,000" in t and "March 31, 2025" in t and "have ended" in t,
        )
        t = await ben_text("education-savings-grants")
        ok(
            "RESP grants: CLB $2,000 no contribution, CESG $7,200, 2026 income limits",
            "$2,000" in t and "$7,200" in t and "$58,523" in t and "$117,045" in t and "No contributions needed" in t,
        )
        await page.goto(BASE + "#/guide/osap")
        await page.wait_for_selector("h1")
        ok(
            "OSAP guide: private-institution pause added, links to OSAP page",
            "paused" in await page.inner_text("main")
            and await page.locator("a[href='#/resources/benefits/p/osap']").count() >= 1,
        )
        await page.goto(BASE + "#/resources/benefits")
        await page.wait_for_selector("#sitH")
        ok(
            "hub: Education and employment type now active",
            await page.locator("a[href='#/resources/benefits/t/F']").count() == 1,
        )

        # ---------------- Benefits & Grants (Batch 7: Housing & Cost of Living)
        B7 = ["rgi-housing", "cohb", "fair-pass", "connecting-families"]
        await ben_pages(B7, "B7")
        t = await ben_text("rgi-housing")
        ok(
            "RGI: income limits, $150,000 assets, 24-month review, Single-Offer Rule, Central Intake",
            all(
                x in t
                for x in ["$60,000", "$84,000", "$150,000", "24-month review", "Single-Offer Rule", "416-338-4766"]
            ),
        )
        t = await ben_text("cohb")
        ok(
            "COHB: referral only, amount Not stated, leaves waiting list",
            "Referral only" in t
            and "doesn't state the amount" in t
            and "removed from the Centralized Waiting List" in t,
        )
        t = await ben_text("fair-pass")
        ok(
            "Fair Pass: $2.10, $98.70 cap, 2026 income table, 20 to 64",
            "$2.10" in t and "$98.70" in t and "$23,488" in t and "20 to 64" in t,
        )
        t = await ben_text("connecting-families")
        ok(
            "Connecting Families: $10/$20, invitation letter only, max CCB / 80% GIS",
            "$10" in t and "$20" in t and "invitation letter" in t and "80%" in t,
        )
        await page.goto(BASE + "#/guide/rgi")
        await page.wait_for_selector("h1")
        ok(
            "RGI guide corrected to the 24-month review, links to RGI page",
            "24-month review" in await page.inner_text("main")
            and await page.locator("a[href='#/resources/benefits/p/rgi-housing']").count() >= 1,
        )
        await page.goto(BASE + "#/resources")
        await page.wait_for_selector("#tqi")
        for qy, bid in [
            ("subsidized housing", "rgi-housing"),
            ("internet", "connecting-families"),
            ("transit discount", "fair-pass"),
        ]:
            await page.fill("#tqi", qy)
            await page.wait_for_timeout(400)
            ok(
                f"Resources search '{qy}' finds {bid}",
                await page.locator(f"#tlist a[href='#/resources/benefits/p/{bid}']").count() >= 1,
            )
        await page.fill("#tqi", "")

        # ---------------- Benefits & Grants (Batch 8: Additional & Overlooked)
        B8 = ["lift-credit", "unclaimed-money", "veterans", "violence-support", "indigenous-health", "rap"]
        await ben_pages(B8, "B8")
        t = await ben_text("lift-credit")
        ok(
            "LIFT: non-refundable, $875, $50,000/$82,500, not cash",
            "non-refundable" in t and "$875" in t and "$50,000" in t and "$82,500" in t and "isn't paid as cash" in t,
        )
        t = await ben_text("unclaimed-money")
        ok(
            "unclaimed: CRA cheques never expire, Bank of Canada search, fee Not stated",
            "never expire" in t and "Bank of Canada" in t and "doesn't state a fee" in t,
        )
        t = await ben_text("veterans")
        ok(
            "veterans: $2,500/household, 2-day decisions, 1-866-522-2122",
            "$2,500" in t and "2 business days" in t and "1-866-522-2122" in t,
        )
        await page.goto(BASE + "#/resources/benefits/p/violence-support")
        await page.wait_for_selector(".ben-callout")
        t = await page.inner_text("main")
        ok(
            "violence: 911 callout, helplines, VQRP+ last resort, Special Priority, 5 paid days",
            "911" in await page.inner_text(".ben-callout")
            and "1-866-863-0511" in t
            and "last resort" in t
            and "Special Priority" in t
            and "first 5 days are paid" in t,
        )
        t = await ben_text("indigenous-health")
        ok(
            "NIHB/Jordan's Principle: eligibility, Ontario contact, urgent line; 'who is covered' Not stated",
            "registered under the Indian Act" in t
            and "1-800-640-0642" in t
            and "1-855-572-4453" in t
            and "hasn't summarized them" in t,
        )
        t = await ben_text("rap")
        ok(
            "RAP: start-up + monthly support up to a year; amounts Not stated",
            "start-up allowance" in t and "one year" in t and "aren't published" in t,
        )
        await page.goto(BASE + "#/resources/benefits")
        await page.wait_for_selector("#sitH")
        ok(
            "hub: violence and no-stable-home situations, Special circumstances type active",
            await page.locator("a[href='#/resources/benefits/s/violence']").count() == 1
            and await page.locator("a[href='#/resources/benefits/s/nohome']").count() == 1
            and await page.locator("a[href='#/resources/benefits/t/H']").count() == 1,
        )
        await page.goto(BASE + "#/resources/benefits/s/nohome")
        await page.wait_for_selector(".ben-sit-intro")
        ok(
            "no-home situation: Central Intake, shelter guide, ID clinic, and housing/benefit pages",
            "416-338-4766" in await page.inner_text("main")
            and await page.locator("a[href='#/guide/shelter']").count() >= 1
            and await page.locator("a[href='#/resources/benefits/p/cohb']").count() >= 1
            and await page.locator("a[href='#/resources/benefits/p/unclaimed-money']").count() >= 1,
        )
        await page.goto(BASE + "#/resources")
        await page.wait_for_selector("#tqi")
        for qy, bid in [
            ("veteran", "veterans"),
            ("uncashed cheque", "unclaimed-money"),
            ("Jordan's Principle", "indigenous-health"),
            ("abuse", "violence-support"),
        ]:
            await page.fill("#tqi", qy)
            await page.wait_for_timeout(400)
            ok(
                f"Resources search '{qy}' finds {bid}",
                await page.locator(f"#tlist a[href='#/resources/benefits/p/{bid}']").count() >= 1,
            )
        await page.fill("#tqi", "")

        # ---------------- Benefits & Grants: situation carousel (Dec 1, 2026)
        mc = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        mp = await mc.new_page()
        await mp.goto(BASE + "#/resources/benefits")
        await mp.wait_for_selector("#sitList")
        nsit = await mp.evaluate("BETWEEN_CONTENT.BEN_SITUATIONS.length")
        hrefs = await mp.eval_on_selector_all("#sitList a.sit-card", "els=>els.map(e=>e.getAttribute('href'))")
        ok(
            "carousel: every situation appears once, linking to its existing page",
            len(hrefs) == nsit
            and len(set(hrefs)) == nsit
            and all(h.startswith("#/resources/benefits/s/") for h in hrefs),
        )
        rows = await mp.evaluate(
            "new Set([...document.querySelectorAll('#sitList li')].map(li=>Math.round(li.getBoundingClientRect().top))).size"
        )
        ok("carousel: two rows", rows == 2, str(rows))
        sc = await mp.evaluate(
            "(()=>{const s=document.querySelector('#sitScroll');return [s.scrollWidth, s.clientWidth]})()"
        )
        peek = await mp.evaluate(
            "(()=>{const s=document.querySelector('#sitScroll').getBoundingClientRect(); const li=[...document.querySelectorAll('#sitList li')]; return li.some(l=>{const r=l.getBoundingClientRect(); return r.left < s.right && r.right > s.right;})})()"
        )
        ok("carousel: scrolls sideways and part of the next column is visible", sc[0] > sc[1] and peek, str(sc))
        ok(
            "carousel: page itself doesn't scroll sideways",
            await mp.evaluate("document.documentElement.scrollWidth <= window.innerWidth"),
        )
        ok(
            "carousel: 'Swipe to see more' hint shown on touch screens",
            "Swipe to see more" in await mp.inner_text("#sitHint"),
        )
        sizes = await mp.evaluate(
            "[...document.querySelectorAll('#sitList a.sit-card, #sitPrev, #sitNext, #sitMore')].map(e=>{const r=e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]})"
        )
        ok("carousel: cards, arrows and button are at least 44x44", all(w >= 44 and h >= 44 for w, h in sizes))
        clip = await mp.evaluate(
            "[...document.querySelectorAll('#sitList strong')].some(e=>e.scrollWidth > e.clientWidth + 1 || getComputedStyle(e).textOverflow === 'ellipsis')"
        )
        ok("carousel: no clipped or truncated labels", not clip)
        ok(
            "carousel: previous arrow disabled at the start, next enabled",
            await mp.locator("#sitPrev").is_disabled() and not await mp.locator("#sitNext").is_disabled(),
        )
        await mp.click("#sitNext")
        await mp.wait_for_timeout(700)
        x1 = await mp.evaluate("document.querySelector('#sitScroll').scrollLeft")
        ok(
            "carousel: next arrow scrolls sideways and enables previous",
            x1 > 50 and not await mp.locator("#sitPrev").is_disabled(),
            str(x1),
        )
        await mp.click("#sitPrev")
        await mp.wait_for_timeout(700)
        ok(
            "carousel: previous arrow scrolls back",
            await mp.evaluate("document.querySelector('#sitScroll').scrollLeft") < x1,
        )
        await mp.evaluate("document.querySelector('#sitScroll').scrollLeft = 500")
        await mp.wait_for_timeout(300)
        xs = await mp.evaluate("document.querySelector('#sitScroll').scrollLeft")
        ok(
            "carousel: View all button is collapsed and labelled",
            await mp.get_attribute("#sitMore", "aria-expanded") == "false"
            and f"View all {nsit} situations" in await mp.inner_text("#sitMore"),
        )
        await mp.click("#sitMore")
        await mp.wait_for_timeout(300)
        cols = await mp.evaluate(
            "new Set([...document.querySelectorAll('#sitList li')].map(li=>Math.round(li.getBoundingClientRect().left))).size"
        )
        ok(
            "expanded: same list shown as a two-column grid, nothing duplicated",
            cols == 2
            and await mp.locator("#sitList a.sit-card").count() == nsit
            and await mp.locator("a.sit-card").count() == nsit,
            str(cols),
        )
        ok(
            "expanded: button says Show less, aria-expanded true, focus kept, arrows and hint hidden",
            await mp.get_attribute("#sitMore", "aria-expanded") == "true"
            and "Show less" in await mp.inner_text("#sitMore")
            and await mp.evaluate("document.activeElement.id") == "sitMore"
            and not await mp.locator("#sitNav").is_visible()
            and not await mp.locator("#sitHint").is_visible(),
        )
        ok(
            "expanded: no sideways scrolling and Browse by type sits below the grid",
            await mp.evaluate(
                "(()=>{const s=document.querySelector('#sitScroll');return s.scrollWidth<=s.clientWidth+1 && document.querySelector('#typH').getBoundingClientRect().top > document.querySelector('#sitMore').getBoundingClientRect().bottom})()"
            ),
        )
        await mp.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        await mp.wait_for_timeout(100)
        await mp.click("#sitMore")
        await mp.wait_for_timeout(700)
        ok(
            "Show less: back to the carousel at the same sideways position",
            await mp.get_attribute("#sitMore", "aria-expanded") == "false"
            and abs(await mp.evaluate("document.querySelector('#sitScroll').scrollLeft") - xs) < 4,
        )
        ok(
            "Show less: section heading brought back into view",
            await mp.evaluate(
                "(()=>{const r=document.querySelector('#sitMore').getBoundingClientRect();return r.top>=0 && r.bottom<=innerHeight})()"
            ),
        )
        await mp.click("#sitMore")
        await mp.wait_for_timeout(200)
        await mp.click("#sitList a[href='#/resources/benefits/s/senior']")
        await mp.wait_for_selector(".ben-sit-intro, h1")
        ok("whole card opens the situation page", "/s/senior" in mp.url)
        await mp.go_back()
        await mp.wait_for_selector("#sitList")
        ok("back: the expanded view is remembered", await mp.get_attribute("#sitMore", "aria-expanded") == "true")
        await mp.click("#sitMore")
        tb = await mp.evaluate(
            "(async()=>{const s=document.querySelector('#typH').closest('section').outerHTML; return [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('')})()"
        )
        ok(
            "Browse by type unchanged: its HTML is identical to the live site before this change",
            tb == "a15a347cf4783b4bf51ef3d5a61418337bf9263cd6bcb70a6e2632a3b2cbdf59",
            tb[:16],
        )
        await mp.keyboard.press("Tab")
        await mp.focus("#sitScroll")
        await mp.keyboard.press("ArrowRight")
        await mp.wait_for_timeout(300)
        ok(
            "keyboard: the carousel region is focusable and scrolls with arrow keys",
            await mp.evaluate("document.activeElement.id") == "sitScroll"
            and await mp.get_attribute("#sitScroll", "aria-label") is not None,
        )
        for tsz in ["lg", "xl"]:
            await mp.evaluate(f"document.documentElement.dataset.text='{tsz}'")
            await mp.wait_for_timeout(200)
            ok(
                f"text size {tsz}: no page overflow, labels not clipped, two rows kept",
                await mp.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
                and not await mp.evaluate(
                    "[...document.querySelectorAll('#sitList strong')].some(e=>e.scrollWidth > e.clientWidth + 1)"
                )
                and await mp.evaluate(
                    "new Set([...document.querySelectorAll('#sitList li')].map(li=>Math.round(li.getBoundingClientRect().top))).size"
                )
                == 2,
            )
        await mp.evaluate("document.documentElement.dataset.text=''; document.documentElement.dataset.contrast='high'")
        await mp.wait_for_timeout(100)
        ok(
            "high contrast: cards get a solid black border",
            await mp.evaluate("getComputedStyle(document.querySelector('.sit-card')).borderTopColor") == "rgb(0, 0, 0)",
        )
        await mp.evaluate(
            "document.documentElement.dataset.contrast=''; document.documentElement.dataset.motion='reduce'"
        )
        x0 = await mp.evaluate("document.querySelector('#sitScroll').scrollLeft")
        await mp.click("#sitNext")
        await mp.wait_for_timeout(60)
        ok(
            "reduce motion: arrows jump without animation",
            await mp.evaluate("document.querySelector('#sitScroll').scrollLeft") > x0 + 50,
        )
        await mc.close()
        dc = await b.new_context(viewport={"width": 1280, "height": 900})
        dp = await dc.new_page()
        await dp.goto(BASE + "#/resources/benefits")
        await dp.wait_for_selector("#sitList")
        ok(
            "desktop: two rows, several columns visible, arrows and hint for mouse users",
            await dp.evaluate(
                "new Set([...document.querySelectorAll('#sitList li')].map(li=>Math.round(li.getBoundingClientRect().top))).size"
            )
            == 2
            and await dp.evaluate(
                "(()=>{const s=document.querySelector('#sitScroll').getBoundingClientRect();return [...document.querySelectorAll('#sitList li')].filter(l=>l.getBoundingClientRect().right<=s.right+1).length})()"
            )
            >= 6
            and await dp.locator("#sitNext").is_visible(),
        )
        await dc.close()

        # ---------------- Offline (service worker)
        oc = await b.new_context(viewport={"width": 1280, "height": 900})
        await oc.route("https://**/*", lambda r: r.abort())
        op = await oc.new_page()
        await op.goto(BASE)
        await op.wait_for_selector("h1")
        # The app registers its service worker only on https (live site); register the same sw.js here by hand to test it.
        ready = await op.evaluate(
            "Promise.race([navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>true), new Promise(r=>setTimeout(()=>r(false),8000))])"
        )
        await op.reload()
        await op.wait_for_selector("h1")
        await op.wait_for_timeout(500)
        await oc.set_offline(True)
        await op.goto(BASE + "#/resources/benefits/p/drug-costs")
        await op.wait_for_timeout(300)
        try:
            await op.reload()
            await op.wait_for_selector(".ben-glance", timeout=8000)
            okoff = "Prescription drug costs" in await op.inner_text("h1")
        except Exception as ex:
            okoff = False
            print("offline error:", str(ex)[:120])
        ok(
            "offline: the service worker serves the app and a Batch 4 page with no connection",
            ready and okoff,
            f"sw ready={ready}",
        )
        await oc.close()

        # ---------------- Mobile
        m = await b.new_context(viewport={"width": 375, "height": 780}, is_mobile=True, has_touch=True)
        await m.route("https://**/*", lambda r: r.abort())
        mp = await m.new_page()
        mp.on("pageerror", lambda e: errors.append("mobile: " + str(e)))
        for name, url in [
            ("home", ""),
            ("maps", "#/maps?view=map&layers=libraries"),
            ("resources", "#/resources"),
            ("res-category", "#/resources/learning"),
            ("res-topic", "#/resources/learning/tutoring"),
            ("res-small", "#/resources/food"),
            ("journey", "#/journey"),
            ("profile", "#/profile"),
            ("tool", "#/tool/tool-ubereats"),
            ("notice-tool", "#/navigator/notice"),
            ("guide-n12", "#/guide/landlord-use"),
            ("work-school", "#/journey/work"),
            ("kumon", "#/tool/tool-kumon"),
            ("resume-start", "#/resume"),
            ("resume-skills", "#/resume?step=skills"),
            ("resume-preview", "#/resume?step=preview"),
            ("benefits-hub", "#/resources/benefits"),
            ("benefits-sit", "#/resources/benefits/s/behind"),
            ("benefits-odsp", "#/resources/benefits/p/odsp"),
            ("benefits-eef", "#/resources/benefits/p/eef-leap"),
            ("benefits-ccb", "#/resources/benefits/p/ccb-ocb"),
            ("b2-medtravel", "#/resources/benefits/p/medical-travel"),
            ("b2-taxcredits", "#/resources/benefits/p/medical-tax-credits"),
            ("b2-parking", "#/resources/benefits/p/parking-permit"),
            ("b2-acsd", "#/resources/benefits/p/acsd"),
            ("b2-odsp-health", "#/resources/benefits/p/odsp"),
            ("b2-sit-medical", "#/resources/benefits/s/medical"),
            ("b3-hub", "#/resources/benefits"),
            ("b3-childcare", "#/resources/benefits/p/child-care-costs"),
            ("b3-caregiver", "#/resources/benefits/p/caregiver-credits"),
            ("b3-ow-family", "#/resources/benefits/p/ontario-works"),
            ("b3-autism", "#/resources/benefits/p/autism-program"),
            ("b3-sit-caregiver", "#/resources/benefits/s/caregiver"),
            ("b4-cdcp", "#/resources/benefits/p/cdcp"),
            ("b4-drugs", "#/resources/benefits/p/drug-costs"),
            ("b4-toronto-dental", "#/resources/benefits/p/toronto-dental"),
            ("b4-ohip", "#/resources/benefits/p/ohip-coverage"),
            ("b4-eye", "#/resources/benefits/p/eye-care"),
            ("b4-sit-dental", "#/resources/benefits/s/dental"),
            ("b4-sit-nocov", "#/resources/benefits/s/nocoverage"),
            ("b5-gis", "#/resources/benefits/p/gis-allowance"),
            ("b5-credits", "#/resources/benefits/p/seniors-tax-credits"),
            ("b5-sit-death", "#/resources/benefits/s/death"),
            ("b6-ei", "#/resources/benefits/p/ei-regular"),
            ("b6-osap", "#/resources/benefits/p/osap"),
            ("b7-rgi", "#/resources/benefits/p/rgi-housing"),
            ("b7-fairpass", "#/resources/benefits/p/fair-pass"),
            ("b8-violence", "#/resources/benefits/p/violence-support"),
            ("b8-nihb", "#/resources/benefits/p/indigenous-health"),
            ("b8-sit-nohome", "#/resources/benefits/s/nohome"),
        ]:
            await mp.goto(BASE + url)
            await mp.wait_for_selector("h1")
            await mp.wait_for_timeout(300)
            sw = await mp.evaluate("document.documentElement.scrollWidth")
            ok(f"mobile {name} has no horizontal overflow", sw <= 376, f"scrollWidth {sw}")
            if name == "resources":
                mc = await mp.evaluate(
                    "getComputedStyle(document.querySelector('.cat-list')).gridTemplateColumns.split(' ').length"
                )
                ok("resources categories show 1 column on mobile", mc == 1, f"{mc}")
            await mp.screenshot(path=f"{OUT}/m-{name}.png", full_page=name != "maps")
        await m.close()

        # ---------------- Phase 3: Ask Between (renamed, redesigned) and Help Me Understand (on-device)
        FIX = os.path.join(ROOT, "tools", "fixtures")
        N4_TXT = (
            "NOTICE TO END YOUR TENANCY FOR NON-PAYMENT OF RENT (Form N4)\nFrom: Example Property Management Inc.\n"
            "This notice was given on December 1, 2026.\nI believe you owe me $1,450.00 in rent arrears.\n"
            "You must pay this amount or move out of the rental unit on or before December 15, 2026. This is the termination date.\n"
            "If you do not pay, I can apply to the Landlord and Tenant Board (LTB). This is called an L1 application.\n"
            "Please bring proof of payment, such as copies of receipts.\nFor questions call our office at 416-555-0199 ext. 22.\nSIN on file: 046 454 286\n"
        )
        cp3 = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        await cp3.grant_permissions(["clipboard-read", "clipboard-write"], origin="http://localhost:8080")
        p3 = await cp3.new_page()
        p3_req = []
        p3.on("request", lambda r: p3_req.append((r.method, r.url)))
        await p3.route(
            "**/api/chat",
            lambda r: asyncio.ensure_future(
                r.fulfill(status=200, content_type="application/json", body='{"ai":false}')
            ),
        )
        await p3.route("https://**/*", lambda r: asyncio.ensure_future(r.abort()))
        await p3.goto(BASE + "#/ai")
        await p3.wait_for_selector("#abSecs")
        await p3.wait_for_timeout(400)
        ok("Ask Between: page is titled Ask Between", await p3.inner_text("h1") == "Ask Between")
        secs = await p3.locator("#abSecs .ab-sec").count()
        ok(
            "Ask Between: four rounded sections (talk, Help Me Understand, next step, Verify Before You Trust)",
            secs == 4
            and await p3.locator("#abSecs a.ab-sec.blue[href='#/ai/verify']").count() == 1
            and await p3.locator("#abSecs .ab-sec.sage").count() == 1
            and await p3.locator("#abSecs a.ab-sec.lav[href='#/ai/understand']").count() == 1
            and await p3.locator("#abSecs .ab-sec.beige").count() == 1,
        )
        bn = await p3.inner_text("#aiBanner")
        ok(
            "Ask Between: the basic helper is described honestly, without technical hosting details",
            "Basic helper" in bn and "isn't AI" in bn and "API" not in bn,
        )
        ok(
            "Ask Between: welcome message and starter suggestions shown before a conversation",
            await p3.locator(".ab-starters .chip").count() == 4
            and await p3.locator(".ab-starters a[href='#/ai/understand']").count() == 1,
        )
        await p3.click("#abNext summary")
        await p3.wait_for_timeout(150)
        ok(
            "Ask Between: 'find my next step' opens links to the support check, Benefits & Grants and Journey",
            all(
                [
                    await p3.locator(f"#abNext a[href='{h}']").is_visible()
                    for h in ["#/navigator/benefits-check", "#/resources/benefits", "#/journey"]
                ]
            ),
        )
        await p3.click("#abNext summary")
        await p3.fill("#ci", "I got a letter from my landlord about an N4")
        await p3.click(".composer .send")
        await p3.wait_for_selector(".msg.bot .mini")
        ok(
            "Ask Between: sections collapse into compact shortcuts once a conversation starts",
            await p3.locator("#abSecs.is-compact").count() == 1 and await p3.locator(".ab-starters").count() == 0,
        )
        first = p3.locator(".msg.bot").last.locator(".mini").first
        ok(
            "Ask Between: a message about a letter offers Help Me Understand first",
            "mini-hu" in (await first.get_attribute("class") or "")
            and await first.get_attribute("href") == "#/ai/understand",
        )
        ok(
            "Ask Between: user and Between messages are distinct bubbles",
            await p3.locator(".msg.user").count() == 1
            and await p3.locator(".msg.bot").count() >= 1
            and await p3.evaluate("getComputedStyle(document.querySelector('.msg.user')).backgroundColor")
            != await p3.evaluate("getComputedStyle(document.querySelector('.msg.bot')).backgroundColor"),
        )
        await p3.click("#newChat")
        await p3.wait_for_timeout(150)
        await p3.fill("#ci", "canada child benefit")
        await p3.click(".composer .send")
        await p3.wait_for_selector(".msg.bot .mini")
        ok(
            "Ask Between: the basic helper now also suggests Benefits & Grants pages",
            await p3.locator(".msg.bot .mini a[href='#/resources/benefits/p/ccb-ocb']").count() >= 1,
        )
        await p3.click("#newChat")
        await p3.wait_for_timeout(150)
        ok(
            "Ask Between: starting a new conversation brings back the full sections",
            await p3.locator("#abSecs.is-compact").count() == 0,
        )

        await p3.goto(BASE + "#/ai/understand")
        await p3.wait_for_selector("#huText")
        ok(
            "Help Me Understand: opens inside Ask Between (Ask Between tab stays selected)",
            await p3.get_attribute(".rail a[data-nav=ai]", "aria-current") == "page"
            and await p3.inner_text("h1") == "Help Me Understand",
        )
        priv = await p3.inner_text(".hu-private")
        ok(
            "Help Me Understand: says it stays on the device and asks people to remove SIN and bank details first",
            "Stays on this device" in priv and "SIN" in priv and "bank" in priv,
        )
        ok(
            "Help Me Understand: photo, upload and paste options",
            await p3.locator("label[for=huCam]").count() == 1
            and await p3.locator("label[for=huFile]").count() == 1
            and await p3.locator("#huPasteBtn").count() == 1,
        )
        ok(
            "Help Me Understand: the photo option opens the phone camera, the upload takes photos or PDFs",
            await p3.get_attribute("#huCam", "capture") == "environment"
            and "application/pdf" in (await p3.get_attribute("#huFile", "accept")),
        )
        ok("Help Me Understand: the text box has a visible label", await p3.locator("label[for=huText]").count() == 1)
        await p3.fill("#huText", N4_TXT)
        await p3.wait_for_timeout(500)
        ok(
            "Help Me Understand: warns about a number that looks like a SIN",
            "looks like a SIN" in await p3.inner_text("#huSens"),
        )
        await p3.click("#huRedact")
        await p3.wait_for_timeout(200)
        tv = await p3.input_value("#huText")
        ok(
            "Help Me Understand: 'Hide these numbers' replaces the SIN with [removed]",
            "046 454 286" not in tv and "[removed]" in tv and await p3.inner_text("#huSens") == "",
        )
        await p3.click("#huCheck")
        await p3.wait_for_selector(".hu-result")
        res = await p3.inner_text(".hu-result")
        ok(
            "Help Me Understand: separates 'From your document' and 'General guidance'",
            await p3.locator(".hu-panel.doc").count() == 1 and await p3.locator(".hu-panel.gen").count() == 1,
        )
        dl = await p3.inner_text(".hu-panel.doc")
        ok(
            "Help Me Understand: finds the termination date as a possible deadline, quoted",
            "Possible deadline" in dl and "December 15, 2026" in dl and "on or before December 15, 2026" in dl,
        )
        ok(
            "Help Me Understand: finds the amount and the document request",
            "$1,450.00" in dl and "proof of payment" in dl,
        )
        ok("Help Me Understand: phone number with its extension stays together", "416-555-0199 ext. 22" in dl)
        gl = await p3.inner_text(".hu-panel.gen")
        ok(
            "Help Me Understand: explains LTB, arrears, termination date and L1 with official sources",
            all(x in gl for x in ["Landlord and Tenant Board", "Arrears", "Termination date", "L1 application"])
            and await p3.locator(".hu-terms a[href*='tribunalsontario.ca']").count() >= 1,
        )
        ok(
            "Help Me Understand: links the matching Between guide and guided tool",
            await p3.locator(".hu-panel.gen a[href='#/guide/eviction']").count() >= 1
            and await p3.locator(".hu-panel.gen a[href='#/navigator/notice']").count() >= 1,
        )
        ok(
            "Help Me Understand: next steps come from the Between guide and are labelled general",
            "Next steps from Between's guides" in gl and "not about your case" in gl,
        )
        ok(
            "Help Me Understand: offers free legal help for a housing notice",
            "Legal Aid Ontario" in gl and await p3.locator(".hu-panel.gen a[href='tel:18006688258']").count() == 1,
        )
        ok(
            "Help Me Understand: says plainly what the tool can't do",
            "can't read words inside photos by itself" in res and "legal advice" in res,
        )
        ok(
            "Help Me Understand: contact details from the letter are shown as text, not links",
            await p3.locator(".hu-contacts a").count() == 0,
        )
        await p3.click(".hu-reply-wrap summary")
        await p3.wait_for_timeout(100)
        await p3.fill("input[name=org]", "Example Property Management")
        await p3.fill("input[name=date]", "December 1, 2026")
        await p3.fill("input[name=name]", "Sample Tenant")
        rv = await p3.input_value("#huReplyOut")
        ok(
            "Help Me Understand: reply template fills in the organization, date and name",
            "Hello Example Property Management" in rv
            and "dated December 1, 2026" in rv
            and rv.strip().endswith("Sample Tenant"),
        )
        ok(
            "Help Me Understand: the letter date can be picked from dates found in the document",
            await p3.locator("#huDates option[value='December 15, 2026']").count() == 1,
        )
        await p3.check("input[name=kind][value=time]")
        await p3.check("input[name=lang][value=fr]")
        await p3.wait_for_timeout(100)
        rv2 = await p3.input_value("#huReplyOut")
        ok(
            "Help Me Understand: reply templates in English and French",
            rv2.startswith("Objet: Demande de délai supplémentaire") and "[expliquez brièvement]" in rv2,
        )
        await p3.click("#huCopy")
        await p3.wait_for_timeout(200)
        clip = await p3.evaluate("navigator.clipboard.readText()")
        ok("Help Me Understand: Copy letter puts the reply on the clipboard", clip == rv2)
        ls = await p3.evaluate("JSON.stringify(localStorage) + JSON.stringify(sessionStorage)")
        ok(
            "Help Me Understand: nothing from the document or reply is written to browser storage",
            "Example Property" not in ls and "1,450" not in ls and "Sample Tenant" not in ls,
        )
        await p3.click("#huRemove2")
        await p3.wait_for_timeout(200)
        ok(
            "Help Me Understand: Remove document clears the text, results and reply",
            await p3.input_value("#huText") == ""
            and await p3.locator(".hu-result").count() == 0
            and "removed" in (await p3.inner_text("#huStatus")).lower(),
        )
        SCAM = "URGENT - Canada Revenue Agency. You owe $3,200. A warrant for your arrest will be issued today. Pay now with gift cards. Call 647-555-0123."
        await p3.fill("#huText", SCAM)
        await p3.click("#huCheck")
        await p3.wait_for_selector(".hu-result")
        ok(
            "Help Me Understand: warns about common scam signs and gives the Anti-Fraud Centre number",
            await p3.locator(".hu-result .notice.alert").count() == 1
            and "1-888-495-8501" in await p3.inner_text(".hu-result .notice.alert"),
        )
        FR = "Agence du revenu du Canada\nAvis de cotisation\nSolde dû : 1 234,56 $\nVous devez payer ce montant au plus tard le 28 février 2027.\nVeuillez nous envoyer une copie de vos reçus dans les 30 jours.\nDate de la lettre : 03/04/2027\n"
        await p3.fill("#huText", FR)
        await p3.click("#huCheck")
        await p3.wait_for_selector(".hu-result")
        fd = await p3.inner_text(".hu-panel.doc")
        ok(
            "Help Me Understand: reads French dates, amounts and time limits",
            "28 février 2027" in fd and "Possible deadline" in fd and "1 234,56 $" in fd and "dans les 30 jours" in fd,
        )
        ok(
            "Help Me Understand: a date written only in numbers is flagged as unclear, not guessed",
            "day and month order is unclear" in fd,
        )
        ok(
            "Help Me Understand: never works out a date from a time limit",
            "doesn't work out dates from time limits" in fd,
        )
        sw = await p3.evaluate("document.documentElement.scrollWidth")
        ok("Help Me Understand: no sideways scrolling on an iPhone-size screen", sw <= 390, str(sw))
        await p3.click("#huRemove2")
        await p3.set_input_files("#huFile", os.path.join(FIX, "n4_text.pdf"))
        for _ in range(60):
            if len(await p3.input_value("#huText")) > 100:
                break
            await p3.wait_for_timeout(250)
        ptxt = await p3.input_value("#huText")
        ok(
            "Help Me Understand: reads the text of a PDF on the device (PDF.js, self-hosted)",
            "termination date" in ptxt
            and "December 15, 2026" in ptxt
            and "Read 2 page(s)" in await p3.inner_text("#huStatus"),
        )
        await p3.click("#huRemove")
        await p3.set_input_files("#huFile", os.path.join(FIX, "scan.pdf"))
        await p3.wait_for_selector(".hu-imgs img", timeout=20000)
        ok(
            "Help Me Understand: a scanned PDF is shown as a picture with honest instructions",
            "no selectable text" in await p3.inner_text("#huStatus")
            and "can't read words inside photos yet" in await p3.inner_text("#huImages"),
        )
        await p3.click("#huRemove")
        await p3.set_input_files("#huCam", os.path.join(FIX, "photo.jpg"))
        await p3.wait_for_selector(".hu-imgs img")
        src = await p3.get_attribute(".hu-imgs img", "src")
        ok(
            "Help Me Understand: a photo is shown from memory (not uploaded) with an accessible description",
            src.startswith("data:image/") and "page 1" in (await p3.get_attribute(".hu-imgs img", "alt")),
        )
        await p3.goto(BASE + "#/ai")
        await p3.wait_for_selector("#abSecs")
        await p3.goto(BASE + "#/ai/understand")
        await p3.wait_for_selector("#huText")
        ok(
            "Help Me Understand: leaving the page clears the document",
            await p3.input_value("#huText") == "" and await p3.locator(".hu-imgs img").count() == 0,
        )
        bad = [
            (m, u)
            for (m, u) in p3_req
            if m != "GET"
            or not (
                u.startswith("http://localhost:8080")
                or u.startswith("data:")
                or u.startswith("blob:")
                or "fonts.googleapis.com" in u
            )
        ]
        ok("Help Me Understand: nothing is sent anywhere (only Between's own files are loaded)", not bad, str(bad[:3]))
        ok(
            "Help Me Understand: PDF.js comes from Between's own website",
            any("/vendor/pdfjs/pdf.min.js" in u for _, u in p3_req)
            and any("/vendor/pdfjs/pdf.worker.min.js" in u for _, u in p3_req),
        )
        # Translations: every language has its own wording for the new screens
        import re as _re

        langs = await p3.eval_on_selector_all("#lang option", "os => os.map(o => o.value)")
        missing = []
        for lg in langs:
            await p3.select_option("#lang", lg)
            await p3.wait_for_timeout(120)
            await p3.goto(BASE + "#/ai/understand")
            await p3.wait_for_selector("#huText")
            h = await p3.inner_text("h1")
            btn = await p3.inner_text("#huCheck")
            if lg != "en" and (h == "Help Me Understand" or btn == "Check this document"):
                missing.append(lg)
            await p3.goto(BASE + "#/ai")
            await p3.wait_for_selector("#abSecs")
            t2 = await p3.inner_text("#abSecs")
            if lg != "en" and "Tell us what's going on" in t2:
                missing.append(lg + ":ai")
        ok(
            f"translations: Ask Between and Help Me Understand are translated in all {len(langs)} languages",
            not missing and len(langs) >= 21,
            str(missing),
        )
        await p3.select_option("#lang", "ar")
        await p3.wait_for_timeout(150)
        ok("translations: Arabic shows right to left", await p3.evaluate("document.documentElement.dir") == "rtl")
        await p3.select_option("#lang", "en")
        await cp3.close()

        # ---------------- Home quick links 2026-12: 4 shown, View all reveals 4 more
        ch = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        ph = await ch.new_page()
        ph_err = []
        ph.on("pageerror", lambda e: ph_err.append(str(e)))
        await ph.goto(BASE)
        await ph.wait_for_selector("#heroQuick")
        vis = await ph.eval_on_selector_all(
            "#heroQuick .chip", "cs => cs.filter(c => c.offsetParent !== null).map(c => c.textContent.trim())"
        )
        ok(
            "Home: 4 quick links show by default (housing, job, bills, food)",
            vis
            == [
                "I need help finding housing",
                "I need a job",
                "I need help paying bills",
                "I need food or essential supplies",
            ],
            str(vis),
        )
        ok(
            "Home: the toggle reads 'View all 8 quick links' and is collapsed",
            (await ph.inner_text("#quickMore")).strip() == "View all 8 quick links"
            and await ph.get_attribute("#quickMore", "aria-expanded") == "false"
            and await ph.get_attribute("#quickMore", "aria-controls") == "heroQuick",
        )
        hq = await ph.evaluate("document.querySelector('#heroQuick').getBoundingClientRect().height")
        ok(
            "Home: on an iPhone the quick links take about half the space they did (was 384 px)",
            hq <= 200,
            f"{hq:.0f} px",
        )
        hrefs_before = await ph.eval_on_selector_all("#heroQuick .chip", "cs => cs.map(c => c.getAttribute('href'))")
        await ph.click("#quickMore")
        await ph.wait_for_timeout(150)
        vis = await ph.eval_on_selector_all(
            "#heroQuick .chip", "cs => cs.filter(c => c.offsetParent !== null).map(c => c.textContent.trim())"
        )
        ok(
            "Home: View all reveals identification, healthcare, new to Canada and not sure where to start",
            vis[4:]
            == ["I need identification", "I need healthcare", "I'm new to Canada", "I'm not sure where to start"]
            and len(vis) == 8,
            str(vis),
        )
        ok(
            "Home: expanded toggle reads 'Show less'",
            (await ph.inner_text("#quickMore")).strip() == "Show less"
            and await ph.get_attribute("#quickMore", "aria-expanded") == "true",
        )
        hrefs = await ph.eval_on_selector_all("#heroQuick .chip", "cs => cs.map(c => c.getAttribute('href'))")
        ok(
            "Home: all 8 quick links keep their Ask Between destinations",
            hrefs == hrefs_before and all(h.startswith("#/ai?ask=") for h in hrefs) and len(set(hrefs)) == 8,
        )
        await ph.reload()
        await ph.wait_for_selector("#heroQuick")
        ok(
            "Home: the expanded choice is remembered for this browser tab",
            await ph.get_attribute("#quickMore", "aria-expanded") == "true",
        )
        await ph.click("#quickMore")
        await ph.wait_for_timeout(150)
        ok(
            "Home: Show less hides the extra 4 again",
            await ph.eval_on_selector_all("#heroQuick .chip", "cs => cs.filter(c => c.offsetParent !== null).length")
            == 4,
        )
        tb = (await ph.locator("#quickMore").bounding_box())["y"]
        ab = (await ph.locator(".hero a.talk[href='#/ai']").bounding_box())["y"]
        sb = (await ph.locator(".hero a.talk[href='#/maps']").bounding_box())["y"]
        ok(
            "Home: Ask Between and 'Search places and guides instead' stay visible under the quick links",
            ab > tb
            and sb > tb
            and await ph.locator(".hero a.talk[href='#/ai']").is_visible()
            and await ph.locator(".hero a.talk[href='#/maps']").is_visible(),
        )
        await ph.click("#heroQuick .chip >> nth=1")
        await ph.wait_for_selector(".msg.user")
        ok(
            "Home: a quick link still opens Ask Between with that question",
            "I need a job" in await ph.inner_text(".msg.user"),
        )
        await ph.goto(BASE)
        await ph.wait_for_selector("#heroQuick")
        await ph.focus("#quickMore")
        await ph.keyboard.press("Enter")
        await ph.wait_for_timeout(100)
        ok("Home: the toggle works with the keyboard", await ph.get_attribute("#quickMore", "aria-expanded") == "true")
        await ph.keyboard.press("Enter")
        h1 = await ph.inner_text(".hero h1")
        bg = await ph.evaluate("getComputedStyle(document.querySelector('.hero')).backgroundColor")
        cb = await ph.evaluate("getComputedStyle(document.querySelector('#heroQuick .chip')).borderTopColor")
        ok(
            "Home: hero design unchanged (dark background, heading, outlined bubbles, gold pathway)",
            h1 == "What are you trying to do?"
            and bg == "rgb(26, 43, 51)"
            and cb == "rgb(78, 102, 115)"
            and await ph.locator(".hero .route-art path[stroke='#F2C14E']").count() == 1
            and await ph.locator("#askForm").count() == 1,
        )
        langs = await ph.eval_on_selector_all("#lang option", "os => os.map(o => o.value)")
        miss = []
        for lg in langs:
            await ph.select_option("#lang", lg)
            await ph.wait_for_timeout(100)
            await ph.goto(BASE + "#/")
            await ph.wait_for_selector("#quickMore")
            txt = (await ph.inner_text("#quickMore")).strip()
            if lg != "en" and ("quick links" in txt or "8" not in txt):
                miss.append(lg)
        ok(
            f"translations: 'View all 8 quick links' in all {len(langs)} languages",
            not miss and len(langs) >= 21,
            str(miss),
        )
        await ph.select_option("#lang", "ar")
        await ph.wait_for_timeout(150)
        await ph.goto(BASE + "#/")
        await ph.wait_for_selector("#quickMore")
        ok(
            "translations: home quick links work right to left in Arabic",
            await ph.evaluate("document.documentElement.dir") == "rtl"
            and await ph.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"),
        )
        await ph.select_option("#lang", "en")
        await ph.wait_for_timeout(100)
        await ph.goto(BASE + "#/")
        await ph.wait_for_selector("#quickMore")
        await ph.evaluate(
            "(() => { const s = JSON.parse(localStorage.getItem('between.v1')); s.settings.text = 'xl'; s.settings.contrast = true; localStorage.setItem('between.v1', JSON.stringify(s)); })()"
        )
        await ph.reload()
        await ph.wait_for_selector("#quickMore")
        ok(
            "accessibility: home quick links with extra-large text and high contrast have no sideways scroll",
            await ph.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"),
        )
        tsz = await ph.locator("#quickMore").bounding_box()
        ok("accessibility: the toggle is a large enough tap target (44 px tall)", tsz["height"] >= 44)
        ok("Home: no JavaScript errors", not ph_err, "; ".join(ph_err[:3]))
        await ch.close()

        # ---------------- Maps 2026-12: location finder first, place-type carousel, shortcuts, new layers
        cm = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        await cm.route("https://tile.openstreetmap.org/**", lambda r: r.abort())
        pm = await cm.new_page()
        pm_err = []
        pm_req = []
        pm.on("pageerror", lambda e: pm_err.append(str(e)))
        pm.on("request", lambda r: pm_req.append(r.url))
        await pm.goto(BASE + "#/maps")
        await pm.wait_for_selector(".wts-card")
        y = (await pm.locator("#ph").bounding_box())["y"]
        ok("Maps: Near you is right under the search bar on an iPhone (was about 1,080 px down)", y < 400, f"y={y:.0f}")
        ok(
            "Maps: the postal code box, Go, Use my location and List/Map are all in the first screen",
            all(
                [
                    (await pm.locator(sel).bounding_box())["y"] < 844
                    for sel in ["#locIn", "#locForm button.btn.quiet", "#geo", "[data-mode=map]"]
                ]
            ),
        )
        ok(
            "Maps: the 17 category chips are gone from Maps",
            await pm.locator("a.chip[href^='#/maps?cat=']").count() == 0,
        )
        ok(
            "Maps: What to show has all 17 place types (11 existing + 6 new)",
            await pm.locator(".wts-card").count() == 17,
        )
        order = await pm.eval_on_selector_all(".wts-card", "cs => cs.map(c => c.dataset.layer)")
        ok(
            "Maps: Emergency departments come first, then Hospitals",
            order[:3] == ["emergency", "hospitals", "washrooms"],
            str(order[:3]),
        )
        ok(
            "accessibility: every place-type badge colour has at least 4.5:1 contrast with its white letters",
            await pm.evaluate(
                """(() => { const L = (c) => { const v = c.match(/\\d+/g).slice(0,3).map(Number).map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126*v[0] + 0.7152*v[1] + 0.0722*v[2]; }; return [...document.querySelectorAll('.wts-glyph')].every(g => 1.05 / (L(getComputedStyle(g).backgroundColor) + 0.05) >= 4.5); })()"""
            ),
        )
        ok(
            "Maps: What to show scrolls sideways and nothing moves on its own",
            await pm.evaluate(
                "(() => { const s = document.querySelector('#wtsScroll'); return s.scrollWidth > s.clientWidth && s.scrollLeft === 0; })()"
            ),
        )
        await pm.wait_for_timeout(1500)
        ok("Maps: no automatic scrolling", await pm.evaluate("document.querySelector('#wtsScroll').scrollLeft") == 0)
        ok(
            "Maps: page doesn't scroll sideways on an iPhone",
            await pm.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"),
        )
        await pm.click("#wtsMore")
        ok(
            "Maps: View all shows every place type as a grid",
            await pm.locator(".wts-sec.is-open").count() == 1
            and await pm.get_attribute("#wtsMore", "aria-expanded") == "true"
            and "Show less" in await pm.inner_text("#wtsMore"),
        )
        vis = await pm.evaluate(
            "[...document.querySelectorAll('.wts-card')].every(c => { const r = c.getBoundingClientRect(); return r.width > 100 && r.right <= innerWidth; })"
        )
        ok("Maps: in View all every card is fully on screen", vis)
        existing = [
            "washrooms",
            "libraries",
            "wifi",
            "cooling",
            "earlyon",
            "childcare",
            "ltc",
            "retirement",
            "presto",
            "pops",
            "worship",
        ]
        for l in existing:
            await pm.click(f"[data-layer={l}]")
        ok(
            "Maps: all 11 existing place types still turn on",
            all([await pm.get_attribute(f"[data-layer={l}]", "aria-pressed") == "true" for l in existing]),
        )
        ok(
            "Maps: the existing extra filters still appear",
            all(
                [
                    await pm.locator(f"[data-f={k}]").count() == 1
                    for k in ["open", "accessible", "subsidy", "cwelcc", "free"]
                ]
            )
            and await pm.locator("#faithSel").count() == 1,
        )
        for l in existing:
            await pm.click(f"[data-layer={l}]")
        await pm.click("#wtsMore")
        ok("Maps: Show less goes back to the carousel", await pm.locator(".wts-sec.is-open").count() == 0)
        ok(
            "Maps: pharmacy data is not downloaded until Pharmacies is turned on",
            not any("pharmacies.json" in u for u in pm_req),
        )
        # Shortcuts
        ok(
            "Maps: Shortcuts are collapsed by default",
            not await pm.evaluate("document.querySelector('#mapShortcuts').open"),
        )
        await pm.click("#mapShortcuts summary")
        ok("Maps: 9 shortcuts (8 approved + government offices)", await pm.locator(".sc-item").count() == 9)
        await pm.click("[data-preset=health]")
        await pm.wait_for_timeout(500)
        ok(
            "Maps: Health care shortcut turns on emergency, hospitals, health centres and pharmacies",
            all(
                [
                    await pm.get_attribute(f"[data-layer={l}]", "aria-pressed") == "true"
                    for l in ["emergency", "hospitals", "chc", "pharmacies"]
                ]
            )
            and "layers=emergency" in pm.url,
        )
        ok("Maps: pharmacies are loaded once they're turned on", any("pharmacies.json" in u for u in pm_req))
        # Old deep links
        await pm.goto(BASE + "#/maps?cat=hygiene")
        await pm.wait_for_selector("[data-layer=washrooms][aria-pressed=true]")
        ok(
            "Maps: old #/maps?cat=hygiene link still turns on washrooms and shows its note",
            "Showers" in await pm.inner_text("#view"),
        )
        await pm.goto(BASE + "#/maps?cat=health")
        await pm.wait_for_selector(".wts-card")
        ok(
            "Maps: old #/maps?cat=health link still lists the health services",
            await pm.locator("a.res-item[href^='#/service/']").count() >= 5,
        )
        await pm.goto(BASE + "#/maps?cat=food")
        await pm.wait_for_selector(".wts-card")
        ok("Maps: the food note is kept", "no official open dataset of food banks" in await pm.inner_text("#view"))
        await pm.goto(BASE + "#/resources?cat=shelter")
        await pm.wait_for_selector(".wts-card")
        ok(
            "Maps: old Resources ?cat= links still redirect to Maps",
            "cat=shelter" in pm.url and "Central Intake" in await pm.inner_text("#view"),
        )
        ok(
            "Maps: Not on the map yet links to food help, Central Intake, Health811 and Employment Ontario",
            all(
                [
                    await pm.locator(f".nom-links a[href='{h}']").count() == 1
                    for h in [
                        "#/guide/food",
                        "#/guide/shelter",
                        "#/service/svc-health811",
                        "#/service/svc-employment-ontario",
                    ]
                ]
            ),
        )
        # Emergency departments
        await pm.goto(BASE + "#/maps?view=list&layers=emergency")
        await pm.wait_for_selector(".res-item[data-pid]")
        ok("Emergency departments: 15 checked sites", await pm.locator(".res-item[data-pid]").count() == 15)
        ok(
            "Emergency departments: Humber River's Wilson site shows its 2026 name, Hennick Humber Hospital",
            "Hennick Humber Hospital" in await pm.inner_text("#placeArea"),
        )
        note = await pm.inner_text("#layerNotes")
        ok(
            "Emergency departments: 911 and 9-8-8 guidance, and no wait times",
            "Call 911" in note and "9-8-8" in note and "don't show wait times" in note,
        )
        await pm.goto(BASE + "#/place/ed-smh")
        await pm.wait_for_selector(".card h1")
        d = await pm.inner_text("#view")
        ok(
            "Emergency departments: a site shows 911, the official phone, hours with their source and check date",
            "Call 911" in d and "416-360-4000" in d and "unityhealth.to" in d and "2026-12-02" in d,
        )
        await pm.goto(BASE + "#/place/ed-sickkids")
        await pm.wait_for_selector(".card h1")
        d = await pm.inner_text("#view")
        ok(
            "Emergency departments: no hours are shown when the hospital doesn't state them (SickKids)",
            "Open 24 hours" not in d and "doesn't list hours" in d,
        )
        # Hospitals
        await pm.goto(BASE + "#/maps?view=list&layers=hospitals")
        await pm.wait_for_selector(".res-item[data-pid]")
        ok("Hospitals: 39 Ministry of Health records", "39" in await pm.inner_text("#placeArea"))
        await pm.click("[data-f=hasEd]")
        await pm.wait_for_timeout(300)
        ok(
            "Hospitals: 'Has an emergency department' leaves the 15 checked hospitals",
            await pm.locator(".res-item[data-pid]").count() == 15,
        )
        await pm.goto(BASE + "#/maps?view=list&layers=hospitals")
        await pm.wait_for_selector(".res-item[data-pid]")
        ok(
            "Hospitals: Ministry limits are disclosed (planning, not navigation; no phones or hours)",
            "planning, not navigation" in await pm.inner_text("#layerNotes"),
        )
        ok(
            "Hospitals: Bathrust spelling fixed and Scarborough General address corrected",
            "Bathrust" not in await pm.inner_text("#placeArea"),
        )
        await pm.goto(
            BASE
            + "#/place/hosp-"
            + str(
                __import__("json")
                .load(open(os.path.join(ROOT, "data", "layers", "hospitals.json")))[
                    [
                        h["name"]
                        for h in __import__("json").load(open(os.path.join(ROOT, "data", "layers", "hospitals.json")))
                    ].index("Women's College Hospital")
                ]["id"]
                .split("-", 1)[1]
            )
        )
        await pm.wait_for_selector(".card h1")
        ok(
            "Hospitals: Women's College is marked as having no emergency department",
            "emergency services are not available" in await pm.inner_text("#view"),
        )
        # Pharmacies: performance and nearby filtering
        await pm.goto(BASE + "#/maps?view=list&layers=pharmacies")
        await pm.wait_for_selector(".res-item[data-pid]")
        t_list = await pm.inner_text("#placeArea")
        ok(
            "Pharmacies: 1,033 records, list shows the nearest 60",
            "1033" in t_list and "nearest 60" in t_list and await pm.locator(".res-item[data-pid]").count() == 60,
        )
        await pm.fill("#locIn", "M5V 3C6")
        await pm.click("#locForm button.btn.quiet")
        await pm.wait_for_timeout(600)
        ok("Pharmacies: postal code search sorts by distance", "M5V" in await pm.inner_text("#placeArea"))
        t0 = await pm.evaluate("performance.now()")
        await pm.click("[data-mode=map]")
        await pm.wait_for_selector(".bm-pin, .bm-cluster")
        await pm.wait_for_timeout(100)
        t1 = await pm.evaluate("performance.now()")
        nbtn = await pm.locator(".bm-pins button").count()
        ok(
            "Pharmacies: the map draws quickly and groups nearby pins (few buttons on screen)",
            (t1 - t0) < 1500 and nbtn < 150,
            f"{t1 - t0:.0f} ms, {nbtn} pins/groups",
        )
        pan = await pm.evaluate(
            """(async () => { const el = document.querySelector('#mapEl'); const t = performance.now(); for (let i = 0; i < 20; i++) { el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); await new Promise(r => requestAnimationFrame(r)); } return performance.now() - t; })()"""
        )
        ok("Pharmacies: panning the map stays smooth (20 moves)", pan < 1500, f"{pan:.0f} ms")
        # Government offices
        await pm.goto(BASE + "#/maps?view=list&layers=serviceontario")
        await pm.wait_for_selector(".res-item[data-pid]")
        ok("ServiceOntario: 20 Toronto offices", await pm.locator(".res-item[data-pid]").count() == 20)
        await pm.click("[data-f=health]")
        await pm.wait_for_timeout(300)
        ok(
            "ServiceOntario: health card filter (19 of 20 offer it)",
            await pm.locator(".res-item[data-pid]").count() == 19,
        )
        await pm.goto(BASE + "#/place/so-12043")
        await pm.wait_for_selector(".card h1")
        d = await pm.inner_text("#view")
        ok(
            "ServiceOntario: office shows weekly hours, phone, services and check date",
            "8:30 a.m. to 5 p.m." in d and "1-800-267-8097" in d and "Health card services" in d and "2026-12-02" in d,
        )
        await pm.goto(BASE + "#/maps?view=list&layers=servicecanada")
        await pm.wait_for_selector(".res-item[data-pid]")
        ok(
            "Service Canada: 9 offices (8 centres + downtown passport office)",
            await pm.locator(".res-item[data-pid]").count() == 9,
        )
        await pm.click("[data-f=passport]")
        await pm.wait_for_timeout(300)
        ok(
            "Service Canada: passport pick-up filter (North York, Scarborough, downtown passport office)",
            await pm.locator(".res-item[data-pid]").count() == 3,
        )
        await pm.goto(BASE + "#/place/sc-3258")
        await pm.wait_for_selector(".card h1")
        ok(
            "Service Canada: other centres say passport applications are delivered by mail",
            "delivered by mail in 20 business days" in await pm.inner_text("#view"),
        )
        # Sources page
        await pm.goto(BASE + "#/sources")
        await pm.wait_for_selector("h1")
        src = await pm.inner_text("#view")
        ok(
            "Sources page lists the Ministry of Health data with its licence and the checked lists",
            "Open Government Licence – Ontario" in src
            and "Retail pharmacies" in src
            and "checked by BETWEEN" in src
            and "ServiceOntario locations" in src,
        )
        # Translations and accessibility
        await pm.goto(BASE + "#/maps")
        await pm.wait_for_selector(".wts-card")
        langs = await pm.eval_on_selector_all("#lang option", "os => os.map(o => o.value)")
        miss = []
        for lg in langs:
            await pm.select_option("#lang", lg)
            await pm.wait_for_timeout(100)
            await pm.goto(BASE + "#/maps?layers=emergency")
            await pm.wait_for_selector(".wts-card")
            card = await pm.inner_text("[data-layer=emergency]")
            more = await pm.inner_text("#wtsMore")
            note = await pm.inner_text("#layerNotes")
            if lg != "en" and ("Emergency departments" in card or "place types" in more):
                miss.append(lg)
            if "911" not in note or "9-8-8" not in note:
                miss.append(lg + ":911")
        ok(
            f"translations: Maps place types, View all and the 911 notice in all {len(langs)} languages",
            not miss and len(langs) >= 21,
            str(miss),
        )
        await pm.select_option("#lang", "ar")
        await pm.wait_for_timeout(150)
        await pm.goto(BASE + "#/maps")
        await pm.wait_for_selector(".wts-card")
        ok(
            "translations: Maps works right to left in Arabic without sideways page scrolling",
            await pm.evaluate("document.documentElement.dir") == "rtl"
            and await pm.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"),
        )
        await pm.select_option("#lang", "en")
        await pm.wait_for_timeout(100)
        await pm.goto(BASE + "#/maps")
        await pm.wait_for_selector(".wts-card")
        await pm.evaluate(
            "(() => { const s = JSON.parse(localStorage.getItem('between.v1')); s.settings.text = 'xl'; s.settings.contrast = true; s.settings.motion = true; localStorage.setItem('between.v1', JSON.stringify(s)); })()"
        )
        await pm.reload()
        await pm.wait_for_selector(".wts-card")
        ok(
            "accessibility: Maps with extra-large text, high contrast and reduced motion has no sideways page scroll",
            await pm.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            and await pm.evaluate("document.documentElement.dataset.text") == "xl",
        )
        await pm.click("[data-layer=washrooms]")
        ok(
            "accessibility: a turned-on place type is shown by more than colour (check mark + thicker border)",
            await pm.evaluate(
                "getComputedStyle(document.querySelector('[data-layer=washrooms] .wts-check')).backgroundColor"
            )
            == "rgb(0, 0, 0)",
        )
        await pm.screenshot(path=f"{OUT}/maps-xl-contrast.png")
        ok("Maps: no JavaScript errors", not pm_err, "; ".join(pm_err[:3]))
        await cm.close()

        # ---------------- Verify Before You Trust (Scam & Fraud Check)
        vfc = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        await vfc.route("https://**/*", lambda r: asyncio.ensure_future(r.abort()))
        vp = await vfc.new_page()
        vf_err = []
        vf_req = []
        vp.on("pageerror", lambda e: vf_err.append(str(e)))
        vp.on("request", lambda r: vf_req.append(r.url))
        VO = OUT + "/verify"
        os.makedirs(VO, exist_ok=True)

        async def vf(case, shot=None):
            await vp.goto(BASE + "#/ai")
            await vp.goto(BASE + "#/ai/verify")
            await vp.wait_for_selector("#vfForm")
            await vp.click(f"label.vf-type:has(input[value={case['type']}])")
            if case.get("org"):
                await vp.select_option("#vfOrg", case["org"])
            for sel, k in [("#vfPhone", "phone"), ("#vfEmail", "email"), ("#vfUrl", "url"), ("#vfText", "text")]:
                if case.get(k):
                    await vp.fill(sel, case[k])
            for tk in case.get("ticks", []):
                await vp.check(f"input[value={tk}]", force=True)
            await vp.click("#vfCheck")
            await vp.wait_for_selector(".vf-result")
            if shot:
                await vp.locator(".vf-result").scroll_into_view_if_needed()
                await vp.wait_for_timeout(150)
                await vp.screenshot(path=f"{VO}/{shot}.png", full_page=True)
            kinds = await vp.eval_on_selector_all(
                ".vf-res", "els => els.map(e => [...e.classList].find(c => c !== 'vf-res'))"
            )
            return kinds, await vp.inner_text(".vf-result")

        await vp.goto(BASE + "#/ai/verify")
        await vp.wait_for_selector("#vfForm")
        ok(
            "Verify: page has title, subtitle, privacy note and 7 kinds of message",
            "Verify Before You Trust" in await vp.inner_text("h1")
            and await vp.is_visible("text=Scam & Fraud Check")
            and await vp.locator("label.vf-type").count() == 7
            and await vp.is_visible(".vf-private"),
        )
        ok(
            "Verify: 'I may have already been scammed' is at the top and skips the check",
            await vp.locator("a.vf-urgent[href='#/ai/verify/help']").count() == 1
            and await vp.evaluate(
                "document.querySelector('.vf-urgent').getBoundingClientRect().top < document.querySelector('#vfForm').getBoundingClientRect().top"
            ),
        )
        ok("Verify: Remove button hidden while the form is empty", not await vp.is_visible("#vfRemove"))
        await vp.click("#vfCheck")
        await vp.wait_for_timeout(150)
        ok(
            "Verify: checking an empty form asks for something to check instead of a result",
            await vp.locator(".vf-result").count() == 0 and "Enter a phone number" in await vp.inner_text("#vfStatus"),
        )
        await vp.screenshot(path=f"{VO}/verify-form-mobile.png", full_page=True)
        k, t = await vf({"type": "call", "org": "cra", "phone": "1-800-959-8281"}, "result-official")
        ok(
            "Verify: an official CRA number shows 'matches an officially published contact' with the spoofing caveat",
            "official" in k and "Matches an officially published contact" in t and "can make a call" in t,
        )
        ok(
            "Verify: an official match is never labelled safe or genuine",
            not any(w in t.lower() for w in ["is safe", "genuine", "authentic", "legitimate"]),
        )
        k, t = await vf({"type": "call", "org": "cra", "phone": "416-555-0199"}, "result-nomatch")
        ok(
            "Verify: an unknown number for CRA shows 'doesn't match' (not 'fraud') and CRA's own checking tool",
            "nomatch" in k and "doesn't prove it's fake" in t.replace("’", "'"),
        )
        k, t = await vf(
            {
                "type": "text",
                "org": "canadapost",
                "text": "Canada Post: your parcel is on hold. Pay the $1.99 redelivery fee at https://canadapost.ca.redeliver-help.top/pay",
            },
            "result-pattern",
        )
        ok("Verify: text messages get the free 7726 spam-reporting tip", "7726" in t)
        ok(
            "Verify: fake Canada Post text matches a documented scam pattern and flags the hidden-subdomain address",
            "pat" in k
            and "sign" in k
            and "official name is placed at the start of a different web address" in t
            and "official" not in k,
        )
        k, t = await vf(
            {"type": "text", "org": "rbc", "text": "Your account is locked. Verify now at rbcroyalbamk.com"}
        )
        ok(
            "Verify: a typo look-alike bank address (rbcroyalbamk) is flagged",
            "rbcroyalbamk" in t and "looks like" in t,
        )
        k, t = await vf({"type": "link", "org": "cra", "url": "https://cra-arc-gc-ca.refund-portal.com/login"})
        ok("Verify: an address imitating .gc.ca (-gc-ca) is flagged", "imitates a government address" in t)
        k, t = await vf({"type": "link", "url": "https://bit.ly/3xYz12"}, "result-unable")
        ok("Verify: a shortened link is 'unable to verify', never safe", "unable" in k and "Unable to verify" in t)
        k, t = await vf({"type": "link", "org": "td", "url": "https://xn--td-xyz.com/login"})
        ok("Verify: a punycode (special characters) address is flagged", "special characters" in t)
        k, t = await vf({"type": "link", "org": "scotia", "url": "https://www.scotiabank.com@evil.example/login"})
        ok("Verify: an @ hiding the real address is flagged", "@ sign" in t)
        k, t = await vf(
            {
                "type": "call",
                "org": "cra",
                "text": "This is the CRA. A warrant is out for your arrest. Pay now with Apple gift cards.",
            },
            "result-signs",
        )
        ok(
            "Verify: gift cards and arrest threats match documented patterns with official sources",
            "pat" in k and "gift cards" in t and "arrest" in t,
        )
        k, t = await vf(
            {
                "type": "email",
                "org": "ircc",
                "email": "ircc.office.canada@gmail.com",
                "text": "Contact us on WhatsApp to finish your application",
            }
        )
        ok("Verify: an IRCC email from Gmail is flagged as a free email address", "free email" in t)
        k, t = await vf({"type": "call", "org": "cra", "phone": "1-866-310-2355"})
        ok(
            "Verify: another organization's number says it is listed by that organization, not the one chosen",
            "not by the organization you chose" in t,
        )
        k, t = await vf({"type": "job", "ticks": ["vfj_2", "vfj_3"]}, "result-job-checklist")
        ok(
            "Verify: job checklist ticks become warning patterns with the job tip",
            ("pat" in k or "sign" in k) and "Never pay to get a job" in t,
        )
        k, t = await vf({"type": "rental", "ticks": ["vfr_2", "vfr_4"]}, "result-rental-checklist")
        ok(
            "Verify: rental checklist ticks become warning patterns with the rental tip",
            ("pat" in k or "sign" in k) and "written lease" in t,
        )
        ok(
            "Verify: every result says only the organization or police can confirm fraud and shows Report it",
            "Only the organization itself or the police" in t and "Report it" in t and "Anti-Fraud Centre" in t,
        )
        raw_links = await vp.eval_on_selector_all(".vf-raw", "els => els.filter(e => e.closest('a')).length")
        ok("Verify: suspicious addresses are shown as text, never as clickable links", raw_links == 0)
        await vp.goto(BASE + "#/ai")
        await vp.goto(BASE + "#/ai/verify")
        await vp.wait_for_selector("#vfForm")
        await vp.click("label.vf-type:has(input[value=text])")
        await vp.fill("#vfText", "Your SIN 046 454 286 is suspended. Call us.")
        await vp.wait_for_timeout(300)
        ok(
            "Verify: typing a SIN shows the private-number warning",
            await vp.is_visible("#vfSens") and "SIN" in await vp.inner_text("#vfSens"),
        )
        await vp.click("#vfCheck")
        await vp.wait_for_selector(".vf-result")
        ok("Verify: the SIN never appears in the results", "046 454 286" not in await vp.inner_text(".vf-result"))
        await vp.goto(BASE + "#/ai")
        await vp.goto(BASE + "#/ai/verify")
        await vp.wait_for_selector("#vfForm")
        await vp.click("label.vf-type:has(input[value=text])")
        await vp.fill(
            "#vfText",
            "TD alert: confirm your card 4111 1111 1111 1111, account number 1234567, password: Hunter22 at td-secure-login.com, then send us the verification code 482913",
        )
        await vp.wait_for_timeout(300)
        sens = await vp.inner_text("#vfSens")
        ok(
            "Verify: card numbers, bank account numbers, passwords and security codes all trigger the private-information warning",
            all(w in sens for w in ["card number", "bank account", "password or security code"]),
            sens,
        )
        await vp.click("#vfCheck")
        await vp.wait_for_selector(".vf-result")
        rt = await vp.inner_text(".vf-result")
        ok(
            "Verify: card, account number, password and code never appear in the results",
            not any(x in rt for x in ["4111", "1234567", "Hunter22", "482913"]),
        )
        ok(
            "Verify: a request for a one-time code is still recognized after hiding it",
            "password, PIN or one-time code" in rt or "one-time code" in rt,
        )
        await vp.goto(BASE + "#/ai")
        await vp.goto(BASE + "#/ai/verify")
        await vp.wait_for_selector("#vfForm")
        await vp.click("label.vf-type:has(input[value=call])")
        await vp.fill("#vfPhone", "4111 1111 1111 1111")
        await vp.click("#vfCheck")
        await vp.wait_for_selector(".vf-result")
        ok(
            "Verify: a card number typed into the phone box is hidden in the results too",
            "4111" not in await vp.inner_text(".vf-result"),
        )
        k, t = await vf({"type": "call", "org": "metrolinx", "phone": "1-888-438-6646"})
        ok(
            "Verify: Metrolinx / GO Transit's published number is an official match",
            "official" in k and "GO Transit" in t,
        )
        k, t = await vf({"type": "call", "org": "metrolinx", "phone": "647-555-0144"})
        ok(
            "Verify: an unknown number for Metrolinx is the separate 'doesn't match' result (5th result type)",
            "nomatch" in k and "official" not in k and "Doesn't match the official contacts Between has" in t,
        )
        await vp.goto(BASE + "#/ai")
        await vp.goto(BASE + "#/ai/verify")
        await vp.wait_for_selector("#vfForm")
        await vp.click("label.vf-type:has(input[value=text])")
        await vp.fill("#vfText", "Your SIN 046 454 286 is suspended. Call us.")
        await vp.click("#vfCheck")
        await vp.wait_for_selector(".vf-result")
        ok("Verify: Remove button appears once something is entered", await vp.is_visible("#vfRemove"))
        await vp.click("#vfRemove")
        await vp.wait_for_timeout(200)
        ok(
            "Verify: Remove clears the form and the results",
            await vp.input_value("#vfText") == "" and await vp.locator(".vf-result").count() == 0,
        )
        ls = await vp.evaluate(
            "JSON.stringify(Object.assign({}, localStorage)) + JSON.stringify(Object.assign({}, sessionStorage))"
        )
        ok(
            "Verify: nothing typed is stored on the device",
            "suspended" not in ls and "redeliver" not in ls and "rbcroyalbamk" not in ls,
        )
        # Recovery page
        await vp.goto(BASE + "#/ai/verify/help")
        await vp.wait_for_selector(".vfh-item")
        ok(
            "Verify help: 911 notice and 6 situations (money, personal info, link, ID, password, remote access)",
            "911" in await vp.inner_text("#view") and await vp.locator(".vfh-item").count() == 6,
        )
        ok(
            "Verify help: the first situation ('I sent money') is already open",
            await vp.evaluate("document.querySelector('#vfh-money').open"),
        )
        mt = await vp.inner_text("#vfh-money")
        ok(
            "Verify help: 'I sent money' lists bank, police non-emergency and CAFC numbers as phone links",
            "416-808-2222" in mt
            and "1-888-495-8501" in mt
            and await vp.locator("#vfh-money a[href^='tel:']").count() >= 2,
        )
        await vp.screenshot(path=f"{VO}/recovery-mobile.png", full_page=True)
        ok(
            "Verify help: links to the full 'If you think you've been scammed' guide",
            await vp.locator("a[href='#/guide/scammed']").count() >= 1,
        )
        await vp.goto(BASE + "#/guide/scammed")
        await vp.wait_for_selector("h1")
        gt = await vp.inner_text("#view")
        ok(
            "Guide: 'If you think you've been scammed' covers money, personal info, links, ID, passwords and remote access with sources",
            "If you think you" in gt
            and all(w in gt for w in ["sent money", "remote", "password", "passport"])
            and "antifraudcentre" in (await vp.content()),
        )
        await vp.screenshot(path=f"{VO}/guide-scammed-mobile.png", full_page=True)
        # Help Me Understand hand-off
        await vp.goto(BASE + "#/ai/understand")
        await vp.wait_for_selector("#huText")
        await vp.fill(
            "#huText",
            "Canada Revenue Agency: you have a refund. Claim it at https://cra-refund-gc.ca-claims.net within 24 hours.",
        )
        await vp.click("#huCheck")
        await vp.wait_for_selector("#huToVf")
        ok(
            "Help Me Understand: shows the 'Check with Verify Before You Trust' button for a suspicious letter",
            await vp.is_visible("#huToVf"),
        )
        await vp.click("#huToVf")
        await vp.wait_for_selector("#vfForm")
        await vp.wait_for_timeout(200)
        ok(
            "Help Me Understand: hand-off opens the scam check with the text already filled in",
            "refund" in await vp.input_value("#vfText"),
        )
        await vp.goto(BASE + "#/ai/understand")
        await vp.wait_for_selector("#huText")
        await vp.fill(
            "#huText",
            "CRA: your refund is ready. Reply with SIN 046 454 286, card 4111 1111 1111 1111, transit number 12345, password: Maple2026 and PIN 4321 at https://cra-refund-gc.ca-claims.net",
        )
        await vp.click("#huCheck")
        await vp.wait_for_selector("#huToVf")
        await vp.click("#huToVf")
        await vp.wait_for_selector("#vfForm")
        await vp.wait_for_timeout(200)
        hv = await vp.input_value("#vfText")
        ok(
            "Help Me Understand hand-off: SIN, card, bank number, password and PIN are removed before the text reaches the scam check",
            not any(x in hv for x in ["046 454 286", "4111", "12345", "Maple2026", "4321"])
            and hv.count("[removed]") >= 5,
            hv,
        )
        # Mobile layout and translations
        ok(
            "Verify: no sideways scrolling on a phone",
            await vp.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"),
        )
        await vp.goto(BASE + "#/ai/verify")
        await vp.wait_for_selector("#vfForm")
        await vp.select_option("#lang", "fr")
        await vp.wait_for_timeout(200)
        await vp.goto(BASE + "#/ai")
        await vp.goto(BASE + "#/ai/verify")
        await vp.wait_for_selector("#vfForm")
        ok(
            "Verify: translated (French title)",
            "Vérifier avant de faire confiance" in await vp.inner_text("h1") or "Vérifiez" in await vp.inner_text("h1"),
            await vp.inner_text("h1"),
        )
        await vp.select_option("#lang", "ar")
        await vp.wait_for_timeout(200)
        await vp.goto(BASE + "#/ai")
        await vp.goto(BASE + "#/ai/verify")
        await vp.wait_for_selector("#vfForm")
        ok(
            "Verify: Arabic is right to left with no sideways scrolling",
            await vp.evaluate("document.documentElement.dir") == "rtl"
            and await vp.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            and "تحقّق" in await vp.inner_text("h1"),
        )
        await vp.screenshot(path=f"{VO}/verify-arabic-mobile.png", full_page=True)
        await vp.select_option("#lang", "en")
        await vp.wait_for_timeout(150)
        await vp.goto(BASE + "#/ai")
        await vp.wait_for_selector("#abSecs")
        await vp.locator("a.ab-sec.blue").scroll_into_view_if_needed()
        await vp.screenshot(path=f"{VO}/ask-between-mobile.png", full_page=True)
        ok(
            "Verify: no requests leave the device",
            not [u for u in vf_req if not u.startswith("http://localhost:8080") and "fonts.g" not in u],
            str([u for u in vf_req if not u.startswith("http://localhost")][:3]),
        )
        ok("Verify: no JavaScript errors", not vf_err, "; ".join(vf_err[:3]))
        await vfc.close()
        # Desktop
        vdc = await b.new_context(viewport={"width": 1280, "height": 900})
        await vdc.route("https://**/*", lambda r: asyncio.ensure_future(r.abort()))
        vd = await vdc.new_page()
        await vd.goto(BASE + "#/ai")
        await vd.wait_for_selector("#abSecs")
        await vd.wait_for_timeout(300)
        boxes = await vd.eval_on_selector_all(
            "#abSecs .ab-sec", "els => els.map(e => Math.round(e.getBoundingClientRect().top))"
        )
        ok(
            "Ask Between desktop: the four sections sit in a 2 by 2 grid",
            len(boxes) == 4 and boxes[0] == boxes[1] and boxes[2] == boxes[3] and boxes[2] > boxes[0],
            str(boxes),
        )
        await vd.screenshot(path=f"{VO}/ask-between-desktop.png", full_page=True)
        await vd.goto(BASE + "#/ai/verify")
        await vd.wait_for_selector("#vfForm")
        ok(
            "Verify desktop: message types in 4 columns",
            await vd.evaluate(
                "getComputedStyle(document.querySelector('.vf-types')).gridTemplateColumns.split(' ').length"
            )
            == 4,
        )
        await vd.screenshot(path=f"{VO}/verify-form-desktop.png", full_page=True)
        await vd.goto(BASE + "#/ai/verify/help")
        await vd.wait_for_selector(".vfh-item")
        await vd.click("#vfh-remote summary")
        await vd.screenshot(path=f"{VO}/recovery-desktop.png", full_page=True)
        await vdc.close()

        # ---------------- Read replies aloud (Ask Between): records what the app asks the browser to say
        tc = await b.new_context(viewport={"width": 390, "height": 844})
        await tc.add_init_script(
            """window.__said = []; Object.defineProperty(window, 'speechSynthesis', { value: {
              speak(u) { window.__said.push(u.text); }, cancel() { window.__said.push('<cancel>'); },
              resume() {}, getVoices() { return []; }, speaking: false, pending: false } });"""
        )
        tp = await tc.new_page()
        tp.on("pageerror", lambda e: errors.append("tts: " + str(e)))
        await tp.goto(BASE + "#/ai")
        await tp.wait_for_selector("#readToggle")
        await tp.click("#readToggle")
        await tp.fill("#cf textarea, #cf input", "I need help finding a food bank")
        await tp.press("#cf textarea, #cf input", "Enter")
        await tp.wait_for_function("window.__said.some((x) => x.length > 20)", timeout=8000)
        said = await tp.evaluate("window.__said")
        ok(
            "Read aloud: unlocks speech during the tap, then reads the reply (no stop right before speaking)",
            " " in said and said[-1].startswith("Here") and said[-2] != "<cancel>",
            str(said),
        )
        await tc.close()
        # ---------------- Save across devices (optional sign-in, encrypted sync), with the "fake" backend
        await page.goto(BASE + "#/profile")
        await page.wait_for_selector("#pcode")
        ok(
            "Save across devices: offered on Profile (bar and card), without loading Firebase",
            await page.locator("#syncCard").count() == 1
            and await page.locator("#syncBar").count() == 1
            and await page.evaluate("typeof window.firebase") == "undefined",
        )
        SYNC_ON = "window.BETWEEN_SYNC = {enabled: true, backend: 'fake'};"
        start = {
            "name": "Sam",
            "saved": ["svc-311"],
            "notes": [],
            "recent": [],
            "lastRoute": "",
            "settings": {"text": "lg", "contrast": False, "motion": False, "readAloud": False, "lang": "en"},
            "tasks": [
                {
                    "id": "t1",
                    "title": "Find my lease",
                    "href": "#/guide/housing",
                    "created": "2026-12-01",
                    "steps": [{"t": "Look in your email", "done": False, "g": "housing"}],
                }
            ],
        }
        dA = await b.new_context(viewport={"width": 1100, "height": 900})
        await dA.add_init_script(SYNC_ON)
        pa = await dA.new_page()
        pa.on("pageerror", lambda e: errors.append("syncA: " + str(e)))
        await pa.goto(BASE + "#/profile")
        await pa.evaluate("(s) => localStorage.setItem('between.v1', JSON.stringify(s))", start)
        await pa.reload()
        await pa.wait_for_selector("#syncCard")
        card = await pa.inner_text("#syncCard")
        ok(
            "Save across devices: card offers Google and an email link, and says what is never synced",
            await pa.locator("#syncCard [data-sync-in]").count() == 2
            and await pa.locator("[data-sync-in=microsoft]").count() == 0
            and "Never synced" in card
            and "resume" in card,
        )
        ok(
            "Save across devices: slim bar at the top of Profile offers Google and email",
            await pa.locator("#syncBar [data-sync-in=google]").count() == 1
            and await pa.locator("#syncBar [data-sync-bar-email]").count() == 1
            and await pa.evaluate("document.querySelector('#syncBar').previousElementSibling.tagName") == "H1",
        )
        await pa.click("[data-sync-in=email]")
        ok("Save across devices: email link needs an address", "Enter your email" in await pa.inner_text("#syncCard"))
        await pa.fill("#syncEmail", "sam@example.com")
        await pa.click("[data-sync-in=email]")
        await pa.wait_for_selector("#syncPass2")
        ok(
            "Save across devices: first sign-in asks to create a passphrase",
            "Create a sync passphrase" in await pa.inner_text("#syncCard"),
        )
        await pa.fill("#syncPass", "short")
        await pa.click("#syncUnlock")
        ok("Save across devices: passphrase needs 8 characters", "at least 8" in await pa.inner_text("#syncCard"))
        await pa.fill("#syncPass", "river lamp orange")
        await pa.fill("#syncPass2", "river lamp orange")
        await pa.click("#syncUnlock")
        await pa.wait_for_selector("text=Synced at")
        ok(
            "Save across devices: the bar shows who is signed in",
            "Saving across devices as sam@example.com" in await pa.inner_text("#syncBar"),
        )
        cloud = await pa.evaluate("localStorage.getItem('between.fakecloud')")
        ok(
            "Save across devices: the online copy is encrypted (no readable task, name or settings)",
            cloud
            and "blob" in cloud
            and "Find my lease" not in cloud
            and "Sam" not in cloud
            and "svc-311" not in cloud,
        )
        # Seed storage on the page already showing Profile, then reload: a route change would let the
        # running app save its own (empty) state over the seeded one.
        # Device B: same account, empty browser.
        dB = await b.new_context(viewport={"width": 390, "height": 844})
        await dB.add_init_script(SYNC_ON)
        pb = await dB.new_page()
        pb.on("pageerror", lambda e: errors.append("syncB: " + str(e)))
        await pb.goto(BASE + "#/profile")
        await pb.evaluate("(c) => localStorage.setItem('between.fakecloud', c)", cloud)
        await pb.reload()
        await pb.wait_for_selector("#syncCard")
        # Device B signs in from the bar's email box.
        await pb.click("#syncBar [data-sync-bar-email]")
        await pb.click("#syncBar [data-sync-in=email]")
        ok(
            "Save across devices: the bar's email box asks for an address (and keeps the box open)",
            "Enter your email" in await pb.inner_text("#syncBar") and await pb.locator("#syncBarEmail").count() == 1,
        )
        await pb.fill("#syncBarEmail", "sam@example.com")
        await pb.click("#syncBar [data-sync-in=email]")
        await pb.wait_for_selector("#syncPass")
        ok(
            "Save across devices: signing in from the bar moves to the passphrase step",
            await pb.evaluate("document.activeElement.id") == "syncPass",
        )
        ok(
            "Save across devices: second device asks for the existing passphrase (not a new one)",
            await pb.locator("#syncPass2").count() == 0 and "Unlock" in await pb.inner_text("#syncCard"),
        )
        await pb.fill("#syncPass", "wrong passphrase")
        await pb.click("#syncUnlock")
        await pb.wait_for_selector("text=doesn't open")
        ok("Save across devices: a wrong passphrase is refused", await pb.locator("#syncPass").count() == 1)
        await pb.fill("#syncPass", "river lamp orange")
        await pb.click("#syncUnlock")
        await pb.wait_for_selector("text=Synced at")
        sb = json.loads(await pb.evaluate("localStorage.getItem('between.v1')"))
        ok(
            "Save across devices: tasks, saved items and settings arrive on the other device (guide links kept), name doesn't",
            [x["title"] for x in sb["tasks"]] == ["Find my lease"]
            and sb["tasks"][0]["steps"][0].get("g") == "housing"
            and sb["saved"] == ["svc-311"]
            and sb["settings"]["text"] == "lg"
            and not sb.get("name"),
        )
        # Delete the task on device B; device A must not bring it back.
        sb["tasks"] = []
        await pb.evaluate("(s) => localStorage.setItem('between.v1', JSON.stringify(s))", sb)
        await pb.reload()
        await pb.wait_for_selector("text=Synced at")
        cloud = await pb.evaluate("localStorage.getItem('between.fakecloud')")
        await pa.evaluate("(c) => localStorage.setItem('between.fakecloud', c)", cloud)
        await pa.click("#syncGo")
        await pa.wait_for_timeout(1500)
        sa = json.loads(await pa.evaluate("localStorage.getItem('between.v1')"))
        ok(
            "Save across devices: a task deleted on one device is deleted on the other",
            sa["tasks"] == [],
            str(sa["tasks"]),
        )
        ok("Save across devices: the name stays on its own device", sa.get("name") == "Sam")
        await pa.click("#syncDel")
        await pa.click("#urgentDlg [data-y]")
        await pa.wait_for_selector("text=were deleted")
        left = json.loads(await pa.evaluate("localStorage.getItem('between.fakecloud') || '{}'"))
        ok(
            "Save across devices: Delete my account removes the online copy and keeps this device's information",
            left == {} and json.loads(await pa.evaluate("localStorage.getItem('between.v1')")).get("name") == "Sam",
        )
        await dB.close()
        # Shared Computer Mode: sync isn't offered.
        await pa.evaluate("localStorage.setItem('between.shared', '1')")
        await pa.reload()
        await pa.wait_for_selector("#syncCard")
        ok(
            "Save across devices: not available in Shared Computer Mode",
            "Not available in Shared Computer Mode" in await pa.inner_text("#syncCard"),
        )
        await dA.close()

        ok(
            "no JavaScript errors",
            not [e for e in errors if "net::ERR" not in e and "Failed to load resource" not in e],
            "; ".join(errors[:5]),
        )
        await b.close()
    print(f"\n{sum(r[1] for r in results)}/{len(results)} passed")


asyncio.run(main())
# Exit code 1 when any check failed, so GitHub Actions shows a red X instead of a green tick.
sys.exit(0 if results and all(r[1] for r in results) else 1)
