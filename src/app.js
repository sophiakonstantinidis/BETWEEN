/* BETWEEN application */
(function () {
  "use strict";
  const C = window.BETWEEN_CONTENT;
  const I18N = window.BETWEEN_I18N;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
    );
  const DATA_BASE = window.BETWEEN_DATA_BASE || "data/";
  const API = window.BETWEEN_API || "/api/chat";

  /* ================================================================ Storage */
  const KEY = "between.v1";
  const SHARED_FLAG = "between.shared";
  const blank = () => ({
    name: "",
    saved: [],
    recent: [],
    notes: [],
    tasks: [],
    lastRoute: "",
    settings: { text: "md", contrast: false, motion: false, readAloud: false, lang: "en" }
  });
  const isShared = () => {
    try {
      return localStorage.getItem(SHARED_FLAG) === "1";
    } catch {
      return false;
    }
  };
  const backend = () => (isShared() ? sessionStorage : localStorage);
  let S = load();
  let sessionRef = null; // approximate search location: memory only, never saved
  function load() {
    try {
      const raw = backend().getItem(KEY);
      const d = raw ? JSON.parse(raw) : blank();
      delete d._ref; // older versions saved the search location; drop it
      const b = blank();
      return { ...b, ...d, settings: { ...b.settings, ...(d.settings || {}) } };
    } catch {
      return blank();
    }
  }
  function save() {
    try {
      backend().setItem(KEY, JSON.stringify(S));
    } catch {
      /* storage unavailable: keep in memory */
    }
    syncSoon(); // optional Save across devices (src/sync.js); does nothing unless signed in
  }
  function setShared(on) {
    const snapshot = JSON.stringify(S);
    try {
      if (on) {
        localStorage.setItem(SHARED_FLAG, "1");
        localStorage.removeItem(KEY);
        sessionStorage.setItem(KEY, snapshot);
      } else {
        localStorage.removeItem(SHARED_FLAG);
        sessionStorage.removeItem(KEY);
        localStorage.setItem(KEY, snapshot);
      }
    } catch {}
  }

  /* ================================================================ i18n */
  const t = (k) => (I18N[S.settings.lang] && I18N[S.settings.lang][k]) || I18N.en[k] || k;
  const speechLang = Object.fromEntries(Object.entries(LANG_META).map(([k, m]) => [k, m.speech]));
  const LANG_ORDER = Object.keys(LANG_META).filter((k) => I18N[k]);
  const langOptions = () =>
    LANG_ORDER.map(
      (k) =>
        `<option value="${k}" lang="${LANG_META[k].html}" ${k === S.settings.lang ? "selected" : ""}>${esc(LANG_META[k].label)}</option>`
    ).join("");
  const levelLabel = (l) => t(l) || C.LEVELS[l]?.short || l;

  /* ================================================================ Settings */
  function applySettings() {
    const h = document.documentElement;
    h.dataset.text = S.settings.text;
    h.dataset.contrast = S.settings.contrast ? "high" : "normal";
    h.dataset.motion = S.settings.motion ? "reduce" : "normal";
    const lm = LANG_META[S.settings.lang] || LANG_META.en;
    h.lang = lm.html;
    h.dir = lm.dir || "ltr";
  }

  /* ================================================================ Icons */
  const IC = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    journey:
      '<circle cx="6" cy="5" r="2.2"/><circle cx="18" cy="19" r="2.2"/><path d="M6 7.2v4.3a3 3 0 003 3h6a3 3 0 013 3v-.3"/>',
    resources: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    navigator:
      '<path d="M9 5h11M9 12h11M9 19h11"/><path d="M3.5 5l1.5 1.5L7.5 4M3.5 12l1.5 1.5L7.5 11M3.5 19l1.5 1.5L7.5 18"/>',
    ai: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>',
    profile: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0115 0"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    send: '<path d="M4 12l16-8-6 16-2.5-6.5z"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v4.5M12 17.5h.01"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M6 16c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M14 10h4M14 13h4"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
    money:
      '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5h.01M17.5 14.5h.01"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18"/>',
    health:
      '<path d="M12 20s-7.5-4.5-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.5-7.5 10-7.5 10z"/><path d="M12 10.5v4M10 12.5h4"/>',
    family:
      '<circle cx="8" cy="7" r="2.5"/><circle cx="16.5" cy="9" r="2"/><path d="M3.5 19a4.5 4.5 0 019 0M13 19a3.6 3.6 0 017 0"/>',
    seniors: '<circle cx="10" cy="5" r="2.2"/><path d="M10 7.5v6l-3 6.5M10 13.5l3 6.5M7 10.5l3-1 3 2M16 11v9"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/>',
    locate: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    apps: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bottle:
      '<path d="M10 2.5h4M10.5 2.5v3L9 8v12.5a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V8l-1.5-2.5v-3"/><path d="M9 12h6M9 16h6"/>',
    hand: '<path d="M7 12V7a1.5 1.5 0 0 1 3 0v4.5"/><path d="M10 11V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M13 11V7a1.5 1.5 0 0 1 3 0v7.5a6 6 0 0 1-6 6h-.6A5.4 5.4 0 0 1 4 15.1V13a1.5 1.5 0 0 1 3 0v1"/>',
    leaf: '<path d="M5 20c0-8.5 6.2-15 15-15 0 9-6.4 15-14.5 15"/><path d="M5 20l8.5-8.5"/>',
    shield: '<path d="M12 3l7.5 3v5.8c0 4.4-3.2 8.1-7.5 9.2-4.3-1.1-7.5-4.8-7.5-9.2V6z"/>',
    tooth:
      '<path d="M7.5 3.5c-2.4 0-4 1.9-4 4.4 0 2.2 1 3.6 1.6 5.6.7 2.4.9 7 2.6 7 1.6 0 1.7-4.6 2.6-6 .6-.9 2.8-.9 3.4 0 .9 1.4 1 6 2.6 6 1.7 0 1.9-4.6 2.6-7 .6-2 1.6-3.4 1.6-5.6 0-2.5-1.6-4.4-4-4.4-1.8 0-2.7 1-4.5 1s-2.7-1-4.5-1z"/>',
    back: '<path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    lifebuoy:
      '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M5.6 5.6l3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9"/>',
    basket:
      '<path d="M5 9h14l-1.4 9.1a2 2 0 0 1-2 1.7H8.4a2 2 0 0 1-2-1.7z"/><path d="M9 9l3-5 3 5"/><path d="M10 13v3M14 13v3"/>',
    book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z"/>',
    bus: '<rect x="5" y="3.5" width="14" height="14" rx="3"/><path d="M5 11h14M8.5 17.5V20M15.5 17.5V20"/><circle cx="8.5" cy="14.3" r=".6" fill="currentColor"/><circle cx="15.5" cy="14.3" r=".6" fill="currentColor"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    share:
      '<path d="M12 15V3"/><path d="M8 7l4-4 4 4"/><path d="M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    sms: '<path d="M4 5h16v11H9l-5 4z"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
    paste: '<rect x="6" y="4.5" width="12" height="16.5" rx="2"/><path d="M9 4.5V3h6v1.5M9 11h6M9 15h4"/>',
    next: '<circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 18h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5h.01"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.4v.3M12 16.8h.01"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    warm: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>'
  };
  const isInstalled = () => {
    try {
      return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    } catch {
      return false;
    }
  };
  // A soft tint of a layer colour (mixed with white), for the place-type cards.
  const tint = (hex, a) => {
    const n = parseInt(hex.slice(1), 16),
      m = (c) => Math.round(255 - (255 - c) * a);
    return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`;
  };
  const icon = (n, s = 24) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${IC[n] || ""}</svg>`;

  /* ================================================================ Data */
  const cache = { layers: {}, sources: null, postal: null };
  async function getJSON(path) {
    const r = await fetch(DATA_BASE + path, { cache: "no-cache" });
    if (!r.ok) throw new Error(`Couldn't load ${path} (${r.status})`);
    return r.json();
  }
  async function layer(id) {
    if (!cache.layers[id])
      cache.layers[id] = getJSON(`layers/${id}.json`).catch((e) => {
        delete cache.layers[id];
        throw e;
      });
    return cache.layers[id];
  }
  const sources = () => (cache.sources ||= getJSON("sources.json"));
  const postal = () => (cache.postal ||= getJSON("postal.json"));

  /* ================================================================ Geography */
  const TORONTO = { lat: 43.6532, lng: -79.3832, label: "Downtown Toronto" };
  function km(a, b) {
    const R = 6371,
      r = Math.PI / 180;
    const dLat = (b.lat - a.lat) * r,
      dLng = (b.lng - a.lng) * r;
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  const fmtKm = (d) => (d < 1 ? `${Math.round((d * 1000) / 50) * 50} m` : `${d.toFixed(d < 10 ? 1 : 0)} km`);
  async function geocode(q) {
    const p = await postal();
    const s = q.trim();
    const pc = s.replace(/\s+/g, "").toUpperCase();
    if (/^M\d[A-Z]\d[A-Z]\d$/.test(pc)) {
      if (p.full[pc])
        return { lat: p.full[pc][0], lng: p.full[pc][1], label: `${pc.slice(0, 3)} ${pc.slice(3)}`, approx: false };
      if (p.fsa[pc.slice(0, 3)])
        return {
          lat: p.fsa[pc.slice(0, 3)][0],
          lng: p.fsa[pc.slice(0, 3)][1],
          label: `${pc.slice(0, 3)} area`,
          approx: true
        };
    }
    if (/^M\d[A-Z]$/.test(pc) && p.fsa[pc])
      return { lat: p.fsa[pc][0], lng: p.fsa[pc][1], label: `${pc} area`, approx: true };
    const n = s.toLowerCase();
    const names = Object.keys(p.nbhd);
    const hit =
      names.find((k) => k.toLowerCase() === n) ||
      names.find((k) => k.toLowerCase().startsWith(n)) ||
      names.find((k) => k.toLowerCase().includes(n)) ||
      names.find((k) => n.split(/\s+/).every((w) => k.toLowerCase().includes(w)));
    if (hit) return { lat: p.nbhd[hit][0], lng: p.nbhd[hit][1], label: hit, approx: true };
    return null;
  }
  function inCoolSeason(d = new Date()) {
    const m = d.getMonth() + 1,
      day = d.getDate();
    return (m > 5 || (m === 5 && day >= 15)) && m < 10;
  }

  /* ================================================================ Search index */
  const SYN = {
    "health card": "ohip",
    healthcard: "ohip",
    ohip: "ohip",
    "carte santé": "ohip",
    "tarjeta de salud": "ohip",
    健康卡: "ohip",
    "cartão de saúde": "ohip",
    "photo id": "photo-card",
    "photo card": "photo-card",
    "birth certificate": "birth-cert",
    sin: "sin",
    "social insurance": "sin",
    passport: "passport",
    "pr card": "pr-card",
    "permanent resident": "pr-card",
    shelter: "shelter",
    homeless: "shelter",
    "nowhere to sleep": "shelter",
    eviction: "eviction",
    evict: "eviction",
    n4: "eviction",
    notice: "eviction",
    rent: "rent-help",
    "behind on rent": "rent-help",
    deposit: "rent-help",
    subsidized: "rgi",
    housing: "rgi",
    welfare: "ontario-works",
    "ontario works": "ontario-works",
    odsp: "odsp",
    disability: "odsp",
    ei: "ei",
    "employment insurance": "ei",
    "lost my job": "ei",
    "laid off": "ei",
    taxes: "benefits-taxes",
    "child benefit": "benefits-taxes",
    gst: "benefits-taxes",
    "no ohip": "health-no-ohip",
    uninsured: "health-no-ohip",
    doctor: "health-no-ohip",
    crisis: "mental-health",
    "mental health": "mental-health",
    suicide: "mental-health",
    job: "find-work",
    resume: "find-work",
    work: "find-work",
    "child care": "child-care",
    daycare: "child-care",
    childcare: "child-care",
    earlyon: "earlyon",
    "long-term care": "ltc",
    "nursing home": "ltc",
    food: "food",
    hungry: "food",
    "food bank": "food",
    meal: "food"
  };
  Object.assign(SYN, {
    n12: "landlord-use",
    n13: "landlord-use",
    renoviction: "landlord-use",
    renovation: "landlord-use",
    "landlord's own use": "landlord-use",
    "moving in": "landlord-use",
    n5: "other-notices",
    n6: "other-notices",
    n7: "other-notices",
    n8: "other-notices",
    "late rent": "other-notices",
    "rent increase": "rent-increase",
    "raise my rent": "rent-increase",
    "rent went up": "rent-increase",
    guideline: "rent-increase",
    heat: "repairs-heat",
    "no heat": "repairs-heat",
    "cold apartment": "repairs-heat",
    repairs: "repairs-heat",
    mould: "repairs-heat",
    mold: "repairs-heat",
    pests: "repairs-heat",
    cockroach: "repairs-heat",
    "bed bugs": "repairs-heat",
    "lost my job": "job-loss",
    "laid off": "job-loss",
    fired: "job-loss",
    "final pay": "job-loss",
    "termination pay": "job-loss",
    "record of employment": "job-loss",
    roe: "job-loss",
    "sick leave": "ei-sickness",
    "can't work": "ei-sickness",
    injured: "ei-sickness",
    "minimum wage": "work-rights",
    "unpaid wages": "work-rights",
    "not paid": "work-rights",
    retraining: "better-jobs",
    training: "better-jobs",
    "second career": "better-jobs",
    osap: "osap",
    "student loan": "osap",
    college: "osap",
    university: "osap",
    "disability benefit": "cdb",
    "canada disability": "cdb",
    "disability tax credit": "cdb",
    trillium: "trillium-benefit",
    "property tax": "trillium-benefit",
    electricity: "electricity-help",
    "hydro bill": "electricity-help",
    oesp: "electricity-help",
    ttc: "fair-pass",
    "fair pass": "fair-pass",
    "transit discount": "fair-pass",
    "presto discount": "fair-pass",
    settlement: "settlement",
    "newcomer services": "settlement",
    "english classes": "settlement",
    "refugee claimant": "ifhp",
    ifhp: "ifhp",
    asylum: "ifhp",
    doctor: "family-doctor",
    "family doctor": "family-doctor",
    "nurse practitioner": "family-doctor",
    dentist: "dental",
    dental: "dental",
    teeth: "dental",
    prescription: "prescriptions",
    medication: "prescriptions",
    pharmacy: "prescriptions",
    "ohip+": "prescriptions",
    baby: "newborn",
    newborn: "newborn",
    "register a birth": "newborn",
    pension: "oas-gis",
    "old age security": "oas-gis",
    oas: "oas-gis",
    gis: "oas-gis",
    "seniors dental": "seniors-dental",
    psychotherapy: "svc-osp",
    cbt: "svc-osp",
    therapy: "svc-osp",
    counselling: "svc-osp",
    counseling: "svc-osp",
    anxiety: "svc-osp",
    depression: "svc-osp",
    veteran: "svc-vac",
    veterans: "svc-vac",
    "victim of crime": "svc-victim-support",
    "domestic violence": "svc-awhl",
    abuse: "svc-awhl",
    "homeless doctor": "svc-icha",
    "shelter doctor": "svc-icha",
    "home care": "svc-ohah",
    "health card": "ohip",
    "no health card": "health-no-ohip",
    "no id": "health-no-ohip"
  });
  const LAYER_WORDS = {
    washrooms: ["washroom", "toilet", "bathroom", "restroom", "wc", "toilettes", "baño", "banheiro", "洗手间", "厕所"],
    wifi: ["wifi", "wi-fi", "internet", "online"],
    libraries: [
      "library",
      "libraries",
      "computer",
      "print",
      "printing",
      "scan",
      "bibliothèque",
      "biblioteca",
      "图书馆"
    ],
    cooling: ["cool", "cooling", "heat", "hot", "splash", "pool"],
    childcare: ["child care", "childcare", "daycare", "garderie", "guardería", "creche"],
    earlyon: ["earlyon", "early years", "playgroup", "drop-in for kids"],
    ltc: ["long-term care", "long term care", "nursing home"],
    retirement: ["retirement"],
    presto: ["presto", "transit card", "ttc"],
    worship: [
      "worship",
      "church",
      "mosque",
      "masjid",
      "synagogue",
      "temple",
      "gurdwara",
      "mandir",
      "chapel",
      "cathedral",
      "prayer",
      "faith",
      "église",
      "mezquita",
      "iglesia",
      "教堂",
      "寺"
    ],
    pops: ["public space", "plaza", "courtyard", "pops", "sit"],
    emergency: ["emergency room", "emergency department", " er ", "emerg", "urgences", "urgencias", "急诊"],
    hospitals: ["hospital", "hôpital", "hospital", "医院"],
    chc: [
      "community health centre",
      "community health center",
      "chc",
      "health centre",
      "centre de santé communautaire"
    ],
    pharmacies: [
      "pharmacy",
      "pharmacies",
      "drugstore",
      "drug store",
      "pharmacist",
      "pharmacie",
      "farmacia",
      "药房",
      "藥房"
    ],
    serviceontario: [
      "serviceontario",
      "service ontario",
      "health card",
      "photo card",
      "driver's licence",
      "drivers licence",
      "carte santé"
    ],
    servicecanada: [
      "service canada",
      "servicecanada",
      "social insurance",
      "sin number",
      "passport office",
      "passeport",
      "pasaporte"
    ]
  };
  // Layer names are translated (lyr_<id>); falls back to the English title.
  const ltitle = (id) => {
    const k = "lyr_" + id,
      v = t(k);
    return v !== k ? v : C.LAYERS[id] ? C.LAYERS[id].title : id;
  };
  function words(s) {
    return String(s)
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .split(/[^a-z0-9一-鿿\-]+/)
      .filter((w) => w.length > 1);
  }
  const STOP = new Set([
    "i",
    "a",
    "the",
    "to",
    "my",
    "me",
    "for",
    "of",
    "and",
    "or",
    "need",
    "want",
    "how",
    "do",
    "can",
    "get",
    "help",
    "in",
    "on",
    "is",
    "it",
    "near",
    "find",
    "with",
    "what",
    "where",
    "am",
    "im",
    "an"
  ]);
  const INDEX = [];
  for (const [id, g] of Object.entries(C.GUIDES))
    INDEX.push({
      type: "guide",
      id,
      title: g.title,
      level: g.level,
      text: [g.title, g.summary, g.who, ...(g.steps || []), g.where].join(" ").toLowerCase()
    });
  for (const s of C.SERVICES)
    INDEX.push({
      type: "service",
      id: s.id,
      title: s.name,
      level: s.level,
      text: [s.name, s.desc, s.eligibility, s.next, ...(s.cats || [])].join(" ").toLowerCase()
    });
  for (const x of C.TOOLS || [])
    INDEX.push({
      type: "tool",
      id: x.id,
      title: x.name,
      level: null,
      text: [x.name, x.what, x.who, x.fees, x.where, x.cat].join(" ").toLowerCase()
    });
  for (const n of C.NAVIGATOR)
    INDEX.push({
      type: "nav",
      id: n.id,
      title: n.title,
      level: null,
      text: [n.title, n.blurb].join(" ").toLowerCase()
    });
  // Benefits & Grants pages (Ask Between's basic helper and Help Me Understand can suggest them).
  for (const b of C.BENEFITS || [])
    INDEX.push({
      type: "benefit",
      id: "b:" + b.id,
      title: b.name,
      level: b.level,
      text: [b.name, b.short, b.lead].join(" ").toLowerCase()
    });
  function searchContent(q, limit = 8) {
    const ql = q.toLowerCase();
    const boost = {};
    for (const [k, gid] of Object.entries(SYN)) if (ql.includes(k)) boost[gid] = (boost[gid] || 0) + 6;
    const ws = words(q).filter((w) => !STOP.has(w));
    const scored = INDEX.map((e) => {
      let s = boost[e.id] || 0;
      for (const w of ws) {
        if (e.title.toLowerCase().includes(w)) s += 3;
        else if (e.text.includes(w)) s += 1;
      }
      if (e.type === "guide") s += 0.2;
      return { e, s };
    })
      .filter((x) => x.s > 0.5)
      .sort((a, b) => b.s - a.s);
    return scored.slice(0, limit).map((x) => x.e);
  }
  function layersFor(q) {
    const ql = q.toLowerCase();
    return Object.entries(LAYER_WORDS)
      .filter(([, ws]) => ws.some((w) => ql.includes(w)))
      .map(([id]) => id);
  }

  /* ================================================================ UI helpers */
  const badge = (level) => (level ? `<span class="badge ${level}">${esc(levelLabel(level))}</span>` : "");
  // Dial only the main number: an extension ("ext. 1222") or a second number would make an undiallable string.
  const dialable = (p) =>
    String(p)
      .split(/\s*(?:ext\.?|extension|x\s?\d|,|;|\bor\b|\()/i)[0]
      .replace(/[^0-9+]/g, "");
  const tel = (p) => (p ? `<a class="tel" href="tel:${esc(dialable(p))}">${esc(p)}</a>` : "");
  const ext = (url, label) =>
    url
      ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label || url)}<span class="sr"> (opens in a new tab)</span></a>`
      : "";
  const isSaved = (id) => S.saved.includes(id);
  const saveBtn = (id) =>
    `<button type="button" class="btn quiet sm" data-save="${esc(id)}" aria-pressed="${isSaved(id)}">${icon("star", 18)} ${isSaved(id) ? t("saved_done") : t("save")}</button>`;
  function toast(msg) {
    document.querySelectorAll(".toast").forEach((x) => x.remove());
    const el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
  function trackRecent(id) {
    S.recent = [id, ...S.recent.filter((x) => x !== id)].slice(0, 8);
    save();
  }
  function langNote() {
    return S.settings.lang !== "en"
      ? `<div class="notice small" role="note" lang="${(LANG_META[S.settings.lang] || LANG_META.en).html}"><p>${esc(t("lang_note"))}</p></div>`
      : "";
  }
  function itemTitle(id) {
    if (C.GUIDES[id]) return { title: C.GUIDES[id].title, href: `#/guide/${id}`, level: C.GUIDES[id].level };
    const s = C.SERVICES.find((x) => x.id === id);
    if (s) return { title: s.name, href: `#/service/${id}`, level: s.level };
    const tl = (C.TOOLS || []).find((x) => x.id === id);
    if (tl) return { title: tl.name, href: `#/tool/${id}`, level: null };
    const p = placeIndex[id];
    if (p) return { title: p.name, href: `#/place/${id}`, level: "city", place: true };
    if (id.includes("-") && C.LAYERS[layerOfId(id)])
      return { title: "Saved place", href: `#/place/${id}`, level: "city", place: true };
    return null;
  }
  const placeIndex = {};
  const LAYER_PREFIX = {
    wash: "washrooms",
    wifi: "wifi",
    tpl: "libraries",
    cool: "cooling",
    eon: "earlyon",
    cc: "childcare",
    ltc: "ltc",
    rh: "retirement",
    presto: "presto",
    pops: "pops",
    pow: "worship",
    hosp: "hospitals",
    ed: "emergency",
    chc: "chc",
    rx: "pharmacies",
    so: "serviceontario",
    sc: "servicecanada"
  };
  const layerOfId = (id) => LAYER_PREFIX[id.split("-")[0]];
  async function findPlace(id) {
    if (placeIndex[id]) return placeIndex[id];
    const l = layerOfId(id);
    if (!l) return null;
    const rows = await layer(l);
    rows.forEach((r) => (placeIndex[r.id] = r));
    return placeIndex[id] || null;
  }

  /* ================================================================ Router */
  const view = () => $("#view");
  const routes = [];
  const route = (re, fn) => routes.push([re, fn]);
  let cleanup = null;
  let booted = false;
  let renderSeq = 0;
  // Navigation memory for the Resources back arrows: the pages visited in this tab, and how far down each one was.
  // It is only used to restore Resources pages; other sections keep their existing behaviour.
  const navStack = [];
  const scrollMem = {};
  // A page that rewrites its own address (for example, search words) keeps its place in that memory.
  const replaceHash = (h) => {
    const old = location.hash || "#/";
    history.replaceState(null, "", h);
    if (navStack[navStack.length - 1] === old) navStack[navStack.length - 1] = h;
    scrollMem[h] = scrollMem[old] || 0;
  };
  // Back arrow: return to the previous page (keeping its scroll position and search) when that page
  // is the parent; otherwise open the parent page.
  const backLink = (label, href) =>
    `<a class="back" href="${href}" data-back="${href}">${icon("back", 20)}<span>${esc(label)}</span></a>`;
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[data-back]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const prev = navStack[navStack.length - 2];
    if (prev && prev.split("?")[0] === a.dataset.back.split("?")[0]) {
      e.preventDefault();
      history.back();
    }
  });
  async function render() {
    const seq = ++renderSeq;
    const hash = location.hash || "#/";
    // Going back to the page just before this one? Then restore where the person was on it.
    const isBack = navStack.length > 1 && navStack[navStack.length - 2] === hash;
    if (isBack) navStack.pop();
    else if (navStack[navStack.length - 1] !== hash) navStack.push(hash);
    if (navStack.length > 50) navStack.splice(0, navStack.length - 50);
    const [path, qs] = hash.slice(1).split("?");
    const params = new URLSearchParams(qs || "");
    if (cleanup) {
      try {
        cleanup();
      } catch {}
      cleanup = null;
    }
    stopSpeech();
    for (const [re, fn] of routes) {
      const m = path.match(re);
      if (m) {
        const main = view();
        main.innerHTML = "";
        try {
          await fn(main, m, params);
        } catch (e) {
          if (seq === renderSeq) {
            main.innerHTML = `<div class="notice alert" role="alert"><p>Something didn't load: ${esc(e.message)}. Check your connection and try again.</p></div>`;
            console.error(e);
          }
        }
        if (seq !== renderSeq) return; // a newer page was opened while this one was loading
        markNav(path);
        if (!/^\/(ended)?$/.test(path)) {
          S.lastRoute = hash;
          save();
        }
        // Optional AI buttons (resume builder) are hidden when no AI service is set up, so nothing shown is non-working.
        if (path.startsWith("/resume"))
          checkAI().then(() => document.documentElement.classList.toggle("no-ai", aiMode === "basic"));
        const h = main.querySelector("h1");
        if (h && booted) {
          h.tabIndex = -1;
          h.focus({ preventScroll: true });
        }
        booted = true;
        // Only the Resources section restores the scroll position on Back; every other page opens at the top, as before.
        window.scrollTo(0, isBack && path.startsWith("/resources") ? scrollMem[hash] || 0 : 0);
        document.title = (h ? h.textContent + " – " : "") + "Between";
        return;
      }
    }
    location.hash = "#/";
  }
  function markNav(path) {
    const sec = path === "/" ? "home" : path.split("/")[1];
    const map = {
      guide: "journey",
      journey: "journey",
      navigator: "journey",
      service: "resources",
      tool: "resources",
      resources: "resources",
      resume: "resources",
      place: "maps",
      maps: "maps",
      ai: "ai",
      profile: "profile",
      sources: "profile",
      ended: "home"
    };
    $$(".rail a").forEach((a) => {
      if (a.dataset.nav === (map[sec] || sec)) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  /* ================================================================ Shell */
  function shell() {
    const navs = [
      ["home", "#/", "home"],
      ["journey", "#/journey", "journey"],
      ["maps", "#/maps", "resources"],
      ["resources", "#/resources", "apps"],
      ["ai", "#/ai", "ai"],
      ["profile", "#/profile", "profile"]
    ];
    document.body.innerHTML = `
      <a class="skip" href="#view">Skip to content</a>
      <header class="top">
        <a class="brand" href="#/" aria-label="Between home">
          <svg width="34" height="22" viewBox="0 0 34 22" aria-hidden="true"><path d="M5 16 C 12 16, 14 6, 22 6 L 29 6" fill="none" stroke="#0E6E6B" stroke-width="3" stroke-linecap="round"/><circle cx="5" cy="16" r="4" fill="#fff" stroke="#1A2B33" stroke-width="2.5"/><circle cx="29" cy="6" r="4" fill="#F2C14E" stroke="#1A2B33" stroke-width="2.5"/></svg>
          <span>between</span>
        </a>
        <div class="spacer"></div>
        <label class="sr" for="lang">${esc(t("language"))}</label>
        <select id="lang" class="lang-pick">${langOptions()}</select>
        <button type="button" class="btn-urgent" id="urgentBtn">${icon("alert", 18)}<span class="lbl-long">${esc(t("urgent"))}</span><span class="lbl-short" aria-hidden="true">${esc(t("urgent_short"))}</span><span class="sr">${esc(t("urgent_open"))}</span></button>
      </header>
      ${isShared() ? `<div class="shared-bar" role="region" aria-label="${esc(t("shared_mode"))}"><span>${icon("profile", 18)} ${esc(t("shared_on"))}. What you add is cleared when you end the session.</span><button type="button" class="btn sm" data-endsession>${esc(t("end_session"))}</button></div>` : ""}
      <div class="shell">
        <nav class="rail" aria-label="Main">
          ${navs.map(([k, h, ic]) => `<a href="${h}" data-nav="${k}">${icon(ic)}<span>${esc(t("nav_" + k))}</span></a>`).join("")}
          <div class="rail-foot">Free to use. No account needed.<br><a href="#/profile#shared">Using a shared computer?</a><br><a href="#/sources">${esc(t("data_sources"))}</a></div>
        </nav>
        <main id="view" tabindex="-1"></main>
      </div>
      <dialog id="urgentDlg" aria-labelledby="urgentTitle"></dialog>
      <div id="live" class="sr" aria-live="polite"></div>`;
    $("#lang").onchange = (e) => {
      S.settings.lang = e.target.value;
      save();
      applySettings();
      shell();
      render();
    };
    $("#urgentBtn").onclick = openUrgent;
    document.body.addEventListener("click", onGlobalClick);
  }
  function openUrgent() {
    const d = $("#urgentDlg");
    d.innerHTML = `<div class="dlg"><header><h2 id="urgentTitle">${esc(t("urgent_open"))}</h2><button type="button" class="btn quiet sm" data-close>${icon("close", 18)}<span class="sr">Close</span></button></header>
      <p class="small muted">These lines are free. In immediate danger, call 911.</p>
      ${C.URGENT.map(
        (
          u
        ) => `<div class="urgent-item"><div class="row" style="justify-content:space-between"><strong>${esc(u.name)}</strong>${tel(u.phone)}</div>
        <div class="small">${esc(u.note)}${u.altPhone ? ` Also ${tel(u.altPhone)}.` : ""}${u.text ? ` Text: ${esc(u.text)}.` : ""}</div>
        <div class="row small" style="margin-top:4px">${badge(u.level)} ${u.url ? ext(u.url, t("official")) : ""}</div></div>`
      ).join("")}
      <p class="small muted" style="margin-top:12px">${esc(t("checked"))} ${esc(C.CHECKED)}.</p></div>`;
    d.showModal();
    d.querySelector("[data-close]").onclick = () => d.close();
  }
  function onGlobalClick(e) {
    if (e.target.closest("[data-endsession]")) {
      e.preventDefault();
      endSession();
      return;
    }
    const sv = e.target.closest("[data-save]");
    if (sv) {
      const id = sv.dataset.save;
      S.saved = isSaved(id) ? S.saved.filter((x) => x !== id) : [id, ...S.saved];
      save();
      sv.setAttribute("aria-pressed", isSaved(id));
      sv.innerHTML = `${icon("star", 18)} ${isSaved(id) ? t("saved_done") : t("save")}`;
      toast(isSaved(id) ? t("saved_done") : t("unsave"));
    }
  }

  /* ================================================================ Home */
  // Checked 2026-11-25: 211ontario.ca, toronto.ca 311 FAQ, Health811 (Ontario), 988.ca.
  const ESSENTIAL_NUMBERS = [
    { n: "911", key: "n911" },
    { n: "211", key: "n211", sms: true, url: "https://211ontario.ca/", host: "211ontario.ca" },
    { n: "311", key: "n311", url: "https://www.toronto.ca/home/311-toronto-at-your-service/", host: "toronto.ca" },
    { n: "811", key: "n811", url: "https://health811.ontario.ca/", host: "health811.ontario.ca" },
    { n: "988", key: "n988", sms: true, url: "https://988.ca/", host: "988.ca" }
  ];
  route(/^\/$/, async (el) => {
    // Starting points open an Ask Between conversation with that message.
    const quick = ["q_housing2", "q_job", "q_bills", "q_food2", "q_id", "q_health", "q_new", "q_start"];
    // The first four quick links show by default; "View all" reveals the other four (remembered for this browser tab).
    const QUICK_SHOWN = 4;
    let quickOpen = false;
    try {
      quickOpen = sessionStorage.getItem("between.quickView") === "open";
    } catch (e) {
      /* storage off */
    }
    const open = S.tasks.filter((tk) => tk.steps.some((s) => !s.done));
    open.sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999"));
    const lastTask = open[0];
    const nextStep = lastTask && lastTask.steps.find((s) => !s.done);
    const cont = S.lastRoute && S.lastRoute !== "#/" ? S.lastRoute : null;
    el.innerHTML = `
      <section class="hero" aria-labelledby="ask-h">
        <svg class="route-art" viewBox="0 0 300 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
          <path d="M20 270 C 120 270, 110 150, 190 150 S 260 40, 330 40" fill="none" stroke="#F2C14E" stroke-width="6" stroke-linecap="round"/>
          <path d="M-10 210 C 80 210, 120 90, 220 90" fill="none" stroke="#0E6E6B" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"/>
          <circle cx="20" cy="270" r="11" fill="#1A2B33" stroke="#fff" stroke-width="5"/>
          <circle cx="190" cy="150" r="11" fill="#F2C14E" stroke="#1A2B33" stroke-width="5"/>
          <circle cx="330" cy="40" r="11" fill="#1A2B33" stroke="#fff" stroke-width="5"/>
        </svg>
        <p class="hello">${esc(S.name ? `${t("welcome").replace(/\.$/, "")}, ${S.name}.` : t("welcome"))}</p>
        <p class="tag">${esc(t("tagline"))}</p>
        <h1 id="ask-h">${esc(t("ask"))}</h1>
        <form class="ask" id="askForm">
          <label class="sr" for="askInput">${esc(t("ask"))}</label>
          <input id="askInput" type="text" autocomplete="off" placeholder="${esc(t("search_ph"))}" enterkeyhint="send">
          <button type="button" class="icon-btn" id="askMic" aria-label="${esc(t("mic"))}" aria-pressed="false">${icon("mic", 22)}</button>
          <button type="submit" class="icon-btn go" aria-label="${esc(t("talk_ai"))}">${icon("send", 22)}</button>
        </form>
        <p class="hero-sub">${esc(t("what_is"))}</p>
        <div class="quick" role="list" id="heroQuick">${quick.map((k, i) => `<a role="listitem" class="chip${i >= QUICK_SHOWN ? " q-extra" : ""}" href="#/ai?ask=${encodeURIComponent(t(k))}"${i >= QUICK_SHOWN && !quickOpen ? " hidden" : ""}>${esc(t(k))}</a>`).join("")}</div>
        <button type="button" class="quick-toggle" id="quickMore" aria-expanded="${quickOpen}" aria-controls="heroQuick">${esc(quickOpen ? t("gt_less") : t("q_more").replace("{n}", quick.length))}${icon("chev", 16)}</button>
        <div class="row" style="margin-top:14px;gap:18px"><a class="talk" style="margin:0" href="#/ai">${esc(t("talk_ai"))}</a><a class="talk" style="margin:0;font-weight:400" href="#/maps">${esc(t("search_maps"))}</a></div>
      </section>
      <p class="lead">${esc(t("free_note"))}</p>
      ${(LANG_META[S.settings.lang] || {}).partial ? langNote() : ""}
      <section class="what-is" aria-labelledby="whath">
        <h2 id="whath">${esc(t("what_h"))}</h2>
        <p>${esc(t("what_body"))}</p>
        <p class="small muted">${esc(t("what_more"))}</p>
        <div class="what-links">
          <a href="#/journey">${icon("journey", 18)}<span>${esc(t("w_guides"))}</span></a>
          <a href="#/maps">${icon("resources", 18)}<span>${esc(t("w_maps"))}</span></a>
          <a href="#/resources">${icon("apps", 18)}<span>${esc(t("w_tools"))}</span></a>
          <a href="#/ai">${icon("ai", 18)}<span>${esc(t("w_ai"))}</span></a>
        </div>
      </section>
      ${
        nextStep || cont
          ? `<section class="section" aria-labelledby="nx"><h2 id="nx">${esc(nextStep ? t("next_step") : t("continue"))}</h2>
        <div class="card next-card">
          ${
            nextStep
              ? `<ol class="route"><li class="here"><span class="step-n">${esc(lastTask.title)}${lastTask.due ? ` · ${dueLabel(lastTask.due)}` : ""}</span><div>${esc(nextStep.t)}</div></li>${lastTask.steps.filter((s) => !s.done).length > 1 ? `<li class="dash"><span class="muted small">${lastTask.steps.filter((s) => !s.done).length - 1} more</span></li>` : ""}</ol>
            <div class="progress" aria-label="Progress"><span style="width:${Math.round((100 * lastTask.steps.filter((s) => s.done).length) / lastTask.steps.length)}%"></span></div>
            <div class="row"><a class="btn sm" href="#/journey">${esc(t("my_progress"))}</a>${cont ? `<a class="btn ghost sm" href="${esc(cont)}">${esc(t("continue"))}</a>` : ""}</div>`
              : `<div class="row"><a class="btn sm" href="${esc(cont)}">${esc(t("continue"))}</a></div>`
          }
        </div></section>`
          : ""
      }
      <section class="section" aria-labelledby="nr"><h2 id="nr">${esc(t("near"))}</h2>
        <div class="grid near-grid">${["washrooms", "wifi", "libraries", "earlyon"].map((l) => `<a class="tile" href="#/maps?view=map&layers=${l}"><span class="ico" style="background:${C.LAYERS[l].color}1A;color:${C.LAYERS[l].color}">${icon("pin", 20)}</span><h3>${esc(C.LAYERS[l].title)}</h3><span class="small muted">${esc(t("from_open_data"))}</span></a>`).join("")}
          <a class="tile" href="#/maps?view=map&layers=cooling" id="coolTile"><span class="ico" style="background:${C.LAYERS.cooling.color}1A;color:${C.LAYERS.cooling.color}">${icon("pin", 20)}</span><h3>${esc(t("cool_tile"))}</h3><span class="small muted">${esc(t("cool_sub"))}</span></a>
          <a class="tile" href="https://www.toronto.ca/community-people/housing-shelter/homeless-help/toronto-warming-centres/" target="_blank" rel="noopener" id="warmTile"><span class="ico" style="background:#B3261E14;color:#9A3412">${icon("warm", 20)}</span><h3>${esc(t("warm_tile"))} <span class="sr">(opens toronto.ca)</span>${icon("ext", 15)}</h3><span class="small muted">${esc(t("warm_sub"))}</span></a></div>
      </section>
      <section class="section pow" aria-labelledby="powh" id="powSec">
        <h2 id="powh">${esc(t("pow_h"))}</h2>
        <p class="muted pow-sub">${esc(t("pow_sub"))}</p>
        <div class="pow-tools">
          <label class="pow-field" for="powFaith"><span class="small"><strong>${esc(t("pow_faith"))}</strong></span>
            <select id="powFaith"><option value="">${esc(t("pow_all"))}</option></select></label>
          <form class="pow-field" id="powLoc"><label class="small" for="powPostal"><strong>${esc(t("pow_near"))}</strong></label>
            <span class="row" style="gap:6px;flex-wrap:nowrap"><input id="powPostal" type="text" inputmode="text" autocomplete="postal-code" placeholder="${esc(t("postal_ph"))}" value="${esc(sessionRef && sessionRef.label !== "your location" ? sessionRef.label : "")}">
            <button class="btn quiet sm">${esc(t("go"))}</button>
            <button type="button" class="btn ghost sm" id="powGeo" aria-label="${esc(t("use_location"))}">${icon("locate", 18)}<span class="pow-geo-l">${esc(t("use_location"))}</span></button></span></form>
        </div>
        <p class="small muted" id="powStatus" aria-live="polite">${esc(t("loading"))}</p>
        <div class="pow-grid" id="powGrid"></div>
        <div class="row pow-more"><button type="button" class="btn quiet sm" id="powMore" hidden>${esc(t("pow_more"))}</button><a class="btn ghost sm" id="powAll" href="#/maps?view=map&layers=worship">${icon("pin", 16)} ${esc(t("pow_all_map"))}</a></div>
        <p class="small muted pow-note">${esc(t("pow_note"))}</p>
      </section>
      <section class="section numbers" aria-labelledby="numh"><h2 id="numh">${esc(t("num_h"))}</h2>
        <p class="muted" style="margin-top:-4px;max-width:62ch">${esc(t("num_sub"))}</p>
        <div class="num-grid">${ESSENTIAL_NUMBERS.map(
          (n) => `<article class="num-card${n.n === "911" ? " emergency" : ""}" aria-labelledby="num-${n.n}">
          <div class="num-top"><a class="num" id="num-${n.n}" href="tel:${n.n}" aria-label="${esc(t("call_n"))} ${n.n.split("").join(" ")}, ${esc(t(n.key + "_name"))}">${n.n}</a>${n.n === "911" ? `<span class="badge closed">${esc(t("emergency_badge"))}</span>` : ""}</div>
          <div class="num-body"><h3>${esc(t(n.key + "_name"))}</h3>
          <p class="small">${esc(t(n.key + "_desc"))}</p></div>
          <div class="row num-actions"><a class="btn sm${n.n === "911" ? " danger" : ""}" href="tel:${n.n}">${icon("phone", 16)} ${esc(t("call_n"))} ${n.n}</a>${n.sms ? `<a class="btn quiet sm" href="sms:${n.n}">${icon("sms", 16)} ${esc(t("text_n"))} ${n.n}</a>` : ""}${n.url ? `<a class="btn ghost sm" href="${n.url}" target="_blank" rel="noopener">${esc(n.host)}<span class="sr"> (${esc(t("visit_site"))})</span></a>` : ""}</div>
        </article>`
        ).join("")}</div>
        <p class="small muted num-note">${esc(t("num_note"))}</p>
      </section>
      ${
        S.saved.length || S.recent.length || S.notes.length
          ? `<section class="section"><div class="grid">
        ${S.saved.length ? `<div class="card"><h2>${esc(t("saved"))}</h2>${listLinks(S.saved.slice(0, 5))}</div>` : ""}
        ${S.recent.length ? `<div class="card"><h2>${esc(t("recent"))}</h2>${listLinks(S.recent.slice(0, 5))}</div>` : ""}
        ${
          S.notes.length
            ? `<div class="card"><h2>${esc(t("notes"))}</h2><ul class="plain">${S.notes
                .slice(0, 3)
                .map(
                  (n) =>
                    `<li>${esc(n.title)}${noteWhen(n) ? ` <span class="muted small">${esc(noteWhen(n))}</span>` : ""}</li>`
                )
                .join("")}</ul><a href="#/profile" class="small">${esc(t("notes"))}</a></div>`
            : ""
        }
      </div></section>`
          : ""
      }`;
    $("#quickMore").onclick = () => {
      quickOpen = !quickOpen;
      $$("#heroQuick .q-extra").forEach((a) => (a.hidden = !quickOpen));
      const b = $("#quickMore");
      b.setAttribute("aria-expanded", String(quickOpen));
      b.innerHTML = `${esc(quickOpen ? t("gt_less") : t("q_more").replace("{n}", quick.length))}${icon("chev", 16)}`;
      try {
        sessionStorage.setItem("between.quickView", quickOpen ? "open" : "closed");
      } catch (e) {
        /* storage off */
      }
    };
    $("#askForm").onsubmit = (e) => {
      e.preventDefault();
      const q = $("#askInput").value.trim();
      if (q) location.hash = `#/ai?ask=${encodeURIComponent(q)}`;
    };
    voiceButton(
      $("#askMic"),
      (txt) => {
        $("#askInput").value = txt;
        $("#askForm").requestSubmit();
      },
      { onInterim: (x) => ($("#askInput").value = x) }
    );
    homeWorship();
  });
  /* Places of worship (home): City open data, nearest first, a few at a time. Location stays in memory only. */
  const FAITH_LABEL = { Bahai: "Bahá’í", Other: "Other traditions" };
  const faithLabel = (f) => FAITH_LABEL[f] || f;
  const faithCounts = (rows) =>
    Object.entries(rows.reduce((m, r) => ((m[r.faith] = (m[r.faith] || 0) + 1), m), {})).sort((a, b) =>
      faithLabel(a[0]).localeCompare(faithLabel(b[0]))
    );
  async function homeWorship() {
    const sec = $("#powSec");
    if (!sec) return;
    let rows;
    try {
      rows = await layer("worship");
    } catch {
      if (sec.isConnected) $("#powStatus").textContent = t("pow_error");
      return;
    }
    if (!sec.isConnected) return;
    rows.forEach((r) => (placeIndex[r.id] = r));
    const per = window.matchMedia("(min-width: 1000px)").matches ? 8 : 6;
    let shown = per,
      faith = "";
    $("#powFaith").insertAdjacentHTML(
      "beforeend",
      faithCounts(rows)
        .map(([f, n]) => `<option value="${esc(f)}">${esc(faithLabel(f))} (${n})</option>`)
        .join("")
    );
    const draw = () => {
      const ref = sessionRef || TORONTO;
      const list = rows
        .filter((r) => !faith || r.faith === faith)
        .map((r) => ({ r, d: km(ref, r) }))
        .sort((a, b) => a.d - b.d);
      const vis = list.slice(0, shown);
      $("#powGrid").innerHTML = vis
        .map(
          ({ r, d }) => `<article class="pow-card">
          <h3><a href="#/place/${esc(r.id)}">${esc(r.name)}</a></h3>
          <span class="pow-faith"><span class="legend-dot" style="--c:${C.LAYERS.worship.color}"></span>${esc(faithLabel(r.faith))}</span>
          <span class="small pow-addr">${esc(r.address)}</span>
          ${sessionRef ? `<span class="small muted">${fmtKm(d)} ${esc(t("distance"))}</span>` : ""}
          <span class="pow-acts"><a class="btn quiet sm" href="#/maps?view=map&layers=worship&place=${esc(r.id)}" aria-label="${esc(t("pow_show_map"))}: ${esc(r.name)}">${icon("pin", 15)} ${esc(t("map"))}</a><a class="btn ghost sm" href="https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}" target="_blank" rel="noopener" aria-label="${esc(t("directions"))}: ${esc(r.name)} (opens in a new tab)">${esc(t("directions"))}</a></span>
        </article>`
        )
        .join("");
      const what = faith ? faithLabel(faith) : t("pow_places");
      $("#powStatus").textContent =
        `${t("pow_showing")} ${vis.length} / ${list.length} · ${what} · ${sessionRef ? `${t("pow_nearest")} ${sessionRef.label}` : `${t("pow_nearest")} ${TORONTO.label}. ${t("pow_hint")}`}`;
      $("#powMore").hidden = shown >= list.length;
      $("#powAll").href = `#/maps?view=map&layers=worship${faith ? `&faith=${encodeURIComponent(faith)}` : ""}`;
    };
    $("#powFaith").onchange = (e) => {
      faith = e.target.value;
      shown = per;
      draw();
    };
    $("#powMore").onclick = () => {
      const first = shown;
      shown += per;
      draw();
      $$("#powGrid .pow-card h3 a")[first]?.focus();
    };
    $("#powLoc").onsubmit = async (e) => {
      e.preventDefault();
      const v = $("#powPostal").value.trim();
      if (!v) {
        sessionRef = null;
        shown = per;
        draw();
        return;
      }
      const g = await geocode(v);
      if (!g) {
        $("#powStatus").textContent =
          `Couldn't find “${v}”. Try a Toronto postal code like M5V 3C6 or a neighbourhood name.`;
        return;
      }
      sessionRef = g;
      shown = per;
      draw();
    };
    $("#powGeo").onclick = () => {
      if (!navigator.geolocation) {
        $("#powStatus").textContent = "Location isn't available in this browser. You can type a postal code instead.";
        return;
      }
      $("#powStatus").textContent = "Asking your browser for your location…";
      navigator.geolocation.getCurrentPosition(
        (p) => {
          if (!sec.isConnected) return;
          sessionRef = { lat: p.coords.latitude, lng: p.coords.longitude, label: "your location" };
          $("#powPostal").value = "";
          shown = per;
          draw();
        },
        (err) => {
          if (sec.isConnected)
            $("#powStatus").textContent =
              err.code === 1
                ? "Location permission was declined. You can type a postal code instead."
                : "Couldn't get your location. Try a postal code.";
        },
        { timeout: 10000, maximumAge: 60000 }
      );
    };
    draw();
  }
  function longDate(iso) {
    try {
      return new Date(iso + "T12:00:00").toLocaleDateString(htmlLang(), {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    } catch {
      return iso;
    }
  }
  function dueLabel(iso) {
    const today = new Date().toISOString().slice(0, 10);
    const d = new Date(iso + "T12:00:00");
    const txt = d.toLocaleDateString(htmlLang(), { month: "short", day: "numeric" });
    return iso < today ? `${t("overdue")}: ${txt}` : `${t("due")} ${txt}`;
  }
  function noteWhen(n) {
    if (n.dateISO)
      return (
        new Date(n.dateISO + "T12:00:00").toLocaleDateString(htmlLang(), {
          month: "short",
          day: "numeric",
          year: "numeric"
        }) + (n.time ? ` ${n.time}` : "")
      );
    return n.date || "";
  }
  const htmlLang = () => document.documentElement.lang || "en";
  function listLinks(ids) {
    const items = ids.map((id) => ({ id, it: itemTitle(id) })).filter((x) => x.it);
    return `<ul class="plain">${items.map(({ it }) => `<li><a href="${it.href}">${esc(it.title)}</a></li>`).join("")}</ul>`;
  }

  /* ================================================================ Journey */
  // Icons for the Guided Tools carousel (visual only; the tools themselves are unchanged).
  const GT_ICONS = {
    "id-recovery": "id",
    "benefits-check": "money",
    notice: "home",
    appointment: "cal",
    "which-office": "pin",
    "job-loss": "work",
    "no-ohip": "health",
    "newcomer-start": "globe"
  };
  route(/^\/journey(?:#tools)?$/, (el, m) => {
    const open = S.tasks
      .filter((tk) => tk.steps.some((s) => !s.done))
      .sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999"));
    el.innerHTML = `<h1>${esc(t("journey_title"))}</h1><p class="muted">${esc(t("journey_desc"))}</p>${langNote()}
      ${
        open.length
          ? `<section class="section" aria-labelledby="mp" style="margin-top:20px"><h2 id="mp">${esc(t("my_progress"))}</h2>
        <div class="grid">${open
          .slice(0, 4)
          .map((tk) => {
            const done = tk.steps.filter((s) => s.done).length,
              nx = tk.steps.find((s) => !s.done);
            return `<div class="card next-card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${tk.href ? `<a href="${esc(tk.href)}">${esc(tk.title)}</a>` : esc(tk.title)}</h3>${tk.due ? `<span class="badge ${tk.due < new Date().toISOString().slice(0, 10) ? "closed" : ""}">${esc(dueLabel(tk.due))}</span>` : ""}</div>
            <ol class="route"><li class="here"><span class="step-n">${esc(t("next_step"))}</span><div>${esc(nx.t)}</div></li></ol>
            <div class="progress" aria-label="${done} ${esc(t("of"))} ${tk.steps.length}"><span style="width:${Math.round((100 * done) / tk.steps.length)}%"></span></div></div>`;
          })
          .join("")}</div>
        <p style="margin-top:10px"><a href="#/profile#tasks">${esc(t("tasks"))}</a>${open.length > 4 ? ` · ${open.length - 4} more` : ""}</p></section>`
          : ""
      }
      <section class="section" id="tools" aria-labelledby="gt">
        <div class="sit-sec gt-sec">
          <div class="sit-head"><h2 id="gt">${esc(t("guided_tools"))}</h2><div class="sit-nav"><button type="button" class="sit-arrow prev" id="gtPrev" aria-controls="gtList" aria-label="${esc(t("gt_prev"))}">${icon("chev", 22)}</button><button type="button" class="sit-arrow next" id="gtNext" aria-controls="gtList" aria-label="${esc(t("gt_next"))}">${icon("chev", 22)}</button></div></div>
          <p class="muted gt-desc">${esc(t("guided_desc"))}</p>
          <p class="sit-hint small muted"><span class="sit-hint-touch">${esc(t("gt_swipe"))}</span><span class="sit-hint-fine">${esc(t("gt_scroll"))}</span></p>
          <div class="sit-scroll" id="gtScroll" role="region" aria-label="${esc(t("gt_region"))}" tabindex="0">
            <ul class="sit-list gt-list" id="gtList">${C.NAVIGATOR.map((n, i) => `<li><a class="sit-card gt-card gt-t${i % 8}" href="#/navigator/${n.id}"><span class="sit-ico" aria-hidden="true">${icon(GT_ICONS[n.id] || "navigator", 22)}</span><span class="sit-txt"><strong>${esc(n.title)}</strong><span class="gt-blurb">${esc(n.blurb)}</span><span class="sit-n">About ${n.minutes} min</span></span><span class="sit-chev" aria-hidden="true">${icon("chev", 18)}</span></a></li>`).join("")}</ul></div>
          <button type="button" class="btn ghost sit-more" id="gtMore" aria-expanded="false" aria-controls="gtList">${esc(t("gt_view_all").replace("{n}", C.NAVIGATOR.length))}</button>
        </div>
        <p class="small muted" style="margin-top:10px">Guided tools run on this device. Your answers aren't sent anywhere.</p></section>
      <section class="section" aria-labelledby="ja"><h2 id="ja">Categories</h2>
      <div class="grid" style="margin-top:12px">${C.JOURNEY.map((j) => `<a class="tile" href="#/journey/${j.id}"><span class="ico">${icon(j.icon, 20)}</span><h3>${esc(j.title)}</h3><span class="small muted">${esc(j.blurb)}</span><span class="small">${j.topics.filter((tp) => !tp.h).length} topics</span></a>`).join("")}</div></section>`;
    sitCarousel(el, C.NAVIGATOR.length, {
      pre: "gt",
      key: "between.gtView",
      heading: "gt",
      moreLabel: t("gt_view_all").replace("{n}", C.NAVIGATOR.length),
      lessLabel: t("gt_less"),
      region: t("gt_region")
    });
    if (location.hash.includes("#tools")) setTimeout(() => $("#tools")?.scrollIntoView({ block: "start" }), 0);
  });
  route(/^\/journey\/([\w-]+)$/, (el, m) => {
    const j = C.JOURNEY.find((x) => x.id === m[1]);
    if (!j) {
      location.hash = "#/journey";
      return;
    }
    const rowFor = (tp) => {
      if (tp.g) {
        const g = C.GUIDES[tp.g];
        return `<a class="res-item" href="#/guide/${tp.g}"${tp.featured ? ' style="border:2px solid var(--route)"' : ""}><h3>${esc(g.title)}</h3><span class="small">${esc(g.summary)}</span><span class="meta">${badge(g.level)} Guide</span></a>`;
      }
      if (tp.s) {
        const s = C.SERVICES.find((x) => x.id === tp.s);
        return `<a class="res-item" href="#/service/${tp.s}"><h3>${esc(s.name)}</h3><span class="small">${esc(s.desc)}</span><span class="meta">${badge(s.level)} Service${s.phone ? ` · ${esc(s.phone)}` : ""}</span></a>`;
      }
      if (tp.nav) {
        const n = C.NAVIGATOR.find((x) => x.id === tp.nav);
        return `<a class="res-item" href="#/navigator/${tp.nav}"><h3>${esc(n.title)}</h3><span class="small">${esc(n.blurb)}</span><span class="meta"><span class="badge">${esc(t("guided_tools"))}</span></span></a>`;
      }
      return "";
    };
    // Areas can group topics under headings ({ h: "…" }); areas without headings render as one list.
    const groups = [];
    for (const tp of j.topics) {
      if (tp.h) groups.push({ h: tp.h, id: tp.id, items: [] });
      else {
        if (!groups.length) groups.push({ h: "", items: [] });
        groups[groups.length - 1].items.push(rowFor(tp));
      }
    }
    const hasHeads = groups.some((g) => g.h);
    el.innerHTML = `<nav class="crumbs" aria-label="Breadcrumb"><a href="#/journey">${esc(t("journey_title"))}</a></nav>
      <h1>${esc(j.title)}</h1><p class="muted">${esc(j.blurb)}</p>${langNote()}
      ${
        hasHeads
          ? `<nav class="layer-row" aria-label="Sections in ${esc(j.title)}" style="flex-wrap:wrap;margin-top:12px">${groups
              .filter((g) => g.h)
              .map((g) => `<a class="chip" href="#jsec-${g.id}" data-jump="jsec-${g.id}">${esc(g.h)}</a>`)
              .join("")}</nav>`
          : ""
      }
      ${groups.map((g) => `${g.h ? `<h2 class="jsec" id="jsec-${g.id}" tabindex="-1">${esc(g.h)}</h2>` : ""}<div class="res-list" style="margin-top:${g.h ? 8 : 16}px">${g.items.join("")}</div>`).join("")}`;
    $$("[data-jump]", el).forEach(
      (a) =>
        (a.onclick = (e) => {
          e.preventDefault();
          const tgt = document.getElementById(a.dataset.jump);
          if (tgt) {
            tgt.scrollIntoView({ behavior: S.settings.motion ? "auto" : "smooth", block: "start" });
            tgt.focus({ preventScroll: true });
          }
        })
    );
  });

  route(/^\/guide\/([\w-]+)$/, (el, m) => {
    const id = m[1],
      g = C.GUIDES[id];
    if (!g) {
      location.hash = "#/journey";
      return;
    }
    trackRecent(id);
    const cat = C.JOURNEY.find((j) => j.topics.some((tp) => tp.g === id));
    const rel = (g.related || [])
      .map((r) =>
        C.GUIDES[r]
          ? { href: `#/guide/${r}`, title: C.GUIDES[r].title, level: C.GUIDES[r].level }
          : (() => {
              const s = C.SERVICES.find((x) => x.id === r);
              return s ? { href: `#/service/${r}`, title: s.name, level: s.level, phone: s.phone } : null;
            })()
      )
      .filter(Boolean);
    el.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/journey">${esc(t("journey_title"))}</a>${cat ? ` / <a href="#/journey/${cat.id}">${esc(cat.title)}</a>` : ""}</nav>
      <div class="guide-head"><div class="row">${badge(g.level)}<span class="small muted">${esc(C.LEVELS[g.level].label)}</span></div><h1>${esc(g.title)}</h1><p style="font-size:1.0625rem">${esc(g.summary)}</p>
        <div class="row">${saveBtn(id)}<a class="btn ghost sm" href="#/ai?topic=${id}">${esc(t("talk_ai"))}</a></div></div>
      ${langNote()}
      <div class="guide-body">
        <div>
          <div class="card"><dl class="kv"><dt>${esc(t("who"))}</dt><dd>${esc(g.who)}</dd><dt>${esc(t("where"))}</dt><dd>${esc(g.where)}</dd></dl></div>
          ${g.docs?.length ? `<div class="card"><h2>${esc(t("docs"))}</h2><ul class="plain">${g.docs.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></div>` : ""}
          <div class="card"><h2>${esc(t("steps"))}</h2><ol class="route">${g.steps.map((s, i) => `<li><span class="step-n">${i + 1} ${esc(t("of"))} ${g.steps.length}</span><div>${esc(s)}</div></li>`).join("")}</ol>
            <button type="button" class="btn sm" id="toTask">${esc(t("save_plan"))}</button></div>
          ${g.expect ? `<div class="card"><h2>${esc(t("expect"))}</h2><p>${esc(g.expect)}</p></div>` : ""}
          ${g.next ? `<div class="card"><h2>${esc(t("after"))}</h2><p>${esc(g.next)}</p></div>` : ""}
          ${g.mapLayers ? `<div class="card"><h2>${esc(t("near"))}</h2><div class="row">${g.mapLayers.map((l) => `<a class="chip" href="#/maps?view=map&layers=${l}"><span class="dot" style="--c:${C.LAYERS[l].color}"></span>${esc(C.LAYERS[l].title)}</a>`).join("")}</div></div>` : ""}
        </div>
        <aside class="guide-side">
          ${(C.BENEFITS || [])
            .filter((b) => b.guide === id || (b.guides || []).includes(id))
            .map(
              (b) =>
                `<div class="card ben-link"><h2>Amounts and rules</h2><p><a href="#/resources/benefits/p/${b.id}">${esc(b.short)}</a>: who qualifies, how much, and official sources, last verified ${esc(benDate(b.verified))}.</p></div>`
            )
            .join("")}
          ${g.contacts?.length ? `<div class="card"><h2>${esc(t("contacts"))}</h2>${g.contacts.map((c) => `<div class="contact-line"><span>${esc(c.label)}</span>${tel(c.phone)}</div>`).join("")}</div>` : ""}
          ${g.links?.length ? `<div class="card"><h2>${esc(t("official"))}</h2><ul class="plain">${g.links.map((l) => `<li>${ext(l.url, l.label)}</li>`).join("")}</ul></div>` : ""}
          ${rel.length ? `<div class="card"><h2>Related</h2><ul class="plain">${rel.map((r) => `<li><a href="${r.href}">${esc(r.title)}</a> ${badge(r.level)}</li>`).join("")}</ul></div>` : ""}
          <div class="card src-list"><strong>${esc(t("sources"))}</strong> · ${esc(t("checked"))} ${esc(g.checked || C.CHECKED)}<ul class="plain">${g.sources.map((s) => `<li>${ext(s, s.replace(/^https?:\/\/(www\.)?/, "").slice(0, 70))}</li>`).join("")}</ul>
            <p style="margin-top:8px">This guide summarizes official information in plain language. It isn't official advice. Always confirm on the official page.</p></div>
        </aside>
      </div>`;
    $("#toTask").onclick = () => {
      addTask(
        g.title,
        g.steps.map((s) => ({ t: s })),
        `#/guide/${id}`
      );
    };
  });
  function addTask(title, steps, href, due) {
    S.tasks = [
      {
        id: "t" + Date.now(),
        title,
        href,
        ...(due ? { due } : {}),
        created: new Date().toISOString().slice(0, 10),
        steps: steps.map((s) => ({ t: s.t, done: false, g: s.g, s: s.s }))
      },
      ...S.tasks
    ];
    save();
    toast(`${t("saved_done")} → ${t("tasks")}: ${title}`);
  }

  route(/^\/service\/([\w-]+)$/, (el, m) => {
    const s = C.SERVICES.find((x) => x.id === m[1]);
    if (!s) {
      location.hash = "#/resources";
      return;
    }
    trackRecent(s.id);
    el.innerHTML = `<nav class="crumbs"><a href="#/resources">${esc(t("resources_title"))}</a></nav>
      <div class="guide-head"><div class="row">${badge(s.level)}<span class="small muted">${esc(C.LEVELS[s.level].label)}</span></div><h1>${esc(s.name)}</h1><p style="font-size:1.0625rem">${esc(s.desc)}</p><div class="row">${saveBtn(s.id)}</div></div>
      ${langNote()}
      <div class="guide-body"><div>
        <div class="card"><dl class="kv">
          ${s.eligibility ? `<dt>${esc(t("who"))}</dt><dd>${esc(s.eligibility)}</dd>` : ""}
          ${s.hours ? `<dt>${esc(t("hours"))}</dt><dd>${esc(s.hours)}</dd>` : ""}
          ${s.next ? `<dt>${esc(t("after"))}</dt><dd>${esc(s.next)}</dd>` : ""}
          <dt>Location</dt><dd>${s.address ? esc(s.address) : "Phone or online service. See the official page for in-person locations."}</dd>
        </dl></div>
        ${(C.BENEFITS || [])
          .filter((b) => b.svc === s.id)
          .map(
            (b) =>
              `<div class="card ben-link"><h2>Amounts and rules</h2><p><a href="#/resources/benefits/p/${b.id}">${esc(b.short)}</a>: who qualifies, how much, and official sources, last verified ${esc(benDate(b.verified))}.</p></div>`
          )
          .join("")}</div>
        <aside class="guide-side">
          ${s.phone ? `<div class="card"><h2>${esc(t("contacts"))}</h2><div class="contact-line"><span>${esc(t("call"))}</span>${tel(s.phone)}</div>${s.altPhone ? `<p class="small" style="margin-top:8px">${esc(s.altPhone)}</p>` : ""}</div>` : ""}
          ${s.url ? `<div class="card"><h2>${esc(t("official"))}</h2>${ext(s.url, s.url.replace(/^https?:\/\/(www\.)?/, "").slice(0, 60))}</div>` : ""}
          <div class="card src-list"><strong>${esc(t("sources"))}</strong> · ${esc(t("checked"))} ${esc(C.CHECKED)}<ul class="plain">${s.sources.map((u) => `<li>${ext(u, u.replace(/^https?:\/\/(www\.)?/, "").slice(0, 70))}</li>`).join("")}</ul></div>
        </aside></div>`;
  });

  /* ================================================================ Resources + map */
  /* ================================================================ Resources: apps, platforms and services */
  const costBadge = (c) =>
    `<span class="badge ${c === "free" ? "open" : c === "paid" ? "warn" : ""}">${esc(t(c === "free" ? "c_free" : c === "paid" ? "c_paid" : "c_mixed"))}</span>`;
  const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "").split("/")[0];
  /* ---------------- Resources: landing page, category pages and topic pages (Phase 1) */
  const resItem = (id) => C.SERVICES.find((x) => x.id === id) || C.TOOLS.find((x) => x.id === id);
  const resRow = (id) => {
    const x = resItem(id);
    return !x ? "" : id.startsWith("svc-") ? serviceRow(x) : toolRow(x);
  };
  const catItems = (c) =>
    [...new Set([...(c.subs || []), ...(c.groups || [])].flatMap((g) => g.items))].filter(resItem);
  const resText = (id) => {
    const x = resItem(id);
    return id.startsWith("svc-")
      ? [x.name, x.desc, x.eligibility, x.next, ...(x.cats || [])].join(" ").toLowerCase()
      : [x.name, x.what, x.who, x.fees, x.where, x.signup, x.ages, x.aid, ...(x.tags || []), ...(x.locations || [])]
          .join(" ")
          .toLowerCase();
  };
  const countLabel = (n) => `${n} ${n === 1 ? "listing" : "listings"}`;
  const resFoot = () =>
    `<p class="small muted res-foot">Between isn't affiliated with any company listed and doesn't earn money from them. Costs and requirements were checked ${esc(C.TOOLS_CHECKED)}; they can change, so confirm on the official site.</p>`;
  const alsoIn = (c) => {
    const links = [
      ...(c.journey || []).map((id) => {
        const j = C.JOURNEY.find((x) => x.id === id);
        return j
          ? `<li><a class="also-link" href="#/journey/${j.id}"><span class="also-ico">${icon(j.icon, 22)}</span><span><strong>${esc(j.title)}</strong><span class="small muted">Step-by-step guides</span></span>${icon("chev", 18)}</a></li>`
          : "";
      }),
      ...(c.layers || []).map((id) => {
        const l = C.LAYERS[id];
        return l
          ? `<li><a class="also-link" href="#/maps?view=map&layers=${id}"><span class="also-ico">${icon("pin", 22)}</span><span><strong>${esc(l.label || l.title || id)}</strong><span class="small muted">See them on the map</span></span>${icon("chev", 18)}</a></li>`
          : "";
      })
    ].filter(Boolean);
    return links.length
      ? `<section class="section also" aria-labelledby="alsoH"><h2 id="alsoH" class="res-h2">Also in Between</h2><ul class="also-list">${links.join("")}</ul></section>`
      : "";
  };

  route(/^\/resources$/, (el, m, params) => {
    // Links saved before Maps existed (#/resources?layers=… etc.) go to Maps.
    if (["view", "layers", "cat"].some((k) => params.has(k))) {
      location.replace(`#/maps?${params}`);
      return;
    }
    // Old category filter links open the new category page.
    if (params.has("type")) {
      const to = C.RES_TYPE_MAP[params.get("type")];
      location.replace(to ? `#/resources/${to}` : "#/resources");
      return;
    }
    let q = params.get("q") || "";
    el.innerHTML = `<header class="res-hero"><h1>${esc(t("resources_title"))}</h1>
        <p class="res-lede">Free and low-cost help in Toronto and Ontario, sorted so it's easy to find. Choose a category, or search for what you need.</p></header>
      ${langNote()}
      <form class="ask res-search" id="tq" role="search">
        <label class="sr" for="tqi">${esc(t("search"))}</label>
        <input id="tqi" type="search" value="${esc(q)}" placeholder="Try “tutoring” or “rent help”" autocomplete="off">
        <button class="icon-btn go" aria-label="${esc(t("search_btn"))}">${icon("search", 22)}</button>
      </form>
      <nav class="quick" aria-label="Quick links">${C.RES_QUICK.map((x) => `<a class="chip" href="${x.href}">${esc(x.label)}</a>`).join("")}</nav>
      <div id="tlist" aria-live="polite"></div>
      <div id="resBrowse">
        <section class="section featured" aria-labelledby="featH"><h2 id="featH" class="res-h2">${esc(t("featured_h"))}</h2>
          <a class="feat-card" href="#/resume${rbHas() ? "?step=preview" : ""}">
            <span class="feat-ico" aria-hidden="true">${icon("doc", 28)}</span>
            <span class="feat-txt"><strong class="feat-title">${esc(t("rb_card_title"))}</strong><span>${esc(t("rb_card_sub"))}</span>
              <span class="small muted">${rbHas() ? `Continue your resume · last edited ${esc(new Date(S.resume.updated || Date.now()).toLocaleDateString(htmlLang(), { month: "short", day: "numeric" }))}` : "Guided steps, writing help, 4 templates and a PDF download. Saved only on this device."}</span></span>
            <span class="btn sm feat-cta">${rbHas() ? esc(t("continue")) : esc(t("rb_card_cta"))}</span>
          </a>
          <a class="feat-card feat-ben" href="#/resources/benefits">
            <span class="feat-ico" aria-hidden="true">${icon("money", 28)}</span>
            <span class="feat-txt"><strong class="feat-title">Benefits & Grants</strong><span>Find money and support you might not know about, by situation or by type.</span>
              <span class="small muted">${C.BENEFITS.length} pages checked against official sources, with amounts and dates.</span></span>
            <span class="btn sm feat-cta">Explore</span>
          </a>
        </section>
        <section class="section" aria-labelledby="catH"><h2 id="catH" class="res-h2">Browse by category</h2>
          <p class="small muted cat-note">${C.SERVICES.length + C.TOOLS.length} resources in all. Some appear in more than one category, so the listing counts overlap.</p>
          <ul class="cat-list">${C.RES_HOME.map(
            (c) => `<li><a class="cat-card tone-${c.tone}" href="#/resources/${c.id}">
            <span class="cat-ico">${icon(c.icon, 26)}</span>
            <span class="cat-txt"><strong>${esc(c.title)}</strong><span>${esc(c.sub)}</span></span>
            <span class="cat-n">${countLabel(catItems(c).length)}</span><span class="cat-chev">${icon("chev", 20)}</span></a></li>`
          ).join("")}</ul>
        </section>
      </div>
      ${resFoot()}`;
    function draw() {
      const ws = words(q).filter((w) => !STOP.has(w));
      const browse = $("#resBrowse");
      if (!ws.length) {
        $("#tlist").innerHTML = "";
        browse.hidden = false;
      } else {
        browse.hidden = true;
        const seen = new Set();
        const benHits = C.BENEFITS.filter((b) =>
          ws.some((w) => [b.name, b.short, b.lead, ...b.q.map((q) => q.a)].join(" ").toLowerCase().includes(w))
        );
        let total = benHits.length;
        const blocks = C.RES_HOME.map((c) => {
          const hits = catItems(c).filter((id) => !seen.has(id) && ws.some((w) => resText(id).includes(w)));
          hits.forEach((id) => seen.add(id));
          total += hits.length;
          return hits.length
            ? `<section class="section res-sec"><h2 class="res-sub"><a href="#/resources/${c.id}">${esc(c.title)}</a></h2><div class="res-grid">${hits.map(resRow).join("")}</div></section>`
            : "";
        }).join("");
        const benBlock = benHits.length
          ? `<section class="section res-sec"><h2 class="res-sub"><a href="#/resources/benefits">Benefits & Grants</a></h2><div class="res-grid">${benHits.map(benCard).join("")}</div></section>`
          : "";
        $("#tlist").innerHTML = total
          ? `<p class="small muted" style="margin-top:16px">${total} ${total === 1 ? "result" : "results"} for “${esc(q)}”</p>${benBlock}${blocks}`
          : `<p style="margin-top:16px">${esc(t("no_results"))}</p>`;
      }
      replaceHash(`#/resources${q ? "?q=" + encodeURIComponent(q) : ""}`);
    }
    $("#tq").onsubmit = (e) => {
      e.preventDefault();
      q = $("#tqi").value.trim();
      draw();
    };
    $("#tqi").addEventListener("input", () => {
      q = $("#tqi").value.trim();
      draw();
    });
    draw();
  });

  /* ---------------- Benefits & Grants (Batch 1). Content: C.BENEFITS, generated from the approved review. */
  const BEN_LBL = {
    c: ["Confirmed", "Stated on the official source linked below."],
    g: ["Good to know", "General guidance, not an eligibility rule."],
    n: ["Not stated", "The official source doesn't say."],
    m: [
      "Partly confirmed",
      "An official rule plus a detail from a partner agency or municipal office, named in the answer."
    ],
    u: ["Unconfirmed", "Official sources disagree; this is being verified."]
  };
  const benLabel = (l) => `<span class="ben-lbl lbl-${l}" title="${esc(BEN_LBL[l][1])}">${esc(BEN_LBL[l][0])}</span>`;
  const benDate = (d) =>
    new Date(d + "T12:00:00Z").toLocaleDateString("en-CA", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC"
    });
  const benById = (id) => C.BENEFITS.find((b) => b.id === id);
  const benLevel = (b) =>
    `<div class="row">${badge(b.level)}<span class="small muted">${esc(b.levelNote || C.LEVELS[b.level].label)}</span></div>`;
  const benCard = (b) => `<a class="rcard ben-card" href="#/resources/benefits/p/${b.id}">
      <div class="row">${badge(b.level)}</div><h3>${esc(b.short)}</h3><p class="rdesc">${esc(b.lead)}</p>
      <p class="ben-max"><strong>${esc(b.max)}</strong><span class="small muted">${esc(b.period)}</span></p></a>`;
  const benFoot = () =>
    `<p class="small muted res-foot">Benefits & Grants summarizes official government information in plain language. It isn't official advice, and only each program can decide if you qualify. Every page shows when it was last checked and links to its official sources.</p>`;

  /* "Start with your situation": a two-row sideways carousel that can expand into a full grid.
     The same list element is restyled in both modes, so no card is ever duplicated. State (open
     or closed, and how far the user scrolled sideways) is kept for this browser tab only. */
  // Shared by Benefits & Grants ("sit") and Journey's Guided Tools ("gt"): same markup pattern, same behaviour.
  function sitCarousel(root, total, o = {}) {
    const pre = o.pre || "sit";
    const sc = root.querySelector(`#${pre}Scroll`),
      list = root.querySelector(`#${pre}List`),
      more = root.querySelector(`#${pre}More`);
    const prev = root.querySelector(`#${pre}Prev`),
      next = root.querySelector(`#${pre}Next`),
      sec = sc && sc.closest(".sit-sec");
    if (!sc || !list || !more) return;
    const KEY = o.key || "between.sitView";
    const moreLabel = o.moreLabel || `View all ${total} situations`,
      lessLabel = o.lessLabel || "Show less",
      region = o.region || "Situations, scroll sideways for more";
    const read = () => {
      try {
        return JSON.parse(sessionStorage.getItem(KEY) || "{}");
      } catch (e) {
        return {};
      }
    };
    const write = (o) => {
      try {
        sessionStorage.setItem(KEY, JSON.stringify(Object.assign(read(), o)));
      } catch (e) {
        /* storage off */
      }
    };
    const rtl = () => getComputedStyle(sc).direction === "rtl";
    const calm = () =>
      document.documentElement.dataset.motion === "reduce" ||
      (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    const pos = () => Math.abs(sc.scrollLeft);
    const maxPos = () => Math.max(0, sc.scrollWidth - sc.clientWidth);
    const syncArrows = () => {
      const p = pos(),
        m = maxPos();
      prev.disabled = p <= 2;
      next.disabled = p >= m - 2;
    };
    const setOpen = (open, restore) => {
      sec.classList.toggle("is-open", open);
      more.setAttribute("aria-expanded", String(open));
      more.textContent = open ? lessLabel : moreLabel;
      if (open) {
        sc.removeAttribute("tabindex");
        sc.removeAttribute("role");
        sc.removeAttribute("aria-label");
      } else {
        sc.setAttribute("tabindex", "0");
        sc.setAttribute("role", "region");
        sc.setAttribute("aria-label", region);
      }
      if (!open && restore != null) sc.scrollLeft = rtl() ? -restore : restore;
      syncArrows();
    };
    const st = read();
    setOpen(!!st.open, st.x || 0);
    let raf = 0;
    sc.addEventListener(
      "scroll",
      () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          syncArrows();
          if (!sec.classList.contains("is-open")) write({ x: pos() });
        });
      },
      { passive: true }
    );
    window.addEventListener("resize", syncArrows, { passive: true });
    const step = (dir) => {
      const amount = Math.max(160, sc.clientWidth * 0.8) * dir * (rtl() ? -1 : 1);
      sc.scrollBy({ left: amount, behavior: calm() ? "auto" : "smooth" });
    };
    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    more.addEventListener("click", () => {
      const open = !sec.classList.contains("is-open");
      if (open) {
        write({ open: true, x: pos() });
        setOpen(true);
      } else {
        const x = read().x || 0;
        write({ open: false });
        setOpen(false, x);
        // Collapsing shortens the page: bring the section back into view if its heading scrolled away.
        const h = root.querySelector(`#${o.heading || "sitH"}`);
        if (h && h.getBoundingClientRect().top < 0)
          h.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });
      }
      more.focus();
    });
  }

  route(/^\/resources\/benefits$/, (el) => {
    const count = (f) => C.BENEFITS.filter(f).length;
    el.innerHTML = `${backLink(t("resources_title"), "#/resources")}
      <header class="cat-hero tone-teal"><span class="cat-ico lg">${icon("money", 30)}</span><div><h1>Benefits & Grants</h1>
        <p>Government benefits, credits and grants you might qualify for, checked against official sources. Start with your situation, or browse by type.</p></div></header>
      ${langNote()}
      <div class="notice ben-tax"><p><strong>File your taxes every year, even with no income.</strong> Many of these benefits only reach you through your tax return. <a href="#/guide/benefits-taxes">How to file for benefits</a></p></div>
      <section class="section sit-sec" aria-labelledby="sitH">
        <div class="sit-head"><h2 id="sitH" class="res-h2">Start with your situation</h2>
          <div class="sit-nav" id="sitNav"><button type="button" class="sit-arrow prev" id="sitPrev" aria-controls="sitList" aria-label="Show previous situations">${icon("chev", 22)}</button><button type="button" class="sit-arrow next" id="sitNext" aria-controls="sitList" aria-label="Show more situations">${icon("chev", 22)}</button></div></div>
        <p class="sit-hint small muted" id="sitHint"><span class="sit-hint-touch">Swipe to see more</span><span class="sit-hint-fine">Scroll sideways or use the arrows to see more</span></p>
        <div class="sit-scroll" id="sitScroll" role="region" aria-label="Situations, scroll sideways for more" tabindex="0">
          <ul class="sit-list" id="sitList">${C.BEN_SITUATIONS.map((x, i) => {
            const n = count((b) => b.sit.includes(x.id));
            return `<li><a class="sit-card sit-t${i % 5}" href="#/resources/benefits/s/${x.id}"><span class="sit-ico" aria-hidden="true">${icon(x.icon || "money", 22)}</span><span class="sit-txt"><strong>${esc(x.title)}</strong><span class="sit-n">${n} ${n === 1 ? "program" : "programs"}</span></span><span class="sit-chev" aria-hidden="true">${icon("chev", 18)}</span></a></li>`;
          }).join("")}</ul></div>
        <button type="button" class="btn ghost sit-more" id="sitMore" aria-expanded="false" aria-controls="sitList">View all ${C.BEN_SITUATIONS.length} situations</button></section>
      <section class="section" aria-labelledby="typH"><h2 id="typH" class="res-h2">Browse by type</h2>
        <ul class="topic-list">${C.BEN_TYPES.filter((x) => x.has)
          .map((x) => {
            const n = count((b) => b.type === x.id);
            return `<li><a class="topic tone-blue" href="#/resources/benefits/t/${x.id}"><span class="topic-txt"><strong>${esc(x.title)}</strong><span>${esc(x.sub)}</span></span><span class="topic-n">${n} ${n === 1 ? "program" : "programs"}</span><span class="cat-chev">${icon("chev", 20)}</span></a></li>`;
          })
          .join("")}</ul>
        <p class="small muted" style="margin-top:10px">More programs, including seniors' benefits, education funding and help in special circumstances, will be added as they're checked.</p></section>
      ${benFoot()}`;
    sitCarousel(el, C.BEN_SITUATIONS.length);
  });

  route(/^\/resources\/benefits\/(s|t)\/([\w-]+)$/, (el, m) => {
    const isSit = m[1] === "s";
    const meta = isSit ? C.BEN_SITUATIONS.find((x) => x.id === m[2]) : C.BEN_TYPES.find((x) => x.id === m[2] && x.has);
    if (!meta) {
      location.replace("#/resources/benefits");
      return;
    }
    const list = C.BENEFITS.filter((b) => (isSit ? b.sit.includes(meta.id) : b.type === meta.id));
    el.innerHTML = `${backLink("Benefits & Grants", "#/resources/benefits")}
      <header class="sub-hero tone-teal"><h1>${esc(meta.title)}</h1><p>${isSit ? "Programs that might help. Each page explains who qualifies; getting one doesn't mean you'll get another." : esc(meta.sub)}</p></header>
      ${langNote()}
      ${isSit && meta.intro ? `<div class="notice ben-sit-intro" role="note"><p>${esc(meta.intro)}</p></div>` : ""}
      <div class="res-grid sub-grid">${list.map(benCard).join("")}</div>
      ${isSit && (meta.links || []).length ? `<div class="card" style="margin-top:20px"><h2>Also in Between</h2><ul class="plain">${meta.links.map((r) => `<li><a href="${esc(r[1])}">${esc(r[0])}</a>: ${esc(r[2])}</li>`).join("")}</ul></div>` : ""}
      ${benFoot()}`;
  });

  route(/^\/resources\/benefits\/p\/([\w-]+)$/, (el, m) => {
    const b = benById(m[1]);
    if (!b) {
      location.replace("#/resources/benefits");
      return;
    }
    const srcLinks = (s) =>
      s.length ? `<p class="ben-src small">${s.map((x) => ext(x[1], x[0])).join(" · ")}</p>` : "";
    const works = (b.works || [])
      .map((w) => {
        const o = benById(w.id);
        return o
          ? `<li><a class="also-link" href="#/resources/benefits/p/${o.id}"><span class="also-ico">${icon("chev", 20)}</span><span><strong>${esc(o.short)}</strong><span class="small">${esc(w.note)}</span>${w.need ? `<span class="small ben-need">Still needs: ${esc(w.need)}.</span>` : ""}</span>${icon("chev", 18)}</a></li>`
          : "";
      })
      .join("");
    const guide = b.guide && C.GUIDES[b.guide];
    const qCard = (q, hl) =>
      `<div class="ben-q"><${hl} class="ben-qh">${esc(q.q)}</${hl}><p>${esc(q.a)}</p><div class="row">${benLabel(q.l)}</div>${srcLinks(q.s)}</div>`;
    el.innerHTML = `${backLink("Benefits & Grants", "#/resources/benefits")}
      <div class="guide-head">${benLevel(b)}<h1>${esc(b.name)}</h1>${(() => {
        const a = (b.short.match(/\(([^)]+)\)$/) || [])[1];
        return a
          ? `<p class="muted ben-aka">${/^formerly/i.test(a) ? esc(a[0].toUpperCase() + a.slice(1)) : "Also called " + esc(a)}</p>`
          : "";
      })()}<p style="font-size:1.0625rem">${esc(b.lead)}</p></div>
      ${langNote()}
      ${(b.callouts || []).map((c) => `<div class="notice alert ben-callout" role="note"><p><strong>${esc(c[0])}</strong> ${esc(c[1]).replace(/((?:1-)?\d{3}-\d{3}-\d{4})/g, '<span class="nowrap">$1</span>')}</p></div>`).join("")}
      ${(b.unconfirmed || []).map((u) => `<div class="notice warn" role="note"><p>${benLabel("u")} ${esc(u)}</p></div>`).join("")}
      <div class="card ben-glance"><h2>At a glance</h2><dl class="kv">
        <dt>Most you can get</dt><dd>${esc(b.max)}</dd>
        <dt>Period</dt><dd>${esc(b.period)}</dd>
        <dt>How to apply</dt><dd>${esc(b.apply)}</dd>
        <dt>Last verified</dt><dd>${esc(benDate(b.verified))}</dd></dl>
        <p style="margin-top:12px">${ext(b.link[1], b.link[0])}</p></div>
      <section class="section" aria-labelledby="qaH"><h2 id="qaH" class="res-h2">${b.brief ? "Key facts" : "Your questions, answered"}</h2>${b.sections ? `<nav class="layer-row ben-parts" aria-label="Parts of this page" style="flex-wrap:wrap;margin:-4px 0 16px">${b.sections.map((sc, i) => `<a class="chip" href="#part${i}" data-jump="part${i}">${esc(sc.h)}</a>`).join("")}</nav>` : ""}
        <ul class="ben-legend small">${Object.keys(BEN_LBL)
          .filter((k) => b.q.some((q) => q.l === k) || (k === "u" && (b.unconfirmed || []).length))
          .map((k) => `<li>${benLabel(k)}<span>${esc(BEN_LBL[k][1])}</span></li>`)
          .join("")}</ul>
        ${b.sections ? b.sections.map((sc, i) => `<h3 class="ben-part" id="part${i}" tabindex="-1">${esc(sc.h)}</h3><div class="ben-qa">${sc.q.map((q) => qCard(q, "h4")).join("")}</div>`).join("") : `<div class="ben-qa">${b.q.map((q) => qCard(q, "h3")).join("")}</div>`}
        <div class="ben-qa" style="margin-top:12px"><div class="ben-q"><${b.sections ? "h4" : "h3"} class="ben-qh">Last verified</${b.sections ? "h4" : "h3"}><p>${esc(benDate(b.verified))}, against the official sources listed on this page.</p></div></div></section>
      ${
        b.compare
          ? `<section class="section" aria-labelledby="cmpH"><h2 id="cmpH" class="res-h2">${esc(b.compare.title)}</h2><div class="ben-table-wrap" tabindex="0" role="region" aria-labelledby="cmpH"><table class="ben-table"><thead><tr>${b.compare.head.map((h, i) => `<th scope="col">${i ? esc(h) : '<span class="sr">Question</span>'}</th>`).join("")}</tr></thead><tbody>${b.compare.rows
              .map(
                (r) =>
                  `<tr><th scope="row">${esc(r[0])}</th>${r
                    .slice(1)
                    .map((c, j) => `<td data-label="${esc(b.compare.head[j + 1])}">${esc(c)}</td>`)
                    .join("")}</tr>`
              )
              .join(
                ""
              )}</tbody></table></div><div class="row" style="margin-top:8px">${benLabel("c")}</div>${srcLinks(b.compare.src)}</section>`
          : ""
      }
      ${(b.lists || []).map((L) => `<div class="card ben-list ben-${L.key}"><h2>${esc(L.title)}</h2><dl class="kv">${L.items.map((h) => `<dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd>`).join("")}</dl><div class="row" style="margin-top:8px">${benLabel("c")}</div>${srcLinks(L.src)}</div>`).join("")}
      ${(b.notes || []).length ? `<div class="card"><h2>Good to know</h2><ul class="plain">${b.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>${b.noteSrc ? srcLinks(b.noteSrc) : ""}</div>` : ""}
      ${works ? `<section class="section also" aria-labelledby="wwH"><h2 id="wwH" class="res-h2">Works with</h2><p class="small muted" style="margin:-6px 0 12px">You might also be able to get these. Each has its own rules: qualifying for one doesn't mean you qualify for another.</p><ul class="also-list">${works}</ul></section>` : ""}
      ${(b.related || []).length ? `<div class="card" style="margin-top:20px"><h2>Also in Between</h2><ul class="plain">${b.related.map((r) => `<li><a href="${esc(r.href)}">${esc(r.label)}</a>: ${esc(r.note)}</li>`).join("")}</ul></div>` : ""}
      ${guide ? `<div class="card" style="margin-top:20px"><h2>Step-by-step guide</h2><p><a href="#/guide/${b.guide}">${esc(guide.title)}</a>: what to bring, where to go and what happens next.</p></div>` : ""}
      <div class="card src-list" style="margin-top:20px"><strong>${esc(t("sources"))}</strong> · Last verified ${esc(benDate(b.verified))}<ul class="plain">${b.sources.map((x) => `<li>${ext(x[1], x[0])}</li>`).join("")}</ul>
        <p style="margin-top:8px">Only the program can decide if you qualify. Amounts change, often each July or January; always confirm on the official page.</p></div>`;
    $$("[data-jump]", el).forEach(
      (a) =>
        (a.onclick = (e) => {
          e.preventDefault();
          const tgt = document.getElementById(a.dataset.jump);
          if (tgt) {
            tgt.scrollIntoView({ behavior: S.settings.motion ? "auto" : "smooth", block: "start" });
            tgt.focus({ preventScroll: true });
          }
        })
    );
  });

  route(/^\/resources\/([\w-]+)$/, (el, m) => {
    const c = C.RES_HOME.find((x) => x.id === m[1]);
    if (!c) {
      location.replace("#/resources");
      return;
    }
    const body = c.subs
      ? `<section class="section" aria-labelledby="topH"><h2 id="topH" class="res-h2">Choose a topic</h2><ul class="topic-list">${c.subs
          .map((sb) => {
            const n = sb.items.filter(resItem).length;
            return n
              ? `<li><a class="topic tone-${c.tone}" href="#/resources/${c.id}/${sb.id}"><span class="topic-txt"><strong>${esc(sb.title)}</strong>${sb.blurb ? `<span>${esc(sb.blurb)}</span>` : ""}</span><span class="topic-n">${countLabel(n)}</span><span class="cat-chev">${icon("chev", 20)}</span></a></li>`
              : "";
          })
          .join("")}</ul></section>`
      : c.groups
          .map(
            (g) =>
              `<section class="section res-sec"><h2 class="res-sub">${esc(g.title)}</h2><div class="res-grid">${g.items.map(resRow).join("")}</div></section>`
          )
          .join("");
    el.innerHTML = `${backLink(t("resources_title"), "#/resources")}
      <header class="cat-hero tone-${c.tone}"><span class="cat-ico lg">${icon(c.icon, 30)}</span><div><h1>${esc(c.title)}</h1><p>${esc(c.sub)}</p></div></header>
      ${langNote()}${c.id === "money" ? `<a class="topic tone-teal ben-entry" href="#/resources/benefits"><span class="topic-txt"><strong>Benefits & Grants</strong><span>Explore ${C.BENEFITS.length} benefit pages by situation or type, with amounts, rules and official sources.</span></span><span class="cat-chev">${icon("chev", 20)}</span></a>` : ""}${body}${alsoIn(c)}${resFoot()}`;
  });

  route(/^\/resources\/([\w-]+)\/([\w-]+)$/, (el, m) => {
    const c = C.RES_HOME.find((x) => x.id === m[1]);
    const sb = c && (c.subs || []).find((x) => x.id === m[2]);
    if (!sb) {
      location.replace(c ? `#/resources/${c.id}` : "#/resources");
      return;
    }
    el.innerHTML = `${backLink(c.title, `#/resources/${c.id}`)}
      <header class="sub-hero tone-${c.tone}"><h1>${esc(sb.title)}</h1>${sb.blurb ? `<p>${esc(sb.blurb)}</p>` : ""}</header>
      ${langNote()}
      ${sb.flex ? flexCard() : ""}
      <div class="res-grid sub-grid">${sb.items.map(resRow).join("")}</div>
      ${resFoot()}`;
  });
  // Compact cards for the Resources dashboard. Full details stay on each card's own page.
  function toolRow(x) {
    return `<a class="rcard" href="#/tool/${x.id}"><h3>${esc(x.name)}</h3><p class="rdesc">${esc(x.what)}</p>
      <span class="rmeta">${costBadge(x.cost)}${x.ages ? `<span class="badge">${esc(x.ages)}</span>` : ""}</span><span class="rwhere">${esc(x.where)}</span></a>`;
  }
  function serviceRow(sv) {
    return `<a class="rcard" href="#/service/${sv.id}"><h3>${esc(sv.name)}</h3><p class="rdesc">${esc(sv.desc)}</p><span class="rmeta">${badge(sv.level)}</span>${sv.phone ? `<span class="rwhere">${esc(sv.phone)}</span>` : ""}</a>`;
  }
  function flexCard() {
    const F = C.FLEX_GUIDE;
    return `<details class="card" style="margin-top:10px"><summary><strong>${esc(F.title)}</strong></summary>
      <dl class="kv" style="margin-top:10px">${F.points.map((pt) => `<dt>${esc(pt.h)}</dt><dd>${esc(pt.t)}</dd>`).join("")}</dl>
      <p class="src-list">${esc(t("sources"))}: ${F.sources.map((u) => ext(u, host(u))).join(" · ")}</p></details>`;
  }
  /*__RESUME__*/
  const KIND_LABEL = {
    business: "App, platform or business · not a government service",
    public: "Public program (government, school board or public library)",
    nonprofit: "Non-profit organization"
  };
  route(/^\/tool\/([\w-]+)$/, (el, m) => {
    const x = C.TOOLS.find((y) => y.id === m[1]);
    if (!x) {
      location.hash = "#/resources";
      return;
    }
    trackRecent(x.id);
    const catT = C.TOOL_CATS.find((c) => c.id === x.cat);
    el.innerHTML = `<nav class="crumbs"><a href="#/resources">${esc(t("resources_title"))}</a> / <a href="#/resources/${C.RES_TYPE_MAP[x.cat] || ""}">${esc((C.RES_HOME.find((r) => r.id === C.RES_TYPE_MAP[x.cat]) || catT).title)}</a></nav>
      <div class="guide-head"><div class="row">${costBadge(x.cost)}<span class="small muted">${esc(KIND_LABEL[x.kind] || KIND_LABEL.business)}</span></div><h1>${esc(x.name)}</h1><p style="font-size:1.0625rem">${esc(x.what)}</p>
        <div class="row"><a class="btn sm" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(t("open_site"))}<span class="sr"> (opens in a new tab)</span></a>${saveBtn(x.id)}</div></div>
      ${langNote()}
      <div class="guide-body"><div>
        <div class="card"><dl class="kv">
          <dt>${esc(t("who"))}</dt><dd>${esc(x.who)}</dd>
          <dt>${esc(t("fees"))}</dt><dd>${esc(x.fees)}</dd>
          <dt>${esc(t("availability"))}</dt><dd>${esc(x.where)}</dd>
          <dt>${esc(t("signup"))}</dt><dd>${esc(x.signup)}</dd>
          ${x.ages ? `<dt>Ages or grades</dt><dd>${esc(x.ages)}</dd>` : ""}
          ${x.aid ? `<dt>Financial help</dt><dd>${esc(x.aid)}</dd>` : ""}
          ${x.locations ? `<dt>Toronto locations</dt><dd><ul class="plain">${x.locations.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></dd>` : ""}
        </dl></div>
        ${x.cat === "flexible" ? flexCard() : ""}
      </div>
      <aside class="guide-side"><div class="card src-list"><strong>${esc(t("sources"))}</strong> · ${esc(t("checked"))} ${esc(C.TOOLS_CHECKED)}<ul class="plain">${x.sources.map((u) => `<li>${ext(u, u.replace(/^https?:\/\/(www\.)?/, "").slice(0, 70))}</li>`).join("")}</ul>
        <p style="margin-top:8px">Prices and rules can change. Check the official site before you sign up or pay.</p></div></aside></div>`;
  });

  route(/^\/maps$/, async (el, m, params) => {
    const q = params.get("q") || "";
    const cat = params.get("cat") || "";
    let mode = params.get("view") || (params.get("layers") ? "map" : "list");
    let active = new Set((params.get("layers") || "").split(",").filter((l) => C.LAYERS[l]));
    if (q && !active.size) layersFor(q).forEach((l) => active.add(l));
    const catObj = C.RESOURCE_CATS.find((c) => c.id === cat);
    if (catObj && !active.size) catObj.layers.forEach((l) => active.add(l));
    let ref = sessionRef || null;
    let focusId = params.get("place") && layerOfId(params.get("place")) ? params.get("place") : null;
    if (focusId) {
      active.add(layerOfId(focusId));
      mode = "map";
    }
    let selected = focusId;
    let mapObj = null;
    let rows = [];

    const content = q ? searchContent(q, 10) : [];
    const svcs = cat ? C.SERVICES.filter((s) => s.cats.includes(cat)) : [];

    // Emergency departments and hospitals first, then the other place types in their usual order.
    const LIDS = [
      "emergency",
      "hospitals",
      ...Object.keys(C.LAYERS).filter((l) => l !== "emergency" && l !== "hospitals")
    ];
    el.innerHTML = `
      <h1>${esc(q ? `“${q}”` : catObj ? catObj.title : t("maps_title"))}</h1>
      <p class="muted">${esc(t("maps_desc"))}</p>
      <form class="ask" id="rq" role="search" style="max-width:none;border:1px solid var(--mist);margin:12px 0">
        <label class="sr" for="rqi">${esc(t("search"))}</label>
        <input id="rqi" type="search" value="${esc(q)}" placeholder="${esc(t("search_ph"))}" autocomplete="off">
        <button type="button" class="icon-btn" id="rqMic" aria-label="${esc(t("mic"))}">${icon("mic", 22)}</button>
        <button class="icon-btn go" aria-label="${esc(t("search_btn"))}">${icon("search", 22)}</button>
      </form>
      ${catObj?.note ? `<div class="notice" style="margin:0 0 12px"><p>${esc(catObj.note)}</p></div>` : ""}
      <section class="card near-card" aria-labelledby="ph">
        <h2 id="ph">${esc(t("near"))}</h2>
        <form class="loc-form" id="locForm">
          <label class="sr" for="locIn">${esc(t("postal_ph"))}</label>
          <input id="locIn" type="text" placeholder="${esc(t("postal_ph"))}" value="${esc(ref?.label || "")}" autocomplete="postal-code">
          <button class="btn quiet sm">${esc(t("go"))}</button>
        </form>
        <div class="loc-row">
          <button type="button" class="btn ghost sm" id="geo">${icon("locate", 18)} ${esc(t("use_location"))}</button>
          <div class="seg" role="group" aria-label="View"><button type="button" data-mode="list" aria-pressed="${mode === "list"}">${esc(t("list"))}</button><button type="button" data-mode="map" aria-pressed="${mode === "map"}">${esc(t("map"))}</button></div>
        </div>
        <div id="locStatus" class="small muted" aria-live="polite"></div>
        <div class="sit-sec wts-sec">
          <div class="sit-head"><h3 id="wtsH" class="wts-h">${esc(t("layers"))}</h3><div class="sit-nav"><button type="button" class="sit-arrow prev" id="wtsPrev" aria-controls="wtsList" aria-label="${esc(t("wts_prev"))}">${icon("chev", 22)}</button><button type="button" class="sit-arrow next" id="wtsNext" aria-controls="wtsList" aria-label="${esc(t("wts_next"))}">${icon("chev", 22)}</button></div></div>
          <p class="sit-hint small muted"><span class="sit-hint-touch">${esc(t("gt_swipe"))}</span><span class="sit-hint-fine">${esc(t("gt_scroll"))}</span></p>
          <div class="sit-scroll" id="wtsScroll">
            <ul class="sit-list wts-list" id="wtsList" role="group" aria-labelledby="wtsH">${LIDS.map((id) => {
              const L = C.LAYERS[id];
              return `<li><button type="button" class="sit-card wts-card" data-layer="${id}" aria-pressed="${active.has(id)}" style="--s-bg:${tint(L.color, 0.13)};--s-ink:${L.color};--s-line:${tint(L.color, 0.4)}"><span class="wts-glyph" aria-hidden="true" style="--c:${L.color}">${esc(L.glyph)}</span><span class="sit-txt"><strong>${esc(ltitle(id))}</strong></span><span class="wts-check" aria-hidden="true">${icon("check", 18)}</span></button></li>`;
            }).join("")}</ul>
          </div>
          <button type="button" class="btn ghost sit-more" id="wtsMore" aria-expanded="false" aria-controls="wtsList">${esc(t("wts_view_all").replace("{n}", LIDS.length))}</button>
        </div>
        <div id="filters" class="row"></div>
      </section>
      <div id="layerNotes"></div>
      <div id="placeArea" style="margin-top:12px"></div>
      ${content.length ? `<section class="section" style="margin-top:20px"><h2>Guides and services</h2><div class="res-list">${content.map(contentRow).join("")}</div></section>` : ""}
      ${svcs.length ? `<section class="section" style="margin-top:20px"><h2>Services</h2><div class="res-list">${svcs.map((s) => contentRow({ type: "service", id: s.id })).join("")}</div></section>` : ""}
      ${q && !content.length && !layersFor(q).length ? `<p style="margin-top:16px">${esc(t("no_results"))}</p>` : ""}
      <details class="card sc-sec" id="mapShortcuts">
        <summary><strong>${esc(t("sc_title"))}</strong></summary>
        <p class="small muted" style="margin:8px 0 10px">${esc(t("sc_desc"))}</p>
        <div class="sc-list">${C.MAP_SHORTCUTS.map(
          (sc) =>
            `<button type="button" class="sc-item" data-preset="${sc.id}"><span class="sc-dots" aria-hidden="true">${sc.layers
              .slice(0, 4)
              .map((l) => `<span class="dot" style="--c:${C.LAYERS[l].color}"></span>`)
              .join(
                ""
              )}</span><span class="sc-txt"><strong>${esc(t("scn_" + sc.id))}</strong><span class="small muted">${esc(sc.layers.map(ltitle).join(", "))}</span></span>${icon("chev", 18)}</button>`
        ).join("")}</div>
      </details>
      <div class="notice nom-note" role="note"><p><strong>${esc(t("nom_title"))}</strong> ${esc(t("nom_text"))}</p>
        <ul class="plain nom-links"><li><a href="#/guide/food">${esc(t("nom_food"))}</a></li><li><a href="#/guide/shelter">${esc(t("nom_shelter"))}</a></li><li><a href="#/service/svc-health811">${esc(t("nom_walkin"))}</a></li><li><a href="#/service/svc-employment-ontario">${esc(t("nom_jobs"))}</a></li></ul></div>
      <p class="small muted maps-foot">${esc(t("svc_not_place"))} <a href="#/resources">${esc(t("go_resources"))}</a> · <a href="#/ai">${esc(t("go_ask"))}</a></p>`;

    sitCarousel(el, LIDS.length, {
      pre: "wts",
      key: "between.wtsView",
      heading: "wtsH",
      moreLabel: t("wts_view_all").replace("{n}", LIDS.length),
      lessLabel: t("gt_less"),
      region: t("wts_region")
    });
    $("#rq").onsubmit = (e) => {
      e.preventDefault();
      const v = $("#rqi").value.trim();
      location.hash = v ? `#/maps?q=${encodeURIComponent(v)}` : "#/maps";
    };
    voiceButton($("#rqMic"), (txt) => {
      $("#rqi").value = txt;
      $("#rq").requestSubmit();
    });
    $$("[data-mode]").forEach(
      (b) =>
        (b.onclick = () => {
          mode = b.dataset.mode;
          $$("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", x === b));
          draw();
        })
    );
    $$("[data-layer]").forEach(
      (b) =>
        (b.onclick = () => {
          const id = b.dataset.layer;
          active.has(id) ? active.delete(id) : active.add(id);
          b.setAttribute("aria-pressed", active.has(id));
          selected = null;
          syncUrl();
          draw();
        })
    );
    const syncCards = () =>
      $$("[data-layer]").forEach((x) => x.setAttribute("aria-pressed", active.has(x.dataset.layer)));
    $$("[data-preset]").forEach(
      (b) =>
        (b.onclick = () => {
          const sc = C.MAP_SHORTCUTS.find((x) => x.id === b.dataset.preset);
          active = new Set(sc.layers);
          selected = null;
          syncCards();
          syncUrl();
          draw();
          $("#locStatus").textContent = t("sc_on").replace("{x}", sc.layers.map(ltitle).join(", "));
          const calm =
            document.documentElement.dataset.motion === "reduce" ||
            (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
          $("#ph").scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
        })
    );
    $("#locForm").onsubmit = async (e) => {
      e.preventDefault();
      const v = $("#locIn").value.trim();
      if (!v) {
        ref = null;
        sessionRef = null;
        draw();
        return;
      }
      const g = await geocode(v);
      if (!g) {
        $("#locStatus").textContent =
          `Couldn't find “${v}”. Try a Toronto postal code like M5V 3C6 or a neighbourhood name.`;
        return;
      }
      ref = g;
      sessionRef = g;
      $("#locStatus").textContent = `Showing places nearest ${g.label}${g.approx ? " (approximate area)" : ""}.`;
      draw(true);
    };
    $("#geo").onclick = () => {
      if (!navigator.geolocation) {
        $("#locStatus").textContent = "Location isn't available in this browser.";
        return;
      }
      $("#locStatus").textContent = "Asking your browser for your location…";
      navigator.geolocation.getCurrentPosition(
        (p) => {
          ref = { lat: p.coords.latitude, lng: p.coords.longitude, label: "your location" };
          sessionRef = ref;
          $("#locIn").value = "";
          $("#locStatus").textContent = "Showing places nearest your location. Your location stays on this device.";
          draw(true);
        },
        (err) => {
          $("#locStatus").textContent =
            err.code === 1
              ? "Location permission was declined. You can type a postal code instead."
              : "Couldn't get your location. Try a postal code.";
        },
        { timeout: 10000, maximumAge: 60000 }
      );
    };
    function syncUrl() {
      const p = new URLSearchParams();
      if (q) p.set("q", q);
      if (cat) p.set("cat", cat);
      if (active.size) p.set("layers", [...active].join(","));
      if (filt.faith && active.has("worship")) p.set("faith", filt.faith);
      if (selected && mode === "map") p.set("place", selected);
      p.set("view", mode);
      history.replaceState(null, "", `#/maps?${p}`);
    }
    const filt = {
      open: false,
      accessible: false,
      subsidy: false,
      cwelcc: false,
      free: false,
      hasEd: false,
      health: false,
      sat: false,
      passport: false,
      faith: params.get("faith") || ""
    };
    async function draw(recentre) {
      syncUrl();
      const area = $("#placeArea");
      const notes = [];
      if (active.has("cooling") && !inCoolSeason())
        notes.push(
          `<div class="notice warn" role="note"><p><strong>Cool spaces are seasonal.</strong> The City says cool-space locations are inactive outside the heat season and resume service May 15. These pins show summer locations only.</p></div>`
        );
      if (active.has("washrooms"))
        notes.push(
          `<div class="notice" role="note"><p>Washroom open/closed status is a snapshot from the City file (dated up to ${esc(await washDate())}). It changes daily. Check ${ext("https://www.toronto.ca/ParkWashrooms", "toronto.ca/ParkWashrooms")} for live status.</p></div>`
        );
      if (active.has("childcare"))
        notes.push(
          `<div class="notice" role="note"><p>Licensed spaces are capacity, not vacancies. Call a centre to ask about openings.</p></div>`
        );
      if (active.has("pops"))
        notes.push(
          `<div class="notice" role="note"><p>POPS are private property open to the public under each site's conditions. Don't assume seating, washrooms or shelter unless the description says so.</p></div>`
        );
      if (active.has("emergency") || active.has("hospitals"))
        notes.push(
          `<div class="notice warn ed-note" role="note"><p><strong>${esc(t("ed_911"))}</strong> ${esc(t("ed_notice"))}</p></div>`
        );
      if (["hospitals", "chc", "pharmacies"].some((l) => active.has(l)))
        notes.push(
          `<div class="notice" role="note"><p>${esc(t("moh_notice"))} <a href="#/sources">${esc(t("sources"))}</a></p></div>`
        );
      if (active.has("chc")) notes.push(`<div class="notice" role="note"><p>${esc(t("chc_notice"))}</p></div>`);
      if (active.has("serviceontario") || active.has("servicecanada"))
        notes.push(
          `<div class="notice" role="note"><p>${esc(t("gov_notice").replace("{d}", C.LAYER_SOURCES.so.date))}</p></div>`
        );
      $("#layerNotes").innerHTML = notes.join("");
      // filters relevant to active layers
      const fs = [];
      if (active.has("washrooms")) fs.push(["open", "Open in latest data"], ["accessible", "Accessible"]);
      if (active.has("childcare")) fs.push(["subsidy", "Fee subsidy agreement"], ["cwelcc", "$10-a-day (CWELCC)"]);
      if (active.has("presto")) fs.push(["free", "No cost"]);
      if (active.has("hospitals")) fs.push(["hasEd", "Has an emergency department"]);
      if (active.has("serviceontario")) fs.push(["health", "Health card services"], ["sat", "Open Saturdays"]);
      if (active.has("servicecanada")) fs.push(["passport", "Passport pick-up"]);
      $("#filters").innerHTML = fs
        .map(
          ([k, l]) => `<button type="button" class="chip" data-f="${k}" aria-pressed="${filt[k]}">${esc(l)}</button>`
        )
        .join("");
      if (active.has("worship")) {
        const faiths = faithCounts(await layer("worship"));
        $("#filters").insertAdjacentHTML(
          "beforeend",
          `<label class="small row" style="gap:6px" for="faithSel"><strong>${esc(t("pow_faith"))}</strong>
          <select id="faithSel" style="max-width:260px"><option value="">${esc(t("pow_all"))}</option>${faiths.map(([f, n]) => `<option value="${esc(f)}"${f === filt.faith ? " selected" : ""}>${esc(faithLabel(f))} (${n})</option>`).join("")}</select></label>`
        );
        $("#faithSel").onchange = (e) => {
          filt.faith = e.target.value;
          draw();
        };
      }
      $$("[data-f]").forEach(
        (b) =>
          (b.onclick = () => {
            filt[b.dataset.f] = !filt[b.dataset.f];
            draw();
          })
      );

      if (!active.size) {
        area.innerHTML = `<div class="card"><h3>${esc(t("choose_layers"))}</h3><p class="muted small">Choose one or more types above. Places come from City of Toronto open data (downloaded ${esc(C.CHECKED)}), Ontario Ministry of Health open data and official government pages. <a href="#/sources">${esc(t("data_sources"))}</a></p></div>`;
        if (mapObj) mapObj = null;
        return;
      }
      area.innerHTML = `<p class="muted">Loading…</p>`;
      const sets = await Promise.all([...active].map(async (l) => (await layer(l)).map((r) => ({ ...r, _layer: l }))));
      rows = sets.flat();
      rows.forEach((r) => (placeIndex[r.id] = r));
      const qw = q ? words(q).filter((w) => !STOP.has(w) && !Object.values(LAYER_WORDS).flat().includes(w)) : [];
      rows = rows.filter((r) => {
        if (filt.open && r._layer === "washrooms" && r.status !== "open") return false;
        if (filt.accessible && r._layer === "washrooms" && !/accessible/i.test(JSON.stringify(r.details) + r.tags))
          return false;
        if (filt.subsidy && r._layer === "childcare" && !r.subsidy) return false;
        if (filt.cwelcc && r._layer === "childcare" && !r.cwelcc) return false;
        if (filt.free && r._layer === "presto" && !(r.features || []).includes("No cost")) return false;
        if (filt.faith && r._layer === "worship" && r.faith !== filt.faith) return false;
        if (filt.hasEd && r._layer === "hospitals" && !r.edId) return false;
        if (filt.health && r._layer === "serviceontario" && !r.health) return false;
        if (
          filt.sat &&
          r._layer === "serviceontario" &&
          !(r.week || []).some(([d, h]) => d === "Sat" && h !== "Closed")
        )
          return false;
        if (filt.passport && r._layer === "servicecanada" && !r.passport) return false;
        if (qw.length) {
          const hay = (r.name + " " + (r.address || "") + " " + (r.place || "")).toLowerCase();
          if (!qw.some((w) => hay.includes(w))) return true;
        }
        return true;
      });
      const center = ref || TORONTO;
      rows.forEach((r) => (r._d = km(center, r)));
      rows.sort((a, b) => a._d - b._d);
      if (mode === "list") {
        mapObj = null;
        const shown = rows.slice(0, 60);
        area.innerHTML = `<p class="small muted">${rows.length} ${esc(t("results"))} · sorted by distance from ${esc(ref ? ref.label : TORONTO.label)}${rows.length > 60 ? " · showing nearest 60" : ""}</p>
          <div class="res-list">${shown.map(placeRow).join("")}</div>`;
        $$(".res-item[data-pid]", area).forEach(
          (b) => (b.onclick = () => (location.hash = `#/place/${b.dataset.pid}`))
        );
      } else {
        area.innerHTML = `<div class="map-wrap" id="mw"><div id="mapEl"></div><div id="panel" hidden></div></div><p class="small muted" id="mapCount"></p>`;
        mapObj = new window.BetweenMap($("#mapEl"), {
          lat: center.lat,
          lng: center.lng,
          zoom: ref ? 14 : 12,
          onSelect: (id) => select(id)
        });
        mapObj.setPoints(
          rows.map((r) => ({
            id: r.id,
            lat: r.lat,
            lng: r.lng,
            color: C.LAYERS[r._layer].color,
            glyph: C.LAYERS[r._layer].glyph,
            label: `${r.name}, ${ltitle(r._layer)}${r.statusLabel ? ", " + r.statusLabel : ""}`,
            dim: r._layer === "washrooms" && r.status === "closed"
          }))
        );
        if (ref) mapObj.setUser(ref.lat, ref.lng);
        else if (focusId && placeIndex[focusId]) {
          mapObj.setView(placeIndex[focusId].lat, placeIndex[focusId].lng, 16);
        } else if (rows.length && recentre !== false) mapObj.fit(rows, 13);
        focusId = null;
        $("#mapCount").textContent =
          `${rows.length} places on the map. Select a pin for details, or switch to the list view.`;
        if (selected) select(selected);
      }
    }
    function select(id) {
      selected = id;
      const r = placeIndex[id];
      if (!r || !mapObj) return;
      mapObj.setSelected(id);
      const p = $("#panel");
      $("#mw").classList.add("has-panel");
      p.hidden = false;
      p.className = "panel float";
      p.innerHTML = `<button type="button" class="btn quiet sm close" aria-label="Close details">${icon("close", 18)}</button>${placeDetail(r, true)}`;
      p.querySelector(".close").onclick = () => {
        p.hidden = true;
        $("#mw").classList.remove("has-panel");
        mapObj.setSelected(null);
        selected = null;
      };
      p.querySelector("h2")?.focus();
    }
    await draw();
    cleanup = () => {
      mapObj = null;
    };
  });
  async function washDate() {
    const w = await layer("washrooms");
    return w.reduce((m, r) => (r.statusDate && r.statusDate > m ? r.statusDate : m), "");
  }
  function contentRow(e) {
    if (e.type === "tool") return toolRow(C.TOOLS.find((x) => x.id === e.id));
    if (e.type === "guide") {
      const g = C.GUIDES[e.id];
      return `<a class="res-item" href="#/guide/${e.id}"><h3>${esc(g.title)}</h3><span class="small">${esc(g.summary)}</span><span class="meta">${badge(g.level)} Guide</span></a>`;
    }
    if (e.type === "service") {
      const s = C.SERVICES.find((x) => x.id === e.id);
      return `<a class="res-item" href="#/service/${e.id}"><h3>${esc(s.name)}</h3><span class="small">${esc(s.desc)}</span><span class="meta">${badge(s.level)} ${s.phone ? esc(s.phone) : "Service"}</span></a>`;
    }
    const n = C.NAVIGATOR.find((x) => x.id === e.id);
    return `<a class="res-item" href="#/navigator/${e.id}"><h3>${esc(n.title)}</h3><span class="small">${esc(n.blurb)}</span><span class="meta"><span class="badge">${esc(t("guided_tools"))}</span></span></a>`;
  }
  function placeRow(r) {
    const L = C.LAYERS[r._layer || layerOfId(r.id)];
    const st = r.status
      ? `<span class="badge ${r.status === "open" ? "open" : r.status === "closed" ? "closed" : "warn"}">${esc(r.statusLabel)}</span>`
      : "";
    return `<button type="button" class="res-item" data-pid="${esc(r.id)}"><h3>${esc(r.name)}</h3><span class="small">${esc(r.address || "")}</span>
      <span class="meta"><span class="legend-dot" style="--c:${L.color}"></span>${esc(ltitle(r._layer || layerOfId(r.id)))} ${st} ${L.seasonal ? `<span class="badge seasonal">${esc(t("seasonal"))}</span>` : ""} ${r._d != null ? `· ${fmtKm(r._d)} ${esc(t("distance"))}` : ""}</span></button>`;
  }
  function placeDetail(r, compact) {
    const lid = r._layer || layerOfId(r.id);
    const L = C.LAYERS[lid];
    const st = r.status
      ? `<div class="notice ${r.status === "open" ? "" : "warn"}" style="margin:10px 0"><p><strong>${esc(r.statusLabel)}</strong>${r.statusReason ? ` – ${esc(r.statusReason)}` : ""}${r.statusNote ? `. ${esc(r.statusNote)}` : ""}<br><span class="small">${esc(t("updated"))} ${esc(r.statusDate || "unknown")} (City file snapshot, not live)</span></p></div>`
      : "";
    const seasonal =
      lid === "cooling"
        ? `<div class="notice warn" style="margin:10px 0"><p class="small">Summer heat-relief location. ${inCoolSeason() ? "Hours may change during Heat Warnings." : "Inactive until May 15 according to the City."}</p></div>`
        : "";
    const dir = `https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}`;
    const H = compact ? "h2" : "h1";
    const SRC = L.src ? C.LAYER_SOURCES[L.src] : null;
    const urgent =
      lid === "emergency" || lid === "hospitals"
        ? `<div class="notice warn ed-note" style="margin:10px 0"><p><strong>${esc(t("ed_911"))}</strong> ${lid === "hospitals" && !r.edId ? esc(t("hosp_no_ed")) : ""}</p></div>`
        : "";
    const det = lid === "pharmacies" ? [["Ministry listing", "Retail pharmacy"]] : r.details || [];
    return `<div class="row small"><span class="legend-dot" style="--c:${L.color}"></span>${esc(ltitle(lid))} ${badge(L.level || "city")}</div>
      <${H} tabindex="-1" style="margin-top:6px">${esc(r.name)}</${H}>
      ${r.place && r.place !== r.name ? `<p class="small muted">${esc(r.place)}</p>` : ""}
      <p>${esc(r.address || t("not_listed"))}</p>
      ${st}${seasonal}${urgent}
      <div class="row" style="margin:10px 0">
        <a class="btn sm" href="${esc(dir)}" target="_blank" rel="noopener">${esc(t("directions"))}<span class="sr"> (opens in a new tab)</span></a>
        ${r.phone ? `<a class="btn quiet sm" href="tel:${esc(dialable(r.phone))}">${esc(t("call"))} ${esc(r.phone)}</a>` : ""}
        ${r.url ? `<a class="btn quiet sm" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.urlLabel || t("website"))}<span class="sr"> (opens in a new tab)</span></a>` : ""}
        ${saveBtn(r.id)}
      </div>
      <dl class="kv">
        ${r.hours ? `<dt>${esc(t("hours"))}</dt><dd>${esc(r.hours).replace(/; /g, "<br>")}</dd>` : ""}
        ${r.week?.length ? `<dt>${esc(t("hours"))}</dt><dd>${r.week.map(([d, h]) => `${esc(d)}: ${esc(h).replace(/ \| /g, "<br>")}`).join("<br>")}</dd>` : ""}
        ${det.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}
        ${r.features?.length ? `<dt>${L.src ? "Services" : "Listed features"}</dt><dd>${r.features.map(esc).join(", ")}</dd>` : ""}
        ${!r.phone && lid !== "worship" && lid !== "emergency" ? `<dt>Phone</dt><dd class="muted">${L.src === "moh" ? "Not in the Ministry data. Look up the organization's own website, or call Health811 at 811 for help finding care." : esc(t("not_listed"))}</dd>` : ""}
        ${L.src === "moh" ? `<dt>${esc(t("hours"))}</dt><dd class="muted">Not in the Ministry data. Call or check before you go.</dd>` : ""}
      </dl>
      ${lid === "worship" ? `<p class="small muted">${esc(t("pow_privacy"))}</p>` : ""}
      ${
        SRC
          ? `<p class="small muted">${esc(t("source"))}: <a href="#/sources">${esc(SRC.label)}</a>. ${L.src === "moh" ? "Downloaded" : "Checked"} ${esc(SRC.date)}. ${esc(SRC.note)}</p>`
          : `<p class="small muted">${esc(t("source"))}: <a href="#/sources">${esc(t("from_open_data"))}</a> – ${esc(L.title)}. Downloaded ${esc(C.CHECKED)}.</p>`
      }`;
  }
  route(/^\/place\/([\w.-]+)$/, async (el, m) => {
    const r = await findPlace(m[1]);
    if (!r) {
      el.innerHTML = `<h1>Place not found</h1><p>This record isn't in the current data. It may have been removed in a data refresh.</p>`;
      return;
    }
    trackRecent(r.id);
    el.innerHTML = `<nav class="crumbs"><a href="#/maps?view=list&layers=${layerOfId(r.id)}">${esc(ltitle(layerOfId(r.id)))}</a></nav><div class="card">${placeDetail(r, false)}</div>
      <div id="miniMap" style="margin-top:12px"></div>`;
    const mm = new window.BetweenMap($("#miniMap"), { lat: r.lat, lng: r.lng, zoom: 16 });
    mm.setPoints([
      {
        id: r.id,
        lat: r.lat,
        lng: r.lng,
        color: C.LAYERS[layerOfId(r.id)].color,
        glyph: C.LAYERS[layerOfId(r.id)].glyph,
        label: r.name
      }
    ]);
    mm.setSelected(r.id);
    $("#miniMap").style.height = "300px";
  });

  /* ================================================================ Navigator */
  // The guided tools now live in Your Journey; old links still work.
  route(/^\/navigator$/, () => {
    location.replace("#/journey#tools");
  });
  route(/^\/navigator\/([\w-]+)$/, (el, m) => {
    const flow = C.NAVIGATOR.find((x) => x.id === m[1]);
    if (!flow) {
      location.hash = "#/journey";
      return;
    }
    const ans = {};
    let i = 0;
    const qs = () => flow.questions.filter((q) => !q.when || q.when(ans));
    const branching = flow.questions.some((q) => q.when);
    const nxLabel = () => esc(i === qs().length - 1 && ans[qs()[i] && qs()[i].id] != null ? t("finish") : t("next"));
    function step() {
      const list = qs();
      if (i >= list.length) return result();
      const q = list[i];
      const cur = ans[q.id];
      el.innerHTML = `<nav class="crumbs"><a href="#/journey">${esc(t("journey_title"))}</a> / <a href="#/journey#tools">${esc(t("guided_tools"))}</a></nav><h1>${esc(flow.title)}</h1>
        ${
          branching
            ? `<p class="small muted">Question ${i + 1}</p>`
            : `<div class="stepper" aria-hidden="true">${list.map((_, k) => `<span class="${k <= i ? "on" : ""}"></span>`).join("")}</div>
        <p class="small muted">${i + 1} ${esc(t("of"))} ${list.length}</p>`
        }
        <fieldset class="card" style="border:1px solid var(--mist)"><legend class="sr">${esc(q.q)}</legend>
          <h2 id="qh">${esc(q.q)}</h2>${q.multi ? `<p class="small muted">Choose all that apply.</p>` : ""}${q.help ? `<p class="small muted">${esc(q.help)}</p>` : ""}
          ${
            q.type === "date"
              ? `<div class="field" style="max-width:260px"><label for="qd">Date</label><input id="qd" type="date" value="${cur && cur !== "unknown" ? esc(cur) : ""}"></div>
          <div class="opts" role="radiogroup" aria-labelledby="qh"><button type="button" class="opt" data-v="unknown" role="radio" aria-checked="${cur === "unknown"}">I don't know / skip</button></div>`
              : `<div class="opts" role="${q.multi ? "group" : "radiogroup"}" aria-labelledby="qh">
          ${q.opts
            .map(([v, l]) => {
              const on = q.multi ? (cur || []).includes(v) : cur === v;
              return `<button type="button" class="opt" data-v="${esc(v)}" role="${q.multi ? "checkbox" : "radio"}" aria-checked="${on}">${esc(l)}</button>`;
            })
            .join("")}</div>`
          }
        </fieldset>
        <div class="row" style="margin-top:14px;justify-content:space-between">
          <button type="button" class="btn quiet" id="bk" ${i === 0 ? "disabled" : ""}>${esc(t("back"))}</button>
          <button type="button" class="btn" id="nx" ${cur == null || (q.multi && !(cur || []).length) ? "disabled" : ""}>${nxLabel()}</button>
        </div>`;
      $$(".opt", el).forEach(
        (b) =>
          (b.onclick = () => {
            const v = b.dataset.v;
            if (q.multi) {
              let a = new Set(ans[q.id] || []);
              if (v === "none") a = new Set(a.has("none") ? [] : ["none"]);
              else {
                a.delete("none");
                a.has(v) ? a.delete(v) : a.add(v);
              }
              ans[q.id] = [...a];
              $$(".opt", el).forEach((x) => x.setAttribute("aria-checked", ans[q.id].includes(x.dataset.v)));
              $("#nx").disabled = !ans[q.id].length;
              $("#nx").innerHTML = nxLabel();
            } else {
              ans[q.id] = v;
              $$(".opt", el).forEach((x) => x.setAttribute("aria-checked", x === b));
              if ($("#qd")) $("#qd").value = "";
              $("#nx").disabled = false;
              $("#nx").innerHTML = nxLabel();
            }
          })
      );
      if (q.type === "date") {
        $("#qd").oninput = () => {
          const v = $("#qd").value;
          if (v) {
            ans[q.id] = v;
            $$(".opt", el).forEach((x) => x.setAttribute("aria-checked", "false"));
          } else if (ans[q.id] !== "unknown") delete ans[q.id];
          $("#nx").disabled = ans[q.id] == null;
          $("#nx").innerHTML = nxLabel();
        };
      }
      $("#bk").onclick = () => {
        i--;
        step();
      };
      $("#nx").onclick = () => {
        i++;
        step();
      };
      el.querySelector("h1").focus();
    }
    function result() {
      const plan = flow.plan(ans);
      const link = (s) =>
        s.g && C.GUIDES[s.g]
          ? ` <a href="#/guide/${s.g}">Open guide</a>`
          : s.s
            ? ` <a href="#/service/${s.s}">Details</a>`
            : "";
      el.innerHTML = `<nav class="crumbs"><a href="#/journey">${esc(t("journey_title"))}</a> / <a href="#/journey#tools">${esc(t("guided_tools"))}</a></nav><h1>${esc(plan.title)}</h1>
        ${plan.alert ? `<div class="notice alert" role="alert" style="margin:10px 0"><p><strong>${esc(plan.alert)}</strong></p></div>` : ""}
        <div class="notice" style="margin:10px 0 16px"><p>${esc(plan.note)}</p></div>
        ${
          plan.dates && plan.dates.length
            ? `<div class="card" style="margin-bottom:14px"><h2 style="margin-top:0">Key dates</h2><dl class="kv" id="keyDates">${plan.dates.map((d) => `<dt>${esc(d.label)}</dt><dd>${esc(longDate(d.iso))}${d.iso < todayISO() ? ` <span class="badge closed">passed</span>` : ""}</dd>`).join("")}</dl>
          <p class="small muted">${esc(plan.datesNote || "Worked out from the dates you entered. Check them against the notice itself, and ask a legal clinic if anything looks wrong.")}</p></div>`
            : ""
        }
        <div class="card"><ol class="route">${plan.steps.map((s, k) => `<li class="${k === 0 ? "here" : ""}"><span class="step-n">${k + 1} ${esc(t("of"))} ${plan.steps.length}</span><div>${esc(s.t)}${link(s)}</div></li>`).join("")}</ol></div>
        <div class="row" style="margin-top:14px"><button type="button" class="btn" id="sv">${esc(t("save_plan"))}</button><button type="button" class="btn quiet" id="rs">${esc(t("restart"))}</button><button type="button" class="btn ghost" onclick="window.print()">Print</button></div>`;
      const upcoming = (plan.dates || [])
        .map((d) => d.iso)
        .filter((d) => d >= todayISO())
        .sort()[0];
      $("#sv").onclick = () => {
        addTask(plan.title, plan.steps, `#/navigator/${flow.id}`, upcoming);
        $("#sv").disabled = true;
      };
      $("#rs").onclick = () => {
        for (const k in ans) delete ans[k];
        i = 0;
        step();
      };
      el.querySelector("h1").focus();
    }
    step();
  });

  /* ================================================================ Platform capabilities (Claude-hosted preview) */
  // In the Claude preview, window.claude.use() offers real AI (sample), dictation, a Claude voice (tts) and downloads.
  // On the public site window.claude doesn't exist, so these stay null and the app uses its own server and browser features.
  const capReady = {};
  const capPromise = {};
  function useCap(name) {
    if (!window.claude || typeof window.claude.use !== "function") return Promise.resolve(null);
    if (!capPromise[name])
      capPromise[name] = Promise.resolve(window.claude.use(name))
        .then((v) => (capReady[name] = v || null))
        .catch(() => (capReady[name] = null));
    return capPromise[name];
  }
  ["sample", "dictation", "tts", "downloads"].forEach(useCap);

  /* ================================================================ Voice */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let activeRec = null;
  let dictHandlers = null;
  let dictBound = false;
  function bindDictation(d) {
    if (dictBound) return;
    dictBound = true;
    d.onPartial(({ text }) => dictHandlers && dictHandlers.partial(text));
    d.onFinal(({ text }) => dictHandlers && dictHandlers.final(text));
    d.onState(({ state }) => dictHandlers && dictHandlers.state(state));
  }
  function voiceButton(btn, onText, opts = {}) {
    if (!btn) return;
    const setLive = (on) => {
      btn.classList.toggle("is-live", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      $("#live").textContent = on ? t("listening") : "";
    };
    btn.onclick = () => {
      const d = capReady.dictation;
      if (d) {
        if (btn.classList.contains("is-live")) {
          d.stop().catch(() => {});
          return;
        }
        bindDictation(d);
        let finalText = "";
        dictHandlers = {
          partial: (x) => opts.onInterim && opts.onInterim((finalText + " " + x).trim()),
          final: (x) => {
            finalText = (finalText + " " + x).trim();
            opts.onInterim && opts.onInterim(finalText);
          },
          state: (st) => {
            if (st === "listening") setLive(true);
            else {
              setLive(false);
              const f = finalText.trim();
              finalText = "";
              dictHandlers = null;
              if (f) onText(f);
            }
          }
        };
        d.start().catch((e) => {
          setLive(false);
          dictHandlers = null;
          toast(
            e && e.code === "not_granted" ? "Microphone permission was declined. You can type instead." : t("voice_na")
          );
        });
        return;
      }
      if (!SR) {
        toast(t("voice_na"));
        return;
      }
      if (activeRec) {
        activeRec.stop();
        return;
      }
      const rec = new SR();
      rec.lang = speechLang[S.settings.lang] || "en-CA";
      rec.interimResults = !!opts.onInterim;
      rec.maxAlternatives = 1;
      activeRec = rec;
      setLive(true);
      let final = "";
      rec.onresult = (e) => {
        let interim = "";
        for (let k = e.resultIndex; k < e.results.length; k++) {
          const r = e.results[k];
          if (r.isFinal) final += r[0].transcript;
          else interim += r[0].transcript;
        }
        opts.onInterim && opts.onInterim(final + interim);
      };
      rec.onerror = (e) => {
        if (e.error === "not-allowed") toast("Microphone permission was declined. You can type instead.");
        else if (e.error !== "no-speech" && e.error !== "aborted") toast("Voice input stopped: " + e.error);
      };
      rec.onend = () => {
        activeRec = null;
        setLive(false);
        if (final.trim()) onText(final.trim());
      };
      try {
        rec.start();
      } catch {
        activeRec = null;
        setLive(false);
      }
    };
  }
  const plainForSpeech = (text) =>
    text
      .replace(/\[\[[^\]]+\]\]/g, "")
      .replace(/\*\*/g, "")
      .trim();
  function speak(text) {
    if (!S.settings.readAloud) return;
    const words = plainForSpeech(text);
    if (!words) return;
    const tts = capReady.tts;
    if (tts) {
      tts.speak(words.slice(0, 2000)).catch(() => {});
      return;
    }
    const ss = window.speechSynthesis;
    if (!ss) return;
    const lang = speechLang[S.settings.lang] || "en-CA";
    const u = new SpeechSynthesisUtterance(words);
    u.lang = lang;
    // Pick an installed voice for the language when there is one (some phones stay silent otherwise).
    const voices = ss.getVoices() || [];
    const base = lang.split("-")[0].toLowerCase();
    u.voice =
      voices.find((v) => v.lang && v.lang.toLowerCase() === lang.toLowerCase()) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().split(/[-_]/)[0] === base) ||
      null;
    speakingNow = u; // keeps the utterance alive until it ends (Chrome can drop it otherwise)
    u.onend = u.onerror = () => speakingNow === u && (speakingNow = null);
    // Chrome ignores speak() straight after cancel(), so only cancel when something is playing, then wait.
    const go = () => {
      try {
        ss.resume();
      } catch {}
      ss.speak(u);
    };
    if (ss.speaking || ss.pending) {
      ss.cancel();
      setTimeout(go, 120);
    } else go();
  }
  let speakingNow = null;
  // iPhone and iPad only allow speech that starts from a tap. Called during the tap that sends a message
  // (or turns reading on), it plays a silent, empty utterance so the reply can be read when it arrives.
  function primeSpeech() {
    if (!S.settings.readAloud || capReady.tts || !window.speechSynthesis) return;
    try {
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      speechSynthesis.speak(u);
    } catch {}
  }
  function stopSpeech() {
    try {
      capReady.tts && capReady.tts.stop();
    } catch {}
    try {
      window.speechSynthesis && speechSynthesis.cancel();
    } catch {}
  }
  const canSpeak = () => !!(capReady.tts || window.speechSynthesis);

  /* ================================================================ Ask Between (free basic helper; an AI provider is used only if the site owner sets one up) */
  // Words that suggest the person has a letter, notice or form (English, French, Spanish, Portuguese, Chinese).
  const DOC_WORDS =
    /\b(letters?|notices?|forms?|documents?|mail|envelope|paperwork|bill|invoice|lettre|avis|formulaire|courrier|carta|aviso|formulario|correspondencia|notifica[cç][aã]o)\b|信|通知|表格|文件/;
  const CRISIS =
    /\b(suicid\w*|kill (myself|me)|end (my|it all)|want to die|hurt(ing)? myself|self[- ]harm|overdos\w*|not safe at home|he hits me|she hits me|being abused|emergency)\b/i;
  let chat = []; // the active conversation: kept in memory only, never saved to storage
  let aiMode = null; // "claude" (preview) | "server" (public site) | "basic" (nothing connected)
  let aiAbort = null;
  // Public website: ask the server once whether the AI is set up (it never reveals the key).
  // No key, or no server: free basic mode, with no AI consent question.
  let aiCheck = null;
  const checkAI = () =>
    aiCheck ||
    (aiCheck = (async () => {
      if (window.claude || aiMode) return;
      try {
        const c = new AbortController();
        const tm = setTimeout(() => c.abort(), 6000);
        const r = await fetch(API, { signal: c.signal });
        clearTimeout(tm);
        const d = r.ok ? await r.json().catch(() => ({})) : {};
        if (d.ai !== true) aiMode = "basic";
      } catch {
        aiMode = "basic";
      }
    })());
  const LANG_NAMES = Object.fromEntries(Object.entries(LANG_META).map(([k, m]) => [k, m.ai]));
  route(/^\/ai$/, (el, m, params) => {
    const topic = params.get("topic");
    const ask = params.get("ask");
    if (ask) history.replaceState(null, "", "#/ai");
    el.innerHTML = `<h1>${esc(t("ab_title"))}</h1><p class="muted">${esc(t("ab_desc"))}</p>
      <div class="chat ab-chat">
      <div class="ab-secs" id="abSecs">
        <button type="button" class="ab-sec sage" id="abTalk">${icon("sms", 22)}<span class="ab-txt"><strong>${esc(t("ab_talk"))}</strong><span>${esc(t("ab_talk_d"))}</span></span></button>
        <a class="ab-sec lav" href="#/ai/understand">${icon("doc", 22)}<span class="ab-txt"><strong>${esc(t("hu_title"))}</strong><span>${esc(t("ab_hu_d"))}</span></span></a>
        <details class="ab-sec beige" id="abNext"><summary>${icon("next", 22)}<span class="ab-txt"><strong>${esc(t("ab_next"))}</strong><span>${esc(t("ab_next_d"))}</span></span></summary>
          <ul class="ab-next-links">
            <li><a href="#/navigator/benefits-check">${esc(t("ab_next_check"))}</a></li>
            <li><a href="#/resources/benefits">${esc(t("ab_next_benefits"))}</a></li>
            <li><a href="#/journey">${esc(t("ab_next_journey"))}</a></li>
            <li><a href="#/journey#tools">${esc(t("guided_tools"))}</a></li>
          </ul>
        </details>
        <a class="ab-sec blue" href="#/ai/verify">${icon("shield", 22)}<span class="ab-txt"><strong>${esc(t("vf_title"))}</strong><span class="ab-kicker">${esc(t("vf_sub"))}</span><span>${esc(t("ab_vf_d"))}</span></span></a>
      </div>
      <div id="aiBanner"></div>
        <p class="small muted" id="aiNote">${esc(t("ab_private"))}</p>
        <div class="msgs" id="msgs" aria-live="polite" aria-relevant="additions"></div>
        <form class="composer" id="cf">
          <label class="sr" for="ci">${esc(t("ai_ph"))}</label>
          <textarea id="ci" rows="1" placeholder="${esc(t("ai_ph"))}"></textarea>
          <button type="button" class="icon-btn" id="cmic" aria-label="${esc(t("mic"))}" aria-pressed="false">${icon("mic", 22)}</button>
          <button class="icon-btn send" aria-label="${esc(t("send"))}">${icon("send", 22)}</button>
        </form>
        <div class="row small">
          <button type="button" class="btn quiet sm" id="newChat">${esc(t("ab_new"))}</button>
          <button type="button" class="btn quiet sm" id="readToggle" aria-pressed="${S.settings.readAloud}">${esc(t("read_aloud"))}: ${S.settings.readAloud ? esc(t("ab_on")) : esc(t("ab_off"))}</button>
          <button type="button" class="btn quiet sm" id="hush">${icon("stop", 16)} ${esc(t("ab_stop"))}</button>
        </div>
      </div>`;
    const msgs = $("#msgs"),
      ci = $("#ci");
    let busy = false;
    function paint() {
      msgs.innerHTML = chat.length
        ? chat.map(bubble).join("")
        : `<div class="msg bot"><p>${esc(t("ab_hello").replace("{name}", S.name ? " " + S.name : ""))}</p></div>
        <div class="ab-starters" role="list">${["q_job", "q_bills", "ab_q_letter", "q_new"].map((k) => (k === "ab_q_letter" ? `<a role="listitem" class="chip" href="#/ai/understand">${esc(t(k))}</a>` : `<button type="button" role="listitem" class="chip" data-starter="${esc(t(k))}">${esc(t(k))}</button>`)).join("")}</div>`;
      $("#abSecs")?.classList.toggle("is-compact", chat.length > 0);
      msgs.querySelectorAll("[data-starter]").forEach((b) => (b.onclick = () => send(b.dataset.starter)));
      msgs.lastElementChild?.scrollIntoView({ block: "nearest" });
    }
    let raf = 0;
    function paintLast() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const last = msgs.lastElementChild,
          mm = chat[chat.length - 1];
        if (!last || !mm) return paint();
        last.outerHTML = bubble(mm);
        msgs.lastElementChild?.scrollIntoView({ block: "nearest" });
      });
    }
    function bubble(mm) {
      if (mm.role === "user") return `<div class="msg user">${esc(mm.content).replace(/\n/g, "<br>")}</div>`;
      if (mm.pending && !mm.content)
        return `<div class="msg bot" aria-label="${esc(t("ab_replying"))}"><span class="typing"><i></i><i></i><i></i></span></div>`;
      const refs = [];
      const body = esc(mm.content)
        .replace(/\[\[([\w.-]+)\]\]/g, (_, id) => {
          refs.push(id);
          return "";
        })
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/^\s*[-•]\s+/gm, "• ")
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
        .join("");
      const cards = mm.pending
        ? ""
        : [...new Set([...(mm.cards || []), ...refs])].map(miniCard).filter(Boolean).join("");
      return `<div class="msg bot"${mm.pending ? ' aria-busy="true"' : ""}>${mm.crisis ? crisisBlock() : ""}${body}${cards ? `<div class="cards">${cards}</div>` : ""}</div>`;
    }
    async function send(text) {
      text = text.trim();
      if (!text || busy) return;
      primeSpeech(); // before any await, while this still counts as the person's tap
      await checkAI();
      // Public website: ask once before any message is sent to the AI provider (PIPEDA consent; App Store 5.1.2).
      if (!window.claude && aiMode !== "basic" && !S.settings.aiOk) {
        const ok = await confirmIt(
          t("ai_consent_h"),
          `<p>${esc(t("ai_consent_body"))}</p><p class="small muted">${esc(t("ai_consent_small"))}</p>`,
          t("ai_consent_yes")
        );
        if (!ok) return;
        S.settings.aiOk = true;
        save();
      }
      busy = true;
      chat.push({ role: "user", content: text });
      const crisis = CRISIS.test(text);
      const reply = { role: "assistant", content: "", pending: true, crisis };
      chat.push(reply);
      paint();
      const res = await respond(crisis, (partial) => {
        reply.content = partial;
        paintLast();
      });
      reply.content = res.text;
      reply.cards = res.cards;
      reply.pending = false;
      paint();
      banner();
      busy = false;
      speak(res.text);
    }
    $("#cf").onsubmit = (e) => {
      e.preventDefault();
      const v = ci.value;
      ci.value = "";
      send(v);
    };
    ci.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        $("#cf").requestSubmit();
      }
    });
    voiceButton(
      $("#cmic"),
      (txt) => {
        ci.value = "";
        send(txt);
      },
      { onInterim: (x) => (ci.value = x) }
    );
    $("#newChat").onclick = () => {
      aiAbort && aiAbort.abort();
      chat = [];
      paint();
      ci.focus();
    };
    $("#abTalk").onclick = () => {
      ci.focus();
      ci.scrollIntoView({ block: "center" });
    };
    $("#readToggle").onclick = (e) => {
      if (!canSpeak()) {
        toast("Reading aloud isn't available in this browser.");
        return;
      }
      S.settings.readAloud = !S.settings.readAloud;
      save();
      e.currentTarget.setAttribute("aria-pressed", S.settings.readAloud);
      e.currentTarget.textContent = `${t("read_aloud")}: ${S.settings.readAloud ? t("ab_on") : t("ab_off")}`;
      if (!S.settings.readAloud) stopSpeech();
      else primeSpeech();
    };
    $("#hush").onclick = stopSpeech;
    paint();
    banner();
    checkAI().then(banner);
    if (topic && C.GUIDES[topic] && !chat.length) ci.value = `${t("ab_help_with")} ${C.GUIDES[topic].title}`;
    if (ask) send(ask.slice(0, 500));
    cleanup = () => {
      aiAbort && aiAbort.abort();
    };
  });
  function crisisBlock() {
    return `<div class="notice alert" role="alert" style="margin-bottom:10px"><p><strong>If you're in danger or thinking about suicide, please reach out now.</strong><br>Emergency: ${tel("911")} · Suicide Crisis Helpline: call or text ${tel("988")} · Toronto Community Crisis Service: ${tel("211")} · Assaulted Women's Helpline: ${tel("416-863-0511")}</p></div>`;
  }
  function banner() {
    const b = $("#aiBanner");
    if (!b) return;
    document.documentElement.classList.toggle("no-ai", aiMode === "basic");
    const note = $("#aiNote");
    if (note) note.textContent = aiMode === "basic" || !aiMode ? t("ab_private") : `${t("ai_note")} ${t("ab_private")}`;
    if (aiMode === "basic")
      b.innerHTML = `<div class="ab-basic" role="note">${icon("shield", 18)}<p><strong>${esc(t("ab_basic_h"))}</strong> ${esc(t("ab_basic"))}</p></div>`;
    else if (aiMode === "claude")
      b.innerHTML = `<p class="small muted" style="margin:6px 0">Connected to Claude through this preview. Messages are processed by Anthropic under your Claude account's privacy settings.</p>`;
    else b.innerHTML = `<p class="small muted" style="margin:6px 0">${esc(t("ai_server_note"))}</p>`;
  }
  function miniCard(id) {
    if (id === "x:understand")
      return `<a class="mini mini-hu" href="#/ai/understand">${icon("doc", 20)}<span><strong>${esc(t("ab_card_hu"))}</strong> ${esc(t("ab_card_hu_d"))}</span></a>`;
    if (id.startsWith("b:")) {
      const b = (C.BENEFITS || []).find((x) => x.id === id.slice(2));
      return b
        ? `<div class="mini">${badge(b.level)}<a href="#/resources/benefits/p/${esc(b.id)}">${esc(b.name)}</a><span class="small">${esc(b.lead)}</span><span class="small muted">${esc(t("checked"))} ${esc(b.verified)}</span></div>`
        : "";
    }
    const g = C.GUIDES[id];
    if (g)
      return `<div class="mini">${badge(g.level)}<a href="#/guide/${id}">${esc(g.title)}</a><span class="small">${esc(g.summary)}</span>${g.contacts?.[0] ? `<span class="small">${esc(g.contacts[0].label)}: ${tel(g.contacts[0].phone)}</span>` : ""}</div>`;
    const s = C.SERVICES.find((x) => x.id === id);
    if (s)
      return `<div class="mini">${badge(s.level)}<a href="#/service/${id}">${esc(s.name)}</a><span class="small">${esc(s.desc)}</span>${s.phone ? `<span class="small">${esc(t("call"))}: ${tel(s.phone)}</span>` : ""}${s.next ? `<span class="small"><strong>${esc(t("after"))}:</strong> ${esc(s.next)}</span>` : ""}</div>`;
    const x = (C.TOOLS || []).find((y) => y.id === id);
    if (x)
      return `<div class="mini">${costBadge(x.cost)}<a href="#/tool/${id}">${esc(x.name)}</a><span class="small">${esc(x.what)}</span></div>`;
    const n = C.NAVIGATOR.find((y) => y.id === id);
    if (n)
      return `<div class="mini"><span class="badge">${esc(t("guided_tools"))}</span><a href="#/navigator/${id}">${esc(n.title)}</a><span class="small">${esc(n.blurb)}</span></div>`;
    const p = placeIndex[id];
    if (p)
      return `<div class="mini">${badge("city")}<a href="#/place/${id}">${esc(p.name)}</a><span class="small">${esc(p.address || "")}${p._d != null ? ` · ${fmtKm(p._d)}` : ""}${p.statusLabel ? ` · ${esc(p.statusLabel)} (as of ${esc(p.statusDate)})` : ""}</span></div>`;
    return "";
  }
  /*__UNDERSTAND__*/
  /*__VERIFY__*/
  /* ---- Records the AI is allowed to use ---- */
  function compactRecord(e) {
    if (e.type === "benefit") {
      const b = C.BENEFITS.find((x) => "b:" + x.id === e.id);
      return {
        id: e.id,
        kind: "Between benefit page",
        name: b.name,
        level: C.LEVELS[b.level]?.label,
        summary: b.lead,
        amount: b.max,
        how_to_apply: b.apply,
        checked: b.verified
      };
    }
    if (e.type === "guide") {
      const g = C.GUIDES[e.id];
      return {
        id: e.id,
        kind: "Between guide",
        name: g.title,
        level: C.LEVELS[g.level].label,
        summary: g.summary,
        who: g.who,
        documents: g.docs,
        where: g.where,
        steps: g.steps,
        expect: g.expect,
        contacts: g.contacts,
        official_links: g.links,
        checked: C.CHECKED
      };
    }
    if (e.type === "service") {
      const s = C.SERVICES.find((x) => x.id === e.id);
      return {
        id: s.id,
        kind: "service",
        name: s.name,
        level: C.LEVELS[s.level].label,
        summary: s.desc,
        eligibility: s.eligibility,
        phone: s.phone,
        other_contact: s.altPhone,
        hours: s.hours,
        next_step: s.next,
        url: s.url,
        checked: C.CHECKED
      };
    }
    if (e.type === "tool") {
      const x = C.TOOLS.find((y) => y.id === e.id);
      return {
        id: x.id,
        kind: "resource listing (app, platform, business or program)",
        name: x.name,
        what: x.what,
        who: x.who,
        cost: x.cost,
        fees: x.fees,
        where: x.where,
        signup: x.signup,
        ages: x.ages,
        financial_help: x.aid,
        toronto_locations: x.locations,
        provider_type: x.kind || "business",
        url: x.url,
        checked: C.TOOLS_CHECKED
      };
    }
    const n = C.NAVIGATOR.find((x) => x.id === e.id);
    return { id: n.id, kind: "guided tool in Between", name: n.title, summary: n.blurb };
  }
  async function nearestPlaces(layerId, near, limit = 5) {
    if (!C.LAYERS[layerId]) return { error: `Unknown place type. Use one of: ${Object.keys(C.LAYERS).join(", ")}` };
    let ref = sessionRef;
    if (near) {
      const g = await geocode(String(near)).catch(() => null);
      if (g) ref = g;
    }
    ref = ref || TORONTO;
    const rows = (await layer(layerId))
      .map((r) => ({ ...r, _layer: layerId, _d: km(ref, r) }))
      .sort((a, b) => a._d - b._d)
      .slice(0, limit);
    rows.forEach((r) => (placeIndex[r.id] = r));
    return {
      source: C.LAYERS[layerId].src
        ? `${C.LAYER_SOURCES[C.LAYERS[layerId].src].label}: ${C.LAYERS[layerId].title} (${C.LAYER_SOURCES[C.LAYERS[layerId].src].date}, not live). ${C.LAYER_SOURCES[C.LAYERS[layerId].src].note}`
        : `City of Toronto open data: ${C.LAYERS[layerId].title} (snapshot downloaded ${C.CHECKED}, not live)`,
      searched_near: ref.label + (ref.approx ? " (approximate area)" : ""),
      seasonal_note:
        layerId === "cooling" && !inCoolSeason()
          ? "Cool spaces are inactive until May 15 according to the City."
          : undefined,
      places: rows.map((r) => ({
        id: r.id,
        name: r.name,
        address: r.address,
        phone: r.phone,
        distance: fmtKm(r._d),
        hours: r.hours,
        status: r.statusLabel ? `${r.statusLabel} as of ${r.statusDate} (snapshot)` : undefined,
        features: r.features
      }))
    };
  }
  const AI_TOOLS = [
    {
      name: "search_between",
      description:
        "Search Between's verified guides, government and community services, apps/platforms and guided tools. Use this before giving specific facts such as phone numbers, documents, fees or eligibility.",
      inputSchema: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "What to look for, in English, e.g. 'replace health card' or 'rent help'"
          }
        },
        required: ["query"]
      },
      execute: async ({ query }) => ({ results: searchContent(String(query || ""), 6).map(compactRecord) })
    },
    {
      name: "find_places",
      description:
        "Find the nearest places from City of Toronto open data. Types: washrooms, libraries, wifi, cooling, earlyon, childcare, ltc, retirement, presto, pops, worship (places of worship of many faiths).",
      inputSchema: {
        type: "object",
        properties: {
          type: { type: "string" },
          near: { type: "string", description: "Optional Toronto postal code or neighbourhood the person gave" }
        },
        required: ["type"]
      },
      execute: async ({ type, near }) => nearestPlaces(String(type || ""), near)
    }
  ];
  function instructionsFor(crisis) {
    return `${C.AI_INSTRUCTIONS}

Reply in ${LANG_NAMES[S.settings.lang] || "English"}. Today's date is ${new Date().toISOString().slice(0, 10)}.${S.name ? ` The person asked to be called ${S.name}.` : ""}${sessionRef ? ` They searched near ${sessionRef.label}.` : ""}
You have two tools: search_between (Between's verified guides, services and apps) and find_places (nearby places from City data). Use them whenever you need specific facts; don't guess.${crisis ? "\nThe app detected possible crisis language in the latest message and is already showing crisis numbers above your reply. Respond with care first." : ""}`;
  }
  async function candidatesFor(conv) {
    const userText = conv
      .filter((mm) => mm.role === "user")
      .slice(-4)
      .map((mm) => mm.content)
      .join(" ");
    const cands = searchContent(userText, 8).map(compactRecord);
    ["svc-211", "svc-central-intake"].forEach((id) => {
      if (!cands.some((c) => c.id === id)) cands.push(compactRecord({ type: "service", id }));
    });
    for (const l of layersFor(userText).slice(0, 2)) {
      try {
        const r = await nearestPlaces(l, null, 3);
        r.places.forEach((pl) => cands.push({ ...pl, kind: r.source }));
      } catch {}
    }
    return cands;
  }
  async function respond(crisis, onPartial) {
    const conv = chat.filter((mm) => !mm.pending && mm.content).map(({ role, content }) => ({ role, content }));
    aiAbort = new AbortController();
    // 1) Claude-hosted preview: real AI through the platform, with tools over Between's data.
    if (window.claude && aiMode !== "server" && aiMode !== "basic") {
      const sample = capReady.sample !== undefined ? capReady.sample : await useCap("sample");
      if (sample) {
        try {
          const msgs = conv.map((mm, i) =>
            i === 0
              ? {
                  role: "user",
                  content: `${instructionsFor(crisis)}\n\n--- The conversation starts here. The person's first message:\n${mm.content}`
                }
              : mm
          );
          if (crisis && msgs.length > 1)
            msgs[msgs.length - 1] = {
              role: "user",
              content:
                msgs[msgs.length - 1].content +
                "\n\n(Note from the app: possible crisis language detected; crisis numbers are shown above your reply.)"
            };
          const r = await sample(msgs, {
            tools: AI_TOOLS,
            cache: false,
            signal: aiAbort.signal,
            onText: ({ text }) => {
              if (text && !/^Thinking/.test(text)) onPartial(text);
            }
          });
          aiMode = "claude";
          return {
            text: r.text || "Sorry, I couldn't put together an answer. Could you say that another way?",
            cards: []
          };
        } catch (e) {
          if (e && e.code === "rate_limited")
            return {
              text: "Ask Between is getting a lot of messages right now. Please wait a minute and try again. Your conversation is still here.",
              cards: []
            };
          if (e && e.name === "AbortError") return { text: "", cards: [] };
          if (!(e && e.code === "not_granted"))
            return {
              text: `Ask Between couldn't answer just now (${(e && (e.code || e.message)) || "unknown error"}). Your message is still here, so you can try again.`,
              cards: []
            };
          // not granted: fall through to the server, then basic mode
        }
      }
    }
    // 2) Public site: the secure server function at /api/chat (API key stays on the server).
    let fellBack = false;
    if (aiMode !== "basic") {
      try {
        const cands = await candidatesFor(conv);
        const timer = setTimeout(() => aiAbort.abort(), 45000);
        const r = await fetch(API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: aiAbort.signal,
          body: JSON.stringify({
            messages: conv,
            lang: S.settings.lang,
            name: S.name || undefined,
            crisis,
            candidates: cands,
            today: new Date().toISOString().slice(0, 10),
            near: sessionRef ? sessionRef.label : undefined
          })
        });
        clearTimeout(timer);
        if (r.ok) {
          const d = await r.json();
          if (d.reply) {
            aiMode = "server";
            return { text: d.reply, cards: [] };
          }
        }
        if ([404, 405, 501, 503].includes(r.status)) {
          aiMode = "basic";
          banner();
        } else if (r.status === 429)
          return {
            text: "Ask Between is getting a lot of messages right now. Please wait a minute and try again. You can still use Journey, Maps and Resources.",
            cards: []
          };
        else fellBack = true; // passing fault: answer with basic mode this time
      } catch (e) {
        if (e && e.name === "AbortError" && aiMode) return { text: "", cards: [] };
        aiMode = "basic";
        banner();
      }
    }
    // 3) Nothing connected: honest keyword matching, clearly labelled.
    const lastUser = (conv.filter((mm) => mm.role === "user").pop() || {}).content || "";
    // Greetings and thanks aren't searches ("hi" would otherwise match inside words like "OHIP").
    const GREETING =
      /^\s*(hi|hii+|hello|hey|hiya|yo|good (morning|afternoon|evening|day)|bonjour|salut|hola|buenos d[ií]as|ol[aá]|oi|bom dia|你好|您好|thanks?|thank you|thx|merci|gracias|obrigad[oa]|ok|okay)( there| everyone| between)?[\s!.,?:)]*$/i;
    if (GREETING.test(lastUser)) {
      const thanks = /thank|thx|merci|gracias|obrigad/i.test(lastUser);
      return {
        text: `${fellBack ? t("ab_r_fallback") + " " : ""}${thanks ? t("ab_r_thanks") : t("ab_r_hi").replace("{name}", S.name ? " " + S.name : "")} ${t("ab_r_intro")}`,
        cards: []
      };
    }
    const userText = conv
      .filter((mm) => mm.role === "user")
      .slice(-3)
      .map((mm) => mm.content)
      .join(" ");
    const lastWords = lastUser.toLowerCase();
    const aboutLetter = DOC_WORDS.test(lastWords);
    const top = searchContent(userText, aboutLetter ? 3 : 4).map((e) => e.id);
    if (aboutLetter) top.unshift("x:understand");
    const pre = fellBack ? t("ab_r_fallback") + " " : "";
    if (!top.length) return { text: pre + t("ab_r_none"), cards: ["svc-211"] };
    return { text: pre + (aboutLetter ? t("ab_r_letter") : t("ab_r_match")), cards: top };
  }

  /* ================================================================ Profile */
  const NOTE_TYPES = [
    ["reminder", "Reminder"],
    ["appointment", "Appointment"],
    ["reference", "Application or reference number"],
    ["contact", "Contact"],
    ["info", "Important information"],
    ["have", "Document I have"],
    ["need", "Document I still need"],
    ["renew", "Document to renew or replace"],
    ["task", "Task note"]
  ];
  const SENSITIVE = [
    [/\b\d{3}[\s-]?\d{3}[\s-]?\d{3}\b/, "a 9-digit number that looks like a SIN"],
    [/\b(?:\d[ -]?){13,19}\b/, "a long number that looks like a card or bank number"],
    [/password|passcode|\bpin\b|mot de passe|contraseña|senha|密码/i, "a password or PIN"]
  ];
  const todayISO = () => new Date().toISOString().slice(0, 10);
  const guideOptions = () =>
    Object.entries(C.GUIDES)
      .map(([id, g]) => [`#/guide/${id}`, g.title])
      .concat(C.NAVIGATOR.map((n) => [`#/navigator/${n.id}`, n.title]));
  route(/^\/profile(?:#(\w+))?$/, (el, m) => {
    let editingTask = null; // null | "new" | task id
    let restorePending = null; // decoded code waiting for merge/replace choice
    const paint = (focusSel) => {
      const st = S.settings;
      const tasks = [...S.tasks].sort(
        (a, b) =>
          a.steps.every((x) => x.done) - b.steps.every((x) => x.done) ||
          (a.due || "9999").localeCompare(b.due || "9999")
      );
      el.innerHTML = `<h1>${esc(t("profile_title"))}</h1>
        ${syncBar()}
        <div class="card"><div class="field"><label for="nm">${esc(t("display_name"))}</label><input id="nm" type="text" value="${esc(S.name)}" autocomplete="nickname" placeholder="Optional" maxlength="40"></div>
          <p class="small muted" style="margin-top:8px">Optional. Only used to greet you. Stored in this browser. No account or registration.</p></div>

        <div class="card" id="shared" style="margin-top:12px;border-left:4px solid var(--route)">
          ${sw("sh", t("shared_mode"), isShared())}
          <p class="small"><strong>Using a library, shelter or community computer, or a shared phone?</strong> Turn this on so what you add stays separate and is cleared when you end your session, close the tab, or stop using Between for 15 minutes.</p>
          ${isShared() ? `<button type="button" class="btn danger" data-endsession>${esc(t("end_session"))}</button>` : ""}
        </div>

        <section class="section" id="tasks" aria-labelledby="tk-h"><div class="row" style="justify-content:space-between"><h2 id="tk-h" style="margin:0">${esc(t("tasks"))}</h2><button type="button" class="btn sm" id="newTask">${icon("plus", 18)} ${esc(t("new_task"))}</button></div>
          ${editingTask === "new" ? taskForm(null) : ""}
          <div style="margin-top:12px">${tasks.length ? tasks.map((tk) => (editingTask === tk.id ? taskForm(tk) : taskCard(tk))).join("") : `<p class="muted">${esc(t("empty_tasks"))}</p>`}</div>
        </section>

        <section class="section" aria-labelledby="sv-h"><h2 id="sv-h">${esc(t("saved"))}</h2>${S.saved.length ? savedGroups() : `<p class="muted">${esc(t("empty_saved"))}</p>`}</section>

        <section class="section" aria-labelledby="nt-h"><h2 id="nt-h">${esc(t("notes"))}</h2>
          <div class="notice warn" style="margin-bottom:12px"><p class="small"><strong>Notes are not encrypted.</strong> They're saved as plain text in this browser, so anyone who uses this browser on this device could read them. Don't store passwords, banking details or your full SIN.</p></div>
          <form class="card" id="nf" style="display:grid;gap:10px">
            <div class="field"><label for="nt">${esc(t("note_type"))}</label><select id="nt">${NOTE_TYPES.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join("")}</select></div>
            <div class="field"><label for="ntl">${esc(t("note_title"))}</label><input id="ntl" type="text" required maxlength="140"></div>
            <div class="row" style="align-items:flex-end"><div class="field" style="flex:1 1 180px"><label for="nd">Date (optional)</label><input id="nd" type="date"></div><div class="field" style="flex:1 1 140px"><label for="ntm">Time (optional)</label><input id="ntm" type="time"></div></div>
            <div class="field"><label for="nb">${esc(t("note_body"))}</label><textarea id="nb" maxlength="2000"></textarea></div>
            <div id="nwarn"></div>
            <div class="row"><button class="btn">${esc(t("save_note"))}</button><button type="button" class="btn quiet" id="ncancel" hidden>${esc(t("cancel"))}</button></div>
          </form>
          <p class="small muted" style="margin-top:8px">Between can't send alerts when it's closed. For a note with a date, use ${esc(t("add_cal"))} to save it to your phone or computer's calendar, which can remind you.</p>
          <div style="margin-top:12px">${S.notes.length ? S.notes.map(noteCard).join("") : `<p class="muted">${esc(t("empty_notes"))}</p>`}</div>
        </section>

        <section class="section" id="install" aria-labelledby="in-h"><h2 id="in-h">${esc(t("install_title"))}</h2><div class="card">
          ${
            isInstalled()
              ? `<p><strong>You're using the installed Between app.</strong> It opens from your home screen without the browser's address bar.</p>`
              : `<p>Add Between to your home screen to open it like an app, full screen and without the browser's address bar. It's free, and nothing to download from an app store.</p>
          <h3>On iPhone or iPad (Safari)</h3>
          <ol class="route">
            <li><span class="step-n">1 ${esc(t("of"))} 4</span><div>Open Between in <strong>Safari</strong>.</div></li>
            <li><span class="step-n">2 ${esc(t("of"))} 4</span><div>Tap the <strong>Share</strong> button <span class="inline-ic" aria-hidden="true">${icon("share", 18)}</span>. It's at the bottom of the screen, or at the top on iPad. If you don't see it, tap the <strong>…</strong> button first.</div></li>
            <li><span class="step-n">3 ${esc(t("of"))} 4</span><div>Scroll down and tap <strong>Add to Home Screen</strong>.</div></li>
            <li><span class="step-n">4 ${esc(t("of"))} 4</span><div>Tap <strong>Add</strong>. Between appears on your home screen.</div></li>
          </ol>
          <h3>On Android (Chrome)</h3>
          <p>Tap the <strong>⋮</strong> menu at the top right, then <strong>Install app</strong> or <strong>Add to Home screen</strong>. Chrome may also offer to install Between by itself.</p>`
          }
          <div class="notice warn" style="margin-top:12px"><p class="small"><strong>iPhone: your saved information doesn't move over automatically.</strong> The home-screen app keeps its own storage, separate from Safari. To bring across your saved items, tasks, notes and settings, create a <a href="#/profile#pcode">${esc(t("progress_code"))}</a> in Safari, copy it, then paste it into the same section in the installed app. Your resume and preferred name aren't included in the code, so add them again in the app.</p></div>
        </div></section>

        <section class="section" aria-labelledby="ac-h"><h2 id="ac-h">${esc(t("access"))}</h2><div class="card">
          <div class="toggle"><label for="ts">${esc(t("text_size"))}</label><select id="ts" style="max-width:160px"><option value="md">Standard</option><option value="lg">Large</option><option value="xl">Extra large</option></select></div>
          ${sw("hc", t("contrast"), st.contrast)}${sw("rm", t("motion"), st.motion)}${sw("ra", t("read_aloud"), st.readAloud, !canSpeak())}
          <p class="small muted" style="margin-top:8px">Between works with keyboards (Tab, Enter, arrow keys on the map), screen readers, voice control and browser zoom. Every map place is also in the list view.</p>
        </div></section>

        <section class="section" aria-labelledby="lg-h"><h2 id="lg-h">${esc(t("language"))}</h2><div class="card">
          <div class="field"><label for="lg">${esc(t("language"))}</label><select id="lg">${langOptions()}</select></div>
          <p class="small" style="margin-top:8px"><strong>What's translated:</strong> menus, buttons and labels, including Ask Between and Help Me Understand. <strong>Not yet translated:</strong> guides, service descriptions and City data, which are in English.</p>
        </div></section>

        <section class="section" aria-labelledby="pv-h"><h2 id="pv-h">${esc(t("privacy"))}</h2>
          <div class="card">
            <h3>What's stored on this device</h3>
            <p>Your preferred name, tasks, notes, saved items, resume, recently viewed pages and settings are stored in this browser on this device. Between has no accounts, and Between doesn't keep a copy on its own servers.</p>
            <ul class="plain">
              <li><strong>Other devices:</strong> ${SYNC.enabled ? "nothing syncs unless you sign in to Save across devices below (your information is locked with your passphrase first). You can also use a Progress Code." : "nothing syncs automatically. To move your information, use a Progress Code."}</li>
              <li><strong>Other people:</strong> anyone who uses this browser on this device could see it, unless you use Shared Computer Mode.</li>
              <li><strong>Clearing browser data</strong> (cookies and site data) deletes it, and it can't be recovered.</li>
              <li><strong>Not stored:</strong> your Ask Between conversation (kept only while the page is open), anything you add to Help Me Understand (kept only while that page is open, then cleared) and the location you search near (kept only in memory).</li>
            </ul>
          </div>
          <div class="card">
            <h3>What leaves this device</h3>
            <ul class="plain">
              <li><strong>Ask Between and Help Me Understand:</strong> on this website both work inside your browser, for free. Your messages, photos, PDFs and text are not sent anywhere and are not saved. The PDF reader (PDF.js) is part of Between's own website files. Ask Between could only send messages to an AI service if the site owner turned one on, and it would ask you first. ${ext("https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-data", "Anthropic's data policy")} would then apply.</li>
              <li><strong>Maps:</strong> the map background is loaded from OpenStreetMap's servers, which see which map area you view (not your notes or name).</li>
              <li><strong>Voice:</strong> voice input in some browsers, such as Chrome, is processed by the browser maker's servers. In the Claude preview, voice is processed by Anthropic.</li>
              <li><strong>Links:</strong> official sites, directions (Google Maps) and apps you open have their own privacy policies.</li>
            </ul>
          </div>
          ${syncCard()}
          <div class="card" id="pcode"><h3>${esc(t("progress_code"))}</h3>
            <p class="small">A Progress Code is a one-time copy of your Between information that you can paste on another device, or keep as a backup. It is not automatic syncing.</p>
            <fieldset style="border:0;padding:0;margin:10px 0"><legend class="small"><strong>Choose what to include</strong> (your name is never included)</legend>
              <label class="row small"><input type="checkbox" id="incSaved" checked> Saved items (${S.saved.length})</label>
              <label class="row small"><input type="checkbox" id="incTasks" checked> Tasks and progress (${S.tasks.length})</label>
              <label class="row small"><input type="checkbox" id="incSettings" checked> Settings (text size, contrast, language…)</label>
              <label class="row small"><input type="checkbox" id="incNotes"> Notes (${S.notes.length})</label>
            </fieldset>
            <div class="field"><label for="pcpw">Password to lock the code (optional, at least 8 characters)</label><input id="pcpw" type="password" autocomplete="new-password" minlength="8"></div>
            <p class="small muted" style="margin-top:6px">Without a password, the code is readable text: anyone who gets it can read what's in it. With a password, it's encrypted on this device (AES-GCM). If you forget the password, the code can't be opened.</p>
            <div class="row" style="margin-top:8px"><button type="button" class="btn quiet sm" id="mk">${esc(t("make_code"))}</button></div>
            <div id="codeOut" style="margin-top:10px"></div>
            <hr style="border:0;border-top:1px solid var(--mist);margin:16px 0">
            <div class="field"><label for="rcode">Paste a code to restore</label><textarea id="rcode" style="min-height:70px"></textarea></div>
            <div id="rpwWrap" class="field" style="margin-top:8px" hidden><label for="rpw">This code is locked. Enter its password</label><input id="rpw" type="password" autocomplete="off"></div>
            <div class="row" style="margin-top:8px"><button type="button" class="btn quiet sm" id="rst">Check code</button></div>
            <div id="restoreOut" style="margin-top:10px" aria-live="polite">${restorePending ? restorePreview(restorePending) : ""}</div>
          </div>
          <div class="card"><h3>${esc(t("clear_all"))}</h3><p class="small">Removes all Between information from this browser on this device.</p><button type="button" class="btn danger" id="wipe">${esc(t("clear_all"))}</button><div id="wipeOut" aria-live="polite"></div></div>
          <p><a href="#/sources">${esc(t("data_sources"))}</a></p>
        </section>`;
      $("#ts").value = st.text;
      bind();
      bindSync();
      if (focusSel) $(focusSel)?.focus();
    };
    const sw = (id, label, on, dis) =>
      `<div class="toggle"><label for="${id}">${esc(label)}${dis ? ' <span class="small muted">(not supported in this browser)</span>' : ""}</label><span class="switch"><input type="checkbox" role="switch" id="${id}" ${on ? "checked" : ""} ${dis ? "disabled" : ""}><span></span></span></div>`;
    function taskCard(tk) {
      const done = tk.steps.filter((x) => x.done).length,
        all = tk.steps.length,
        complete = all && done === all;
      return `<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${tk.href ? `<a href="${esc(tk.href)}">${esc(tk.title)}</a>` : esc(tk.title)}</h3>
          <span class="row small">${tk.due ? `<span class="badge ${!complete && tk.due < todayISO() ? "closed" : ""}">${esc(dueLabel(tk.due))}</span>` : ""}${complete ? `<span class="badge open">${esc(t("done"))}</span>` : `<span class="muted">${done} ${esc(t("of"))} ${all}</span>`}</span></div>
        <div class="progress" style="margin:8px 0 14px"><span style="width:${all ? Math.round((100 * done) / all) : 0}%"></span></div>
        <ul class="route check">${tk.steps.map((x, k) => `<li class="${x.done ? "done" : ""}"><input type="checkbox" id="c-${tk.id}-${k}" data-task="${tk.id}" data-k="${k}" ${x.done ? "checked" : ""}><label class="t" for="c-${tk.id}-${k}">${esc(x.t)}</label></li>`).join("")}</ul>
        <div class="row">${tk.due ? `<button type="button" class="btn quiet sm" data-taskcal="${tk.id}">${icon("cal", 16)} ${esc(t("add_cal"))}</button>` : ""}<button type="button" class="btn quiet sm" data-edittask="${tk.id}">${icon("edit", 16)} ${esc(t("edit"))}</button><button type="button" class="btn danger sm" data-deltask="${tk.id}">${esc(t("delete"))}</button></div></div>`;
    }
    function taskForm(tk) {
      return `<form class="card" id="tf" data-id="${tk ? esc(tk.id) : ""}" style="display:grid;gap:10px;margin-top:12px" aria-label="${tk ? esc(t("edit")) : esc(t("new_task"))}">
        <div class="field"><label for="tft">${esc(t("note_title"))}</label><input id="tft" type="text" required maxlength="200" value="${tk ? esc(tk.title) : ""}"></div>
        <div class="field"><label for="tfd">${esc(t("deadline"))} (optional)</label><input id="tfd" type="date" value="${tk && tk.due ? esc(tk.due) : ""}"></div>
        <div class="field"><label for="tfs">${esc(t("steps_ph"))}</label><textarea id="tfs" placeholder="Call the Rent Bank&#10;Find my lease&#10;Book a legal clinic appointment">${tk ? esc(tk.steps.map((x) => x.t).join("\n")) : ""}</textarea></div>
        <div class="field"><label for="tfl">Connect to a guide or tool (optional)</label><select id="tfl"><option value="">None</option>${guideOptions()
          .map(([h, l]) => `<option value="${esc(h)}" ${tk && tk.href === h ? "selected" : ""}>${esc(l)}</option>`)
          .join("")}</select></div>
        <div class="row"><button class="btn">${esc(t("save"))}</button><button type="button" class="btn quiet" id="tfc">${esc(t("cancel"))}</button></div></form>`;
    }
    function noteCard(n) {
      const label = (NOTE_TYPES.find((x) => x[0] === n.type) || [0, "Note"])[1];
      return `<div class="card"><div class="row" style="justify-content:space-between"><span class="badge">${esc(label)}</span><span class="small muted">${esc(noteWhen(n))}</span></div><h3 style="margin-top:6px">${esc(n.title)}</h3>${n.body ? `<p>${esc(n.body).replace(/\n/g, "<br>")}</p>` : ""}
        <div class="row">${n.dateISO ? `<button type="button" class="btn quiet sm" data-notecal="${n.id}">${icon("cal", 16)} ${esc(t("add_cal"))}</button>` : ""}<button type="button" class="btn quiet sm" data-editnote="${n.id}">${esc(t("edit"))}</button><button type="button" class="btn danger sm" data-delnote="${n.id}">${esc(t("delete"))}</button></div></div>`;
    }
    function savedGroups() {
      const groups = { Guides: [], Services: [], "Apps and platforms": [], Places: [] };
      for (const id of S.saved) {
        const it = itemTitle(id);
        if (!it) continue;
        const g = C.GUIDES[id]
          ? "Guides"
          : C.SERVICES.some((x) => x.id === id)
            ? "Services"
            : (C.TOOLS || []).some((x) => x.id === id)
              ? "Apps and platforms"
              : "Places";
        groups[g].push(
          `<li class="row" style="justify-content:space-between"><a href="${it.href}">${esc(it.title)}</a><button type="button" class="btn quiet sm" data-unsave="${esc(id)}" aria-label="${esc(t("unsave"))}: ${esc(it.title)}">${esc(t("unsave"))}</button></li>`
        );
      }
      return `<div class="card">${Object.entries(groups)
        .filter(([, v]) => v.length)
        .map(
          ([k, v]) =>
            `<h3 style="margin-top:8px">${esc(k)}</h3><ul class="plain" style="list-style:none;padding:0">${v.join("")}</ul>`
        )
        .join("")}</div>`;
    }
    function restorePreview(d) {
      const has = [
        d.saved ? `${d.saved.length} saved items` : null,
        d.tasks ? `${d.tasks.length} tasks` : null,
        d.settings ? "settings" : null,
        d.notes ? `${d.notes.length} notes` : null
      ].filter(Boolean);
      return `<div class="notice"><div><p><strong>This code contains:</strong> ${esc(has.join(", ") || "nothing")}.${d.created ? ` Created ${esc(d.created)}.` : ""}</p>
        <fieldset style="border:0;padding:0;margin:10px 0"><legend class="small"><strong>How should it be added?</strong></legend>
          <label class="row small"><input type="radio" name="rmode" value="merge" checked> Merge: add what's in the code and keep what's already here</label>
          <label class="row small"><input type="radio" name="rmode" value="replace"> Replace: what's in the code replaces the same kinds of information here</label>
        </fieldset><div class="row"><button type="button" class="btn sm" id="applyCode">${esc(t("restore"))}</button><button type="button" class="btn quiet sm" id="cancelCode">${esc(t("cancel"))}</button></div></div></div>`;
    }
    function bind() {
      $("#nm").onchange = (e) => {
        S.name = e.target.value.trim().slice(0, 40);
        save();
        toast(t("saved_done"));
      };
      $$("[data-task]").forEach(
        (c) =>
          (c.onchange = () => {
            const tk = S.tasks.find((x) => x.id === c.dataset.task);
            tk.steps[+c.dataset.k].done = c.checked;
            save();
            paint(`#${CSS.escape(c.id)}`);
          })
      );
      $$("[data-deltask]").forEach(
        (b) =>
          (b.onclick = async () => {
            if (await confirmIt("Delete this task?")) {
              S.tasks = S.tasks.filter((x) => x.id !== b.dataset.deltask);
              save();
              paint("#tk-h");
              toast(t("delete"));
            }
          })
      );
      $$("[data-edittask]").forEach(
        (b) =>
          (b.onclick = () => {
            editingTask = b.dataset.edittask;
            paint("#tft");
          })
      );
      $$("[data-taskcal]").forEach(
        (b) =>
          (b.onclick = () => {
            const tk = S.tasks.find((x) => x.id === b.dataset.taskcal);
            saveIcs(
              tk.title,
              tk.due,
              null,
              tk.steps
                .filter((x) => !x.done)
                .map((x) => "- " + x.t)
                .join("\n")
            );
          })
      );
      $("#newTask").onclick = () => {
        editingTask = "new";
        paint("#tft");
      };
      if ($("#tf")) {
        $("#tfc").onclick = () => {
          editingTask = null;
          paint("#tk-h");
        };
        $("#tf").onsubmit = (e) => {
          e.preventDefault();
          const title = $("#tft").value.trim();
          if (!title) return;
          const lines = $("#tfs")
            .value.split("\n")
            .map((x) => x.trim())
            .filter(Boolean)
            .slice(0, 40);
          const id = $("#tf").dataset.id;
          const old = id ? S.tasks.find((x) => x.id === id) : null;
          const steps = (lines.length ? lines : [title]).map((line) => ({
            t: line.slice(0, 400),
            done: !!(old && old.steps.find((x) => x.t === line && x.done))
          }));
          const tk = {
            id: id || "t" + Date.now(),
            title: title.slice(0, 200),
            due: $("#tfd").value || "",
            href: $("#tfl").value || "",
            created: old ? old.created : todayISO(),
            steps
          };
          S.tasks = old ? S.tasks.map((x) => (x.id === id ? tk : x)) : [tk, ...S.tasks];
          editingTask = null;
          save();
          paint("#tk-h");
          toast(t("saved_done"));
        };
      }
      $$("[data-unsave]").forEach(
        (b) =>
          (b.onclick = () => {
            S.saved = S.saved.filter((x) => x !== b.dataset.unsave);
            save();
            paint("#sv-h");
            toast(t("unsave"));
          })
      );
      $$("[data-delnote]").forEach(
        (b) =>
          (b.onclick = async () => {
            if (await confirmIt("Delete this note?")) {
              S.notes = S.notes.filter((x) => x.id !== b.dataset.delnote);
              save();
              paint("#nt-h");
            }
          })
      );
      $$("[data-notecal]").forEach(
        (b) =>
          (b.onclick = () => {
            const n = S.notes.find((x) => x.id === b.dataset.notecal);
            saveIcs(n.title, n.dateISO, n.time, n.body);
          })
      );
      $$("[data-editnote]").forEach(
        (b) =>
          (b.onclick = () => {
            const n = S.notes.find((x) => x.id === b.dataset.editnote);
            $("#nt").value = n.type;
            $("#ntl").value = n.title;
            $("#nd").value = n.dateISO || "";
            $("#ntm").value = n.time || "";
            $("#nb").value = n.body || "";
            if (n.date && !n.dateISO && !$("#nb").value.includes(n.date))
              $("#nb").value = (`Date: ${n.date}\n` + $("#nb").value).trim();
            $("#nf").dataset.edit = n.id;
            $("#ncancel").hidden = false;
            $("#ntl").focus();
          })
      );
      $("#ncancel").onclick = () => {
        delete $("#nf").dataset.edit;
        $("#nf").reset();
        $("#ncancel").hidden = true;
      };
      let warned = false;
      $("#nf").onsubmit = (e) => {
        e.preventDefault();
        const all = `${$("#ntl").value} ${$("#nb").value}`;
        const hit = SENSITIVE.find(([re]) => re.test(all));
        if (hit && !warned) {
          warned = true;
          $("#nwarn").innerHTML =
            `<div class="notice alert" role="alert"><p>This note seems to contain ${esc(hit[1])}. We recommend removing it, because notes aren't encrypted. Press ${esc(t("save_note"))} again to save anyway.</p></div>`;
          return;
        }
        const editId = $("#nf").dataset.edit;
        const n = {
          id: editId || "n" + Date.now(),
          type: $("#nt").value,
          title: $("#ntl").value.trim().slice(0, 140),
          dateISO: $("#nd").value || "",
          time: $("#ntm").value || "",
          body: $("#nb").value.trim().slice(0, 2000)
        };
        if (!n.title) return;
        S.notes = editId ? S.notes.map((x) => (x.id === n.id ? n : x)) : [n, ...S.notes];
        save();
        paint("#nt-h");
        toast(t("saved_done"));
      };
      $("#ts").onchange = (e) => {
        S.settings.text = e.target.value;
        save();
        applySettings();
      };
      $("#hc").onchange = (e) => {
        S.settings.contrast = e.target.checked;
        save();
        applySettings();
      };
      $("#rm").onchange = (e) => {
        S.settings.motion = e.target.checked;
        save();
        applySettings();
      };
      $("#ra") &&
        ($("#ra").onchange = (e) => {
          S.settings.readAloud = e.target.checked;
          save();
        });
      $("#lg").onchange = (e) => {
        S.settings.lang = e.target.value;
        save();
        applySettings();
        shell();
        render();
      };
      $("#sh").onchange = (e) => {
        setShared(e.target.checked);
        armIdle();
        shell();
        render();
        toast(e.target.checked ? `${t("shared_on")}.` : "Shared computer mode off");
      };
      $("#mk").onclick = async () => {
        const payload = { v: 2, created: todayISO() };
        if ($("#incSaved").checked) payload.saved = S.saved;
        if ($("#incTasks").checked) payload.tasks = S.tasks;
        if ($("#incSettings").checked) payload.settings = S.settings;
        if ($("#incNotes").checked) payload.notes = S.notes;
        const pw = $("#pcpw").value;
        if (pw && pw.length < 8) {
          toast("Use at least 8 characters, or leave the password empty.");
          return;
        }
        let code;
        if (pw) {
          try {
            code = "BTW2E." + (await encryptText(JSON.stringify(payload), pw));
          } catch {
            toast(
              "Encryption isn't available in this browser. Create the code without a password, or try another browser."
            );
            return;
          }
        } else code = "BTW2." + b64(JSON.stringify(payload));
        $("#codeOut").innerHTML =
          `<div class="notice ${pw ? "" : "warn"}" style="margin-bottom:8px"><p class="small">${pw ? "This code is locked with your password." : "This code is readable text. Anyone who has it can read what's inside, so keep it private."}</p></div>
          <div class="code-box" id="cbx">${esc(code)}</div><div class="row" style="margin-top:8px"><button type="button" class="btn quiet sm" id="cp">Copy code</button><span class="small muted">${code.length} characters</span></div>`;
        $("#cp").onclick = async () => {
          try {
            await navigator.clipboard.writeText(code);
            toast("Copied");
          } catch {
            const r = document.createRange();
            r.selectNodeContents($("#cbx"));
            getSelection().removeAllRanges();
            getSelection().addRange(r);
            toast("Select and copy the code");
          }
        };
      };
      $("#rst").onclick = async () => {
        const raw = $("#rcode").value.replace(/\s+/g, "");
        try {
          let d;
          if (raw.startsWith("BTW2E.")) {
            const pw = $("#rpw").value;
            if (!pw) {
              $("#rpwWrap").hidden = false;
              $("#rpw").focus();
              $("#restoreOut").innerHTML =
                `<p class="small">This code is locked. Enter its password, then press Check code again.</p>`;
              return;
            }
            try {
              d = JSON.parse(await decryptText(raw.slice(6), pw));
            } catch {
              $("#restoreOut").innerHTML =
                `<div class="notice alert" role="alert"><p>That password doesn't open this code, or the code is incomplete.</p></div>`;
              return;
            }
          } else if (raw.startsWith("BTW2.") || raw.startsWith("BTW1.")) d = JSON.parse(unb64(raw.slice(5)));
          else throw new Error("prefix");
          restorePending = validateCode(d);
          $("#restoreOut").innerHTML = restorePreview(restorePending);
          bindRestore();
        } catch {
          restorePending = null;
          $("#restoreOut").innerHTML =
            `<div class="notice alert" role="alert"><p>That isn't a valid Between Progress Code. Check you copied all of it. Codes start with BTW.</p></div>`;
        }
      };
      bindRestore();
      $("#wipe").onclick = async () => {
        const ok = await confirmIt(
          "Delete all Between information from this browser?",
          `<p class="small"><strong>Will be deleted:</strong> preferred name, notes, tasks and progress, saved items, your resume, recently viewed, settings, the current Ask Between conversation, the location you searched near, and Shared Computer Mode data.</p>
          <p class="small"><strong>Can't be deleted by Between:</strong> messages already sent to the AI provider, Progress Codes you copied, your browser history, downloaded files (like calendar files), or other browser records.</p>`,
          t("delete")
        );
        if (!ok) return;
        try {
          localStorage.removeItem(KEY);
          localStorage.removeItem(SHARED_FLAG);
          sessionStorage.removeItem(KEY);
        } catch {}
        syncForget();
        S = blank();
        chat = [];
        sessionRef = null;
        stopSpeech();
        applySettings();
        shell();
        render();
        setTimeout(() => toast("All Between information on this browser was deleted."), 50);
      };
    }
    function bindRestore() {
      if (!$("#applyCode")) return;
      $("#cancelCode").onclick = () => {
        restorePending = null;
        $("#restoreOut").innerHTML = "";
      };
      $("#applyCode").onclick = () => {
        const d = restorePending,
          mode = ($('input[name="rmode"]:checked') || {}).value || "merge";
        if (mode === "replace") {
          if (d.saved) S.saved = d.saved;
          if (d.tasks) S.tasks = d.tasks;
          if (d.notes) S.notes = d.notes;
          if (d.settings) S.settings = { ...S.settings, ...d.settings };
        } else {
          if (d.saved) S.saved = [...new Set([...S.saved, ...d.saved])];
          if (d.tasks) {
            const ids = new Set(S.tasks.map((x) => x.id));
            S.tasks = [...S.tasks, ...d.tasks.filter((x) => !ids.has(x.id))];
          }
          if (d.notes) {
            const ids = new Set(S.notes.map((x) => x.id));
            S.notes = [...S.notes, ...d.notes.filter((x) => !ids.has(x.id))];
          }
          if (d.settings) S.settings = { ...S.settings, ...d.settings };
        }
        restorePending = null;
        save();
        applySettings();
        paint("#pcode h3");
        toast(mode === "replace" ? "Progress restored (replaced)" : "Progress restored (merged)");
      };
    }
    paint();
    if (m[1]) setTimeout(() => $("#" + m[1])?.scrollIntoView({ block: "start" }), 0);
  });
  function validateCode(d) {
    if (!d || typeof d !== "object" || ![1, 2].includes(d.v)) throw new Error("version");
    const out = { created: typeof d.created === "string" ? d.created.slice(0, 10) : "" };
    if (Array.isArray(d.saved)) out.saved = d.saved.filter((x) => typeof x === "string" && x.length < 80).slice(0, 300);
    if (Array.isArray(d.tasks))
      out.tasks = d.tasks
        .filter((x) => x && typeof x.title === "string" && Array.isArray(x.steps))
        .slice(0, 60)
        .map((x) => ({
          id: String(x.id || "t" + Math.random()).slice(0, 40),
          title: String(x.title).slice(0, 200),
          due: /^\d{4}-\d{2}-\d{2}$/.test(x.due || "") ? x.due : "",
          href: typeof x.href === "string" && x.href.startsWith("#/") ? x.href.slice(0, 100) : "",
          created: String(x.created || "").slice(0, 10),
          steps: x.steps.slice(0, 40).map((st) => ({
            t: String((st && st.t) || "").slice(0, 400),
            done: !!(st && st.done),
            ...(st && /^[\w-]{1,80}$/.test(st.g || "") ? { g: st.g } : {}),
            ...(st && /^[\w-]{1,80}$/.test(st.s || "") ? { s: st.s } : {})
          }))
        }));
    if (d.settings && typeof d.settings === "object") {
      const s2 = pick(d.settings, ["text", "contrast", "motion", "readAloud", "lang"]);
      if (s2.lang && !I18N[s2.lang]) delete s2.lang;
      if (s2.text && !["md", "lg", "xl"].includes(s2.text)) delete s2.text;
      out.settings = s2;
    }
    if (Array.isArray(d.notes))
      out.notes = d.notes.slice(0, 300).map((n) => ({
        id: String(n.id || "n" + Math.random()).slice(0, 40),
        type: String(n.type || "info").slice(0, 20),
        title: String(n.title || "").slice(0, 140),
        dateISO: /^\d{4}-\d{2}-\d{2}$/.test(n.dateISO || "") ? n.dateISO : "",
        time: /^\d{2}:\d{2}$/.test(n.time || "") ? n.time : "",
        date: String(n.date || "").slice(0, 60),
        body: String(n.body || "").slice(0, 2000)
      }));
    return out;
  }
  /* ---- Password-protected Progress Codes (Web Crypto: PBKDF2-SHA256 + AES-GCM) ---- */
  async function deriveKey(pw, salt) {
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations: 250000, hash: "SHA-256" },
      base,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }
  const bytesToB64 = (u8) => {
    let s2 = "";
    for (let i = 0; i < u8.length; i++) s2 += String.fromCharCode(u8[i]);
    return btoa(s2).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  const pick = (o, ks) => Object.fromEntries(ks.filter((k) => k in o).map((k) => [k, o[k]]));
  const b64 = (str) => bytesToB64(new TextEncoder().encode(str));
  const unb64 = (str) => new TextDecoder().decode(b64ToBytes(str));
  const b64ToBytes = (s2) => Uint8Array.from(atob(s2.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  async function encryptText(text, pw) {
    const salt = crypto.getRandomValues(new Uint8Array(16)),
      iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(
      await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await deriveKey(pw, salt), new TextEncoder().encode(text))
    );
    const out = new Uint8Array(28 + ct.length);
    out.set(salt, 0);
    out.set(iv, 16);
    out.set(ct, 28);
    return bytesToB64(out);
  }
  async function decryptText(code, pw) {
    const all = b64ToBytes(code);
    const pt = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: all.slice(16, 28) },
      await deriveKey(pw, all.slice(0, 16)),
      all.slice(28)
    );
    return new TextDecoder().decode(pt);
  }
  /*__SYNC__*/
  /* ---- Calendar reminders (.ics) ---- */
  async function saveIcs(title, dateISO, time, body) {
    if (!dateISO) return;
    const d = dateISO.replace(/-/g, "");
    const stamp = new Date()
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d+Z$/, "Z");
    const escI = (x) =>
      String(x || "")
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/[,;]/g, (c) => "\\" + c);
    let when;
    if (time) {
      const [h, mi] = time.split(":").map(Number);
      const end = `${String((h + 1) % 24).padStart(2, "0")}${String(mi).padStart(2, "0")}00`;
      when = `DTSTART:${d}T${time.replace(":", "")}00\r\nDTEND:${d}T${h + 1 >= 24 ? "235900" : end}`;
    } else {
      const nx = new Date(dateISO + "T12:00:00");
      nx.setDate(nx.getDate() + 1);
      when = `DTSTART;VALUE=DATE:${d}\r\nDTEND;VALUE=DATE:${nx.toISOString().slice(0, 10).replace(/-/g, "")}`;
    }
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Between//EN",
      "BEGIN:VEVENT",
      `UID:${Date.now()}@between`,
      `DTSTAMP:${stamp}`,
      when,
      `SUMMARY:${escI(title)}`,
      body ? `DESCRIPTION:${escI(body)}` : null,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escI(title)}`,
      `TRIGGER:${time ? "-PT1H" : "-PT12H"}`,
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    ]
      .filter(Boolean)
      .join("\r\n");
    const filename =
      (title
        .replace(/[^\w\- ]+/g, "")
        .trim()
        .slice(0, 40) || "between-reminder") + ".ics";
    const dl = capReady.downloads;
    if (dl) {
      try {
        await dl.save({ filename, data: new Blob([ics], { type: "text/calendar" }) });
        toast("Calendar file saved. Open it to add the reminder.");
      } catch {
        toast("The calendar file wasn't saved.");
      }
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 1000);
    toast("Calendar file downloaded. Open it to add the reminder.");
  }
  function confirmIt(msg, bodyHtml = "", yesLabel) {
    return new Promise((res) => {
      const d = $("#urgentDlg");
      d.innerHTML = `<div class="dlg" role="alertdialog" aria-labelledby="cfm" aria-describedby="cfmb"><h2 id="cfm">${esc(msg)}</h2><div id="cfmb">${bodyHtml}</div><div class="row" style="margin-top:16px"><button type="button" class="btn danger" data-y>${esc(yesLabel || t("delete"))}</button><button type="button" class="btn quiet" data-n>${esc(t("cancel"))}</button></div></div>`;
      const done = (v) => {
        d.close();
        res(v);
      };
      d.querySelector("[data-y]").onclick = () => done(true);
      d.querySelector("[data-n]").onclick = () => done(false);
      d.oncancel = () => res(false);
      d.showModal();
      d.querySelector("[data-n]").focus();
    });
  }
  /* ---- Shared Computer Mode: end session + inactivity timeout ---- */
  function endSession() {
    try {
      sessionStorage.removeItem(KEY);
    } catch {}
    chat = [];
    sessionRef = null;
    S = blank();
    stopSpeech();
    location.replace("#/ended");
    location.reload(); // also clears everything held in memory (search results, map, AI conversation)
  }
  let idleTimer = null,
    warnTimer = null;
  const IDLE_MS = 15 * 60 * 1000,
    WARN_MS = 60 * 1000;
  function armIdle() {
    clearTimeout(idleTimer);
    clearTimeout(warnTimer);
    if (!isShared()) return;
    idleTimer = setTimeout(() => {
      const d = $("#urgentDlg");
      let left = WARN_MS / 1000;
      d.innerHTML = `<div class="dlg" role="alertdialog" aria-labelledby="idl"><h2 id="idl">Are you still there?</h2><p>Shared Computer Mode will end this session in <strong id="idleLeft">${left}</strong> seconds and clear what you added.</p><div class="row" style="margin-top:12px"><button type="button" class="btn" data-stay>Keep going</button><button type="button" class="btn danger" data-endnow>${esc(t("end_session"))}</button></div></div>`;
      d.showModal();
      const tick = setInterval(() => {
        left--;
        const e2 = $("#idleLeft");
        if (e2) e2.textContent = left;
        if (left <= 0) clearInterval(tick);
      }, 1000);
      d.querySelector("[data-stay]").onclick = () => {
        clearInterval(tick);
        clearTimeout(warnTimer);
        d.close();
        armIdle();
      };
      d.querySelector("[data-endnow]").onclick = () => {
        clearInterval(tick);
        endSession();
      };
      warnTimer = setTimeout(() => {
        clearInterval(tick);
        endSession();
      }, WARN_MS);
    }, IDLE_MS);
  }
  ["pointerdown", "keydown", "scroll", "touchstart"].forEach((ev) =>
    window.addEventListener(
      ev,
      () => {
        if (isShared() && !$("#urgentDlg")?.open) armIdle();
      },
      { passive: true }
    )
  );
  route(/^\/ended$/, (el) => {
    el.innerHTML = `<h1>${esc(t("session_ended"))}</h1>
      <div class="card"><p>What you added in this session was cleared from this browser: preferred name, notes, tasks, saved items, your resume, recently viewed, settings, your Ask Between conversation and the location you searched near.</p>
      <p><strong>Between can't clear everything.</strong> Your browser history, downloaded files and anything you opened on other websites may still be on this computer. To remove those, clear the browser's history or close all private browsing windows. Shared Computer Mode doesn't make you anonymous.</p>
      <p class="small muted">Shared Computer Mode is still on for the next person.</p>
      <div class="row"><a class="btn" href="#/">Start again</a></div></div>`;
  });
  /* ================================================================ Data sources */
  route(/^\/sources$/, async (el) => {
    const d = await sources();
    const shown = d.sources.filter((s) => s.recordsShown != null);
    const other = d.sources.filter((s) => s.recordsShown == null);
    el.innerHTML = `<h1>${esc(t("data_sources"))}</h1>
      <p>Between uses files downloaded from the <a href="https://open.toronto.ca/" target="_blank" rel="noopener">City of Toronto Open Data Portal</a>, under the Open Government Licence – Toronto. Most map places come from these files. Hospitals, community health centres and pharmacies come from Ontario Ministry of Health open data (Open Government Licence – Ontario). Emergency departments, ServiceOntario and Service Canada offices were checked by Between on official websites. Guides and phone lines were written by Between from official government pages, which are listed on each guide, and are <strong>not</strong> open data.</p>
      <div class="notice" style="margin:12px 0"><p>These are snapshots, not live feeds. Files were downloaded on the dates shown. Information may have changed since then.</p></div>
      <h2 class="section">On the map</h2>
      ${shown.map((s) => dsCard(s)).join("")}
      <h2 class="section">Reviewed but not shown as map layers</h2>
      ${other.map((s) => dsCard(s)).join("")}
      <h2 class="section">Other content</h2>
      <div class="card"><p><strong>Guides, services and phone lines</strong>: written in plain language by Between from official City, Ontario and Government of Canada pages, plus some community organizations. Checked ${esc(C.CHECKED)}. Each guide lists its sources.</p>
      <p><strong>Map background</strong>: © OpenStreetMap contributors. <strong>Typeface</strong>: Atkinson Hyperlegible (Braille Institute).</p>
      <p><strong>Ask Between</strong>: the free basic helper matches your words to Between's verified guides and benefit pages. <strong>Help Me Understand</strong> finds dates, amounts, requests and contact details in a document using fixed patterns, on your device. Its term explanations are written from the official pages listed with each term (checked ${esc(HU_CHECKED)}). Neither is official advice.</p></div>`;
  });
  function dsCard(s) {
    return `<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${esc(s.title)}</h3>${s.status ? `<span class="badge warn">${esc(s.status.replace(/-/g, " "))}</span>` : ""}</div>
      <table class="ds" style="margin-top:8px"><tbody>
        <tr><th scope="row">Publisher</th><td>${esc(s.publisher)}</td></tr>
        <tr><th scope="row">Source</th><td>${ext(s.url, s.urlVerified ? s.url.replace(/^https?:\/\//, "") : "Search the Open Data catalogue")}${s.urlVerified ? "" : ' <span class="small muted">(dataset page link not yet confirmed)</span>'}</td></tr>
        ${s.licence ? `<tr><th scope="row">Licence</th><td>${esc(s.licence)}</td></tr>` : ""}
        <tr><th scope="row">Format</th><td>${esc(s.format)}</td></tr>
        <tr><th scope="row">Downloaded</th><td>${esc(s.downloaded)}</td></tr>
        ${s.recordsInFile != null ? `<tr><th scope="row">Records</th><td>${s.recordsInFile} in file${s.recordsShown != null ? ` · ${s.recordsShown} shown on map` : ""}${s.recordsWithoutMapPin ? ` · ${s.recordsWithoutMapPin} services without a location` : ""}${s.recordsUsedForLookup != null ? ` · ${s.recordsUsedForLookup} used for location search` : ""}</td></tr>` : ""}
        ${
          s.exclusions && Object.keys(s.exclusions).length
            ? `<tr><th scope="row">Not shown</th><td>${Object.entries(s.exclusions)
                .map(([k, v]) => `${v} – ${esc(k)}`)
                .join("<br>")}</td></tr>`
            : ""
        }
        <tr><th scope="row">How Between uses it</th><td>${esc(s.use)}</td></tr>
        <tr><th scope="row">Limitations</th><td><ul class="plain">${(s.limitations || []).map((l) => `<li>${esc(l)}</li>`).join("")}</ul></td></tr>
      </tbody></table></div>`;
  }

  /* ================================================================ Boot */
  applySettings();
  shell();
  armIdle();
  window.addEventListener("hashchange", render);
  window.addEventListener(
    "scroll",
    () => {
      scrollMem[location.hash || "#/"] = window.scrollY;
    },
    { passive: true }
  );
  render();
  if ("serviceWorker" in navigator && location.protocol === "https:")
    navigator.serviceWorker.register("sw.js").catch(() => {});
  window.__between = { state: () => S, searchContent, geocode };
})();
