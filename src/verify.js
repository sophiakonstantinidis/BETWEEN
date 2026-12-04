  /* ================================================================ Verify Before You Trust (Scam & Fraud Check)
   * Runs only on this device: no network requests, nothing saved, links are never opened or linked.
   * It compares what the person enters with a hand-verified directory of official contacts
   * (tools/sources/verified/contacts.json) and with scam patterns that official sources document.
   * It never says something is safe or genuine, and it can't confirm that a message is fraudulent.
   * Reuses Help Me Understand: huAnalyze (phones, emails, links), HU_SCAM, huSensitive and huRedact. */
  const VF = /*__VERIFY_DATA__*/;
  const VF_GROUPS = ["gov", "city", "telecom", "bank", "payment", "utility", "delivery", "transit", "retail", "jobs", "help"];
  const vfOrg = (id) => VF.orgs.find((o) => o.id === id);
  const vfFam = (id) => VF.families.find((f) => f.id === id);
  let vfHandoff = null; // text passed from Help Me Understand (memory only, cleared once read)

  /* ---- How old is the directory? ---- */
  function vfAgeMonths() {
    const d = new Date(VF.checked + "T00:00:00");
    const now = todayLocal();
    return (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth()) - (now.getDate() < d.getDate() ? 1 : 0);
  }
  const vfStale = () => vfAgeMonths() >= 6;
  const vfExpired = () => vfAgeMonths() >= 12;
  const vfDate = () => { try { return new Date(VF.checked + "T12:00:00").toLocaleDateString((LANG_META[S.settings.lang] || LANG_META.en).html, { year: "numeric", month: "long", day: "numeric" }); } catch { return VF.checked; } };

  /* ---- Phone numbers ---- */
  function vfDigits(s) {
    let d = String(s || "").replace(/[^\d]/g, "");
    if (d.length === 11 && d[0] === "1") d = d.slice(1);
    return d;
  }
  const VF_PHONES = (() => {
    const m = new Map();
    for (const o of VF.orgs) for (const p of o.phones || []) {
      const k = vfDigits(p.n);
      if (!m.has(k)) m.set(k, []);
      m.get(k).push({ org: o, p });
    }
    return m;
  })();

  /* ---- Web addresses ---- */
  const VF_SHORT = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "buff.ly", "rebrand.ly", "cutt.ly", "shorturl.at", "rb.gy", "tiny.cc", "t.ly", "s.id", "lnkd.in"];
  const VF_FREEMAIL = ["gmail.com", "googlemail.com", "outlook.com", "hotmail.com", "hotmail.ca", "live.com", "live.ca", "msn.com", "yahoo.com", "yahoo.ca", "ymail.com", "aol.com", "icloud.com", "me.com", "proton.me", "protonmail.com", "gmx.com", "mail.com"];
  const vfUnder = (host, d) => host === d || host.endsWith("." + d);
  // Parse what the person typed into a host name, without ever fetching it.
  function vfHost(input) {
    let s = String(input || "").trim().replace(/^[<("'\s]+|[>)"'.,;:\s]+$/g, "");
    if (!s) return null;
    const out = { raw: s, host: "", userinfo: false, nonAscii: false, ip: false };
    const hostPart = s.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").split(/[/?#]/)[0];
    out.userinfo = hostPart.includes("@");
    out.nonAscii = /[^\x00-\x7f]/.test(hostPart.split("@").pop());
    try {
      const u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(s) ? s : "http://" + s);
      out.host = u.hostname.replace(/\.$/, "").toLowerCase();
    } catch { out.host = hostPart.split("@").pop().split(":")[0].toLowerCase(); }
    out.ip = /^\d{1,3}(\.\d{1,3}){3}$/.test(out.host) || out.host.startsWith("[");
    return out.host ? out : null;
  }
  // Registrable part of a host name, good enough for the domains in this directory.
  function vfBase(host) {
    const p = host.split(".");
    const two = ["gc.ca", "on.ca", "co.uk", "com.au", "co.in", "com.br"];
    const n = two.includes(p.slice(-2).join(".")) ? 3 : 2;
    return p.slice(-n).join(".");
  }
  const vfLabel = (base) => base.split(".")[0];
  const vfFold = (s) => s.toLowerCase().replace(/rn/g, "m").replace(/vv/g, "w").replace(/0/g, "o").replace(/[1l|]/g, "l").replace(/3/g, "e").replace(/5/g, "s").replace(/[-_.]/g, "");
  function vfLev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  // Which organizations (and government families) list this host as official.
  function vfOfficial(host) {
    const orgs = VF.orgs.filter((o) => (o.domains || []).some((d) => vfUnder(host, d)));
    const fams = VF.families.filter((f) => f.domains.some((d) => vfUnder(host, d)));
    return { orgs, fams };
  }
  // Warning signs in a host name. `claim` is the organization the message says it's from (or null).
  function vfHostSigns(h, claim) {
    const signs = [];
    if (!h) return signs;
    const host = h.host;
    if (h.userinfo) signs.push({ k: "vfs_userinfo" });
    if (h.ip) signs.push({ k: "vfs_ip" });
    if (h.nonAscii || host.split(".").some((l) => l.startsWith("xn--"))) signs.push({ k: "vfs_idn" });
    if (VF_SHORT.includes(host)) signs.push({ k: "vfs_short", unable: true });
    if (/(^|[.-])gc-ca([.-]|$)|-gc\.ca$|canada-ca\./.test(host)) signs.push({ k: "vfs_gcca" });
    const off = vfOfficial(host);
    if (off.orgs.length || off.fams.length) return signs;
    const all = VF.orgs.filter((o) => (o.domains || []).length);
    // An official domain placed at the start of someone else's address, e.g. canadapost.ca.delivery-help.com
    const hidden = all.find((o) => o.domains.some((d) => host.includes(d + ".") || host.includes(d + "-") || host.startsWith(d.split(".")[0] + "-")));
    if (hidden) signs.push({ k: "vfs_subdomain", org: hidden });
    const label = vfLabel(vfBase(host));
    const flat = host.replace(/[.-]/g, "");
    const pool = claim ? [claim, ...all.filter((o) => o !== claim)] : all;
    for (const o of pool) {
      if (signs.some((s) => s.k === "vfs_lookalike")) break;
      const labels = (o.domains || []).map((d) => vfLabel(vfBase(d)));
      const brands = (o.brand || []).filter(Boolean);
      const brandHit = brands.some((b) => b.length >= 4 ? flat.includes(b) : host.split(/[.-]/).some((part) => part === b || part.startsWith(b) && /\d/.test(part.slice(b.length))));
      const typo = labels.some((l) => l.length >= 5 && label !== l && (vfLev(label, l) <= (l.length >= 8 ? 2 : 1) || vfFold(label) === vfFold(l)));
      if (brandHit || typo) signs.push({ k: "vfs_lookalike", org: o });
    }
    return signs;
  }

  /* ---- Documented scam patterns and warning signs in the words of a message ----
   * kind "p": something an official source says the real organization never does, or a documented scam.
   * kind "s": a common warning sign that doesn't prove anything on its own.
   * `src` lists [organization id, source index] so the result can say who documented it. */
  const VF_PAT = [
    { id: "giftcard", kind: "p", re: /gift ?cards?|cartes?[- ]cadeaux|prepaid (?:credit |visa |debit )?cards?|cartes? pr[ée]pay[ée]es?|(?:itunes|apple|google play|steam|amazon) (?:gift )?cards?/i, src: [["cra", 1], ["ircc", 0], ["amazon", 1], ["torontohydro", 0]] },
    { id: "crypto", kind: "p", re: /bitcoin|\bbtc\b|crypto ?currenc|\bcrypto\b|cryptomonnaie|ethereum|\busdt\b|tether|bitcoin atm/i, src: [["cra", 1], ["torontohydro", 0]] },
    { id: "arrest", kind: "p", re: /\barrest|warrant|deport|\bjail\b|prison|police (?:will|are|officers?) (?:come|be sent|on their way)|legal action against you|expuls|mandat d['’]arr[êe]t|arrestation/i, src: [["cra", 1], ["ircc", 0], ["cbsa", 1]] },
    { id: "disconnect", kind: "p", re: /(?:disconnect|shut ?off|cut off|turn(?:ed)? off).{0,50}(?:power|hydro|electric|gas|heat)|(?:power|hydro|electricity|gas) (?:will be |is being )?(?:disconnect|shut ?off|cut off)/i, src: [["torontohydro", 0], ["enbridge", 0]] },
    { id: "refund", kind: "p", re: /(?:refund|rebate|reimburs|rembours|tax credit|benefit payment).{0,80}(?:e-?transfer|interac|click|tap|link|https?:|reply|deposit)/i, src: [["cra", 1], ["mof", 1]] },
    { id: "delivery", kind: "p", re: /(?:package|parcel|delivery|shipment|colis|livraison|courier).{0,90}(?:fee|pay|payment|duty|duties|customs|redeliver|re-deliver|\$\s?\d)|(?:fee|pay|payment|duty).{0,40}(?:release|redeliver|re-deliver).{0,30}(?:package|parcel|delivery)/i, src: [["canadapost", 0], ["fedex", 0], ["cbsa", 0]] },
    { id: "code", kind: "p", re: /(?:send|share|give|provide|confirm|tell|read|enter|verify)(?: us| me)?(?: your| the)?.{0,30}(?:one[- ]time (?:pass)?code|verification code|security code|\botp\b|passcode|password|\bpin\b|mot de passe|code de v[ée]rification)/i, src: [["banks", 0], ["bmo", 0], ["telus", 1], ["etr407", 1]] },
    { id: "sin", kind: "p", re: /(?:provide|confirm|send|verify|give|enter|need|update).{0,50}(?:social insurance|\bSIN\b|\bNAS\b|num[ée]ro d['’]assurance sociale)|(?:social insurance number|\bSIN\b|\bNAS\b).{0,50}(?:suspend|block|compromis|crime|fraud|frozen|expired)/, src: [["servicecanada", 0], ["cbsa", 0], ["passport", 1]] },
    { id: "remote", kind: "p", re: /anydesk|teamviewer|remote (?:access|desktop|control)|screen ?shar|quick ?support|ultraviewer|rustdesk|connectwise|logmein|(?:download|install) (?:this|the|an|our|a) (?:app|application|software|program)|acc[èe]s [àa] distance/i, src: [["banks", 1], ["scotia", 1], ["amazon", 0]] },
    { id: "etransfer", kind: "p", re: /(?:reference (?:number|#|no)|num[ée]ro de r[ée]f[ée]rence).{0,50}(?:e-?transfer|interac|virement)|(?:e-?transfer|interac|virement).{0,60}reference (?:number|#|no)/i, src: [["interac", 1]] },
    { id: "toll", kind: "p", re: /(?:\b407\b|toll|p[ée]age).{0,80}(?:unpaid|balance|outstanding|pay now|overdue|suspend|past due)/i, src: [["etr407", 0]] },
    { id: "fine", kind: "p", re: /(?:parking|speeding|traffic|red light) (?:ticket|fine|violation|infraction)|(?:unpaid|outstanding|overdue) (?:ticket|fine)|amende (?:de stationnement|impay[ée]e)/i, src: [["serviceontario", 1]] },
    { id: "govmoney", kind: "p", re: /you (?:are|have been) (?:eligible|approved|selected) (?:for|to receive)|one[- ]time (?:payment|benefit|grant)|claim your (?:payment|benefit|refund|rebate|grant)|reply (?:y|yes) to (?:receive|claim|obtain|get)|\breply y\b/i, src: [["mof", 1], ["cafc", 0]] },
    { id: "recovery", kind: "p", re: /(?:recover|get back|retrieve|reclaim|r[ée]cup[ée]rer).{0,40}(?:your )?(?:lost )?(?:money|funds|losses|investment|crypto|savings)|fund(?:s)? recovery/i, src: [["cafc", 0]] },
    { id: "investigator", kind: "p", re: /fraud (?:department|investigator|investigation team)|bank investigator|help (?:us )?catch|undercover|(?:safe|secure|protected) account|move (?:your )?(?:money|funds|savings)|transfer (?:your )?(?:money|funds|savings) to (?:a )?(?:safe|secure|new)/i, src: [["cafc", 0], ["banks", 0]] },
    { id: "jobfee", kind: "p", re: /(?:pay|fee|deposit|purchase|buy).{0,40}(?:training|starter kit|equipment|uniform|registration|unlock|upgrade|application|background check|work permit)|(?:upfront|up-front|in advance).{0,20}(?:fee|payment|deposit)|upgrade fee|unlock payment/i, src: [["indeed", 0]] },
    { id: "jobmoney", kind: "p", re: /(?:receive|deposit|cash|forward|transfer).{0,40}(?:cheque|check|payment|money|funds).{0,80}(?:send|forward|transfer|keep|return|the rest|remaining|difference)|money mule|(?:send|receive) money (?:for|on behalf of) (?:us|the company|your employer)/i, src: [["indeed", 1]] },
    { id: "rental", kind: "p", re: /(?:deposit|first month|e-?transfer|send).{0,60}(?:before|without|prior to).{0,40}(?:view|viewing|seeing|lease|showing|visit)|(?:out of (?:the )?country|abroad|overseas|travel(?:l)?ing|missionary|working away).{0,80}(?:keys?|deposit|rent|mail)/i, src: [] },
    { id: "invest", kind: "p", re: /guaranteed (?:return|profit|income)|risk[- ]free (?:investment|profit|return)|double your (?:money|investment)|\d{2,3}\s?% (?:return|profit|interest) (?:per|a|every) (?:day|week|month)|trading platform/i, src: [] },
    { id: "overpay", kind: "p", re: /overpaid|overpayment|paid (?:you )?(?:too much|extra|more than)|send (?:back )?the (?:difference|extra|balance)/i, src: [["paypal", 0]] },
    { id: "qr", kind: "p", re: /(?:scan|use) (?:the |this )?qr code.{0,80}(?:bank|payment|confirm|verify|receive|account)/i, src: [] },
    { id: "urgent", kind: "s", re: /\burgent|immediately|right away|within (?:24|48) hours|final (?:notice|warning|reminder)|act now|last chance|expires? today|avoid (?:suspension|penalt)|account (?:will be |has been )?(?:suspended|locked|closed|deactivated)|imm[ée]diatement|dernier avis/i, src: [["banks", 0]] },
    { id: "click", kind: "s", re: /(?:click|tap|follow|visit|open|use) (?:on )?(?:the |this |our )?(?:link|button|url)|click here|cliquez/i, src: [["canadapost", 0]] },
    { id: "verify", kind: "s", re: /(?:verify|confirm|update|validate|unlock|reactivate|restore) (?:your )?(?:account|identity|information|details|payment|billing|card)/i, src: [["canadapost", 0]] },
    { id: "secret", kind: "s", re: /(?:don['’]?t|do not) tell (?:anyone|your bank|your family|the bank)|keep (?:this|it) (?:secret|confidential|between us)/i, src: [] },
    { id: "prize", kind: "s", re: /you(?:['’]ve| have) won|\bwinner\b|congratulations.{0,40}(?:won|selected|prize)|\bprize\b|lottery|sweepstake|gagnant/i, src: [["walmart", 0]] },
    { id: "chatapp", kind: "s", re: /whatsapp|telegram|signal app|text (?:me|us) on|move (?:this|the conversation) to|contact (?:me|us) on (?:facebook|instagram|tiktok)/i, src: [["indeed", 0]] },
  ];
  // The CAFC, Competition Bureau and Indeed pages these patterns come from (no organization entry of their own).
  const VF_GENSRC = {
    rental: [["Rental scam warning signs (Competition Bureau)", "https://www.canada.ca/en/competition-bureau/news/2018/08/rental-scam-no-room-for-error.html"]],
    invest: [["Investment fraud (Canadian Anti-Fraud Centre)", "https://antifraudcentre-centreantifraude.ca/scams-fraudes/investment-investissement-eng.htm"]],
    qr: [["Protecting yourself online (Canadian Anti-Fraud Centre)", "https://antifraudcentre-centreantifraude.ca/features-vedette/2024/10/protecting-yourself-protegez-vous-eng.htm"]],
    jobfee: [["Job scams (Canadian Anti-Fraud Centre)", "https://antifraudcentre-centreantifraude.ca/scams-fraudes/job-emploi-eng.htm"]],
    jobmoney: [["Job scams (Canadian Anti-Fraud Centre)", "https://antifraudcentre-centreantifraude.ca/scams-fraudes/job-emploi-eng.htm"]],
    secret: [["Recognize and report fraud (FedEx)", "https://www.fedex.com/en-au/report-fraud.html"]],
  };
  function vfSourceLinks(p) {
    const links = [];
    for (const [oid, i] of p.src || []) {
      const o = vfOrg(oid);
      if (o && o.sources[i]) links.push([o.name, o.sources[i]]);
    }
    for (const l of VF_GENSRC[p.id] || []) links.push(l);
    const seen = new Set();
    return links.filter(([, u]) => !seen.has(u) && seen.add(u)).slice(0, 3);
  }
  function vfPatterns(text) {
    const out = [];
    for (const p of VF_PAT) { const m = text.match(p.re); if (m) out.push({ ...p, quote: m[0] }); }
    // Help Me Understand's own scam words are the same idea; count them once.
    if (!out.some((x) => x.kind === "p") && typeof HU_SCAM !== "undefined") { const m = text.match(HU_SCAM); if (m) out.push({ ...VF_PAT.find((p) => p.id === "arrest"), id: "hu", quote: m[0] }); }
    return out;
  }

  /* ---- Checklists (job and rental offers), from the CAFC, Indeed and the Competition Bureau ---- */
  const VF_CL = {
    job: { keys: ["vfj_1", "vfj_2", "vfj_3", "vfj_4", "vfj_5", "vfj_6", "vfj_7", "vfj_8"], tip: "vf_tip_job",
      src: [["Job scams (Canadian Anti-Fraud Centre)", "https://antifraudcentre-centreantifraude.ca/scams-fraudes/job-emploi-eng.htm"], ["Guidelines for a safe job search (Indeed)", "https://ca.indeed.com/help/job-seekers/articles/216354123-guidelines-for-a-safe-job-search"]] },
    rental: { keys: ["vfr_1", "vfr_2", "vfr_3", "vfr_4", "vfr_5", "vfr_6", "vfr_7"], tip: "vf_tip_rental",
      src: [["Rental scam: no room for error (Competition Bureau)", "https://www.canada.ca/en/competition-bureau/news/2018/08/rental-scam-no-room-for-error.html"]] },
  };

  /* ---- The check ---- */
  function vfRun(input) {
    const claim = input.org ? vfOrg(input.org) : null;
    const res = { claim, official: [], nomatch: [], patterns: [], signs: [], unable: [], checklist: [], inputs: [] };
    const text = (input.text || "").slice(0, HU_MAX_TEXT);
    const fromText = text ? huAnalyze(text) : { phones: [], emails: [], webs: [] };
    // Phone numbers: the one typed in, plus any printed in the message.
    const phones = [...new Set([input.phone, ...fromText.phones].filter((x) => x && vfDigits(x).length >= 3))];
    // Email addresses: the sender, plus any in the message.
    const emails = [...new Set([input.email, ...fromText.emails].filter((x) => x && /@/.test(x)).map((x) => x.trim()))];
    // Links: the one typed in, the ones Help Me Understand found, plus any http(s) or www address of any ending.
    const extra = text.match(/\bhttps?:\/\/[^\s<>"'()]+|\bwww\.[^\s<>"'()]+|\b[a-z0-9][a-z0-9-]{1,62}(?:\.[a-z0-9-]{1,62})*\.(?:top|xyz|online|site|info|live|click|link|shop|app|cc|vip|icu|cn|ru|io|me|co|us|biz|pro|club|support|help|services?|rest|work|buzz|sbs|cfd)\b(?:\/[^\s<>"'()]*)?/gi) || [];
    let urls = [...new Set([input.url, ...fromText.webs, ...extra].filter(Boolean).map((x) => x.replace(/[.,;:!?]+$/, "")))];
    // A shorter match inside a longer address (canadapost.ca inside canadapost.ca.redeliver-help.top) is not
    // a separate address: drop it so it can never be reported as official.
    const hostOf = (u) => (vfHost(u) || {}).host || "";
    const hosts = urls.map(hostOf);
    const raw = text + " " + (input.url || "");
    urls = urls.filter((u, i) => {
      const h = hosts[i];
      if (!h) return false;
      if (hosts.some((o, j) => j !== i && o !== h && (o.includes(h + ".") || o.includes(h + "-") || o.endsWith("." + h) === false && o.includes("." + h + ".")))) return false;
      // Also check the original text: the match may have been cut from a longer host name.
      const re = new RegExp("[a-z0-9-]" + h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "|" + h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[.-][a-z0-9]", "i");
      return !re.test(raw.replace(/https?:\/\/|www\./gi, " "));
    }).slice(0, 8);
    const expired = vfExpired();

    for (const ph of phones) {
      res.inputs.push(ph);
      const hits = VF_PHONES.get(vfDigits(ph)) || [];
      if (hits.length && !expired) {
        const mine = claim ? hits.filter((x) => x.org === claim) : hits;
        if (mine.length) res.official.push({ v: ph, kind: "phone", org: mine[0].org, what: mine[0].p.label });
        else res.official.push({ v: ph, kind: "phone", org: hits[0].org, what: hits[0].p.label, other: true });
      } else if (claim && (claim.phones || []).length && !expired) res.nomatch.push({ v: ph, org: claim, many: claim.manyNumbers, tool: claim.tool });
      else res.unable.push({ v: ph });
    }
    for (const em of emails) {
      res.inputs.push(em);
      const dom = em.split("@").pop().toLowerCase().replace(/[>)\].,;:]+$/, "");
      const h = vfHost(dom);
      if (!h) continue;
      const off = vfOfficial(h.host);
      const known = (VF.orgs.flatMap((o) => (o.emails || []).map((e) => ({ o, e })))).find((x) => x.e.a.toLowerCase() === em.toLowerCase());
      if ((off.orgs.length || off.fams.length) && !expired) {
        const o = claim && off.orgs.includes(claim) ? claim : off.orgs[0];
        if (o) res.official.push({ v: em, kind: "email", org: o, what: known ? known.e.label : null, other: claim && !off.orgs.includes(claim) && !(claim.family && off.fams.some((f) => f.id === claim.family)) });
        else res.official.push({ v: em, kind: "email", fam: off.fams[0], other: !!claim && claim.family !== off.fams[0].id });
      } else {
        if (VF_FREEMAIL.includes(h.host) && claim) res.signs.push({ k: "vfs_freemail", quote: em });
        for (const s of vfHostSigns(h, claim)) res.signs.push({ ...s, quote: em });
        if (claim && (claim.domains || []).length && !expired) res.nomatch.push({ v: em, org: claim });
        else if (!VF_FREEMAIL.includes(h.host)) res.unable.push({ v: em });
      }
    }
    for (const u of urls) {
      const h = vfHost(u);
      if (!h || res.inputs.includes(u)) continue;
      // Skip the domain part of an email address the message already showed.
      if (emails.some((e) => e.toLowerCase().endsWith("@" + h.host))) continue;
      res.inputs.push(u);
      const off = vfOfficial(h.host);
      const hs = vfHostSigns(h, claim);
      hs.forEach((s) => res.signs.push({ ...s, quote: u }));
      if (hs.some((s) => s.unable)) { res.unable.push({ v: u }); continue; }
      if (hs.some((s) => ["vfs_userinfo", "vfs_ip", "vfs_idn"].includes(s.k))) continue;
      if ((off.orgs.length || off.fams.length) && !expired) {
        const o = claim && off.orgs.includes(claim) ? claim : (claim && claim.family && off.fams.some((f) => f.id === claim.family) ? null : off.orgs[0]);
        if (o) res.official.push({ v: h.host, kind: "web", org: o, other: claim && o !== claim });
        else res.official.push({ v: h.host, kind: "web", fam: off.fams.find((f) => !claim || f.id === claim.family) || off.fams[0] });
      } else if (claim && (claim.domains || []).length && !expired) res.nomatch.push({ v: h.host, org: claim });
      else res.unable.push({ v: h.host });
    }
    if (text) {
      for (const p of vfPatterns(text)) (p.kind === "p" ? res.patterns : res.signs).push(p.kind === "p" ? p : { k: "vfs_" + p.id, quote: p.quote, pat: p });
      if (claim && claim.id === "ircc" && /whatsapp|facebook|instagram|telegram|tiktok|messenger/i.test(text)) res.patterns.push({ id: "social", kind: "p", quote: (text.match(/whatsapp|facebook|instagram|telegram|tiktok|messenger/i) || [""])[0], src: [["ircc", 1]] });
    }
    if (VF_CL[input.type]) res.checklist = (input.ticks || []).map((k) => ({ k }));
    // De-duplicate signs by key.
    const seen = new Set();
    res.signs = res.signs.filter((s) => { const key = s.k + (s.org ? s.org.id : ""); return !seen.has(key) && seen.add(key); });
    const pseen = new Set();
    res.patterns = res.patterns.filter((p) => !pseen.has(p.id) && pseen.add(p.id));
    if (!res.inputs.length && !text && !res.checklist.length) res.empty = true;
    if (!res.official.length && !res.nomatch.length && !res.patterns.length && !res.signs.length && !res.checklist.length && !res.unable.length) res.unable.push({ v: "" });
    return res;
  }

  /* ---- Showing results (suspicious addresses are plain text, never links) ---- */
  const vfRaw = (v) => `<code class="vf-raw">${esc(v)}</code>`;
  function vfContacts(o) {
    if (!o) return "";
    const rows = [];
    for (const p of o.phones || []) rows.push(`<li><span>${esc(p.label)}</span> ${tel(p.n)}</li>`);
    for (const e of o.emails || []) rows.push(`<li><span>${esc(e.label)}</span> <code>${esc(e.a)}</code></li>`);
    if (o.domains && o.domains.length) rows.push(`<li><span>${esc(t("vf_domains"))}</span> ${o.domains.map((d) => `<code>${esc(d)}</code>`).join(" ")}</li>`);
    if (o.tool) rows.push(`<li>${ext(o.tool.url, o.tool.label)}</li>`);
    return rows.length ? `<ul class="vf-contacts">${rows.join("")}</ul>` : "";
  }
  function vfSrcLine(o) { return `<p class="small muted">${esc(t("hu_source"))}: ${o.sources.slice(0, 3).map((u) => ext(u, u.replace(/^https?:\/\/(www\.)?/, "").split("/")[0])).join(" · ")} · ${esc(t("vf_checked").replace("{date}", vfDate()))}</p>`; }
  function vfResultHtml(r, input) {
    const blocks = [];
    const claim = r.claim;
    const nameOf = (x) => x.org ? x.org.name : x.fam ? x.fam.name : "";
    if (r.patterns.length) blocks.push(`<div class="vf-res pat" role="group" aria-labelledby="vfPatH"><h3 id="vfPatH">${icon("alert", 22)}<span>${esc(t("vf_r_pattern"))}</span></h3>
      <p>${esc(t("vf_r_pattern_d"))}</p>
      <ul class="vf-list">${r.patterns.map((p) => `<li><strong>${esc(t("vfp_" + (p.id === "hu" ? "arrest" : p.id)))}</strong>${p.quote ? ` <q>${esc(p.quote)}</q>` : ""}
        ${vfSourceLinks(p).length ? `<span class="small muted vf-src">${esc(t("hu_source"))}: ${vfSourceLinks(p).map(([l, u]) => ext(u, l)).join(" · ")}</span>` : ""}</li>`).join("")}</ul>
      <p class="small">${esc(t("vf_r_noconfirm"))}</p></div>`);
    const signItems = [...r.signs.map((s) => ({ label: t(s.k).replace("{org}", s.org ? s.org.name : (claim ? claim.name : "")), quote: s.quote, src: s.pat ? vfSourceLinks(s.pat) : [] })),
      ...r.checklist.map((c) => ({ label: t(c.k) }))];
    if (signItems.length) blocks.push(`<div class="vf-res sign" role="group" aria-labelledby="vfSignH"><h3 id="vfSignH">${icon("alert", 22)}<span>${esc(t("vf_r_signs"))}</span></h3>
      <p>${esc(t("vf_r_signs_d"))}</p>
      <ul class="vf-list">${signItems.map((s) => `<li><strong>${esc(s.label)}</strong>${s.quote ? ` ${vfRaw(s.quote)}` : ""}${s.src && s.src.length ? `<span class="small muted vf-src">${esc(t("hu_source"))}: ${s.src.map(([l, u]) => ext(u, l)).join(" · ")}</span>` : ""}</li>`).join("")}</ul>
      ${VF_CL[input.type] ? `<p class="small">${esc(t(VF_CL[input.type].tip))}</p><p class="small muted">${esc(t("hu_source"))}: ${VF_CL[input.type].src.map(([l, u]) => ext(u, l)).join(" · ")}</p>` : ""}</div>`);
    if (r.nomatch.length) blocks.push(`<div class="vf-res nomatch" role="group" aria-labelledby="vfNoH"><h3 id="vfNoH">${icon("info", 22)}<span>${esc(t("vf_r_nomatch"))}</span></h3>
      ${r.nomatch.map((x) => `<p>${esc(t("vf_r_nomatch_d")).replace("{v}", vfRaw(x.v)).replaceAll("{org}", esc(x.org.name)).replace("{date}", esc(vfDate()))}</p>
        ${x.many && x.tool ? `<p>${esc(t("vf_r_many"))} ${ext(x.tool.url, x.tool.label)}</p>` : ""}`).join("")}</div>`);
    if (r.official.length) blocks.push(`<div class="vf-res official" role="group" aria-labelledby="vfOffH"><h3 id="vfOffH">${icon("info", 22)}<span>${esc(t("vf_r_official"))}</span></h3>
      ${r.official.map((x) => {
        const key = x.kind === "phone" ? "vf_r_official_d" : x.fam ? "vf_r_official_fam" : "vf_r_official_dom";
        const line = esc(t(key)).replace("{org}", esc(nameOf(x))).replace("{what}", esc(x.what || "")).replace("{v}", vfRaw(x.v));
        return `<p>${line}${x.other ? ` <strong>${esc(t("vf_r_official_other").replace("{org}", nameOf(x)))}</strong>` : ""}</p>`;
      }).join("")}
      <p class="vf-spoof"><strong>${esc(t("vf_r_spoof"))}</strong></p></div>`);
    if (r.unable.length && !r.patterns.length && !signItems.length && !r.official.length && !r.nomatch.length) blocks.push(`<div class="vf-res unable" role="group" aria-labelledby="vfUnH"><h3 id="vfUnH">${icon("help", 22)}<span>${esc(t("vf_r_unable"))}</span></h3>
      <p>${esc(t("vf_r_unable_d"))}</p>${r.unable.filter((x) => x.v).length ? `<p class="small">${esc(t("vf_raw"))} ${r.unable.filter((x) => x.v).map((x) => vfRaw(x.v)).join(" ")}</p>` : ""}</div>`);
    else if (r.unable.filter((x) => x.v).length) blocks.push(`<div class="vf-res unable" role="group" aria-labelledby="vfUnH"><h3 id="vfUnH">${icon("help", 22)}<span>${esc(t("vf_r_unable"))}</span></h3>
      <p>${esc(t("vf_r_unable_d"))}</p><p class="small">${r.unable.filter((x) => x.v).map((x) => vfRaw(x.v)).join(" ")}</p></div>`);
    // Always: confirm it yourself, what the organization never does, how to report, limits.
    const confirm = `<div class="vf-box confirm"><h3>${icon("phone", 20)} ${esc(t("vf_confirm_h"))}</h3>
      ${claim && vfContacts(claim) ? `<p>${esc(t("vf_confirm_d").replace("{org}", claim.name))}</p>${vfContacts(claim)}` : `<p>${esc(t("vf_confirm_none"))}</p>`}
      ${claim && claim.family && vfFam(claim.family) ? `<p class="small">${esc(vfFam(claim.family).note)} ${ext(vfFam(claim.family).src, t("hu_source"))}</p>` : ""}
      ${(claim && claim.notes || []).map((n) => `<p class="small">${esc(n.text)}</p>`).join("")}
      ${claim ? vfSrcLine(claim) : ""}</div>`;
    const never = claim && (claim.never || []).length ? `<div class="vf-box never"><h3>${esc(t("vf_never_h").replace("{org}", claim.name))}</h3><ul>${claim.never.map((n) => `<li>${esc(n.text)}</li>`).join("")}</ul></div>` : "";
    const cafc = vfOrg("cafc");
    const report = `<div class="vf-box report"><h3>${icon("flag", 20)} ${esc(t("vf_report_h"))}</h3><ul>
      ${claim ? (claim.report || []).map((x) => `<li>${esc(x.label)}${x.url ? ` ${ext(x.url, t("vf_open_site"))}` : ""}</li>`).join("") : ""}
      ${input.type === "text" ? `<li>${esc(t("vf_report_7726"))}</li>` : ""}
      <li>${esc(t("vf_report_cafc"))} ${tel(cafc.phones[0].n)} · ${ext(cafc.report[0].url, "Report Cybercrime and Fraud")}</li></ul></div>`;
    const stale = vfStale() ? `<div class="notice warn" role="note"><p>${esc(t("vf_stale"))}</p></div>` : "";
    return `<section class="vf-result" aria-labelledby="vfResH">
      <h2 id="vfResH">${esc(t("vf_res_h"))}</h2>
      <p class="small">${esc(t("vf_res_intro"))}</p>
      ${stale}
      ${blocks.join("")}
      ${confirm}${never}${report}
      <div class="notice" role="note"><p class="small">${esc(t("vf_lim"))}${r.patterns.length ? "" : " " + esc(t("vf_r_noconfirm"))}</p></div>
      <p class="vf-already"><a class="btn ghost" href="#/ai/verify/help">${icon("lifebuoy", 18)} ${esc(t("vf_scammed_link"))}</a></p>
      <div class="row" style="margin-top:12px"><button type="button" class="btn danger" id="vfRemove2">${icon("close", 18)} ${esc(t("vf_remove"))}</button></div>
    </section>`;
  }

  /* ---- The page ---- */
  const VF_TYPES = ["call", "text", "email", "link", "letter", "job", "rental"];
  function vfOrgSelect() {
    return `<select id="vfOrg" class="vf-select"><option value="">${esc(t("vf_org_none"))}</option>
      ${VF_GROUPS.map((g) => { const list = VF.orgs.filter((o) => o.group === g); return list.length ? `<optgroup label="${esc(t("vf_g_" + g))}">${list.map((o) => `<option value="${o.id}">${esc(o.name)}</option>`).join("")}</optgroup>` : ""; }).join("")}
    </select>`;
  }
  route(/^\/ai\/verify$/, (el) => {
    let result = null;
    el.innerHTML = `
      <p class="small"><a href="#/ai">${icon("back", 16)} ${esc(t("ab_title"))}</a></p>
      <div class="vf-head">${icon("shield", 30)}<div><h1>${esc(t("vf_title"))}</h1><p class="vf-sub">${esc(t("vf_sub"))}</p></div></div>
      <p>${esc(t("vf_intro"))}</p>
      <a class="vf-urgent" href="#/ai/verify/help">${icon("lifebuoy", 26)}<span><strong>${esc(t("vf_urgent_btn"))}</strong><span>${esc(t("vf_urgent_d"))}</span></span>${icon("chev", 20)}</a>
      <div class="hu-private vf-private" role="note">${icon("lock", 20)}<div><p>${esc(t("vf_private"))}</p><p>${esc(t("vf_nosens"))}</p></div></div>
      <form id="vfForm" class="vf-form" novalidate>
        <fieldset class="vf-step"><legend><span class="vf-n" aria-hidden="true">1</span> ${esc(t("vf_step1"))}</legend>
          <div class="vf-types">${VF_TYPES.map((k, i) => `<label class="vf-type"><input type="radio" name="vfType" value="${k}"${i === 0 ? " checked" : ""}><span>${esc(t("vf_t_" + k))}</span></label>`).join("")}</div>
        </fieldset>
        <div class="vf-step"><label for="vfOrg" class="vf-legend"><span class="vf-n" aria-hidden="true">2</span> ${esc(t("vf_step2"))}</label>${vfOrgSelect()}</div>
        <div class="vf-step"><p class="vf-legend" id="vf3"><span class="vf-n" aria-hidden="true">3</span> ${esc(t("vf_step3"))}</p>
          <div class="vf-field" data-for="call text"><label for="vfPhone">${esc(t("vf_f_phone"))}</label><input id="vfPhone" type="tel" inputmode="tel" autocomplete="off" maxlength="40"></div>
          <div class="vf-field" data-for="email"><label for="vfEmail">${esc(t("vf_f_email"))}</label><input id="vfEmail" type="email" inputmode="email" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="200"></div>
          <div class="vf-field" data-for="link"><label for="vfUrl">${esc(t("vf_f_link"))}</label><input id="vfUrl" type="text" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="2000"></div>
          <div class="vf-field" data-for="call text email letter job rental"><label for="vfText" id="vfTextL">${esc(t("vf_f_text"))}</label>
            <textarea id="vfText" rows="6" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="${HU_MAX_TEXT}"></textarea>
            <div id="vfSens"></div></div>
          <p class="vf-field small" data-for="letter">${esc(t("vf_hu_hint"))} <a href="#/ai/understand">${esc(t("vf_hu_link"))}</a></p>
          <fieldset class="vf-field vf-cl" data-for="job" id="vfClJob"><legend>${esc(t("vf_cl_h"))}</legend>${VF_CL.job.keys.map((k) => `<label class="hu-radio"><input type="checkbox" name="vfTick" value="${k}"> ${esc(t(k))}</label>`).join("")}</fieldset>
          <fieldset class="vf-field vf-cl" data-for="rental" id="vfClRental"><legend>${esc(t("vf_cl_h"))}</legend>${VF_CL.rental.keys.map((k) => `<label class="hu-radio"><input type="checkbox" name="vfTick" value="${k}"> ${esc(t(k))}</label>`).join("")}</fieldset>
        </div>
        <div id="vfStatus" role="status" aria-live="polite" class="small"></div>
        <div class="row"><button type="submit" class="btn" id="vfCheck">${icon("shield", 18)} ${esc(t("vf_check"))}</button>
          <button type="button" class="btn danger" id="vfRemove" hidden>${icon("close", 18)} ${esc(t("vf_remove"))}</button></div>
      </form>
      <div id="vfOut" tabindex="-1"></div>`;
    const form = $("#vfForm"), out = $("#vfOut"), ta = $("#vfText"), status = $("#vfStatus");
    const type = () => (form.querySelector("input[name=vfType]:checked") || {}).value || "call";
    function showFields() {
      const ty = type();
      $$(".vf-field", form).forEach((f) => { f.hidden = !f.dataset.for.split(" ").includes(ty); });
      $("#vfTextL").textContent = t(ty === "letter" ? "vf_f_letter" : ty === "job" || ty === "rental" ? "vf_f_offer" : "vf_f_text");
    }
    function anyInput() { return ["#vfPhone", "#vfEmail", "#vfUrl", "#vfText"].some((s) => $(s).value.trim()) || $$("input[name=vfTick]:checked", form).length; }
    function refreshRemove() { $("#vfRemove").hidden = !(anyInput() || result); }
    function paintSensitive() {
      const f = huSensitive(ta.value);
      const box = $("#vfSens");
      if (!box) return; // the person has already left the page
      if (!f.length) { box.innerHTML = ""; return; }
      const kinds = [...new Set(f.map((x) => t("hu_sens_" + x.kind)))];
      box.innerHTML = `<div class="notice warn" role="alert" style="margin-top:10px"><div><p><strong>${esc(t("hu_sens_h"))}</strong> ${esc(kinds.join(", "))}.</p><p class="small">${esc(t("hu_sens_body"))}</p>
        <button type="button" class="btn sm" id="vfRedact" style="margin-top:8px">${esc(t("hu_sens_btn"))}</button></div></div>`;
      $("#vfRedact").onclick = () => { ta.value = huRedact(ta.value); paintSensitive(); status.textContent = t("hu_sens_done"); if (result) run(); };
    }
    let sensTimer = 0;
    ta.addEventListener("input", () => { clearTimeout(sensTimer); sensTimer = setTimeout(paintSensitive, 250); });
    form.addEventListener("input", refreshRemove);
    form.addEventListener("change", (e) => { if (e.target.name === "vfType") showFields(); refreshRemove(); });
    function wipe() {
      form.reset(); result = null; out.innerHTML = ""; $("#vfSens").innerHTML = ""; showFields(); refreshRemove();
    }
    function run() {
      const input = { type: type(), org: $("#vfOrg").value, phone: $("#vfPhone").value.trim(), email: $("#vfEmail").value.trim(), url: $("#vfUrl").value.trim(), text: ta.value.trim(), ticks: $$("input[name=vfTick]:checked", form).filter((c) => !c.closest(".vf-field").hidden).map((c) => c.value) };
      // Only use the fields that belong to the chosen type.
      const f = (sel) => !$(sel).closest(".vf-field").hidden;
      if (!f("#vfPhone")) input.phone = ""; if (!f("#vfEmail")) input.email = ""; if (!f("#vfUrl")) input.url = ""; if (!f("#vfText")) input.text = "";
      if (!input.phone && !input.email && !input.url && !input.text && !input.ticks.length) { status.textContent = t("vf_need"); (f("#vfPhone") ? $("#vfPhone") : f("#vfEmail") ? $("#vfEmail") : f("#vfUrl") ? $("#vfUrl") : ta).focus(); return; }
      // Never show SINs, card or bank numbers, passwords or security codes in results, whichever box they were typed in.
      for (const k of ["text", "phone", "email", "url"]) if (input[k] && huSensitive(input[k]).length) input[k] = huRedact(input[k]);
      result = vfRun(input);
      out.innerHTML = vfResultHtml(result, input);
      $("#vfRemove2").onclick = () => { wipe(); status.textContent = t("vf_removed"); window.scrollTo(0, 0); $("input[name=vfType]").focus(); };
      status.textContent = "";
      refreshRemove();
      out.focus({ preventScroll: true });
      out.scrollIntoView({ block: "start", behavior: S.settings.motion ? "auto" : "smooth" });
    }
    form.onsubmit = (e) => { e.preventDefault(); run(); };
    $("#vfRemove").onclick = () => { wipe(); status.textContent = t("vf_removed"); };
    if (vfHandoff) {
      form.querySelector("input[value=letter]").checked = true;
      ta.value = vfHandoff.text.slice(0, HU_MAX_TEXT);
      vfHandoff = null;
      paintSensitive();
    }
    showFields(); refreshRemove();
    cleanup = () => { clearTimeout(sensTimer); result = null; vfHandoff = null; try { form.reset(); ta.value = ""; } catch {} };
  });

  /* ---- "I may have already been scammed" ---- */
  const VFH = [
    { id: "money", steps: [["vfh_money_1"], ["vfh_money_2", "416-808-2222"], ["vfh_money_3", "1-888-495-8501"], ["vfh_money_4"], ["vfh_money_5"]] },
    { id: "personal", steps: [["vfh_personal_1"], ["vfh_personal_2"], ["vfh_personal_3", "1-866-274-6627"], ["vfh_personal_4", "1-888-495-8501"]] },
    { id: "link", steps: [["vfh_link_1"], ["vfh_link_2"], ["vfh_link_3"], ["vfh_link_4"]] },
    { id: "id", steps: [["vfh_id_1", "1-888-495-8501"], ["vfh_id_2"], ["vfh_id_3", "1-800-567-6868"]] },
    { id: "password", steps: [["vfh_password_1"], ["vfh_password_2"], ["vfh_password_3"]] },
    { id: "remote", steps: [["vfh_remote_1"], ["vfh_remote_2"], ["vfh_remote_3"], ["vfh_remote_4"]] },
  ];
  route(/^\/ai\/verify\/help$/, (el) => {
    const step = ([k, n]) => esc(t(k)).replace("{n}", n ? tel(n) : "");
    const eq = vfOrg("equifax"), tu = vfOrg("transunion"), cafc = vfOrg("cafc"), tps = vfOrg("tps");
    el.innerHTML = `
      <p class="small"><a href="#/ai/verify">${icon("back", 16)} ${esc(t("vfh_back"))}</a></p>
      <div class="vf-head">${icon("lifebuoy", 30)}<div><h1>${esc(t("vfh_title"))}</h1></div></div>
      <div class="notice alert" role="note"><p><strong>${esc(t("vfh_911"))}</strong> ${tel("911")}</p></div>
      <p>${esc(t("vfh_intro"))}</p>
      <div class="vfh-list">${VFH.map((s) => `<details class="vfh-item" id="vfh-${s.id}"><summary><span>${esc(t("vfh_" + s.id))}</span>${icon("chev", 20)}</summary>
        <div class="vfh-body"><h3>${esc(t("vfh_now"))}</h3><ol>${s.steps.map((x) => `<li>${step(x)}</li>`).join("")}</ol></div></details>`).join("")}</div>
      <section class="vf-box"><h2>${esc(t("vfh_contacts"))}</h2><ul class="vf-contacts">
        <li><span>${esc(cafc.name)}</span> ${tel(cafc.phones[0].n)} · ${ext(cafc.report[0].url, "Report Cybercrime and Fraud")}</li>
        <li><span>${esc(tps.name)}</span> ${tel(tps.phones[0].n)} · ${ext(tps.report[0].url, t("vf_open_site"))}</li>
        <li><span>${esc(eq.name)}</span> ${tel(eq.phones[0].n)}</li>
        <li><span>${esc(tu.name)}</span> ${tel(tu.phones[0].n)}</li>
        <li><span>${esc(t("vf_report_7726"))}</span></li>
      </ul><p class="small muted">${esc(t("vf_checked").replace("{date}", vfDate()))}</p></section>
      <p><a class="btn" href="#/guide/scammed">${icon("doc", 18)} ${esc(t("vfh_guide"))}</a></p>`;
    // Open the first item so the most common case is visible straight away.
    const first = $("#vfh-money"); if (first) first.open = true;
  });
