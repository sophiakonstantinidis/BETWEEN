/* ================================================================ Resume builder (added 2026-11-26)
 * Everything stays in this browser (S.resume, saved with the rest of Between's on-device data).
 * Nothing is sent anywhere unless the person presses an "Improve with Ask Between" button and agrees,
 * and then only the text shown in that confirmation is sent. One layout engine draws both the
 * on-screen preview (SVG) and the downloaded PDF, so they always match. */
Object.assign(IC, {
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 12h6M10 16h6"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  wand: '<path d="M4 20 15 9M14 4v3M19 9h-3M17.5 5.5l-2 2M9 4l.6 1.4L11 6l-1.4.6L9 8l-.6-1.4L7 6l1.4-.6z"/>',
  print: '<path d="M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z"/>',
  check: '<path d="M5 12l4 4 10-10"/>'
});
const rbBlank = () => ({
  v: 1,
  updated: "",
  situation: "",
  template: "modern",
  order: "auto",
  contact: { name: "", headline: "", city: "", phone: "", email: "", links: "" },
  summary: "",
  noExperience: false,
  experience: [],
  education: [],
  skills: [],
  languages: [],
  certs: [],
  volunteer: [],
  projects: [],
  job: ""
});
// A resume is only stored once the person enters something; just opening the builder saves nothing.
let rbTemp = null;
const rbData = () => {
  if (!S.resume) return (rbTemp = rbTemp || rbBlank());
  const b = rbBlank();
  for (const k of Object.keys(b)) if (S.resume[k] === undefined) S.resume[k] = b[k];
  return S.resume;
};
const rbHas = () =>
  !!(
    S.resume &&
    (S.resume.contact?.name ||
      S.resume.summary ||
      S.resume.experience?.length ||
      S.resume.education?.length ||
      S.resume.skills?.length)
  );
// Redraw the current step without jumping to the top of the page.
async function rbRefresh(focusSel) {
  const y = window.scrollY;
  const a = document.activeElement;
  const sel = focusSel || (a && a.id ? "#" + CSS.escape(a.id) : null);
  await render();
  window.scrollTo(0, y);
  if (sel) {
    const el = document.querySelector(sel);
    if (el) el.focus({ preventScroll: true });
  }
}
const rid = () => Math.random().toString(36).slice(2, 9);
let rbTimer = null;
function rbSave(now) {
  const d = rbData();
  if (!S.resume) {
    S.resume = d;
    rbTemp = null;
  }
  d.updated = new Date().toISOString();
  clearTimeout(rbTimer);
  const done = () => {
    save();
    const st = $("#rbSaved");
    if (st)
      st.textContent = `${isShared() ? "Saved for this session only (Shared Computer Mode)" : "Saved on this device"} · ${new Date().toLocaleTimeString(htmlLang(), { hour: "numeric", minute: "2-digit" })}`;
  };
  if (now) done();
  else rbTimer = setTimeout(done, 350);
}

const RB_SITUATIONS = [
  {
    id: "first",
    label: "Looking for my first job",
    hint: "No paid work yet? That's fine. Skills, school, volunteering, projects and informal work all count.",
    order: "skills"
  },
  {
    id: "student",
    label: "Student or recent graduate",
    hint: "Lead with your education, projects, placements and part-time work.",
    order: "education"
  },
  {
    id: "newcomer",
    label: "New to Canada",
    hint: "Your work and education outside Canada count. Add the city and country for each, and list your languages.",
    order: "experience"
  },
  {
    id: "returning",
    label: "Returning to work after time away",
    hint: "You can show time away honestly in one line. You don't have to share personal or health details.",
    order: "skills"
  },
  {
    id: "changing",
    label: "Changing careers",
    hint: "Highlight transferable skills first, then the experience that best supports your new direction.",
    order: "skills"
  },
  {
    id: "independent",
    label: "Freelance, self-employed, informal or volunteer work",
    hint: "Gig work, your own business, family business, caregiving and volunteering are real experience. Describe them like any job.",
    order: "experience"
  },
  {
    id: "experienced",
    label: "Experienced and looking for my next role",
    hint: "Lead with your most recent and relevant experience, and show results.",
    order: "experience"
  }
];
const RB_TEMPLATES = [
  { id: "modern", name: "Modern", desc: "Clean sans-serif with a teal accent" },
  { id: "classic", name: "Classic", desc: "Traditional serif, centred heading" },
  { id: "compact", name: "Compact", desc: "Tighter spacing to fit more on one page" },
  { id: "clean", name: "Clean", desc: "Black and white with quiet grey headings" }
];
const RB_ORDERS = {
  experience: ["summary", "experience", "skills", "education", "certs", "volunteer", "projects"],
  skills: ["summary", "skills", "experience", "volunteer", "projects", "education", "certs"],
  education: ["summary", "education", "skills", "projects", "experience", "volunteer", "certs"]
};
const RB_ORDER_LABEL = {
  auto: "Recommended for me",
  experience: "Experience first",
  skills: "Skills first",
  education: "Education first"
};
const rbOrder = (d) =>
  RB_ORDERS[d.order !== "auto" ? d.order : RB_SITUATIONS.find((s) => s.id === d.situation)?.order || "experience"];
const RB_KINDS = {
  job: "Paid job",
  self: "Self-employed or freelance",
  informal: "Informal or family work",
  placement: "Internship, co-op or placement",
  gap: "Time away from work"
};
const RB_STEPS = [
  ["start", "Get started"],
  ["contact", "Contact"],
  ["summary", "Summary"],
  ["experience", "Work experience"],
  ["education", "Education"],
  ["skills", "Skills"],
  ["certs", "Certifications"],
  ["volunteer", "Volunteer and projects"],
  ["tailor", "Tailor to a job"],
  ["preview", "Preview and download"]
];
const RB_SECTION_TITLE = {
  summary: "Summary",
  experience: "Experience",
  skills: "Skills",
  education: "Education",
  certs: "Certifications",
  volunteer: "Volunteer experience",
  projects: "Projects"
};

/* ---------------- On-device writing help: plain notes -> resume bullet points */
const RB_VERBS = [
  // [phrases people type, past tense, present tense]
  [["helped with", "help with", "helping with", "assisted with", "assist with"], "Assisted with", "Assist with"],
  [["helped", "help", "helping", "assisted", "assist"], "Helped", "Help"],
  [
    [
      "took care of",
      "take care of",
      "taking care of",
      "looked after",
      "look after",
      "looking after",
      "cared for",
      "care for"
    ],
    "Cared for",
    "Care for"
  ],
  [
    ["talked to", "talk to", "talking to", "spoke with", "speak with", "spoke to"],
    "Communicated with",
    "Communicate with"
  ],
  [["worked with", "work with", "working with"], "Collaborated with", "Collaborate with"],
  [
    ["managed", "manage", "managing", "ran", "run", "running", "supervised", "supervise", "supervising"],
    "Managed",
    "Manage"
  ],
  [["kept track of", "keep track of", "keeping track of", "tracked", "track"], "Tracked", "Track"],
  [["set up", "setting up"], "Set up", "Set up"],
  [["made", "make", "making", "created", "create", "creating"], "Created", "Create"],
  [["did", "do", "doing"], "Completed", "Complete"],
  [["fixed", "fix", "fixing", "repaired", "repair"], "Repaired", "Repair"],
  [["solved", "solve", "solving", "resolved", "resolve"], "Resolved", "Resolve"],
  [["served", "serve", "serving"], "Served", "Serve"],
  [["sold", "sell", "selling"], "Sold", "Sell"],
  [["answered", "answer", "answering"], "Answered", "Answer"],
  [["handled", "handle", "handling"], "Handled", "Handle"],
  [["taught", "teach", "teaching"], "Taught", "Teach"],
  [["trained", "train", "training"], "Trained", "Train"],
  [["organized", "organised", "organize", "organise", "organizing", "organising"], "Organized", "Organize"],
  [["led", "lead", "leading"], "Led", "Lead"],
  [["used", "use", "using"], "Used", "Use"],
  [["drove", "drive", "driving"], "Drove", "Drive"],
  [["delivered", "deliver", "delivering"], "Delivered", "Deliver"],
  [["cooked", "cook", "cooking", "prepared", "prepare", "preparing"], "Prepared", "Prepare"],
  [["cleaned", "clean", "cleaning"], "Cleaned and maintained", "Clean and maintain"],
  [["greeted", "greet", "greeting", "welcomed", "welcome", "welcoming"], "Welcomed", "Welcome"],
  [["built", "build", "building"], "Built", "Build"],
  [["wrote", "write", "writing"], "Wrote", "Write"],
  [["planned", "plan", "planning"], "Planned", "Plan"],
  [["scheduled", "schedule", "scheduling", "booked", "book", "booking"], "Scheduled", "Schedule"],
  [["supported", "support", "supporting"], "Supported", "Support"],
  [["packed", "pack", "packing"], "Packed", "Pack"],
  [["sorted", "sort", "sorting"], "Sorted", "Sort"],
  [["stocked", "stock", "stocking", "restocked", "restock"], "Stocked", "Stock"],
  [["ordered", "order", "ordering"], "Ordered", "Order"],
  [["processed", "process", "processing"], "Processed", "Process"],
  [["checked", "check", "checking", "inspected", "inspect"], "Checked", "Check"],
  [["counted", "count", "counting"], "Counted", "Count"],
  [["designed", "design", "designing"], "Designed", "Design"],
  [["coordinated", "coordinate", "coordinating"], "Coordinated", "Coordinate"],
  [["improved", "improve", "improving"], "Improved", "Improve"],
  [["reduced", "reduce", "reducing"], "Reduced", "Reduce"],
  [["increased", "increase", "increasing"], "Increased", "Increase"],
  [["opened", "open", "opening"], "Opened", "Open"],
  [["closed", "close", "closing"], "Closed", "Close"],
  [["translated", "translate", "translating", "interpreted", "interpret"], "Translated", "Translate"],
  [["mentored", "mentor", "mentoring", "coached", "coach", "coaching"], "Mentored", "Mentor"],
  [["recorded", "record", "recording", "entered", "enter", "entering"], "Recorded", "Record"],
  [["installed", "install", "installing"], "Installed", "Install"],
  [
    ["moved", "move", "moving", "lifted", "lift", "lifting", "loaded", "load", "loading"],
    "Moved and loaded",
    "Move and load"
  ],
  [["went to", "visited", "visit"], "Visited", "Visit"],
  [["got", "get", "getting", "received", "receive"], "Received", "Receive"]
];
const RB_LEAD =
  /^(?:i\s+(?:also\s+)?(?:was\s+|am\s+|would\s+|used to\s+|have\s+|had\s+)?|my\s+(?:job|role|work|duties)\s+(?:was|were|is|included?)\s+(?:to\s+)?|duties\s+included?\s+|responsibilities\s+included?\s+|tasks\s+included?\s+|we\s+|also\s+|and\s+|then\s+)/i;
