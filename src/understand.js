/* ================================================================ Help Me Understand
 * Runs only on this device. Nothing the person adds (photo, file or text) is sent anywhere,
 * written to browser storage or put in the offline cache. Leaving the page or pressing
 * "Remove document" clears it.
 * It is a pattern finder, not an AI: it quotes what it finds and labels it, and it explains
 * only terms Between has verified information for. It never decides what a letter means. */
const HU_CHECKED = "2026-12-02";
const HU_MAX_FILE = 20 * 1024 * 1024; // 20 MB
const HU_MAX_PAGES = 10;
const HU_MAX_TEXT = 30000;
const SRC_LTB_G11 = [
  "Interpretation Guideline 11: Rent Arrears (Tribunals Ontario)",
  "https://tribunalsontario.ca/documents/ltb/Interpretation%20Guidelines/11%20-%20Rent%20Arrears.html"
];
const SRC_CRA_NOA = ["Notices of assessment (Canada Revenue Agency)", "https://www.canada.ca/cra-notices-letters"];
const SRC_IRCC_GLOSS = [
  "Help Centre glossary (IRCC)",
  "https://www.canada.ca/en/services/immigration-citizenship/helpcentre/glossary.html"
];
// Plain-language explanations of common terms, written from the official pages listed with each one.
const HU_GLOSS = [
  {
    id: "ltb",
    re: /landlord and tenant board|\bLTB\b|commission de la location immobili[eè]re/i,
    term: "Landlord and Tenant Board (LTB)",
    text: "The Ontario tribunal that decides disputes between landlords and tenants. A notice from a landlord is not an eviction order: only the LTB can order an eviction, after a hearing.",
    src: [
      [
        "If a Tenant Does Not Pay Rent (Tribunals Ontario)",
        "https://tribunalsontario.ca/documents/ltb/Brochures/If%20a%20Tenant%20Does%20Not%20Pay%20Rent.html"
      ]
    ]
  },
  {
    id: "arrears",
    re: /\barrears\b|arri[ée]r[ée]s/i,
    term: "Arrears",
    text: "Money owed from payments that were missed. Rent that is owed and wasn't paid is called rent arrears. If a tenant owes rent arrears, the landlord may give a notice of termination (Form N4).",
    src: [SRC_LTB_G11]
  },
  {
    id: "termination",
    re: /termination date|date de r[ée]siliation/i,
    term: "Termination date (on an N4)",
    text: "On an N4 notice, the date by which the tenant must pay all the rent owed. If everything owed is paid before the landlord files an application with the LTB, the N4 is void (cancelled). The landlord can't apply to the LTB until the day after the termination date.",
    src: [SRC_LTB_G11]
  },
  {
    id: "l1",
    re: /\bL1\b/,
    term: "L1 application",
    text: "A landlord's application to the LTB to end a tenancy and collect rent the tenant owes. The tenant must still be living in the unit when the landlord files it.",
    src: [SRC_LTB_G11]
  },
  {
    id: "cra",
    re: /canada revenue agency|\bCRA\b|agence du revenu du canada|\bARC\b/i,
    term: "Canada Revenue Agency (CRA)",
    text: "The federal agency that processes income tax and benefit returns and sends notices of assessment.",
    src: [SRC_CRA_NOA]
  },
  {
    id: "noa",
    re: /notice of assessment|\bNOA\b|avis de cotisation/i,
    term: "Notice of assessment (NOA)",
    text: "The CRA's summary of the amounts it calculated for your income tax and benefit return. The CRA sends it after it processes your return.",
    src: [SRC_CRA_NOA]
  },
  {
    id: "nor",
    re: /notice of reassessment|\breassess|\bNOR\b|avis de nouvelle cotisation/i,
    term: "Notice of reassessment (NOR)",
    text: "A notice that shows a change the CRA made to an assessment it already sent you.",
    src: [SRC_CRA_NOA]
  },
  {
    id: "balance",
    re: /balance (?:due|owing)|solde (?:d[ûu]|[àa] payer)/i,
    term: "Balance due",
    text: "On a CRA notice, “Balance due” means the summary shows an amount you owe. A paper notice includes a remittance voucher you can use to pay.",
    src: [SRC_CRA_NOA]
  },
  {
    id: "objection",
    re: /notice of objection|\bobjection\b|avis d['’]opposition/i,
    term: "Notice of objection",
    text: "A formal way to dispute a CRA assessment or reassessment you disagree with. For personal income tax, the deadline is the later of one year after your tax filing deadline or 90 days from the date of your notice. The CRA suggests calling the number on your notice for an explanation first.",
    src: [
      [
        "Finding the best way to resolve your tax issues (CRA)",
        "https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2017/finding-best-way-resolve-tax-issues.html"
      ],
      [
        "P148: Resolving your dispute (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/p148/p148-resolving-your-dispute-objection-appeal-rights-under-income-tax-act.html"
      ]
    ]
  },
  {
    id: "ircc",
    re: /\bIRCC\b|immigration, refugees and citizenship|immigration, r[ée]fugi[ée]s et citoyennet[ée]/i,
    term: "IRCC",
    text: "Immigration, Refugees and Citizenship Canada: the federal department that handles immigration, refugee and citizenship applications.",
    src: [SRC_IRCC_GLOSS]
  },
  {
    id: "uci",
    re: /unique client identifier|\bUCI\b|client id\b|identificateur unique de client/i,
    term: "Client ID (UCI)",
    text: "Your client ID number with IRCC, also called a unique client identifier (UCI). It's an 8- or 10-digit number on the official documents IRCC sends you. It isn't the same as your application number.",
    src: [
      ["What is a UCI? (IRCC Help Centre)", "https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=013"],
      [
        "When will I get my client ID/UCI? (IRCC Help Centre)",
        "https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=777"
      ]
    ]
  },
  {
    id: "biometrics",
    re: /biometric|biom[ée]tri/i,
    term: "Biometrics",
    text: "Your fingerprints and a digital photo, collected for some immigration applications. If you need to give them, IRCC sends a biometric instruction letter (BIL) that confirms it and explains how to book an appointment.",
    src: [
      SRC_IRCC_GLOSS,
      [
        "Biometrics and identity management: Overview (IRCC)",
        "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/identity-management/biometrics-overview.html"
      ]
    ]
  }
];
// Forms, programs and agencies Between already has verified guides or benefit pages for.
// "b:" = a Benefits & Grants page, "n:" = a guided tool, otherwise a Between guide.
const HU_RECOG = [
  [/\bN4\b/, ["eviction", "n:notice"]],
  [/\bN[5-8]\b/, ["other-notices", "n:notice"]],
  [/\bN1[23]\b/, ["landlord-use", "n:notice"]],
  [/\bN1\b|rent increase|augmentation de loyer/i, ["rent-increase"]],
  [/ontario works|ontario au travail/i, ["b:ontario-works"]],
  [/\bODSP\b|ontario disability support|soutien aux personnes handicap[ée]es/i, ["b:odsp"]],
  [/employment insurance|assurance-emploi|\bEI\b(?! ?number)/i, ["b:ei-regular"]],
  [/record of employment|\bROE\b|relev[ée] d['’]emploi/i, ["job-loss"]],
  [/canada child benefit|\bCCB\b|allocation canadienne pour enfants|ontario child benefit/i, ["b:ccb-ocb"]],
  [/groceries and essentials|GST\/HST credit|cr[ée]dit (?:pour la )?TPS/i, ["b:cgeb"]],
  [/trillium benefit|prestation trillium/i, ["b:trillium"]],
  [/trillium drug/i, ["b:trillium-drug"]],
  [/canada workers benefit|allocation canadienne pour les travailleurs/i, ["b:cwb"]],
  [/old age security|s[ée]curit[ée] de la vieillesse|\bOAS\b/i, ["b:oas"]],
  [/guaranteed income supplement|suppl[ée]ment de revenu garanti|\bGIS\b/i, ["b:gis-allowance"]],
  [/canada pension plan|r[ée]gime de pensions du canada|\bCPP\b/i, ["b:cpp-retirement"]],
  [/canada disability benefit|prestation canadienne pour les personnes handicap[ée]es/i, ["b:cdb"]],
  [/disability tax credit|cr[ée]dit d['’]imp[ôo]t pour personnes handicap[ée]es|\bDTC\b|T2201/i, ["b:dtc"]],
  [/canadian dental care plan|r[ée]gime canadien de soins dentaires|\bCDCP\b/i, ["b:cdcp"]],
  [/\bOSAP\b|ontario student assistance/i, ["b:osap"]],
  [/rent-geared-to-income|\bRGI\b|loyer index[ée] sur le revenu/i, ["b:rgi-housing"]],
  [/housing stabilization fund/i, ["b:hsf"]],
  [/rent bank/i, ["b:rent-bank"]],
  [/electricity support program|\bOESP\b/i, ["b:oesp"]],
  [/fair pass/i, ["b:fair-pass"]],
  [/\bOHIP\b|health card|carte sant[ée]/i, ["ohip-replace"]],
  [/interim federal health|\bIFHP\b/i, ["ifhp"]],
  [/social insurance number|num[ée]ro d['’]assurance sociale/i, ["sin"]],
  [/permanent resident card|carte de r[ée]sident permanent|\bPR card\b/i, ["pr-card"]],
  [/passport|passeport/i, ["passport"]],
  [/fee subsidy|child care subsidy/i, ["childcare-subsidy"]],
  [/\bIEP\b|individual education plan|plan d['’]enseignement individualis[ée]/i, ["iep"]],
  [/IRCC|immigration, refugees and citizenship/i, ["n:newcomer-start", "settlement"]],
  [/notice of assessment|avis de cotisation|income tax and benefit return/i, ["benefits-taxes"]]
];
const HU_SCAM =
  /gift ?cards?|cartes?[- ]cadeaux|bitcoin|crypto ?currenc|cryptomonnaie|prepaid (?:credit |visa )?cards?|cartes? pr[ée]pay[ée]es?|arrest|arrestation|deport|expuls|warrant|mandat d['’]arr[êe]t|e-?transfer|virement interac/i;

/* ---- Text helpers ---- */
const MON_RE =
  "jan(?:uary|v(?:ier)?)?|feb(?:ruary)?|f[ée]v(?:r(?:ier)?)?|mar(?:ch|s)?|apr(?:il)?|avr(?:il)?|may|mai|june?|juin|july?|juil(?:let)?|aug(?:ust)?|ao[uû]t|sep(?:t(?:ember|embre)?)?|oct(?:ober|obre)?|nov(?:ember|embre)?|dec(?:ember)?|d[ée]c(?:embre)?";
function monthIndex(s) {
  const m = s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  if (m.startsWith("jui")) return m.startsWith("juil") ? 6 : 5;
  const k = {
    jan: 0,
    feb: 1,
    fev: 1,
    mar: 2,
    apr: 3,
    avr: 3,
    may: 4,
    mai: 4,
    jun: 5,
    jul: 6,
    aug: 7,
    aou: 7,
    sep: 8,
    oct: 9,
    nov: 10,
    dec: 11
  };
  return k[m.slice(0, 3)];
}
const NO_BREAK_BEFORE =
  /\b(?:jan|feb|f[ée]v|mar|apr|avr|jun|jul|juil|aug|sep|sept|oct|nov|dec|d[ée]c|st|mr|mrs|ms|dr|no|ave|blvd|rd|etc|approx|e\.g|i\.e|p|pp|ex|ext|poste|tel|t[ée]l)$/i;
function huSentences(text) {
  const out = [];
  const re = /[.!?](?=\s+["“(«]?[A-ZÀ-Ý0-9])|\n+/g;
  let last = 0,
    m;
  const push = (a, b) => {
    const raw = text.slice(a, b);
    const lead = raw.length - raw.trimStart().length;
    const s = raw.trim();
    if (s) out.push({ s, start: a + lead, end: a + lead + s.length });
  };
  while ((m = re.exec(text))) {
    if (m[0][0] !== "\n" && NO_BREAK_BEFORE.test(text.slice(Math.max(0, m.index - 6), m.index))) continue;
    const end = m[0][0] === "\n" ? m.index : m.index + 1;
    push(last, end);
    last = m[0][0] === "\n" ? m.index + m[0].length : m.index + 1;
  }
  push(last, text.length);
  return out;
}
function clip(s, at = 0, max = 260) {
  if (s.length <= max) return s;
  const a = Math.max(0, Math.min(at - 100, s.length - max));
  return (a > 0 ? "…" : "") + s.slice(a, a + max).trim() + (a + max < s.length ? "…" : "");
}
function sentenceFor(sents, idx) {
  return sents.find((x) => idx >= x.start && idx < x.end) || { s: "", start: idx };
}
const todayLocal = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};
function luhn(num) {
  const d = num.replace(/\D/g, "");
  let s = 0,
    alt = false;
  for (let i = d.length - 1; i >= 0; i--) {
    let n = +d[i];
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    s += n;
    alt = !alt;
  }
  return s % 10 === 0;
}
const RE_SIN = /(?<![\d$-])\d{3}[ -]?\d{3}[ -]?\d{3}(?![\d-])/g;
const RE_CARD = /(?<!\d)(?:\d[ -]?){12,18}\d(?!\d)/g;
// Account numbers (5 or more digits) and transit or institution numbers (3 or more digits, for example a 5-digit transit number).
const RE_BANK =
  /\b(?:(?:account|compte)\s*(?:no\.?|number|num[ée]ro|#)?\s*:?\s*\d[\d -]{3,}\d|(?:transit|institution|succursale)\s*(?:no\.?|number|num[ée]ro|#)?\s*:?\s*\d[\d -]{1,}\d)/gi;
// Passwords and security codes typed after a label ("password: …", "PIN 1234", "verification code is 482 913").
const RE_PASS =
  /\b(?:password|passcode|pass word|pwd|mot de passe|contrase[ñn]a|senha)\s*(:|=|is|was|est|es|é)\s*["“'«]?([^\s"”'»\[][^\s"”'»]{2,63})/gi;
const RE_CODE =
  /\b(?:PIN|NIP|OTP|one[- ]time (?:pass)?code|verification code|security code|access code|code de v[ée]rification|code de s[ée]curit[ée]|c[óo]digo de (?:verificaci[óo]n|seguridad))\s*(?:number|no\.?|#|is|:|=|est|es)?\s*:?\s*(\d{3}[ -]?\d{3,7}|\d{3,10})(?!\d)/gi;
// After "is" a password must look like one (contain a digit or symbol), so "your password is expiring" isn't flagged.
const passOk = (sep, v) => /[:=]/.test(sep) || /[^A-Za-zÀ-ÿ]/.test(v.replace(/[.,;!?]+$/, ""));
function huSensitive(text) {
  const found = [];
  for (const m of text.matchAll(RE_SIN)) found.push({ kind: "sin", raw: m[0], i: m.index });
  for (const m of text.matchAll(RE_CARD))
    if (m[0].replace(/\D/g, "").length >= 13 && luhn(m[0])) found.push({ kind: "card", raw: m[0], i: m.index });
  for (const m of text.matchAll(RE_BANK)) found.push({ kind: "bank", raw: m[0], i: m.index });
  for (const m of text.matchAll(RE_PASS)) if (passOk(m[1], m[2])) found.push({ kind: "pass", raw: m[0], i: m.index });
  for (const m of text.matchAll(RE_CODE)) found.push({ kind: "pass", raw: m[0], i: m.index });
  return found;
}
function huRedact(text) {
  return text
    .replace(RE_BANK, (m) => m.replace(/\d[\d -]*\d/, "[removed]"))
    .replace(RE_PASS, (m, sep, v) => (passOk(sep, v) ? m.slice(0, m.length - v.length) + "[removed]" : m))
    .replace(RE_CODE, (m, v) => m.slice(0, m.length - v.length) + "[removed]")
    .replace(RE_CARD, (m) => (m.replace(/\D/g, "").length >= 13 && luhn(m) ? "[removed]" : m))
    .replace(RE_SIN, "[removed]");
}

/* ---- The document check ---- */
function huAnalyze(textIn) {
  const text = textIn.slice(0, HU_MAX_TEXT);
  const sents = huSentences(text);
  const res = {
    dates: [],
    periods: [],
    amounts: [],
    actions: [],
    docs: [],
    phones: [],
    webs: [],
    emails: [],
    terms: [],
    records: [],
    related: [],
    scam: null
  };
  // Dates written in the document
  const seen = new Set();
  const addDate = (m, y, mo, d, opts = {}) => {
    if (seen.has(m.index)) return;
    for (let k = m.index; k < m.index + m[0].length; k++) seen.add(k);
    const st = sentenceFor(sents, m.index);
    let iso = null;
    if (y != null && mo != null && d >= 1 && d <= 31 && !opts.ambiguous) {
      const dt = new Date(y, mo, d);
      if (dt.getMonth() === mo) iso = dt;
    }
    const ctx = st.s.toLowerCase();
    let kind = "date";
    if (
      /\b(by|before|on or before|no later than|not later than|deadline|due|must|expir|termination date|last day|until|au plus tard|avant le|d['’]ici le|date limite|[ée]ch[ée]ance|doit|devez|expire)/i.test(
        ctx
      )
    )
      kind = "deadline";
    else if (/\b(hearing|appointment|attend|interview|meeting|audience|rendez-vous|entrevue)/i.test(ctx))
      kind = "appointment";
    res.dates.push({
      raw: m[0].trim(),
      iso,
      kind,
      ambiguous: !!opts.ambiguous,
      noYear: !!opts.noYear,
      quote: clip(st.s, m.index - st.start),
      at: m.index
    });
  };
  const reA = new RegExp(`\\b(${MON_RE})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b`, "gi");
  const reB = new RegExp(`\\b(\\d{1,2})(?:er|st|nd|rd|th)?\\s+(${MON_RE})\\.?,?\\s+(\\d{4})\\b`, "gi");
  const reC = /\b(\d{4})-(\d{2})-(\d{2})\b/g;
  const reD = /\b(\d{1,2})[/.](\d{1,2})[/.](\d{4})\b/g;
  const reE = new RegExp(`\\b(${MON_RE})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?!,?\\s*\\d)`, "gi");
  for (const m of text.matchAll(reA)) {
    const mo = monthIndex(m[1]);
    if (mo != null) addDate(m, +m[3], mo, +m[2]);
  }
  for (const m of text.matchAll(reB)) {
    const mo = monthIndex(m[2]);
    if (mo != null) addDate(m, +m[3], mo, +m[1]);
  }
  for (const m of text.matchAll(reC)) addDate(m, +m[1], +m[2] - 1, +m[3]);
  for (const m of text.matchAll(reD)) {
    const a = +m[1],
      b = +m[2];
    if (a > 12 && b <= 12) addDate(m, +m[3], b - 1, a);
    else if (b > 12 && a <= 12) addDate(m, +m[3], a - 1, b);
    else if (a <= 12 && b <= 12) addDate(m, null, null, 0, { ambiguous: true });
  }
  const reF = new RegExp(`\\b(\\d{1,2})(?:er|st|nd|rd|th)?\\s+(${MON_RE})\\b\\.?(?!,?\\s*\\d)`, "gi");
  for (const m of text.matchAll(reF)) {
    if (/^may$/i.test(m[2]) && !/^May$/.test(m[2])) continue;
    const mo = monthIndex(m[2]);
    if (mo != null && +m[1] >= 1 && +m[1] <= 31) addDate(m, null, mo, +m[1], { noYear: true });
  }
  for (const m of text.matchAll(reE)) {
    if (/^may$/i.test(m[1]) && !/^May$/.test(m[1])) continue;
    const mo = monthIndex(m[1]);
    if (mo != null && +m[2] >= 1 && +m[2] <= 31) addDate(m, null, mo, +m[2], { noYear: true });
  }
  res.dates.sort((a, b) => a.at - b.at);
  // Time limits such as "within 30 days"
  const NUMW = {
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    ten: 10,
    fourteen: 14,
    fifteen: 15,
    twenty: 20,
    thirty: 30,
    sixty: 60,
    ninety: 90
  };
  const reP =
    /\b(?:within|in the next|no later than|dans les|d['’]ici|au plus tard)\s+(\d{1,3}|one|two|three|four|five|six|seven|ten|fourteen|fifteen|twenty|thirty|sixty|ninety)\s+(?:calendar\s+|business\s+|working\s+)?(days?|weeks?|months?|jours?|semaines?|mois)\b/gi;
  const pseen = new Set();
  for (const m of text.matchAll(reP)) {
    const st = sentenceFor(sents, m.index);
    const key = m[0].toLowerCase();
    if (pseen.has(key + st.start)) continue;
    pseen.add(key + st.start);
    res.periods.push({ raw: m[0], n: NUMW[m[1].toLowerCase()] || +m[1], quote: clip(st.s, m.index - st.start) });
  }
  // Amounts
  const reM = /(?:-?\$\s?\d{1,3}(?:,\d{3})+(?:\.\d{2})?|-?\$\s?\d+(?:\.\d{2})?|\b\d{1,3}(?:[   ]\d{3})*,\d{2}\s?\$)/g;
  const mseen = new Set();
  for (const m of text.matchAll(reM)) {
    const st = sentenceFor(sents, m.index);
    const k = m[0] + "|" + st.start;
    if (mseen.has(k)) continue;
    mseen.add(k);
    res.amounts.push({ raw: m[0].trim(), quote: clip(st.s, m.index - st.start) });
  }
  // Requests and documents: sentences quoted as written
  const ACT =
    /\b(you must|you need to|you are required|required to|please|you should|make sure|submit|send us|send the|provide|complete|fill (?:in|out)|sign|call us|contact us|call|pay|attend|bring|apply|respond|reply|confirm|book|vous devez|veuillez|vous [êe]tes tenu|envoyez|fournissez|remplissez|signez|appelez|communiquez|payez|pr[ée]sentez|r[ée]pondez|retournez)\b/i;
  const DOC =
    /\b(cop(?:y|ies) of|proof of|evidence of|documents?|receipts?|statements?|pay ?stubs?|certificate|identification|attach|enclose|copie|preuve|pi[èe]ces? justificatives?|re[çc]us?|relev[ée]s?|attestation)\b/i;
  for (const st of sents) {
    if (st.s.length < 12) continue;
    if (DOC.test(st.s) && ACT.test(st.s)) {
      if (res.docs.length < 8) res.docs.push(clip(st.s));
    } else if (ACT.test(st.s)) {
      if (res.actions.length < 10) res.actions.push(clip(st.s));
    }
  }
  // Contact details printed in the document (shown as text, not links: they may not be official)
  const reEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
  res.emails = [...new Set((text.match(reEmail) || []).map((x) => x.replace(/[.,;:]+$/, "")))].slice(0, 6);
  const noEmail = text.replace(reEmail, " ");
  const rePhone =
    /(?<![\d-])(?:\+?1[\s.-]?)?(?:\(\d{3}\)\s?|\d{3}[\s.-])\d{3}[\s.-]\d{4}(?:\s*(?:ext\.?|x|poste)\s*\d{1,5})?(?![\d-])/gi;
  res.phones = [...new Set((noEmail.match(rePhone) || []).map((x) => x.trim()))].slice(0, 8);
  const reWeb =
    /\b(?:https?:\/\/)?(?:www\.)?[a-z0-9][a-z0-9-]*(?:\.[a-z0-9-]+)*\.(?:ca|com|org|net|gov|info)(?:\/[^\s<>()"']*)?/gi;
  res.webs = [...new Set((noEmail.match(reWeb) || []).map((x) => x.replace(/[.,;:]+$/, "")))].slice(0, 8);
  // Terms with verified explanations, and the Between pages they relate to
  res.terms = HU_GLOSS.filter((g) => g.re.test(text));
  const ids = [];
  for (const [re, list] of HU_RECOG)
    if (re.test(text))
      list.forEach((id) => {
        if (!ids.includes(id) && huRecordOk(id)) ids.push(id);
      });
  res.records = ids.slice(0, 8);
  const sm = text.match(HU_SCAM);
  if (sm) res.scam = sm[0];
  // Keyword matches are only offered when no form or program was recognised, and only if a guide's
  // title shares a meaningful word with the document (keeps unrelated suggestions out).
  if (!ids.length && !res.scam) {
    const GENERIC = new Set([
      "your",
      "with",
      "this",
      "that",
      "from",
      "have",
      "will",
      "help",
      "about",
      "notice",
      "letter",
      "please",
      "call",
      "date",
      "information",
      "more",
      "pay",
      "get",
      "apply",
      "find",
      "free",
      "canada",
      "ontario",
      "toronto",
      "number"
    ]);
    const docWords = new Set(words(text).filter((w) => w.length > 3 && !GENERIC.has(w)));
    res.related = searchContent(text.slice(0, 2500), 8)
      .filter((e) => words(e.title).some((w) => w.length > 3 && docWords.has(w)))
      .map((e) => e.id)
      .slice(0, 3);
  }
  return res;
}
function huRecordOk(id) {
  if (id.startsWith("b:")) return !!(C.BENEFITS || []).find((b) => b.id === id.slice(2));
  if (id.startsWith("n:")) return !!C.NAVIGATOR.find((n) => n.id === id.slice(2));
  return !!C.GUIDES[id];
}
function huCard(id) {
  if (id.startsWith("n:")) return miniCard(id.slice(2));
  return miniCard(id);
}
function huSteps(records) {
  const out = [];
  for (const id of records) {
    if (out.length >= 3) break;
    if (id.startsWith("b:")) {
      const b = C.BENEFITS.find((x) => x.id === id.slice(2));
      if (b && b.apply)
        out.push({
          title: b.name,
          href: `#/resources/benefits/p/${b.id}`,
          steps: [`${t("hu_how_apply")}: ${b.apply}`],
          checked: b.verified
        });
    } else if (!id.startsWith("n:") && C.GUIDES[id]) {
      const g = C.GUIDES[id];
      out.push({ title: g.title, href: `#/guide/${id}`, steps: (g.steps || []).slice(0, 3), checked: C.CHECKED });
    }
  }
  return out;
}
const fmtDate = (d) => {
  try {
    return d.toLocaleDateString((LANG_META[S.settings.lang] || LANG_META.en).html, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  } catch {
    return d.toDateString();
  }
};
function daysFrom(d) {
  const n = Math.round((d - todayLocal()) / 86400000);
  if (n === 0) return t("hu_today");
  if (n === 1) return t("hu_tomorrow");
  if (n === -1) return t("hu_yesterday");
  return n > 0 ? t("hu_in_days").replace("{n}", n) : t("hu_days_ago").replace("{n}", -n);
}

/* ---- Reply templates (official languages; the person fills in the brackets) ---- */
const HU_TPL = {
  time: {
    en: [
      "Request for more time",
      "I received your letter dated {date}{ref}. I am writing to ask for more time to respond.\n\nI want to deal with this, but I need more time because [explain briefly].\n\nPlease let me know if you can give me more time, and what the new date would be."
    ],
    fr: [
      "Demande de délai supplémentaire",
      "J'ai reçu votre lettre datée du {date}{ref}. Je vous écris pour demander plus de temps pour répondre.\n\nJe veux m'occuper de ce dossier, mais j'ai besoin de plus de temps parce que [expliquez brièvement].\n\nPouvez-vous m'indiquer si vous pouvez m'accorder un délai, et quelle serait la nouvelle date?"
    ]
  },
  explain: {
    en: [
      "Request for an explanation",
      "I received your letter dated {date}{ref}. I do not fully understand it.\n\nCould you please explain, in plain language:\n- what this letter means for me\n- what I need to do, if anything\n- the date I need to do it by"
    ],
    fr: [
      "Demande d'explication",
      "J'ai reçu votre lettre datée du {date}{ref}. Je ne la comprends pas entièrement.\n\nPourriez-vous m'expliquer, en termes simples :\n- ce que cette lettre signifie pour moi\n- ce que je dois faire, s'il y a lieu\n- la date limite pour le faire"
    ]
  },
  docs: {
    en: [
      "Documents you asked for",
      "As requested in your letter dated {date}{ref}, I am sending the following:\n- [document 1]\n- [document 2]\n\nPlease confirm that you received them."
    ],
    fr: [
      "Documents demandés",
      "Comme demandé dans votre lettre datée du {date}{ref}, je vous envoie les documents suivants :\n- [document 1]\n- [document 2]\n\nVeuillez me confirmer que vous les avez reçus."
    ]
  },
  review: {
    en: [
      "Request to review a decision",
      "I received your decision dated {date}{ref}. I disagree with this decision and I am asking for it to be reviewed.\n\nMy reasons are: [explain why you disagree].\n\nPlease tell me if I must use a specific form, and if there is a deadline."
    ],
    fr: [
      "Demande de révision d'une décision",
      "J'ai reçu votre décision datée du {date}{ref}. Je ne suis pas d'accord avec cette décision et je demande qu'elle soit révisée.\n\nMes raisons sont les suivantes : [expliquez pourquoi vous n'êtes pas d'accord].\n\nVeuillez m'indiquer si je dois utiliser un formulaire précis et s'il y a une date limite."
    ]
  },
  access: {
    en: [
      "Request for language or accessibility support",
      "I received your letter dated {date}{ref}. To understand it and respond, I am asking for: [an interpreter in (language) / the letter in large print / another format or support].\n\nThank you for your help."
    ],
    fr: [
      "Demande d'aide linguistique ou d'accessibilité",
      "J'ai reçu votre lettre datée du {date}{ref}. Pour la comprendre et y répondre, je demande : [un interprète en (langue) / la lettre en gros caractères / un autre format ou soutien].\n\nMerci de votre aide."
    ]
  }
};
function huBuildReply(f) {
  const L = f.lang === "fr" ? "fr" : "en";
  const [subj, body] = HU_TPL[f.kind][L];
  const fr = L === "fr";
  const date = f.date || (fr ? "[date de la lettre]" : "[date of the letter]");
  const ref = f.ref ? (fr ? ` (numéro de référence : ${f.ref})` : ` (reference number: ${f.ref})`) : "";
  const lines = [];
  lines.push(`${fr ? "Objet" : "Subject"}: ${subj}${f.ref ? ` – ${f.ref}` : ""}`, "");
  lines.push(`${fr ? "Bonjour" : "Hello"}${f.org ? ` ${f.org}` : ""},`, "");
  lines.push(body.replace("{date}", date).replace("{ref}", ref));
  if (f.extra) lines.push("", f.extra);
  if (f.contact) lines.push("", (fr ? "Vous pouvez me joindre au : " : "You can reach me at: ") + f.contact);
  lines.push("", fr ? "Merci," : "Thank you,", f.name || (fr ? "[votre nom]" : "[your name]"));
  return lines.join("\n");
}

/* ---- PDF text, read on this device with PDF.js (self-hosted in /vendor/pdfjs) ---- */
let pdfjsLib = null;
const pdfBase = () => new URL("vendor/pdfjs/", location.href).href;
async function huPdf() {
  if (pdfjsLib) return pdfjsLib;
  const lib = await import(pdfBase() + "pdf.min.js");
  lib.GlobalWorkerOptions.workerSrc = pdfBase() + "pdf.worker.min.js";
  pdfjsLib = lib;
  return lib;
}
async function huReadPdf(buf, onStatus) {
  const lib = await huPdf();
  const task = lib.getDocument({
    data: buf,
    isEvalSupported: false,
    enableXfa: false,
    disableFontFace: true,
    useSystemFonts: false,
    cMapUrl: pdfBase() + "cmaps/",
    cMapPacked: true,
    useWasm: false,
    wasmUrl: pdfBase() + "wasm/",
    enableScripting: false,
    stopAtErrors: false,
    standardFontDataUrl: pdfBase() + "standard_fonts/"
  });
  const doc = await task.promise;
  const n = Math.min(doc.numPages, HU_MAX_PAGES);
  const pages = [],
    images = [];
  for (let i = 1; i <= n; i++) {
    onStatus && onStatus(t("hu_reading_page").replace("{i}", i).replace("{n}", n));
    const page = await doc.getPage(i);
    const tc = await page.getTextContent();
    let s = "";
    for (const it of tc.items) {
      s += it.str;
      s += it.hasEOL ? "\n" : it.str && !/\s$/.test(it.str) ? " " : "";
    }
    s = s
      .replace(/[ \t]+\n/g, "\n")
      .replace(/[ \t]{2,}/g, " ")
      .trim();
    pages.push(s);
    if (s.replace(/\s/g, "").length < 25) {
      // Probably a scanned page (a picture of text): show it so iPhone Live Text can read it.
      try {
        const vp = page.getViewport({ scale: 1.6 });
        const cv = document.createElement("canvas");
        cv.width = vp.width;
        cv.height = vp.height;
        await page.render({ canvasContext: cv.getContext("2d"), viewport: vp }).promise;
        images.push(cv.toDataURL("image/jpeg", 0.85));
        cv.width = cv.height = 0;
      } catch {
        /* rendering is optional */
      }
    }
    page.cleanup();
  }
  const total = doc.numPages;
  await task.destroy();
  return { text: pages.filter(Boolean).join("\n\n"), pages: n, total, images };
}

/* ---- The page ---- */
route(/^\/ai\/understand$/, (el) => {
  let images = []; // data: URLs of photos or scanned pages (in memory only)
  let fileNote = "";
  let result = null;
  el.innerHTML = `
      <p class="small"><a href="#/ai">${icon("back", 16)} ${esc(t("ab_title"))}</a></p>
      <h1>${esc(t("hu_title"))}</h1>
      <p class="muted">${esc(t("hu_desc"))}</p>
      <div class="hu-private" role="note">
        ${icon("lock", 20)}
        <div><p><strong>${esc(t("hu_private_h"))}</strong> ${esc(t("hu_private"))}</p>
        <p>${esc(t("hu_redact"))}</p></div>
      </div>
      <section class="hu-step" aria-labelledby="hu1">
        <h2 id="hu1">${esc(t("hu_add_h"))}</h2>
        <div class="hu-pick">
          <input class="sr hu-file" type="file" id="huCam" accept="image/*" capture="environment">
          <label class="hu-btn" for="huCam">${icon("camera", 24)}<span>${esc(t("hu_photo"))}</span></label>
          <input class="sr hu-file" type="file" id="huFile" accept="image/*,application/pdf,.pdf">
          <label class="hu-btn" for="huFile">${icon("upload", 24)}<span>${esc(t("hu_upload"))}</span></label>
          <button type="button" class="hu-btn" id="huPasteBtn">${icon("paste", 24)}<span>${esc(t("hu_paste"))}</span></button>
        </div>
        <p class="small muted">${esc(t("hu_types"))}</p>
        <details class="hu-tip"><summary>${esc(t("hu_tip_h"))}</summary>
          <p>${esc(t("hu_tip_iphone"))}</p><p>${esc(t("hu_tip_photo"))}</p><p class="small muted">${esc(t("hu_tip_android"))}</p></details>
        <div id="huStatus" role="status" aria-live="polite" class="small"></div>
        <div id="huImages"></div>
      </section>
      <section class="hu-step" aria-labelledby="hu2">
        <h2 id="hu2">${esc(t("hu_text_h"))}</h2>
        <label for="huText" class="small">${esc(t("hu_text_label"))}</label>
        <textarea id="huText" rows="8" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="${HU_MAX_TEXT}" placeholder="${esc(t("hu_text_ph"))}"></textarea>
        <div id="huSens"></div>
        <div class="row" style="margin-top:10px">
          <button type="button" class="btn" id="huCheck">${esc(t("hu_check"))}</button>
          <button type="button" class="btn danger" id="huRemove" hidden>${icon("close", 18)} ${esc(t("hu_remove"))}</button>
        </div>
      </section>
      <div id="huOut" tabindex="-1"></div>`;
  const ta = $("#huText"),
    status = $("#huStatus"),
    out = $("#huOut");
  const setStatus = (s) => {
    status.textContent = s || "";
  };
  function refreshRemove() {
    $("#huRemove").hidden = !(ta.value.trim() || images.length || result);
  }
  function paintImages() {
    const box = $("#huImages");
    if (!images.length) {
      box.innerHTML = "";
      return;
    }
    box.innerHTML = `<div class="notice" role="note" style="margin-top:12px"><p>${esc(fileNote)} ${esc(t("hu_img_help"))}</p></div>
        <div class="hu-imgs">${images.map((src, i) => `<figure><img src="${src}" alt="${esc(t("hu_img_alt").replace("{i}", i + 1))}"></figure>`).join("")}</div>`;
  }
  function paintSensitive() {
    const f = huSensitive(ta.value);
    const box = $("#huSens");
    if (!box) return; // the person has already left the page
    if (!f.length) {
      box.innerHTML = "";
      return;
    }
    const kinds = [...new Set(f.map((x) => t("hu_sens_" + x.kind)))];
    box.innerHTML = `<div class="notice warn" role="alert" style="margin-top:10px"><div><p><strong>${esc(t("hu_sens_h"))}</strong> ${esc(kinds.join(", "))}.</p><p class="small">${esc(t("hu_sens_body"))}</p>
        <button type="button" class="btn sm" id="huRedact" style="margin-top:8px">${esc(t("hu_sens_btn"))}</button></div></div>`;
    $("#huRedact").onclick = () => {
      ta.value = huRedact(ta.value);
      paintSensitive();
      setStatus(t("hu_sens_done"));
      if (result) runCheck();
    };
  }
  let sensTimer = 0;
  ta.addEventListener("input", () => {
    clearTimeout(sensTimer);
    sensTimer = setTimeout(paintSensitive, 250);
    refreshRemove();
  });
  $("#huPasteBtn").onclick = () => {
    ta.focus();
    ta.scrollIntoView({ block: "center" });
    setStatus(t("hu_paste_help"));
  };
  async function takeFile(file) {
    if (!file) return;
    if (file.size > HU_MAX_FILE) {
      setStatus(t("hu_too_big"));
      return;
    }
    const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
    if (isPdf) {
      setStatus(t("hu_reading"));
      try {
        const buf = await file.arrayBuffer();
        const r = await huReadPdf(buf, setStatus);
        images = r.images;
        fileNote = r.images.length && r.text.replace(/\s/g, "").length > 20 ? t("hu_scanned") : "";
        if (r.text.replace(/\s/g, "").length > 20) {
          ta.value = (ta.value.trim() ? ta.value.trim() + "\n\n" : "") + r.text.slice(0, HU_MAX_TEXT);
          setStatus(
            t("hu_pdf_done").replace("{n}", r.pages) +
              (r.total > r.pages ? " " + t("hu_pdf_more").replace("{n}", r.pages) : "")
          );
        } else setStatus(t("hu_pdf_none"));
      } catch (e) {
        console.warn(
          "Help Me Understand: PDF could not be read:",
          e && (e.name || "") + " " + ((e && e.message) || "")
        ); // the error only, never the document
        setStatus(/password/i.test(String(e && (e.name || e.message))) ? t("hu_pdf_locked") : t("hu_pdf_fail"));
      }
    } else if (/^image\//.test(file.type) || /\.(heic|heif|jpe?g|png|webp|gif)$/i.test(file.name)) {
      const url = await new Promise((res, rej) => {
        const fr = new FileReader();
        fr.onload = () => res(fr.result);
        fr.onerror = rej;
        fr.readAsDataURL(file);
      }).catch(() => null);
      if (!url) {
        setStatus(t("hu_img_fail"));
        return;
      }
      images = [url];
      fileNote = t("hu_photo_added");
      setStatus(t("hu_photo_added"));
    } else setStatus(t("hu_type_fail"));
    paintImages();
    paintSensitive();
    refreshRemove();
  }
  const onPick = (e) => {
    const f = e.target.files && e.target.files[0];
    e.target.value = "";
    takeFile(f);
  };
  $("#huCam").onchange = onPick;
  $("#huFile").onchange = onPick;
  function wipe() {
    ta.value = "";
    images = [];
    fileNote = "";
    result = null;
    out.innerHTML = "";
    $("#huImages").innerHTML = "";
    $("#huSens").innerHTML = "";
    refreshRemove();
  }
  $("#huRemove").onclick = () => {
    wipe();
    setStatus(t("hu_removed"));
    ta.focus();
  };
  function runCheck() {
    const text = ta.value.trim();
    if (text.length < 15) {
      setStatus(t("hu_need_text"));
      ta.focus();
      return;
    }
    result = huAnalyze(text);
    out.innerHTML = huResultHtml(result);
    wireResult();
    refreshRemove();
    setStatus("");
    out.focus({ preventScroll: true });
    out.scrollIntoView({ block: "start" });
  }
  $("#huCheck").onclick = runCheck;
  function wireResult() {
    const form = $("#huReply");
    if (!form) return;
    form.onsubmit = (e) => e.preventDefault();
    const paint = () => {
      const fd = Object.fromEntries(new FormData(form));
      $("#huReplyOut").value = huBuildReply({
        kind: fd.kind,
        lang: fd.lang,
        name: fd.name.trim(),
        org: fd.org.trim(),
        ref: fd.ref.trim(),
        date: (fd.date || "").trim(),
        contact: fd.contact.trim(),
        extra: fd.extra.trim()
      });
    };
    form.addEventListener("input", paint);
    form.addEventListener("change", paint);
    paint();
    $("#huCopy").onclick = async () => {
      const v = $("#huReplyOut").value;
      try {
        await navigator.clipboard.writeText(v);
        toast(t("hu_copied"));
      } catch {
        const o = $("#huReplyOut");
        o.focus();
        o.select();
        toast(t("hu_copy_manual"));
      }
    };
    $("#huRemove2").onclick = () => {
      wipe();
      setStatus(t("hu_removed"));
      window.scrollTo(0, 0);
      ta.focus();
    };
    // Hand the text to Verify Before You Trust in memory only (never storage), then open it.
    const toVf = $("#huToVf");
    if (toVf)
      toVf.onclick = () => {
        vfHandoff = { text: huRedact(ta.value) };
        location.hash = "#/ai/verify";
      };
  }
  function quoteList(items, cls = "") {
    return `<ul class="hu-quotes ${cls}">${items.map((q) => `<li><q>${esc(q)}</q></li>`).join("")}</ul>`;
  }
  function huResultHtml(r) {
    const fromDoc = [];
    if (r.dates.length) {
      fromDoc.push(`<h3>${esc(t("hu_dates_h"))}</h3><ul class="hu-items">${r.dates
        .slice(0, 12)
        .map(
          (d) => `<li class="hu-date ${d.kind}">
          <span class="hu-kind">${esc(t("hu_kind_" + d.kind))}</span>
          <strong>${esc(d.raw)}</strong>${d.iso ? `<span class="small"> · ${esc(fmtDate(d.iso))} · ${esc(daysFrom(d.iso))}</span>` : d.ambiguous ? `<span class="small"> · ${esc(t("hu_ambiguous"))}</span>` : d.noYear ? `<span class="small"> · ${esc(t("hu_no_year"))}</span>` : ""}
          <q>${esc(d.quote)}</q></li>`
        )
        .join("")}</ul>
          <p class="small muted">${esc(t("hu_dates_note"))}</p>`);
    }
    if (r.periods.length)
      fromDoc.push(
        `<h3>${esc(t("hu_periods_h"))}</h3><ul class="hu-items">${r.periods.map((p) => `<li><strong>${esc(p.raw)}</strong><q>${esc(p.quote)}</q></li>`).join("")}</ul><p class="small muted">${esc(t("hu_periods_note"))}</p>`
      );
    if (r.amounts.length)
      fromDoc.push(
        `<h3>${esc(t("hu_amounts_h"))}</h3><ul class="hu-items">${r.amounts
          .slice(0, 10)
          .map((a) => `<li><strong>${esc(a.raw)}</strong><q>${esc(a.quote)}</q></li>`)
          .join("")}</ul>`
      );
    if (r.actions.length) fromDoc.push(`<h3>${esc(t("hu_actions_h"))}</h3>${quoteList(r.actions)}`);
    if (r.docs.length) fromDoc.push(`<h3>${esc(t("hu_docs_h"))}</h3>${quoteList(r.docs)}`);
    if (r.phones.length || r.webs.length || r.emails.length)
      fromDoc.push(
        `<h3>${esc(t("hu_contacts_h"))}</h3><ul class="hu-contacts">${[...r.phones, ...r.emails, ...r.webs].map((c) => `<li>${esc(c)}</li>`).join("")}</ul><p class="small muted">${esc(t("hu_contacts_note"))}</p>`
      );
    const general = [];
    if (r.terms.length)
      general.push(
        `<h3>${esc(t("hu_terms_h"))}</h3><dl class="hu-terms">${r.terms.map((g) => `<div><dt>${esc(g.term)}</dt><dd>${esc(g.text)}<span class="small muted"> ${esc(t("hu_source"))}: ${g.src.map(([l, u]) => ext(u, l)).join(" · ")} · ${esc(t("checked"))} ${esc(HU_CHECKED)}</span></dd></div>`).join("")}</dl>`
      );
    if (r.records.length)
      general.push(
        `<h3>${esc(t("hu_records_h"))}</h3><p class="small muted">${esc(t("hu_records_note"))}</p><div class="cards hu-cards">${r.records.map(huCard).filter(Boolean).join("")}</div>`
      );
    const steps = huSteps(r.records);
    if (steps.length)
      general.push(
        `<h3>${esc(t("hu_steps_h"))}</h3>${steps.map((s) => `<div class="hu-stepbox"><p><a href="${s.href}"><strong>${esc(s.title)}</strong></a> <span class="small muted">(${esc(t("hu_from_guide"))} · ${esc(t("checked"))} ${esc(s.checked)})</span></p><ul>${s.steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}`
      );
    if (r.related.length)
      general.push(
        `<h3>${esc(t("hu_related_h"))}</h3><p class="small muted">${esc(t("hu_related_note"))}</p><div class="cards hu-cards">${r.related.map(huCard).filter(Boolean).join("")}</div>`
      );
    const always = `<h3>${esc(t("hu_always_h"))}</h3><ul>
        ${r.dates.length || r.periods.length ? `<li>${esc(t("hu_always_dates"))}</li>` : ""}
        <li>${esc(t("hu_always_call"))}</li>
        <li>${esc(t("hu_always_keep"))}</li>
        <li>${esc(t("hu_always_211"))} ${tel("211")}</li>
        ${r.terms.some((g) => ["ltb", "l1", "termination", "arrears"].includes(g.id)) || r.records.some((id) => ["eviction", "other-notices", "landlord-use"].includes(id)) ? `<li>${esc(t("hu_always_legal"))} ${tel("1-800-668-8258")}</li>` : ""}
      </ul>`;
    const scam = r.scam
      ? `<div class="notice alert" role="alert"><div><p><strong>${esc(t("hu_scam_h"))}</strong> ${esc(t("hu_scam_body").replace("{w}", r.scam))}</p>
        <p class="small">${esc(t("hu_scam_report"))} ${tel("1-888-495-8501")} · ${ext("https://www.canada.ca/be-scam-smart", t("hu_scam_link"))}</p></div></div>`
      : "";
    const found = fromDoc.length;
    const dateOpts = r.dates.filter((d) => !d.ambiguous).map((d) => d.raw);
    return `<section class="hu-result" aria-labelledby="huRes">
        <h2 id="huRes">${esc(t("hu_result_h"))}</h2>
        <p class="small">${esc(t("hu_result_intro"))}</p>
        <div class="hu-legend"><span class="hu-tag doc">${esc(t("hu_tag_doc"))}</span><span class="hu-tag gen">${esc(t("hu_tag_gen"))}</span></div>
        ${scam}
        ${r.scam || r.phones.length || r.emails.length || r.webs.length ? `<div class="hu-vf"><button type="button" class="btn ghost" id="huToVf">${icon("shield", 18)} ${esc(t("vf_hu_btn"))}</button></div>` : ""}
        <div class="hu-panel doc"><p class="hu-panel-h"><span class="hu-tag doc">${esc(t("hu_tag_doc"))}</span> ${esc(t("hu_doc_note"))}</p>
          ${found ? fromDoc.join("") : `<p>${esc(t("hu_found_none"))}</p>`}</div>
        <div class="hu-panel gen"><p class="hu-panel-h"><span class="hu-tag gen">${esc(t("hu_tag_gen"))}</span> ${esc(t("hu_gen_note"))}</p>
          ${general.join("")}${always}</div>
        <details class="hu-reply-wrap"><summary><strong>${esc(t("hu_reply_h"))}</strong> <span class="small muted">${esc(t("hu_reply_sub"))}</span></summary>
          <form id="huReply" class="hu-reply">
            <fieldset><legend>${esc(t("hu_reply_kind"))}</legend>
              ${["time", "explain", "docs", "review", "access"].map((k, i) => `<label class="hu-radio"><input type="radio" name="kind" value="${k}"${i === 1 ? " checked" : ""}> ${esc(t("hu_tpl_" + k))}</label>`).join("")}
            </fieldset>
            <fieldset><legend>${esc(t("hu_reply_lang"))}</legend>
              <label class="hu-radio"><input type="radio" name="lang" value="en"${S.settings.lang === "fr" ? "" : " checked"}> English</label>
              <label class="hu-radio"><input type="radio" name="lang" value="fr"${S.settings.lang === "fr" ? " checked" : ""}> Français</label>
            </fieldset>
            <div class="hu-fields">
              <label>${esc(t("hu_f_org"))}<input name="org" autocomplete="off"></label>
              <label>${esc(t("hu_f_date"))}<input name="date" autocomplete="off" list="huDates"><datalist id="huDates">${dateOpts.map((d) => `<option value="${esc(d)}">`).join("")}</datalist></label>
              <label>${esc(t("hu_f_ref"))}<input name="ref" autocomplete="off"></label>
              <label>${esc(t("hu_f_name"))}<input name="name" autocomplete="off"></label>
              <label>${esc(t("hu_f_contact"))}<input name="contact" autocomplete="off"></label>
              <label>${esc(t("hu_f_extra"))}<textarea name="extra" rows="3" autocomplete="off"></textarea></label>
            </div>
            <p class="small muted">${esc(t("hu_reply_private"))}</p>
            <label for="huReplyOut" class="small"><strong>${esc(t("hu_reply_preview"))}</strong></label>
            <textarea id="huReplyOut" rows="12" readonly></textarea>
            <div class="row" style="margin-top:8px"><button type="button" class="btn" id="huCopy">${esc(t("hu_copy"))}</button></div>
            <p class="small muted">${esc(t("hu_reply_warn"))}</p>
          </form>
        </details>
        <div class="notice" role="note" style="margin-top:16px"><p class="small">${esc(t("hu_limits"))}</p></div>
        <div class="row" style="margin-top:16px"><button type="button" class="btn danger" id="huRemove2">${icon("close", 18)} ${esc(t("hu_remove"))}</button></div>
      </section>`;
  }
  cleanup = () => {
    clearTimeout(sensTimer);
    images = [];
    result = null;
    try {
      ta.value = "";
    } catch {}
  };
});