const RB_SWAPS = [
  [/\ba lot of\b|\blots of\b/gi, "many"],
  [/\bstuff\b/gi, "tasks"],
  [/\bevery ?day\b/gi, "daily"],
  [/\bkids\b/gi, "children"],
  [/\bboss\b/gi, "manager"],
  [/\bthe cash\b|\bthe till\b/gi, "the cash register"],
  [/\bphones\b/gi, "phone calls"],
  [/\bcustomer'?s\b/gi, "customers"],
  [/\bmy\s+/gi, ""],
  [/\s+\bi\b\s+/g, " "]
];
function rbBullets(notes, current) {
  const parts = String(notes || "")
    .replace(/\r/g, "")
    .split(/\n+|;\s*|(?<=[a-z0-9)])\.\s+|^\s*[-*•]\s*/m)
    .flatMap((x) => x.split(/\n\s*[-*•]\s*/))
    .map((x) => x.replace(/^\s*[-*•\d.)]+\s*/, "").trim())
    .filter((x) => x.length > 2);
  return parts
    .map((raw) => {
      let s = raw.replace(/\.+$/, "").replace(/\s+/g, " ");
      for (let i = 0; i < 3; i++) s = s.replace(RB_LEAD, "");
      for (const [re, to] of RB_SWAPS) s = s.replace(re, to);
      // "responsible for handling X" -> "Handled X"; "in charge of the stockroom" -> "Managed the stockroom"
      let resp = false;
      s = s.replace(/^(?:was\s+|am\s+)?(?:responsible for|in charge of)\s+/i, () => {
        resp = true;
        return "";
      });
      const low = s.toLowerCase();
      let out = null;
      for (const [forms, past, pres] of RB_VERBS) {
        const f = forms.find((x) => low === x || low.startsWith(x + " "));
        if (f) {
          out = (current ? pres : past) + s.slice(f.length);
          break;
        }
      }
      if (!out && resp) out = /^[a-z]+ing\b/i.test(s) ? "Responsible for " + s : (current ? "Manage " : "Managed ") + s;
      out = (out || s).trim().replace(/\s+/g, " ");
      if (out !== s)
        out = out.replace(/(,\s+|\s+and\s+)([a-z]+ing)\b/g, (m0, sep, g) => {
          const v = RB_VERBS.find(([forms]) => forms.includes(g));
          return v ? sep + (current ? v[2] : v[1]).split(" ")[0].toLowerCase() : m0;
        });
      out = out.replace(/\bwith with\b/gi, "with").replace(/\bfor for\b/gi, "for");
      return out.charAt(0).toUpperCase() + out.slice(1);
    })
    .filter((x, i, a) => x && a.indexOf(x) === i);
}
const RB_STRENGTHS = [
  "Customer service",
  "Communication",
  "Teamwork",
  "Reliability",
  "Problem solving",
  "Time management",
  "Attention to detail",
  "Leadership",
  "Adaptability",
  "Organization",
  "Learning quickly",
  "Working under pressure",
  "Multilingual communication",
  "Caring for others",
  "Technical skills"
];
const RB_YEARS = {
  "": "",
  none: "",
  lt1: "less than a year of",
  y1: "1 to 2 years of",
  y3: "3 to 5 years of",
  y6: "6 to 10 years of",
  y10: "more than 10 years of"
};
function rbSummaryDraft(o, sit) {
  const role = (o.role || "").trim();
  const yrs = RB_YEARS[o.years] || "";
  const bg = (o.bg || "").trim();
  const st = (o.strengths || []).map((x) => x.toLowerCase());
  const list = st.length > 1 ? `${st.slice(0, -1).join(", ")} and ${st[st.length - 1]}` : st[0] || "";
  const a = /^[aeiou]/i.test(role) ? "an" : "a";
  const withExp = yrs
    ? ` with ${yrs} experience${bg ? ` ${/^(in|at|as|from|with)\b/i.test(bg) ? bg : "in " + bg}` : ""}`
    : bg
      ? ` with experience ${/^(in|at|as|from|with)\b/i.test(bg) ? bg : "in " + bg}`
      : "";
  const strengths = list ? ` Strengths include ${list}.` : "";
  const R = role || "team member";
  switch (sit) {
    case "first":
      return `Motivated and dependable ${role ? `candidate for ${a} ${role} role` : "job seeker"}.${strengths} Eager to learn quickly and contribute to a team.`;
    case "student":
      return `${bg ? `${bg.charAt(0).toUpperCase() + bg.slice(1)} student or recent graduate` : "Student and recent graduate"} looking for ${role ? `${a} ${role} position` : "an entry-level position"}.${strengths} Ready to apply what I've learned and keep building skills on the job.`;
    case "newcomer":
      return `${R.charAt(0).toUpperCase() + R.slice(1)}${withExp}. Now based in Toronto.${strengths} Ready to bring international experience to a Canadian workplace.`;
    case "returning":
      return `${R.charAt(0).toUpperCase() + R.slice(1)}${withExp}, returning to the workforce.${strengths} Refreshed, focused and ready to contribute.`;
    case "changing":
      return `Professional moving into ${role ? `${a} ${role} role` : "a new field"}${bg ? `, bringing transferable experience ${/^(in|at|as|from|with)\b/i.test(bg) ? bg : "from " + bg}` : ""}.${strengths} Quick to learn and motivated to grow in a new direction.`;
    case "independent":
      return `Self-directed ${R}${withExp || " with freelance and independent experience"}.${strengths} Comfortable managing my own time, clients and results.`;
    default:
      return `${R.charAt(0).toUpperCase() + R.slice(1)}${withExp}.${strengths} Known for dependable, high-quality work.`;
  }
}
const RB_SUMMARY_EX = {
  first:
    "Motivated and dependable job seeker with strengths in customer service and teamwork. Eager to learn quickly and contribute to a team.",
  student:
    "Business administration student with strengths in organization and communication. Looking for a part-time office assistant position.",
  newcomer:
    "Accountant with 6 to 10 years of experience in Manila, Philippines. Now based in Toronto. Strengths include financial reporting and Excel.",
  returning:
    "Administrative assistant with 3 to 5 years of experience, returning to the workforce after caring for family. Organized and reliable.",
  changing:
    "Retail supervisor moving into an office coordinator role, bringing scheduling, training and customer service skills.",
  independent:
    "Self-employed house cleaner with 3 to 5 years of experience managing my own clients, schedule and supplies.",
  experienced: "Warehouse lead with more than 10 years of experience. Trained 20+ staff and improved order accuracy."
};
const RB_EXP_EX = {
  job: "I served customers at the counter, handled the cash, and trained new staff on the till",
  self: "I ran my own cleaning business. I found clients, booked appointments and kept track of payments",
  informal: "I helped in my family's shop every weekend, sorted stock and talked to customers",
  placement: "I did a 3-month co-op at a clinic, entered patient information and answered phones",
  gap: "Cared for a family member full time; managed appointments and the household budget"
};
const RB_SKILL_SUGGEST = {
  Transferable: [
    "Customer service",
    "Communication",
    "Teamwork",
    "Problem solving",
    "Time management",
    "Attention to detail",
    "Leadership",
    "Adaptability",
    "Organization"
  ],
  Digital: [
    "Microsoft Word",
    "Microsoft Excel",
    "Google Workspace",
    "Email and calendars",
    "Data entry",
    "Social media",
    "Point-of-sale (POS) systems",
    "Video calls (Zoom, Teams)"
  ],
  "Hands-on": [
    "Cash handling",
    "Inventory",
    "Food safety",
    "Cleaning and sanitation",
    "Safe lifting",
    "Driving",
    "Basic repairs",
    "Childcare",
    "Caring for seniors"
  ]
};
const RB_CERT_SUGGEST = [
  "First Aid and CPR",
  "WHMIS",
  "Smart Serve",
  "Food Handler Certificate",
  "Forklift operator",
  "Security guard licence",
  "G driver's licence"
];
const RB_VOCAB = [
  ...new Set([
    ...Object.values(RB_SKILL_SUGGEST).flat(),
    "Excel",
    "Word",
    "Outlook",
    "PowerPoint",
    "SQL",
    "Python",
    "JavaScript",
    "QuickBooks",
    "Salesforce",
    "SAP",
    "Customer service",
    "Sales",
    "Cash handling",
    "Scheduling",
    "Bookkeeping",
    "Accounting",
    "Payroll",
    "Data analysis",
    "Reporting",
    "Project management",
    "Budgeting",
    "Inventory",
    "Shipping and receiving",
    "Forklift",
    "WHMIS",
    "First aid",
    "CPR",
    "Smart Serve",
    "Food safety",
    "Food handler",
    "Cleaning",
    "Sanitation",
    "Childcare",
    "Early childhood education",
    "Personal support",
    "Elder care",
    "Bilingual",
    "French",
    "Spanish",
    "Mandarin",
    "Cantonese",
    "Punjabi",
    "Tamil",
    "Tagalog",
    "Arabic",
    "Teamwork",
    "Communication",
    "Leadership",
    "Problem solving",
    "Time management",
    "Attention to detail",
    "Multitasking",
    "Organization",
    "Reliability",
    "Flexibility",
    "Adaptability",
    "Training",
    "Mentoring",
    "Social media",
    "Marketing",
    "Writing",
    "Editing",
    "Research",
    "Driving",
    "G licence",
    "Driver's licence",
    "Customer experience",
    "Point of sale",
    "POS",
    "Data entry",
    "Filing",
    "Reception",
    "Phone etiquette",
    "Typing",
    "Microsoft Office",
    "Google Workspace",
    "Canva",
    "Adobe",
    "Photoshop",
    "Construction",
    "Safety",
    "Health and safety",
    "Quality control",
    "Merchandising",
    "Retail",
    "Hospitality",
    "Cooking",
    "Baking",
    "Barista",
    "Serving",
    "Warehouse",
    "Logistics",
    "Dispatch",
    "Customer support",
    "Help desk",
    "Troubleshooting",
    "Networking",
    "Cybersecurity",
    "Nursing",
    "Patient care",
    "Medical terminology",
    "Administrative support",
    "Office administration",
    "Bookings",
    "Event planning",
    "Fundraising",
    "Volunteer coordination",
    "Tutoring",
    "Teaching",
    "Lesson planning",
    "Interpretation",
    "Translation"
  ])
];
function rbKeywords(job, d) {
  const jl = " " + job.toLowerCase().replace(/[^a-z0-9+#.' -]+/g, " ") + " ";
  const mine = rbPlainText(d).toLowerCase();
  const found = RB_VOCAB.filter((k) => {
    const kk = k.toLowerCase();
    return jl.includes(" " + kk + " ") || jl.includes(" " + kk + "s ") || jl.includes(" " + kk + ",");
  });
  const uniq = found.filter(
    (k, i) => !found.some((o, j) => j !== i && o.length > k.length && o.toLowerCase().includes(k.toLowerCase()))
  );
  const has = uniq.filter((k) => mine.includes(k.toLowerCase()));
  const missing = uniq.filter((k) => !mine.includes(k.toLowerCase()));
  const reqs = job
    .split(/\n+/)
    .map((l) => l.replace(/^\s*[-*•·]\s*/, "").trim())
    .filter(
      (l) =>
        l.length > 15 &&
        l.length < 220 &&
        /\b(experience|ability|able to|knowledge|skills?|must|required|asset|proficien|familiar|certificat|licen[cs]e|degree|diploma)\b/i.test(
          l
        )
    )
    .slice(0, 10);
  return { has, missing, reqs };
}
function rbPlainText(d) {
  const e = (xs) =>
    (xs || [])
      .map((x) =>
        [x.title, x.org, x.location, x.bullets, x.credential, x.field, x.school, x.notes, x.name, x.issuer]
          .filter(Boolean)
          .join(" ")
      )
      .join(" ");
  return [
    d.contact.headline,
    d.summary,
    e(d.experience),
    e(d.education),
    (d.skills || []).join(" "),
    (d.languages || []).join(" "),
    e(d.certs),
    e(d.volunteer),
    e(d.projects)
  ].join(" ");
}

/* ---------------- Optional AI help, only with consent */
async function rbAI(what, prompt, shownText) {
  const ok = await confirmIt(
    "Send this to Ask Between?",
    `<p>To ${esc(what)}, Between will send <strong>only the text below</strong> to Ask Between (powered by Claude, made by Anthropic). Between doesn't save it. Nothing else from your resume is sent.</p>
      <div class="code-box" style="max-height:180px;overflow:auto;white-space:pre-wrap;margin-top:8px">${esc(shownText)}</div>
      <p class="small muted" style="margin-top:8px">Remove anything you don't want to share before sending, such as names, phone numbers or addresses. Always check the result: AI can make mistakes.</p>`,
    "Send to Ask Between"
  );
  if (!ok) return null;
  toast("Asking Ask Between…");
  const ask = `${prompt}\n\nRules: Write for a Canadian resume in plain, professional English. Use only facts in the text. Never invent employers, dates, numbers, credentials or results; where a number would help, write [add number]. Reply with the result only, no introduction.\n\nTEXT:\n${shownText}`;
  try {
    if (window.claude) {
      const sample = capReady.sample !== undefined ? capReady.sample : await useCap("sample");
      if (sample) {
        const r = await sample([{ role: "user", content: ask }], { cache: false });
        if (r && r.text) return r.text.trim();
      }
    }
    const r = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: "resume", messages: [{ role: "user", content: ask }] })
    });
    if (r.ok) {
      const j = await r.json();
      if (j.reply) return j.reply.trim();
    }
    toast(
      r.status === 429
        ? "Ask Between is busy. Try again in a minute, or use the built-in helper."
        : "Ask Between isn't connected here. The built-in helper works without it."
    );
  } catch (e) {
    toast(
      e && e.code === "not_granted"
        ? "Ask Between wasn't allowed. The built-in helper still works."
        : "Ask Between isn't available right now. The built-in helper still works."
    );
  }
  return null;
}

/* ---------------- Builder UI */
const fld = (id, label, val, o = {}) =>
  `<div class="field${o.cls ? " " + o.cls : ""}"><label for="${id}">${esc(label)}${o.opt ? ` <span class="muted small">(optional)</span>` : ""}</label>${o.help ? `<p class="small muted rb-help" id="${id}-h">${esc(o.help)}</p>` : ""}${o.area ? `<textarea id="${id}" data-k="${o.k || ""}" ${o.help ? `aria-describedby="${id}-h"` : ""} rows="${o.rows || 4}" placeholder="${esc(o.ph || "")}">${esc(val || "")}</textarea>` : `<input id="${id}" data-k="${o.k || ""}" type="${o.type || "text"}" value="${esc(val || "")}" placeholder="${esc(o.ph || "")}" ${o.ac ? `autocomplete="${o.ac}"` : ""} ${o.help ? `aria-describedby="${id}-h"` : ""}>`}</div>`;
const rbTip = (html) => `<div class="notice rb-tip" role="note"><p class="small">${html}</p></div>`;
const RB_PRIVACY =
  () => `<details class="card rb-privacy" ${rbHas() ? "" : "open"}><summary><strong>How your resume information is stored</strong></summary>
    <ul class="plain small" style="margin-top:8px">
      <li><strong>Where it's kept:</strong> only in this browser on this device${isShared() ? ". Shared Computer Mode is on, so it's cleared when you end the session or close the browser" : ", so you can come back and keep editing"}.</li>
      <li><strong>Does it leave your device?</strong> No. Between doesn't send your resume anywhere or keep a copy. The only exception is an "Improve with Ask Between" button: if you press one and agree, only the text shown to you is sent, so the AI can rewrite it.</li>
      <li><strong>Progress Codes</strong> don't include your resume.</li>
      <li><strong>To delete it:</strong> use "Delete my resume" below, or Profile › Delete everything.</li>
      <li><strong>On a shared or public computer:</strong> turn on Shared Computer Mode in Profile first, and delete your resume after you download it.</li>
    </ul></details>`;

route(/^\/resume$/, (el, m, params) => {
  const d = rbData();
  let step = RB_STEPS.some(([s]) => s === params.get("step"))
    ? params.get("step")
    : rbHas()
      ? params.get("step") || "start"
      : "start";
  const si = RB_STEPS.findIndex(([s]) => s === step);
  const done = {
    start: !!d.situation,
    contact: !!(d.contact.name && (d.contact.email || d.contact.phone)),
    summary: !!d.summary,
    experience: d.noExperience || d.experience.length > 0,
    education: d.education.length > 0,
    skills: d.skills.length > 0,
    certs: d.certs.length > 0,
    volunteer: d.volunteer.length + d.projects.length > 0,
    tailor: !!d.job,
    preview: false
  };
  const sit = RB_SITUATIONS.find((s) => s.id === d.situation);
  el.innerHTML = `<nav class="crumbs" aria-label="Breadcrumb"><a href="#/resources">${esc(t("resources_title"))}</a> / <span>${esc(t("featured_h"))}</span></nav>
      <h1>${esc(t("rb_card_title"))}</h1>
      <p class="muted" style="max-width:62ch">A step-by-step resume builder. Skip any section that doesn't fit you; nothing here is required except your name. ${S.settings.lang !== "en" ? '<span lang="en">The builder is in English, the language most Toronto employers use for resumes.</span>' : ""}</p>
      <ol class="rb-steps" aria-label="Resume steps">${RB_STEPS.map(([id, label], i) => `<li><a href="#/resume?step=${id}" ${id === step ? 'aria-current="step"' : ""} class="${done[id] ? "done" : ""}"><span class="rb-n" aria-hidden="true">${done[id] && id !== step ? icon("check", 14) : i + 1}</span>${esc(label)}${done[id] ? '<span class="sr"> (has content)</span>' : ""}</a></li>`).join("")}</ol>
      <p class="small muted" id="rbSaved" aria-live="polite">${d.updated ? `${isShared() ? "Saved for this session only" : "Saved on this device"} · last edited ${esc(new Date(d.updated).toLocaleString(htmlLang(), { dateStyle: "medium", timeStyle: "short" }))}` : "Your work saves automatically on this device as you type."}</p>
      <div id="rbBody"></div>
      <div class="row rb-nav">${si > 0 ? `<a class="btn quiet rb-back" href="#/resume?step=${RB_STEPS[si - 1][0]}">${esc(t("back"))}</a>` : ""}${si < RB_STEPS.length - 1 ? `<a class="btn" href="#/resume?step=${RB_STEPS[si + 1][0]}" id="rbNext">${esc(t("next"))}: ${esc(RB_STEPS[si + 1][1])}</a>` : ""}</div>`;
  const body = $("#rbBody");
  const cur = $(".rb-steps [aria-current]", el),
    bar = $(".rb-steps", el);
  if (cur && bar) bar.scrollLeft = Math.max(0, cur.parentElement.offsetLeft - (bar.clientWidth - cur.offsetWidth) / 2);
  const bindSimple = (root) =>
    $$("[data-k]", root).forEach((inp) => {
      if (!inp.dataset.k) return;
      inp.addEventListener("input", () => {
        const path = inp.dataset.k.split(".");
        let o = d;
        while (path.length > 1) o = o[path.shift()];
        o[path[0]] = inp.value;
        rbSave();
      });
    });

  if (step === "start") {
    body.innerHTML = `${RB_PRIVACY()}
        <section class="card" aria-labelledby="sitH"><h2 id="sitH">Which of these describes you best?</h2>
          <p class="small muted">This changes the tips, examples and the recommended section order. You can change it any time.</p>
          <div class="rb-sit" role="radiogroup" aria-labelledby="sitH">${RB_SITUATIONS.map((s) => `<label class="rb-opt"><input type="radio" name="sit" value="${s.id}" ${d.situation === s.id ? "checked" : ""}><span><strong>${esc(s.label)}</strong><span class="small muted">${esc(s.hint)}</span></span></label>`).join("")}</div>
        </section>
        ${rbHas() ? `<div class="row" style="margin-top:12px"><a class="btn" href="#/resume?step=preview">${icon("doc", 18)} See my resume</a><button type="button" class="btn ghost danger-text" id="rbDel">${icon("trash", 18)} Delete my resume</button></div>` : ""}`;
    $$("[name=sit]", body).forEach(
      (r) =>
        (r.onchange = () => {
          d.situation = r.value;
          rbSave(true);
        })
    );
  }

  if (step === "contact") {
    body.innerHTML = `<section class="card"><h2>Contact information</h2>
        <div class="rb-grid2">${fld("cName", "Full name", d.contact.name, { k: "contact.name", ac: "name" })}${fld("cHead", "Job title or headline", d.contact.headline, { k: "contact.headline", opt: 1, ph: "e.g., Customer Service Representative" })}
        ${fld("cCity", "City and province", d.contact.city, { k: "contact.city", opt: 1, ph: "e.g., Toronto, ON", ac: "address-level2" })}${fld("cPhone", "Phone", d.contact.phone, { k: "contact.phone", type: "tel", opt: 1, ac: "tel" })}
        ${fld("cEmail", "Email", d.contact.email, { k: "contact.email", type: "email", opt: 1, ac: "email" })}${fld("cLinks", "LinkedIn or portfolio link", d.contact.links, { k: "contact.links", opt: 1, ph: "e.g., linkedin.com/in/yourname" })}</div>
        ${rbTip("In Canada, resumes usually <strong>don't</strong> include a photo, date of birth, age, marital status, religion or your Social Insurance Number (SIN). Your city and province are enough; you don't need your street address.")}
        ${rbTip("Use an email address with your name in it if you can. Free email accounts work fine.")}</section>`;
    bindSimple(body);
  }

  if (step === "summary") {
    const ex = RB_SUMMARY_EX[d.situation] || RB_SUMMARY_EX.experienced;
    body.innerHTML = `<section class="card"><h2>Professional summary</h2>
        <p class="small muted">Two or three sentences at the top of your resume: who you are, your strengths and what you're looking for.</p>
        ${fld("sum", "Your summary", d.summary, { k: "summary", area: 1, rows: 4, opt: 1, ph: ex })}
        <p class="small muted"><strong>Example:</strong> ${esc(ex)}</p>
        <details class="rb-helper" ${d.summary ? "" : "open"}><summary><strong>${icon("wand", 16)} Help me write it</strong></summary>
          <div class="rb-grid2" style="margin-top:8px">
            ${fld("hsRole", "What kind of job do you want?", "", { ph: "e.g., cashier, office assistant, nurse" })}
            <div class="field"><label for="hsYears">How much experience do you have?</label><select id="hsYears"><option value="">Choose</option><option value="none">None yet</option><option value="lt1">Less than a year</option><option value="y1">1 to 2 years</option><option value="y3">3 to 5 years</option><option value="y6">6 to 10 years</option><option value="y10">More than 10 years</option></select></div>
            ${fld("hsBg", "Where or in what field?", "", { opt: 1, ph: sit?.id === "newcomer" ? "e.g., in hospitality in Manila, Philippines" : sit?.id === "student" ? "e.g., Business administration" : "e.g., in retail" })}
          </div>
          <fieldset class="rb-chips"><legend class="small"><strong>Pick up to 3 strengths</strong></legend>${RB_STRENGTHS.map((x, i) => `<label class="chip"><input type="checkbox" value="${esc(x)}" class="hsS" id="hs${i}"> ${esc(x)}</label>`).join("")}</fieldset>
          <div class="row" style="margin-top:10px"><button type="button" class="btn sm" id="hsGo">${icon("wand", 16)} Write a draft</button></div>
          <div id="hsOut"></div>
        </details>
        <div class="row rb-ai" style="margin-top:12px"><button type="button" class="btn ghost sm" id="sumAI">${icon("wand", 16)} Improve with Ask Between</button><span class="small muted">Optional. Asks before sending anything.</span></div>
      </section>`;
    bindSimple(body);
    $$(".hsS", body).forEach(
      (c) =>
        (c.onchange = () => {
          const on = $$(".hsS:checked", body);
          if (on.length > 3) {
            c.checked = false;
            toast("Pick up to 3");
          }
        })
    );
    $("#hsGo").onclick = () => {
      const draft = rbSummaryDraft(
        {
          role: $("#hsRole").value,
          years: $("#hsYears").value,
          bg: $("#hsBg").value,
          strengths: $$(".hsS:checked", body).map((c) => c.value)
        },
        d.situation
      );
      $("#hsOut").innerHTML =
        `<div class="rb-suggest"><p class="small"><strong>Draft</strong> (edit it to sound like you):</p><p id="hsDraft">${esc(draft)}</p><div class="row"><button type="button" class="btn sm" id="hsUse">Use this draft</button></div></div>`;
      $("#hsUse").onclick = () => {
        $("#sum").value = draft;
        d.summary = draft;
        rbSave(true);
        $("#sum").focus();
      };
    };
    $("#sumAI").onclick = async () => {
      const txt = $("#sum").value.trim();
      if (!txt) {
        toast("Write a few words first, or use the built-in helper.");
        return;
      }
      const r = await rbAI(
        "improve your summary",
        "Rewrite this resume summary to be clear and professional, in 2 to 3 sentences.",
        txt
      );
      if (r) {
        $("#hsOut").innerHTML =
          `<div class="rb-suggest"><p class="small"><strong>Ask Between suggestion</strong> (check it before using):</p><p>${esc(r)}</p><div class="row"><button type="button" class="btn sm" id="aiUse">Use this</button></div></div>`;
        $("details.rb-helper", body).open = true;
        $("#aiUse").onclick = () => {
          $("#sum").value = r;
          d.summary = r;
          rbSave(true);
        };
      }
    };
  }

  // Shared editor for experience, volunteer and project entries
  function entryList(listKey, opts) {
    const list = d[listKey];
    const kindSel = (e) =>
      opts.kinds
        ? `<div class="field"><label for="${listKey}-k-${e.id}">Type</label><select id="${listKey}-k-${e.id}" data-f="kind">${Object.entries(
            RB_KINDS
          )
            .map(([k, v]) => `<option value="${k}" ${e.kind === k ? "selected" : ""}>${esc(v)}</option>`)
            .join("")}</select></div>`
        : "";
    return `<div class="rb-entries" data-list="${listKey}">${list
      .map(
        (e, i) => `<article class="rb-entry" data-id="${e.id}" aria-labelledby="${listKey}-t-${e.id}">
          <div class="rb-entry-head"><h3 id="${listKey}-t-${e.id}">${esc(e.title || opts.untitled)}${e.org ? ` <span class="muted">· ${esc(e.org)}</span>` : ""}</h3>
            <span class="row" style="gap:4px"><button type="button" class="icon-btn sm" data-mv="-1" ${i === 0 ? "disabled" : ""} aria-label="Move up">${icon("up", 18)}</button><button type="button" class="icon-btn sm" data-mv="1" ${i === list.length - 1 ? "disabled" : ""} aria-label="Move down">${icon("down", 18)}</button><button type="button" class="icon-btn sm" data-rm aria-label="Remove ${esc(e.title || opts.untitled)}">${icon("trash", 18)}</button></span></div>
          <div class="rb-grid2">${kindSel(e)}
            ${fld(`${listKey}-ti-${e.id}`, e.kind === "gap" ? "What you were doing" : opts.titleLabel, e.title, { ph: e.kind === "gap" ? "e.g., Family caregiving, Parental leave, Full-time studies, Moving to Canada" : opts.titlePh })}
            ${e.kind === "gap" ? "" : fld(`${listKey}-or-${e.id}`, e.kind === "self" ? 'Business name (or "Self-employed")' : opts.orgLabel, e.org, { opt: 1, ph: e.kind === "self" ? "e.g., Self-employed" : opts.orgPh })}
            ${e.kind === "gap" ? "" : fld(`${listKey}-lo-${e.id}`, "City and country", e.location, { opt: 1, ph: "e.g., Toronto, ON or Lagos, Nigeria" })}
            ${fld(`${listKey}-st-${e.id}`, "Start", e.start, { opt: 1, ph: "e.g., Mar 2021" })}
            <div class="field"><label for="${listKey}-en-${e.id}">End <span class="muted small">(optional)</span></label><input id="${listKey}-en-${e.id}" value="${esc(e.end || "")}" placeholder="e.g., Jun 2023" ${e.current ? "disabled" : ""}><label class="small row" style="gap:6px;margin-top:4px"><input type="checkbox" data-cur ${e.current ? "checked" : ""}> ${opts.currentLabel}</label></div>
          </div>
          ${fld(`${listKey}-bu-${e.id}`, e.kind === "gap" ? "Anything you'd like to add (one point per line)" : "What you did and achieved (one point per line)", e.bullets, { area: 1, rows: 4, opt: e.kind === "gap" ? 1 : 0, ph: e.kind === "gap" ? "Optional. Leave this empty if you prefer." : "Start each line with an action, like Served, Trained, Organized" })}
          ${e.kind === "gap" ? rbTip("Showing time away in one line is honest and common. You don't have to share personal or health details.") : ""}
          <details class="rb-helper"><summary><strong>${icon("wand", 16)} Not sure what to write? Describe it in your own words</strong></summary>
            <p class="small muted" style="margin-top:6px">Think about: What did you do on a normal day? Who did you help? What tools or equipment did you use? Did you train anyone, save time or money, or get good feedback? Numbers help, like how many customers a day.</p>
            <div class="field"><label for="${listKey}-no-${e.id}">Your notes</label><textarea id="${listKey}-no-${e.id}" rows="3" placeholder="e.g., ${esc(RB_EXP_EX[e.kind || "job"] || RB_EXP_EX.job)}"></textarea></div>
            <div class="row"><button type="button" class="btn sm" data-bul>${icon("wand", 16)} Turn into bullet points</button><button type="button" class="btn ghost sm rb-ai" data-ai>Improve with Ask Between</button></div>
            <div class="rb-out"></div>
          </details>
        </article>`
      )
      .join("")}</div>
        <button type="button" class="btn quiet" data-add="${listKey}">${icon("plus", 18)} ${esc(opts.addLabel)}</button>`;
  }
  function bindEntries(root, listKey, opts) {
    const list = d[listKey];
    $$(`[data-list=${listKey}] .rb-entry`, root).forEach((art) => {
      const e = list.find((x) => x.id === art.dataset.id);
      const map = { ti: "title", or: "org", lo: "location", st: "start", en: "end", bu: "bullets" };
      for (const [pre, key] of Object.entries(map)) {
        const inp = $(`#${listKey}-${pre}-${e.id}`, art);
        if (inp)
          inp.addEventListener("input", () => {
            e[key] = inp.value;
            rbSave();
            if (key === "title" || key === "org")
              $(`#${listKey}-t-${e.id}`, art).innerHTML =
                `${esc(e.title || opts.untitled)}${e.org ? ` <span class="muted">· ${esc(e.org)}</span>` : ""}`;
          });
      }
      const ks = $("[data-f=kind]", art);
      if (ks)
        ks.onchange = () => {
          e.kind = ks.value;
          rbSave(true);
          rbRefresh();
        };
      $("[data-cur]", art).onchange = (ev) => {
        e.current = ev.target.checked;
        const en = $(`#${listKey}-en-${e.id}`, art);
        en.disabled = e.current;
        rbSave();
      };
      $("[data-rm]", art).onclick = async () => {
        if (
          await confirmIt(
            `Remove “${e.title || opts.untitled}”?`,
            "<p>This removes the entry from your resume.</p>",
            "Remove"
          )
        ) {
          list.splice(list.indexOf(e), 1);
          rbSave(true);
          rbRefresh();
        }
      };
      $$("[data-mv]", art).forEach(
        (b) =>
          (b.onclick = () => {
            const i = list.indexOf(e),
              j = i + Number(b.dataset.mv);
            if (j < 0 || j >= list.length) return;
            [list[i], list[j]] = [list[j], list[i]];
            rbSave(true);
            rbRefresh();
          })
      );
      const out = $(".rb-out", art);
      const offer = (lines, label) => {
        out.innerHTML = `<div class="rb-suggest"><p class="small"><strong>${esc(label)}</strong>. Choose the ones to add, then edit them to make them accurate.</p>
            <ul class="plain rb-picks">${lines.map((l, i) => `<li><label class="row" style="gap:8px;align-items:flex-start"><input type="checkbox" checked value="${i}"><span>${esc(l)}</span></label></li>`).join("")}</ul>
            ${lines.some((l) => !/\d/.test(l)) ? `<p class="small muted">Tip: add a number where you can (for example, “Served about 80 customers a day”).</p>` : ""}
            <div class="row"><button type="button" class="btn sm" data-addb>Add selected</button></div></div>`;
        $("[data-addb]", out).onclick = () => {
          const pick = $$("input:checked", out).map((c) => lines[Number(c.value)]);
          const ta = $(`#${listKey}-bu-${e.id}`, art);
          e.bullets = [e.bullets, ...pick].filter((x) => x && x.trim()).join("\n");
          ta.value = e.bullets;
          rbSave(true);
          ta.focus();
          out.innerHTML = `<p class="small">${esc(pick.length)} added. You can edit them above.</p>`;
        };
      };
      $("[data-bul]", art).onclick = () => {
        const notes = $(`#${listKey}-no-${e.id}`, art).value;
        const lines = rbBullets(notes, e.current);
        if (!lines.length) {
          toast("Write a few words about what you did first.");
          return;
        }
        offer(lines, "Suggested bullet points");
      };
      $("[data-ai]", art).onclick = async () => {
        const notes = $(`#${listKey}-no-${e.id}`, art).value.trim() || e.bullets || "";
        if (!notes.trim()) {
          toast("Write a few words about what you did first.");
          return;
        }
        const r = await rbAI(
          "write bullet points",
          `Turn these notes about a ${RB_KINDS[e.kind || "job"] ? RB_KINDS[e.kind || "job"].toLowerCase() : "role"}${e.title ? ` (${e.title})` : ""} into 3 to 5 resume bullet points that start with action verbs, in ${e.current ? "present" : "past"} tense. One per line, no bullet symbols.`,
          notes
        );
        if (r)
          offer(
            r
              .split(/\n+/)
              .map((l) => l.replace(/^\s*[-*•\d.)]+\s*/, "").trim())
              .filter(Boolean),
            "Ask Between suggestions"
          );
      };
    });
    $(`[data-add=${listKey}]`, root).onclick = () => {
      list.push({
        id: rid(),
        kind: opts.kinds ? "job" : undefined,
        title: "",
        org: "",
        location: "",
        start: "",
        end: "",
        current: false,
        bullets: ""
      });
      rbSave(true);
      rbRefresh();
      setTimeout(() => {
        const all = $$(`[data-list=${listKey}] .rb-entry`);
        const last = all[all.length - 1];
        last && $("input", last)?.focus();
      }, 50);
    };
  }

  if (step === "experience") {
    const o = {
      kinds: true,
      untitled: "New experience",
      titleLabel: "Job title or role",
      titlePh: "e.g., Cashier",
      orgLabel: "Employer or organization",
      orgPh: "e.g., No Frills",
      currentLabel: "I still do this",
      addLabel: d.experience.length ? "Add another" : "Add work experience"
    };
    body.innerHTML = `<section class="card"><h2>Work experience</h2>
        ${rbTip(`<strong>Paid work isn't required.</strong> You can include freelance, gig or self-employed work, a family business, informal work like babysitting, internships and placements, and jobs outside Canada. ${sit ? esc(sit.hint) : ""}`)}
        <label class="row rb-skip"><input type="checkbox" id="noExp" ${d.noExperience ? "checked" : ""}> <span>Skip this section. I'll focus on my skills, education, volunteering or projects.</span></label>
        <div id="expWrap" ${d.noExperience ? "hidden" : ""}>${entryList("experience", o)}</div></section>`;
    $("#noExp").onchange = (e) => {
      d.noExperience = e.target.checked;
      $("#expWrap").hidden = d.noExperience;
      rbSave(true);
    };
    bindEntries(body, "experience", o);
  }

  if (step === "education") {
    body.innerHTML = `<section class="card"><h2>Education</h2>
        <p class="small muted">Add high school, college, university, language programs or training. List the most recent first. ${d.situation === "newcomer" ? "" : ""}</p>
        <div class="rb-entries">${d.education
          .map(
            (
              e,
              i
            ) => `<article class="rb-entry" data-id="${e.id}"><div class="rb-entry-head"><h3>${esc(e.credential || "New education")}</h3><span class="row" style="gap:4px"><button type="button" class="icon-btn sm" data-mv="-1" ${i === 0 ? "disabled" : ""} aria-label="Move up">${icon("up", 18)}</button><button type="button" class="icon-btn sm" data-mv="1" ${i === d.education.length - 1 ? "disabled" : ""} aria-label="Move down">${icon("down", 18)}</button><button type="button" class="icon-btn sm" data-rm aria-label="Remove ${esc(e.credential || "this education")}">${icon("trash", 18)}</button></span></div>
          <div class="rb-grid2">${fld(`ed-cr-${e.id}`, "Diploma, degree or certificate", e.credential, { ph: "e.g., Ontario Secondary School Diploma" })}${fld(`ed-fi-${e.id}`, "Field of study", e.field, { opt: 1, ph: "e.g., Business Administration" })}
          ${fld(`ed-sc-${e.id}`, "School", e.school, { ph: "e.g., George Brown College" })}${fld(`ed-lo-${e.id}`, "City and country", e.location, { opt: 1, ph: "e.g., Toronto, ON or Delhi, India" })}
          ${fld(`ed-st-${e.id}`, "Start", e.start, { opt: 1, ph: "e.g., 2019" })}<div class="field"><label for="ed-en-${e.id}">End or expected <span class="muted small">(optional)</span></label><input id="ed-en-${e.id}" value="${esc(e.end || "")}" placeholder="e.g., 2023 or Expected Jun 2027"></div></div>
          ${fld(`ed-no-${e.id}`, "Details", e.notes, { opt: 1, area: 1, rows: 2, ph: "e.g., Dean's list; relevant courses: Accounting, Excel" })}</article>`
          )
          .join("")}</div>
        <button type="button" class="btn quiet" id="edAdd">${icon("plus", 18)} ${d.education.length ? "Add another" : "Add education"}</button>
        ${d.situation === "newcomer" ? rbTip("Studied outside Canada? Write the credential as it's called, with the country. An Educational Credential Assessment (ECA) can show Canadian employers how your education compares; if you have one, add it under Details.") : ""}
        ${rbTip("No formal education to list? Skip this section, or add training and courses under Certifications.")}</section>`;
    d.education.forEach((e) => {
      const art = body.querySelector(`.rb-entry[data-id="${e.id}"]`);
      for (const [pre, key] of Object.entries({
        cr: "credential",
        fi: "field",
        sc: "school",
        lo: "location",
        st: "start",
        en: "end",
        no: "notes"
      })) {
        const inp = $(`#ed-${pre}-${e.id}`, art);
        inp.addEventListener("input", () => {
          e[key] = inp.value;
          rbSave();
          if (key === "credential") $("h3", art).textContent = e.credential || "New education";
        });
      }
      $("[data-rm]", art).onclick = async () => {
        if (await confirmIt(`Remove “${e.credential || "this education"}”?`, "", "Remove")) {
          d.education.splice(d.education.indexOf(e), 1);
          rbSave(true);
          rbRefresh();
        }
      };
      $$("[data-mv]", art).forEach(
        (b) =>
          (b.onclick = () => {
            const i = d.education.indexOf(e),
              j = i + Number(b.dataset.mv);
            [d.education[i], d.education[j]] = [d.education[j], d.education[i]];
            rbSave(true);
            rbRefresh();
          })
      );
    });
    $("#edAdd").onclick = () => {
      d.education.push({
        id: rid(),
        credential: "",
        field: "",
        school: "",
        location: "",
        start: "",
        end: "",
        notes: ""
      });
      rbSave(true);
      rbRefresh();
    };
  }

  if (step === "skills") {
    const chips = (key) =>
      `<ul class="rb-tags" aria-label="Your ${key}">${d[key].map((s, i) => `<li><span>${esc(s)}</span><button type="button" class="rb-x" data-del="${key}:${i}" aria-label="Remove ${esc(s)}">${icon("close", 14)}</button></li>`).join("") || `<li class="muted small">None added yet</li>`}</ul>`;
    body.innerHTML = `<section class="card"><h2>Skills</h2>
        <p class="small muted">List 6 to 12 skills you really have. Type one and press Add, or tap a suggestion.</p>
        <form class="row rb-add" id="skF"><label class="sr" for="skI">Add a skill</label><input id="skI" placeholder="e.g., Customer service"><button class="btn sm">${icon("plus", 16)} Add</button></form>
        ${chips("skills")}
        ${Object.entries(RB_SKILL_SUGGEST)
          .map(
            ([g, xs]) =>
              `<p class="small" style="margin:12px 0 4px"><strong>${esc(g)}</strong></p><div class="row" style="gap:6px">${xs.map((x) => `<button type="button" class="chip" data-sug="${esc(x)}" aria-pressed="${d.skills.includes(x)}">${esc(x)}</button>`).join("")}</div>`
          )
          .join("")}
        <h2 style="margin-top:24px">Languages</h2>
        <p class="small muted">Speaking more than one language is a real asset in Toronto. Add how well you speak each one.</p>
        <form class="row rb-add" id="lgF"><label class="sr" for="lgI">Add a language</label><input id="lgI" placeholder="e.g., English (fluent), Tamil (native)"><button class="btn sm">${icon("plus", 16)} Add</button></form>
        ${chips("languages")}</section>`;
    const add = (key, v, f) => {
      v = v.trim();
      if (!v || d[key].some((x) => x.toLowerCase() === v.toLowerCase())) return;
      d[key].push(v);
      rbSave(true);
      rbRefresh(f);
    };
    $("#skF").onsubmit = (e) => {
      e.preventDefault();
      add("skills", $("#skI").value, "#skI");
    };
    $("#lgF").onsubmit = (e) => {
      e.preventDefault();
      add("languages", $("#lgI").value, "#lgI");
    };
    $$("[data-sug]", body).forEach(
      (b) =>
        (b.onclick = () => {
          const v = b.dataset.sug;
          const i = d.skills.indexOf(v);
          if (i >= 0) d.skills.splice(i, 1);
          else d.skills.push(v);
          rbSave(true);
          b.setAttribute("aria-pressed", i < 0);
          rbRefresh(`[data-sug="${CSS.escape(v)}"]`);
        })
    );
    $$("[data-del]", body).forEach(
      (b) =>
        (b.onclick = () => {
          const [k, i] = b.dataset.del.split(":");
          d[k].splice(Number(i), 1);
          rbSave(true);
          rbRefresh();
        })
    );
  }

  if (step === "certs") {
    body.innerHTML = `<section class="card"><h2>Certifications and training</h2>
        <p class="small muted">Licences, certificates and short courses. Only add ones you hold or are completing.</p>
        <div class="rb-entries">${d.certs.map((c) => `<article class="rb-entry rb-cert" data-id="${c.id}"><div class="rb-grid3">${fld(`ce-na-${c.id}`, "Name", c.name, { ph: "e.g., Standard First Aid and CPR" })}${fld(`ce-is-${c.id}`, "From", c.issuer, { opt: 1, ph: "Organization that issued it" })}${fld(`ce-ye-${c.id}`, "Year", c.year, { opt: 1, ph: "e.g., 2025" })}</div><button type="button" class="icon-btn sm" data-rm aria-label="Remove ${esc(c.name || "certification")}">${icon("trash", 18)}</button></article>`).join("")}</div>
        <button type="button" class="btn quiet" id="ceAdd">${icon("plus", 18)} ${d.certs.length ? "Add another" : "Add a certification"}</button>
        <p class="small" style="margin:14px 0 4px"><strong>Common in Ontario job postings</strong> (tap to add, then fill in the details)</p>
        <div class="row" style="gap:6px">${RB_CERT_SUGGEST.map((x) => `<button type="button" class="chip" data-cs="${esc(x)}">${esc(x)}</button>`).join("")}</div></section>`;
    d.certs.forEach((c) => {
      const art = body.querySelector(`[data-id="${c.id}"]`);
      for (const [pre, key] of Object.entries({ na: "name", is: "issuer", ye: "year" }))
        $(`#ce-${pre}-${c.id}`, art).addEventListener("input", (e) => {
          c[key] = e.target.value;
          rbSave();
        });
      $("[data-rm]", art).onclick = () => {
        d.certs.splice(d.certs.indexOf(c), 1);
        rbSave(true);
        rbRefresh();
      };
    });
    const addC = (name) => {
      d.certs.push({ id: rid(), name, issuer: "", year: "" });
      rbSave(true);
      rbRefresh();
      setTimeout(() => {
        const all = $$(".rb-cert input");
        all[all.length - (name ? 2 : 3)]?.focus();
      }, 40);
    };
    $("#ceAdd").onclick = () => addC("");
    $$("[data-cs]", body).forEach((b) => (b.onclick = () => addC(b.dataset.cs)));
  }

  if (step === "volunteer") {
    const ov = {
      untitled: "New volunteer role",
      titleLabel: "Volunteer role",
      titlePh: "e.g., Food bank volunteer",
      orgLabel: "Organization",
      orgPh: "e.g., Daily Bread Food Bank",
      currentLabel: "I still volunteer here",
      addLabel: d.volunteer.length ? "Add another volunteer role" : "Add volunteer experience"
    };
    const op = {
      untitled: "New project",
      titleLabel: "Project name",
      titlePh: "e.g., Community garden website",
      orgLabel: "Where or for whom",
      orgPh: "e.g., School project, personal project",
      currentLabel: "Ongoing",
      addLabel: d.projects.length ? "Add another project" : "Add a project"
    };
    body.innerHTML = `<section class="card"><h2>Volunteer experience</h2>
        <p class="small muted">Volunteering at a food bank, place of worship, school, community group or event shows real skills. Include it the same way as a job.</p>
        ${entryList("volunteer", ov)}</section>
        <section class="card"><h2>Projects</h2><p class="small muted">School, personal or community projects. Useful if you're a student, changing careers or building a portfolio.</p>${entryList("projects", op)}</section>`;
    bindEntries(body, "volunteer", ov);
    bindEntries(body, "projects", op);
  }

  if (step === "tailor") {
    body.innerHTML = `<section class="card"><h2>Tailor your resume to a job</h2>
        <p class="small muted">Paste a job posting. Between compares it with your resume <strong>on this device</strong> and shows which skills and words from the posting you already cover, and which you might add if they're true for you.</p>
        ${fld("job", "Job posting", d.job, { k: "job", area: 1, rows: 7, ph: "Paste the job description here" })}
        <div class="row"><button type="button" class="btn" id="tgGo">${icon("search", 18)} Compare with my resume</button>${d.job ? `<button type="button" class="btn quiet sm" id="tgClear">Clear posting</button>` : ""}</div>
        <div id="tgOut" aria-live="polite"></div></section>`;
    bindSimple(body);
    const run = () => {
      const job = $("#job").value.trim();
      if (job.length < 40) {
        $("#tgOut").innerHTML =
          `<p class="small" style="margin-top:12px">Paste the full job posting first (at least a few sentences).</p>`;
        return;
      }
      const r = rbKeywords(job, d);
      const strong = d.experience
        .concat(d.volunteer, d.projects)
        .filter((e) => r.has.some((k) => (e.bullets + " " + e.title).toLowerCase().includes(k.toLowerCase())));
      $("#tgOut").innerHTML = `<div class="rb-tailor">
          <div><h3>${icon("check", 18)} Already in your resume (${r.has.length})</h3>${r.has.length ? `<ul class="rb-tags ok">${r.has.map((k) => `<li><span>${esc(k)}</span></li>`).join("")}</ul>` : `<p class="small muted">None of the common skills in this posting appear in your resume yet.</p>`}</div>
          <div><h3>In the posting, not in your resume (${r.missing.length})</h3>${r.missing.length ? `<p class="small muted">Only add a skill if you really have it. If you do, also show it in a bullet point.</p><ul class="rb-tags">${r.missing.map((k) => `<li><span>${esc(k)}</span><button type="button" class="rb-x plus" data-addk="${esc(k)}" aria-label="Add ${esc(k)} to my skills">${icon("plus", 14)}</button></li>`).join("")}</ul>` : `<p class="small muted">Nice: you already mention every common skill Between found in this posting.</p>`}</div></div>
          ${r.reqs.length ? `<h3 style="margin-top:16px">Requirements to address</h3><p class="small muted">For each one, make sure your summary, skills or a bullet point shows how you meet it.</p><ul class="rb-reqs">${r.reqs.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
          <h3 style="margin-top:16px">Next steps</h3>
          <ul class="plain small rb-next">
            <li>Mention the job title and your top 2 matching strengths in your <a href="#/resume?step=summary">summary</a>.</li>
            ${
              strong.length
                ? `<li>Your most relevant entries: ${strong
                    .slice(0, 3)
                    .map((e) => `<strong>${esc(e.title || "untitled")}</strong>`)
                    .join(
                      ", "
                    )}. Move them higher with the arrows in <a href="#/resume?step=experience">Work experience</a>.</li>`
                : `<li>Add bullet points that show the skills this job asks for in <a href="#/resume?step=experience">Work experience</a> or <a href="#/resume?step=volunteer">Volunteer and projects</a>.</li>`
            }
            <li>Use the same words as the posting where they're true for you. Many employers use software that scans for them.</li>
          </ul>
          <div class="row rb-ai" style="margin-top:12px"><button type="button" class="btn ghost sm" id="tgAI">${icon("wand", 16)} Ask Ask Between for a tailored summary</button></div><div id="tgAIOut"></div>`;
      $$("[data-addk]", body).forEach(
        (b) =>
          (b.onclick = () => {
            if (!d.skills.includes(b.dataset.addk)) d.skills.push(b.dataset.addk);
            rbSave(true);
            toast(`Added ${b.dataset.addk} to your skills`);
            run();
          })
      );
      $("#tgAI").onclick = async () => {
        const shown = `JOB POSTING:\n${job.slice(0, 2400)}\n\nMY CURRENT SUMMARY:\n${d.summary || "(none)"}\n\nMY SKILLS:\n${d.skills.join(", ") || "(none)"}`;
        const res = await rbAI(
          "suggest a summary for this job",
          "Write a 2 to 3 sentence resume summary tailored to this job posting, using only the person's current summary and skills.",
          shown
        );
        if (res) {
          $("#tgAIOut").innerHTML =
            `<div class="rb-suggest"><p class="small"><strong>Ask Between suggestion</strong> (check it before using):</p><p>${esc(res)}</p><div class="row"><button type="button" class="btn sm" id="tgUse">Replace my summary with this</button></div></div>`;
          $("#tgUse").onclick = () => {
            d.summary = res;
            rbSave(true);
            toast("Summary updated");
          };
        }
      };
    };
    $("#tgGo").onclick = run;
    $("#tgClear") &&
      ($("#tgClear").onclick = () => {
        d.job = "";
        rbSave(true);
        rbRefresh();
      });
    if (d.job) run();
  }

  if (step === "preview") {
    body.innerHTML = `<div class="rb-prev">
        <aside class="card rb-prev-side">
          <h2>Template</h2>
          <div class="rb-tpls" role="radiogroup" aria-label="Template">${RB_TEMPLATES.map((tp) => `<label class="rb-tpl"><input type="radio" name="tpl" value="${tp.id}" ${d.template === tp.id ? "checked" : ""}><span class="rb-tpl-sw ${tp.id}" aria-hidden="true"><i></i><i></i><i></i></span><span><strong>${esc(tp.name)}</strong><span class="small muted">${esc(tp.desc)}</span></span></label>`).join("")}</div>
          <div class="field" style="margin-top:12px"><label for="ord">Section order</label><select id="ord">${Object.entries(
            RB_ORDER_LABEL
          )
            .map(([k, v]) => `<option value="${k}" ${d.order === k ? "selected" : ""}>${esc(v)}</option>`)
            .join("")}</select></div>
          <div class="rb-dl"><button type="button" class="btn" id="pdfBtn">${icon("download", 18)} Download PDF</button><button type="button" class="btn quiet sm" id="prBtn">${icon("print", 16)} Print</button></div>
          <div id="rbChecks"></div>
          <h2 style="margin-top:16px">Make changes</h2>
          <ul class="plain small rb-edit">${RB_STEPS.slice(1, 8)
            .map(([id, l]) => `<li><a href="#/resume?step=${id}">${icon("edit", 14)} ${esc(l)}</a></li>`)
            .join("")}</ul>
          <button type="button" class="btn ghost sm danger-text" id="rbDel" style="margin-top:12px">${icon("trash", 16)} Delete my resume</button>
        </aside>
        <div class="rb-pages" id="rbPages" aria-label="Resume preview"></div></div>`;
    const draw = () => {
      const L = rbLayout(d);
      $("#rbPages").innerHTML = L.pages.map((pg, i) => rbSVG(pg, i, L.pages.length, d)).join("");
      const issues = rbChecks(d, L);
      $("#rbChecks").innerHTML =
        `<h2 style="margin-top:16px">Before you download</h2>${issues.length ? `<ul class="plain small rb-issues">${issues.map((x) => `<li class="${x.level}">${esc(x.text)}${x.step ? ` <a href="#/resume?step=${x.step}">Fix</a>` : ""}</li>`).join("")}</ul>` : `<p class="small">${icon("check", 16)} Looks ready. Read it over once more before you send it.</p>`}`;
    };
    $$("[name=tpl]", body).forEach(
      (r) =>
        (r.onchange = () => {
          d.template = r.value;
          rbSave(true);
          draw();
        })
    );
    $("#ord").onchange = (e) => {
      d.order = e.target.value;
      rbSave(true);
      draw();
    };
    $("#pdfBtn").onclick = () => rbDownload(d);
    $("#prBtn").onclick = () => {
      document.body.classList.add("rb-printing");
      const off = () => {
        document.body.classList.remove("rb-printing");
        window.removeEventListener("afterprint", off);
      };
      window.addEventListener("afterprint", off);
      setTimeout(() => {
        try {
          window.print();
        } catch {
          off();
          toast("Printing isn't available here. Use Download PDF instead.");
        }
      }, 50);
    };
    draw();
  }
  const del = $("#rbDel");
  if (del)
    del.onclick = async () => {
      if (
        await confirmIt(
          "Delete your resume?",
          "<p>This permanently deletes everything you entered in the resume builder from this device. It can't be undone. Download a copy first if you want to keep it.</p>",
          "Delete my resume"
        )
      ) {
        delete S.resume;
        rbTemp = null;
        clearTimeout(rbTimer);
        save();
        toast("Your resume was deleted from this device.");
        location.hash = "#/resume?step=start";
      }
    };
});

/* ---------------- Checks before download */
function rbChecks(d, L) {
  const out = [];
  if (!d.contact.name.trim()) out.push({ level: "warn", text: "Add your name.", step: "contact" });
  if (!d.contact.email && !d.contact.phone)
    out.push({ level: "warn", text: "Add an email or phone number so employers can reach you.", step: "contact" });
  if (d.contact.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.contact.email))
    out.push({ level: "warn", text: "Your email address looks incomplete.", step: "contact" });
  if (!d.summary)
    out.push({ level: "info", text: "A short summary helps employers understand you quickly.", step: "summary" });
  if (!d.skills.length) out.push({ level: "info", text: "Add a few skills.", step: "skills" });
  const ents = d.experience.concat(d.volunteer, d.projects);
  if (ents.some((e) => e.kind !== "gap" && !e.title))
    out.push({
      level: "warn",
      text: "An entry is missing its title.",
      step: d.experience.some((e) => !e.title && e.kind !== "gap") ? "experience" : "volunteer"
    });
  if (ents.some((e) => e.kind !== "gap" && e.title && !String(e.bullets || "").trim()))
    out.push({
      level: "info",
      text: "Some entries have no bullet points. One or two lines about what you did make a big difference.",
      step: "experience"
    });
  if (/\[add number\]/i.test(rbPlainText(d)))
    out.push({ level: "warn", text: "Replace “[add number]” with a real number, or remove it.", step: "experience" });
  if (L.pages.length > 2)
    out.push({
      level: "info",
      text: `Your resume is ${L.pages.length} pages. Most employers prefer 1 to 2 pages; try the Compact template or shorten older entries.`
    });
  if (L.unsupported.size)
    out.push({
      level: "warn",
      text: `Some characters (${[...L.unsupported].slice(0, 6).join(" ")}) can't go into the downloaded PDF and will show as “?”. Use Print and choose “Save as PDF” instead, which uses your device's fonts.`
    });
  return out;
}

/* ---------------- Layout engine (shared by preview and PDF) */
/*__PDF_WIDTHS__*/
const CP1252 = {
  0x20ac: 128,
  0x201a: 130,
  0x192: 131,
  0x201e: 132,
  0x2026: 133,
  0x2020: 134,
  0x2021: 135,
  0x2c6: 136,
  0x2030: 137,
  0x160: 138,
  0x2039: 139,
  0x152: 140,
  0x17d: 142,
  0x2018: 145,
  0x2019: 146,
  0x201c: 147,
  0x201d: 148,
  0x2022: 149,
  0x2013: 150,
  0x2014: 151,
  0x2dc: 152,
  0x2122: 153,
  0x161: 154,
  0x203a: 155,
  0x153: 156,
  0x17e: 158,
  0x178: 159
};
const cpCode = (ch) => {
  const c = ch.codePointAt(0);
  if (c >= 32 && c < 127) return c;
  if (c >= 160 && c <= 255) return c;
  return CP1252[c] || 0;
};
const FONTSETS = {
  H: {
    r: "Helvetica",
    b: "Helvetica-Bold",
    i: "Helvetica-Oblique",
    css: "Helvetica, Arial, 'Liberation Sans', sans-serif"
  },
  T: {
    r: "Times-Roman",
    b: "Times-Bold",
    i: "Times-Italic",
    css: "'Times New Roman', Times, 'Liberation Serif', serif"
  }
};
const TPL = {
  modern: {
    fs: "H",
    m: 50,
    body: 10,
    lh: 1.38,
    name: 23,
    nameStyle: "b",
    nameColor: "#0B5E5A",
    align: "left",
    head: 11.5,
    headStyle: "b",
    headColor: "#0B5E5A",
    headCase: "none",
    rule: { w: 0.7, color: "#B9D6D3" },
    gap: 13,
    meta: "#4A5560"
  },
  classic: {
    fs: "T",
    m: 54,
    body: 10.75,
    lh: 1.32,
    name: 22,
    nameStyle: "b",
    nameColor: "#111111",
    align: "center",
    head: 11.5,
    headStyle: "b",
    headColor: "#111111",
    headCase: "upper",
    rule: { w: 0.8, color: "#111111" },
    gap: 13,
    meta: "#333333"
  },
  compact: {
    fs: "H",
    m: 40,
    body: 9.25,
    lh: 1.3,
    name: 18,
    nameStyle: "b",
    nameColor: "#111111",
    align: "left",
    head: 10,
    headStyle: "b",
    headColor: "#111111",
    headCase: "none",
    rule: { w: 0.6, color: "#999999" },
    gap: 9,
    meta: "#444444",
    inlineMeta: true
  },
  clean: {
    fs: "H",
    m: 54,
    body: 10,
    lh: 1.4,
    name: 24,
    nameStyle: "r",
    nameColor: "#111111",
    align: "left",
    head: 9.5,
    headStyle: "b",
    headColor: "#666666",
    headCase: "upper",
    rule: null,
    gap: 15,
    meta: "#555555"
  }
};
function rbLayout(d) {
  const tp = TPL[d.template] || TPL.modern,
    F = FONTSETS[tp.fs];
  const W = 612,
    H = 792,
    M = tp.m,
    X1 = W - M,
    CW = X1 - M;
  const pages = [[]];
  let y = M;
  const unsupported = new Set();
  const fontName = (st) => F[st];
  const width = (s, st, size) => {
    let w = 0;
    const arr = PDF_WIDTHS[fontName(st)];
    for (const ch of s) {
      const c = cpCode(ch);
      if (!c) unsupported.add(ch);
      w += arr[(c || 63) - 32] || 500;
    }
    return (w * size) / 1000;
  };
  const wrap = (s, st, size, maxW) => {
    const out = [];
    for (const para of String(s).split(/\n/)) {
      const ws = para.split(/\s+/).filter(Boolean);
      let line = "";
      for (let w of ws) {
        while (width(w, st, size) > maxW) {
          let k = w.length;
          while (k > 1 && width(w.slice(0, k), st, size) > maxW) k--;
          if (line) {
            out.push(line);
            line = "";
          }
          out.push(w.slice(0, k));
          w = w.slice(k);
        }
        const tryL = line ? line + " " + w : w;
        if (width(tryL, st, size) <= maxW) line = tryL;
        else {
          out.push(line);
          line = w;
        }
      }
      if (line) out.push(line);
    }
    return out;
  };
  const page = () => pages[pages.length - 1];
  const newPage = () => {
    pages.push([]);
    y = M;
  };
  const need = (h) => {
    if (y + h > H - M) newPage();
  };
  const text = (s, x, st, size, color, opts = {}) =>
    page().push({ t: "text", s, x, y, st, font: fontName(st), size, color: color || "#111111", ...opts });
  const lineH = (size) => size * tp.lh;
  const para = (s, st, size, color, indent = 0, first = "") => {
    const lines = wrap(s, st, size, CW - indent);
    lines.forEach((ln, i) => {
      need(lineH(size));
      y += size;
      text(ln, M + indent, st, size, color);
      y += lineH(size) - size;
    });
  };
  // Header
  const c = d.contact;
  const name = (c.name || "Your Name").trim();
  y += tp.name;
  const nw = width(name, tp.nameStyle, tp.name);
  text(name, tp.align === "center" ? (W - nw) / 2 : M, tp.nameStyle, tp.name, tp.nameColor);
  y += 6;
  if (c.headline) {
    y += tp.body + 2;
    const hw = width(c.headline, "r", tp.body + 2);
    text(c.headline, tp.align === "center" ? (W - hw) / 2 : M, "r", tp.body + 2, tp.meta);
    y += 3;
  }
  const contactBits = [c.city, c.phone, c.email, c.links].map((x) => (x || "").trim()).filter(Boolean);
  if (contactBits.length) {
    const joined = contactBits.join("  |  ");
    const lines = wrap(joined, "r", tp.body - 0.5, CW);
    lines.forEach((ln) => {
      y += tp.body + 3;
      const lw = width(ln, "r", tp.body - 0.5);
      text(ln, tp.align === "center" ? (W - lw) / 2 : M, "r", tp.body - 0.5, tp.meta);
    });
  }
  y += 6;
  if (tp.rule && d.template === "modern") {
    page().push({ t: "line", x1: M, y1: y, x2: X1, y2: y, w: 1.4, color: tp.headColor });
    y += 4;
  }
  const heading = (label) => {
    need(tp.head + tp.gap + lineH(tp.body) * 2);
    y += tp.gap + tp.head;
    const s = tp.headCase === "upper" ? label.toUpperCase() : label;
    text(
      s,
      tp.align === "center" && d.template === "classic" ? (W - width(s, tp.headStyle, tp.head)) / 2 : M,
      tp.headStyle,
      tp.head,
      tp.headColor
    );
    y += 4;
    if (tp.rule) {
      page().push({ t: "line", x1: M, y1: y, x2: X1, y2: y, w: tp.rule.w, color: tp.rule.color });
    }
    y += 5;
  };
  const dates = (e) =>
    [e.start, e.current ? "Present" : e.end]
      .map((x) => (x || "").trim())
      .filter(Boolean)
      .join(" – ");
  const entry = (title, sub, when, bullets) => {
    const tsz = tp.body + 0.5;
    need(lineH(tsz) + (sub ? lineH(tp.body) : 0) + lineH(tp.body));
    const ww = when ? width(when, "r", tp.body) : 0;
    const tl = wrap(title, "b", tsz, CW - (ww ? ww + 12 : 0));
    tl.forEach((ln, i) => {
      y += tsz;
      text(ln, M, "b", tsz, "#111111");
      if (i === 0 && when) text(when, X1 - ww, "r", tp.body, tp.meta);
      y += lineH(tsz) - tsz;
    });
    if (sub)
      wrap(sub, "i", tp.body, CW).forEach((ln) => {
        need(lineH(tp.body));
        y += tp.body;
        text(ln, M, "i", tp.body, tp.meta);
        y += lineH(tp.body) - tp.body;
      });
    const bl = String(bullets || "")
      .split(/\n+/)
      .map((b) => b.replace(/^\s*[-*•]\s*/, "").trim())
      .filter(Boolean);
    if (bl.length) y += 2;
    bl.forEach((b) => {
      const lines = wrap(b, "r", tp.body, CW - 12);
      lines.forEach((ln, i) => {
        need(lineH(tp.body));
        y += tp.body;
        if (i === 0) text("•", M + 2, "r", tp.body, "#111111");
        text(ln, M + 12, "r", tp.body, "#111111");
        y += lineH(tp.body) - tp.body;
      });
    });
    y += tp.gap * 0.45;
  };
  const SECTIONS = {
    summary: () => {
      if (!d.summary.trim()) return;
      heading(RB_SECTION_TITLE.summary);
      para(d.summary.trim(), "r", tp.body, "#111111");
    },
    experience: () => {
      const xs = d.noExperience ? [] : d.experience.filter((e) => e.title || e.org || e.bullets);
      if (!xs.length) return;
      heading(RB_SECTION_TITLE.experience);
      xs.forEach((e) =>
        entry(
          e.kind === "gap" ? e.title || "Time away from work" : e.title || "Untitled role",
          e.kind === "gap"
            ? ""
            : [e.org, e.location].filter(Boolean).join(", ") +
                (e.kind === "self" && e.org && !/self/i.test(e.org) ? " (self-employed)" : ""),
          dates(e),
          e.bullets
        )
      );
    },
    volunteer: () => {
      const xs = d.volunteer.filter((e) => e.title || e.org);
      if (!xs.length) return;
      heading(RB_SECTION_TITLE.volunteer);
      xs.forEach((e) =>
        entry(e.title || "Volunteer", [e.org, e.location].filter(Boolean).join(", "), dates(e), e.bullets)
      );
    },
    projects: () => {
      const xs = d.projects.filter((e) => e.title || e.org);
      if (!xs.length) return;
      heading(RB_SECTION_TITLE.projects);
      xs.forEach((e) =>
        entry(e.title || "Project", [e.org, e.location].filter(Boolean).join(", "), dates(e), e.bullets)
      );
    },
    education: () => {
      const xs = d.education.filter((e) => e.credential || e.school);
      if (!xs.length) return;
      heading(RB_SECTION_TITLE.education);
      xs.forEach((e) =>
        entry(
          [e.credential, e.field].filter(Boolean).join(", ") || e.school,
          [e.credential || e.field ? e.school : "", e.location].filter(Boolean).join(", "),
          [e.start, e.end].filter(Boolean).join(" – "),
          e.notes
        )
      );
    },
    skills: () => {
      if (!d.skills.length && !d.languages.length) return;
      heading(RB_SECTION_TITLE.skills);
      if (d.skills.length) para(d.skills.join("  •  "), "r", tp.body, "#111111");
      if (d.languages.length) {
        y += 3;
        const lab = "Languages: ";
        const lw = width(lab, "b", tp.body);
        const lines = wrap(d.languages.join(", "), "r", tp.body, CW - lw);
        lines.forEach((ln, i) => {
          need(lineH(tp.body));
          y += tp.body;
          if (i === 0) text(lab, M, "b", tp.body, "#111111");
          text(ln, M + lw, "r", tp.body, "#111111");
          y += lineH(tp.body) - tp.body;
        });
      }
    },
    certs: () => {
      const xs = d.certs.filter((x) => x.name);
      if (!xs.length) return;
      heading(RB_SECTION_TITLE.certs);
      xs.forEach((x) => {
        const right = (x.year || "").trim();
        const rw = right ? width(right, "r", tp.body) : 0;
        const lines = wrap([x.name, x.issuer].filter(Boolean).join(", "), "r", tp.body, CW - 12 - (rw ? rw + 12 : 0));
        lines.forEach((ln, i) => {
          need(lineH(tp.body));
          y += tp.body;
          if (i === 0) {
            text("•", M + 2, "r", tp.body, "#111111");
            if (right) text(right, X1 - rw, "r", tp.body, tp.meta);
          }
          text(ln, M + 12, "r", tp.body, "#111111");
          y += lineH(tp.body) - tp.body;
        });
      });
    }
  };
  rbOrder(d).forEach((k) => SECTIONS[k]());
  if (pages.length > 1)
    pages.forEach((pg, i) => {
      if (i === 0) return;
      const lab = `${name} – page ${i + 1}`;
      pg.push({
        t: "text",
        s: lab,
        x: X1 - width(lab, "r", 8),
        y: H - M / 2,
        st: "r",
        font: fontName("r"),
        size: 8,
        color: "#777777"
      });
    });
  return { pages, W, H, css: F.css, unsupported };
}
function rbSVG(items, i, n, d) {
  const L = { W: 612, H: 792 };
  const css = FONTSETS[(TPL[d.template] || TPL.modern).fs].css;
  const weight = (st) => (st === "b" ? 700 : 400),
    style = (st) => (st === "i" ? "italic" : "normal");
  return `<figure class="rb-page"><svg viewBox="0 0 ${L.W} ${L.H}" role="img" aria-label="Resume preview, page ${i + 1} of ${n}" xmlns="http://www.w3.org/2000/svg"><rect width="${L.W}" height="${L.H}" fill="#fff"/>${items.map((it) => (it.t === "line" ? `<line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="${it.color}" stroke-width="${it.w}"/>` : `<text x="${it.x.toFixed(2)}" y="${it.y.toFixed(2)}" font-family="${css}" font-size="${it.size}" font-weight="${weight(it.st)}" font-style="${style(it.st)}" fill="${it.color}" xml:space="preserve">${esc(it.s)}</text>`)).join("")}</svg><figcaption class="sr">Page ${i + 1}</figcaption></figure>`;
}

/* ---------------- PDF writer: text stays real text, so employers' software can read it */
function rbPDF(d) {
  const L = rbLayout(d);
  const fonts = [
    ...new Set(
      L.pages
        .flat()
        .filter((x) => x.t === "text")
        .map((x) => x.font)
    )
  ];
  const fid = Object.fromEntries(fonts.map((f, i) => [f, "F" + (i + 1)]));
  const rgb = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => (v / 255).toFixed(3)).join(" ");
  };
  const pstr = (s) => {
    let o = "";
    for (const ch of s) {
      const c = cpCode(ch) || 63;
      if (c === 40 || c === 41 || c === 92) o += "\\" + String.fromCharCode(c);
      else if (c < 127) o += String.fromCharCode(c);
      else o += "\\" + c.toString(8).padStart(3, "0");
    }
    return o;
  };
  const objs = [];
  const add = (s) => {
    objs.push(s);
    return objs.length;
  };
  const catalogId = add(null),
    pagesId = add(null);
  const fontIds = fonts.map((f) => add(`<< /Type /Font /Subtype /Type1 /BaseFont /${f} /Encoding /WinAnsiEncoding >>`));
  const pageIds = [];
  for (const items of L.pages) {
    let s = "";
    for (const it of items) {
      if (it.t === "line")
        s += `${rgb(it.color)} RG ${it.w} w ${it.x1.toFixed(2)} ${(L.H - it.y1).toFixed(2)} m ${it.x2.toFixed(2)} ${(L.H - it.y2).toFixed(2)} l S\n`;
      else
        s += `BT /${fid[it.font]} ${it.size} Tf ${rgb(it.color)} rg 1 0 0 1 ${it.x.toFixed(2)} ${(L.H - it.y).toFixed(2)} Tm (${pstr(it.s)}) Tj ET\n`;
    }
    const cid = add(`<< /Length ${s.length} >>\nstream\n${s}endstream`);
    pageIds.push(
      add(
        `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${L.W} ${L.H}] /Resources << /Font << ${fonts.map((f, i) => `/${fid[f]} ${fontIds[i]} 0 R`).join(" ")} >> >> /Contents ${cid} 0 R >>`
      )
    );
  }
  objs[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objs[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((p) => `${p} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;
  const infoId = add(
    `<< /Title (${pstr(`${d.contact.name || "Resume"} - Resume`)}) /Producer (Between) /Creator (Between resume builder) >>`
  );
  let out = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
  const offs = [];
  objs.forEach((o, i) => {
    offs.push(out.length);
    out += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offs.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<< /Size ${objs.length + 1} /Root ${catalogId} 0 R /Info ${infoId} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  const bytes = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
  return { bytes, pages: L.pages.length };
}
async function rbDownload(d) {
  const { bytes } = rbPDF(d);
  const filename = `${
    (d.contact.name || "My")
      .trim()
      .replace(/[^\w\- ]+/g, "")
      .replace(/\s+/g, "-") || "My"
  }-Resume.pdf`;
  const blob = new Blob([bytes], { type: "application/pdf" });
  window.__lastResumePDF = { filename, size: bytes.length };
  const dl = capReady.downloads;
  if (dl) {
    try {
      await dl.save({ filename, data: blob });
      toast("Your resume PDF was saved.");
    } catch {
      toast("The PDF wasn't saved.");
    }
    return;
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 1500);
  toast(`Downloaded ${filename}`);
}
window.__betweenResume = { rbPDF: (x) => rbPDF(x || rbData()), rbBullets, rbKeywords: (j) => rbKeywords(j, rbData()) };
