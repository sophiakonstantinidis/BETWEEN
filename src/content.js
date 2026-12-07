/* BETWEEN content layer.
 * Every guide and service below was checked against the official page listed in its `sources`
 * on the date in CHECKED. Nothing here is Toronto Open Data; open-data records live in /data.
 * level: "city" | "provincial" | "federal" | "community"
 */
const CHECKED = "2026-11-25";

const LEVELS = {
  city: { label: "City of Toronto", short: "City" },
  provincial: { label: "Government of Ontario", short: "Ontario" },
  federal: { label: "Government of Canada", short: "Canada" },
  community: { label: "Community organization", short: "Community" }
};

/* ------------------------------------------------------------------ Urgent help */
const URGENT = [
  {
    id: "911",
    name: "Emergency: police, fire, ambulance",
    phone: "911",
    level: "city",
    note: "If someone is in immediate danger or needs urgent medical help."
  },
  {
    id: "988",
    name: "9-8-8 Suicide Crisis Helpline",
    phone: "988",
    text: "988",
    level: "federal",
    note: "Call or text, 24/7, free and confidential.",
    url: "https://988.ca/"
  },
  {
    id: "tccs",
    name: "Toronto Community Crisis Service",
    phone: "211",
    level: "city",
    note: "Mental health crisis support from trained crisis workers who come to you. 24/7, ages 16+. For emergencies, call 911.",
    url: "https://www.toronto.ca/CrisisService"
  },
  {
    id: "central-intake",
    name: "Central Intake for emergency shelter",
    phone: "416-338-4766",
    altPhone: "1-877-338-3398",
    level: "city",
    note: "24/7 phone line that refers you to available shelter and overnight spaces.",
    url: "https://www.toronto.ca/community-people/housing-shelter/homeless-help/central-intake/"
  },
  {
    id: "awhl",
    name: "Assaulted Women's Helpline",
    phone: "416-863-0511",
    altPhone: "1-866-863-0511",
    level: "community",
    note: "24/7, multilingual crisis line for women who have experienced abuse. TTY 1-866-863-7868.",
    url: "https://www.awhl.org"
  },
  {
    id: "khp",
    name: "Kids Help Phone",
    phone: "1-800-668-6868",
    text: "CONNECT to 686868",
    level: "community",
    note: "24/7 support for young people aged 5 to 29.",
    url: "https://kidshelpphone.ca/"
  }
];

/* ------------------------------------------------------------------ Curated services (non-map) */
const SERVICES = [
  {
    id: "svc-central-intake",
    cats: ["shelter"],
    level: "city",
    name: "Central Intake (emergency shelter referrals)",
    desc: "A City-run, 24/7 telephone service that refers callers to emergency shelter and other overnight accommodation, and gives information about other homelessness services.",
    phone: "416-338-4766",
    altPhone: "1-877-338-3398 (toll-free) or 311",
    hours: "24 hours, 7 days",
    eligibility: "Anyone in need of emergency shelter.",
    next: "Call and a caseworker will ask about your needs. If no space fits your needs at that moment, you may be asked to call back.",
    url: "https://www.toronto.ca/community-people/housing-shelter/homeless-help/central-intake/",
    sources: [
      "https://www.toronto.ca/community-people/housing-shelter/homeless-help/central-intake/",
      "https://www.toronto.ca/city-government/data-research-maps/research-reports/housing-and-homelessness-research-and-reports/shelter-support-and-housing-administration-glossary-of-terms/central-intake/"
    ]
  },
  {
    id: "svc-rent-bank",
    cats: ["shelter", "financial"],
    level: "city",
    name: "Toronto Rent Bank",
    desc: "Grants for Toronto renters who are behind on rent or need help with a rental deposit. Delivered by Neighbourhood Information Post for the City.",
    phone: "416-397-7368",
    hours: "Mon–Fri, 9 a.m.–4:30 p.m.",
    eligibility:
      "Toronto renters behind on rent, or moving into a Toronto rental and needing a deposit. Other criteria apply. You can apply even without ID; an intake worker will help you get documents.",
    next: "Check the screening questions on the application site, then apply online or by phone.",
    url: "https://www.toronto.ca/rentbank",
    sources: ["https://www.toronto.ca/rentbank", "https://applicant.torontorentbank.ca/"]
  },
  {
    id: "svc-rgi",
    cats: ["shelter"],
    level: "city",
    name: "Rent-Geared-to-Income (subsidized) housing",
    desc: "Subsidized housing where rent is usually 30% of household income. Eligible applicants join the Centralized Waiting List. Wait times are long; the City describes it as a long-term plan, not an emergency solution.",
    phone: "416-338-8888",
    hours: "Application Support Centre",
    eligibility: "Set by the City; check eligibility before applying.",
    next: "Create a MyAccesstoHousingTO account and apply. Update your application every year to keep your place.",
    url: "https://www.toronto.ca/AccesstoHousing",
    sources: [
      "https://www.toronto.ca/community-people/employment-social-support/housing-support/rent-geared-to-income-subsidy/applying-for-rent-geared-to-income-housing",
      "https://www.toronto.ca/community-people/housing-shelter/rent-geared-to-income-subsidy/"
    ]
  },
  {
    id: "svc-legal-aid",
    cats: ["legal", "shelter"],
    level: "provincial",
    name: "Legal Aid Ontario – community legal clinics",
    desc: "Community legal clinics give free legal help to people with low incomes, including tenants, and people on Ontario Works or ODSP.",
    phone: "1-800-668-8258",
    altPhone: "416-979-1446 (Toronto)",
    eligibility: "Low income; clinics serve their local area.",
    next: "Call to find the clinic for your area.",
    url: "https://www.legalaid.on.ca/services/legal-clinics/",
    sources: [
      "https://www.cleo.on.ca/en/publications/fightev/where-get-help-and-information",
      "https://stepstojustice.ca/legal-topic/housing-law/getting-legal-help-housing-law/services/"
    ]
  },
  {
    id: "svc-ow",
    cats: ["financial"],
    level: "provincial",
    name: "Ontario Works",
    desc: "Financial assistance for food and housing for people in financial need, plus employment supports. Delivered in Toronto by Toronto Employment & Social Services.",
    phone: "1-888-999-1142",
    altPhone: "TTY 1-800-387-5559",
    eligibility: "Based on financial need, income, assets and household. Only Ontario Works can decide eligibility.",
    next: "Apply online (about 20–30 minutes; an email address is needed) or by phone.",
    url: "https://www.ontario.ca/page/ontario-works",
    sources: [
      "https://www.ontario.ca/page/ontario-works",
      "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works"
    ]
  },
  {
    id: "svc-odsp",
    cats: ["financial", "health"],
    level: "provincial",
    name: "Ontario Disability Support Program (ODSP)",
    desc: "Income support, health benefits and employment supports for people with disabilities in financial need.",
    phone: "1-888-999-1142",
    eligibility: "18 or older, Ontario resident, assets within program limits, and usually a disability determination.",
    next: "Apply online or by phone. If you need money now while ODSP reviews your application, you can apply for Ontario Works and ODSP at the same time.",
    url: "https://www.ontario.ca/page/ontario-disability-support-program",
    sources: [
      "https://www.ontario.ca/page/ontario-disability-support-program",
      "https://www.ontario.ca/page/ontario-disability-support-program-eligibility-income-support"
    ]
  },
  {
    id: "svc-ei",
    cats: ["financial", "work"],
    level: "federal",
    name: "Employment Insurance (EI) regular benefits",
    desc: "Temporary income for people who lost their job through no fault of their own.",
    phone: "1-800-622-6232",
    eligibility: "Decided by Service Canada after you apply.",
    next: "Apply online right away. If you apply more than 4 weeks after your last day of work, you may lose benefits. You can apply before you have your Record of Employment.",
    url: "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html",
    sources: ["https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html"]
  },
  {
    id: "svc-ccb",
    cats: ["financial", "family"],
    level: "federal",
    name: "Canada child benefit (CCB)",
    desc: "A monthly tax-free payment for eligible families with children under 18.",
    eligibility: "Set by the Canada Revenue Agency. You must file taxes every year to keep receiving it.",
    next: "Apply once (usually when your child is born or when you become a resident), then file your taxes every year.",
    url: "https://www.canada.ca/en/revenue-agency/services/child-family-benefits.html",
    sources: [
      "https://www.canada.ca/en/revenue-agency/services/child-family-benefits.html",
      "https://www.canada.ca/en/services/taxes/child-and-family-benefits.html"
    ]
  },
  {
    id: "svc-gst",
    cats: ["financial"],
    level: "federal",
    name: "Canada Groceries and Essentials Benefit (formerly the GST/HST credit)",
    desc: "A tax-free quarterly payment for individuals and families with low or modest income.",
    eligibility: "The CRA decides when you file your taxes.",
    next: "Most people don't need to apply: file your tax return every year, even with no income. New residents apply with Form RC151 (or RC66 if you have children).",
    url: "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html",
    sources: [
      "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html",
      "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html",
      "https://www.canada.ca/en/services/taxes/child-and-family-benefits.html"
    ]
  },
  {
    id: "svc-eef",
    cats: ["financial", "shelter"],
    level: "city",
    name: "Emergency Energy Fund (utility arrears)",
    desc: "City help for low-income Toronto residents who are behind on hydro, gas or oil bills, or facing disconnection. Not for people on Ontario Works or ODSP (they ask their caseworker). The Rent Bank covers rent only.",
    phone: "647-727-8988",
    next: "Phone number being confirmed: the City's Emergency Energy Fund page lists 647-727-8988, and another City page lists 416-397-7368. If one doesn't work, try the other, or call 211. Neighbourhood Information Post answers Monday to Friday, 9 a.m. to 4:30 p.m.",
    url: "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/emergency-energy-fund-eef/",
    sources: [
      "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/emergency-energy-fund-eef/",
      "https://www.toronto.ca/community-people/employment-social-support/housing-support/financial-housing-support/toronto-rent-bank/"
    ]
  },
  {
    id: "svc-health811",
    cats: ["health"],
    level: "provincial",
    name: "Health811",
    desc: "Free, confidential health advice from a registered nurse, by phone or online chat, 24/7. Can also help you look for a family doctor. Not for emergencies.",
    phone: "811",
    altPhone: "1-866-797-0000",
    hours: "24 hours",
    eligibility: "Ontario residents. An OHIP number is not required.",
    url: "https://www.ontario.ca/health811",
    sources: [
      "https://ontariohealth.ca/content/dam/ontariohealth/documents/health811-printerable-poster3-11x17.pdf",
      "https://www.ontario.ca/locations/health"
    ]
  },
  {
    id: "svc-tccs",
    cats: ["health"],
    level: "city",
    name: "Toronto Community Crisis Service",
    desc: "Free, confidential, in-person mental health crisis support from mobile crisis teams. Non-police-led. For non-emergency mental health crises.",
    phone: "211",
    hours: "24 hours",
    eligibility: "Toronto residents aged 16 or older.",
    next: "Call 211 and ask for crisis support. In an emergency, call 911.",
    url: "https://www.toronto.ca/CrisisService",
    sources: ["https://www.toronto.ca/CrisisService", "https://www.toronto.ca/tccs"]
  },
  {
    id: "svc-988",
    cats: ["health"],
    level: "federal",
    name: "9-8-8 Suicide Crisis Helpline",
    desc: "Call or text 9-8-8 any time if you are thinking about suicide or worried about someone.",
    phone: "988",
    hours: "24 hours",
    url: "https://988.ca/",
    sources: ["https://988.ca/get-help/what-to-expect"]
  },
  {
    id: "svc-icha",
    cats: ["health", "shelter"],
    level: "community",
    name: "Inner City Health Associates (ICHA)",
    desc: "Good to know: doctors and nurses who give primary care, psychiatric care and palliative care to people experiencing homelessness, in Toronto shelters, drop-ins, encampments and on the street. Funded by Ontario's Ministry of Health.",
    eligibility: "People who are homeless or precariously housed in Toronto.",
    next: "Ask staff at your shelter or drop-in about the ICHA clinic there, or see ICHA's website for locations.",
    url: "https://www.icha-toronto.ca/",
    sources: ["https://www.icha-toronto.ca/", "https://www.torontocentralhealthline.ca/displayservice.aspx?id=172484"]
  },
  {
    id: "svc-osp",
    cats: ["health"],
    level: "provincial",
    name: "Ontario Structured Psychotherapy (free CBT)",
    desc: "Free, confidential cognitive behavioural therapy (CBT) for adults with anxiety or depression: guided self-help, group or one-on-one therapy, in person or online, after an assessment.",
    eligibility: "Ontario residents 18 or older.",
    next: "Ask a doctor, nurse practitioner or other health professional to refer you. In some areas you can refer yourself; in Toronto, the program is coordinated by CAMH.",
    url: "https://www.ontario.ca/page/mental-health-services",
    sources: ["https://www.ontario.ca/page/mental-health-services"]
  },
  {
    id: "svc-vac",
    cats: ["financial", "health"],
    level: "federal",
    name: "Veterans Affairs Canada",
    desc: "Help for Canadian Armed Forces veterans and their families, including the Veterans Emergency Fund for urgent needs like food, clothing or keeping housing, and disability and rehabilitation benefits.",
    phone: "1-866-522-2122",
    hours: "Monday to Friday, 8:30 a.m. to 4:30 p.m.",
    eligibility:
      "Veterans, current spouses or partners, survivors and orphans of veterans or CAF members, depending on the program.",
    next: "Call for free help with an application, or apply in My VAC Account.",
    url: "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund",
    sources: ["https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"]
  },
  {
    id: "svc-victim-support",
    cats: ["legal", "family"],
    level: "provincial",
    name: "Victim Support Directory (Ontario)",
    desc: "24/7 information and referrals for victims of crime and their families, including counselling and financial help, in most languages.",
    phone: "1-888-579-2888",
    altPhone: "416-314-2447 (Toronto area)",
    hours: "24 hours",
    eligibility: "Victims of crime and their families in Ontario.",
    next: "Call to be connected with a Victim Crisis Assistance Ontario agency, which can help you apply for emergency funding (VQRP+).",
    url: "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence",
    sources: [
      "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence",
      "https://www.ontario.ca/document/2025-2026-mccss-service-objectives-community-services/2025-2026-services-delivered-victim"
    ]
  },
  {
    id: "svc-uninsured",
    cats: ["health", "newcomer"],
    level: "community",
    name: "Care without OHIP: Non-Insured Clinic (Access Alliance)",
    desc: "Free, confidential primary care for immigrants and refugees in Toronto who do not have health insurance, by appointment. Other community health centres also serve people without OHIP.",
    eligibility: "Living in Toronto without health coverage. Check the clinic page for details.",
    url: "https://accessalliance.ca/programs-services/primary-health-care-services/non-insured-clinic/",
    sources: [
      "https://accessalliance.ca/programs-services/primary-health-care-services/non-insured-clinic/",
      "https://www.toronto.ca/community-people/health-wellness-care/health-services-for-newcomers/"
    ]
  },
  {
    id: "svc-211",
    cats: ["food", "shelter", "health", "newcomer", "legal", "seniors"],
    level: "community",
    name: "211 – community and social services helpline",
    desc: "A helpline and online directory of community and social services, including food banks and meal programs. Also the way to reach the Toronto Community Crisis Service.",
    phone: "211",
    altPhone: "TTY 1-888-340-1001 · Text 21166",
    hours: "24 hours",
    url: "https://211ontario.ca/",
    sources: [
      "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/mental-health-resources/",
      "https://stepstojustice.ca/legal-topic/housing-law/eviction/services/"
    ]
  },
  {
    id: "svc-daily-bread",
    cats: ["food"],
    level: "community",
    name: "Daily Bread Food Bank – find a food bank",
    desc: "Daily Bread supports over 100 member food banks in Toronto. No ID is required for a single person, but each program is different: some need an appointment or serve a specific area.",
    phone: "416-203-0050",
    next: "Find your closest food bank, check its hours and whether you need an appointment.",
    url: "https://www.dailybread.ca/",
    sources: ["https://www.dailybread.ca/?p=30135"]
  },
  {
    id: "svc-employment-ontario",
    cats: ["work"],
    level: "provincial",
    name: "Employment Ontario",
    desc: "Free one-on-one support from an employment counsellor: resume writing, interview training, skills training and job search help.",
    phone: "1-800-387-5656",
    altPhone: "416-326-5656 · TTY 1-866-533-6339",
    hours: "Mon–Fri, 8:30 a.m.–5 p.m.",
    url: "https://www.ontario.ca/page/employment-ontario",
    sources: [
      "https://www.ontario.ca/page/ministry-run-employment-ontario-offices",
      "https://www.ontario.ca/page/employment-ontario"
    ]
  },
  {
    id: "svc-fee-subsidy",
    cats: ["family"],
    level: "city",
    name: "Child Care Fee Subsidy",
    desc: "Helps families with the cost of licensed child care. There is a waitlist, so the City advises applying as soon as possible, even while expecting a child.",
    phone: "416-338-8888",
    next: "Apply online or by phone. If you receive Ontario Works, ask your caseworker. Contact the child care programs you like and tell them you are on the subsidy waitlist.",
    url: "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program",
    sources: [
      "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program"
    ]
  },
  {
    id: "svc-ohah",
    cats: ["seniors", "health"],
    level: "provincial",
    name: "Ontario Health atHome",
    desc: "Arranges government-funded home care and coordinates all applications and admissions to long-term care homes in Ontario.",
    phone: "1-833-515-1234",
    next: "Call to start a home care or long-term care assessment. You'll be connected to the office closest to you.",
    url: "https://ontariohealthathome.ca/",
    sources: [
      "https://www.ontario.ca/page/home-community-care",
      "https://ontariohealthathome.ca/",
      "https://www.ontario.ca/page/apply-long-term-care",
      "https://ontariohealthathome.ca/document/long-term-care-in-ontario/"
    ]
  },
  {
    id: "svc-seniors-helpline",
    cats: ["seniors"],
    level: "community",
    name: "Toronto Seniors Helpline (WoodGreen)",
    desc: "Information, supportive phone counselling, crisis assessment and system navigation for seniors and caregivers.",
    phone: "416-595-9618",
    hours: "Mon–Fri, 9 a.m.–6 p.m. (as listed by the City)",
    url: "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/mental-health-resources/",
    sources: [
      "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/mental-health-resources/"
    ]
  },
  {
    id: "svc-awhl",
    cats: ["legal", "family"],
    level: "community",
    name: "Assaulted Women's Helpline",
    desc: "24/7 crisis counselling, safety planning, emotional support and referrals, in many languages.",
    phone: "416-863-0511",
    altPhone: "1-866-863-0511 · TTY 1-866-863-7868",
    hours: "24 hours",
    url: "https://www.awhl.org",
    sources: ["https://www.canada.ca/en/women-gender-equality/gender-based-violence/crisis-lines.html"]
  },
  {
    id: "svc-khp",
    cats: ["youth"],
    level: "community",
    name: "Kids Help Phone",
    desc: "24/7 confidential support for anyone in Canada aged 5 to 29.",
    phone: "1-800-668-6868",
    altPhone: "Text CONNECT to 686868",
    hours: "24 hours",
    url: "https://kidshelpphone.ca/",
    sources: ["https://www.canada.ca/en/women-gender-equality/gender-based-violence/get-help-now.html"]
  },
  {
    id: "svc-serviceontario",
    cats: ["id"],
    level: "provincial",
    name: "ServiceOntario centres",
    desc: "Where you apply in person for an Ontario health card or Ontario Photo Card. Use the locator to find a centre and check whether you can book an appointment.",
    phone: "1-800-268-1154",
    altPhone: "416-314-5518 (Toronto) · TTY 1-800-387-5559",
    url: "https://www.ontario.ca/locations/serviceontario",
    sources: ["https://www.ontario.ca/page/documents-needed-get-health-card"]
  },
  {
    id: "svc-clasp-id",
    cats: ["id"],
    level: "community",
    name: "CLASP ID Clinic (Osgoode Hall Law School)",
    desc: "A community ID clinic that helps people get identification documents.",
    phone: "416-736-5029",
    url: "https://yorku.ca/osgoode/clasp/",
    sources: ["https://yorku.ca/osgoode/clasp/?p=312"]
  },
  {
    id: "svc-tpl-presto",
    cats: ["transit"],
    level: "city",
    name: "Complimentary PRESTO cards at Toronto Public Library",
    desc: "The TTC and Toronto Public Library provide free PRESTO cards to people who don't have one and may face challenges buying one, at participating branches.",
    phone: "416-397-5981",
    next: "Call Answerline to find a participating branch.",
    url: "https://tpl.ca/using-the-library/services/complimentary-presto-card-initiative/",
    sources: ["https://tpl.ca/using-the-library/services/complimentary-presto-card-initiative/"]
  },
  {
    id: "svc-tpl-wifi",
    cats: ["tech"],
    level: "city",
    name: "Free Wi-Fi at every library branch",
    desc: "Toronto Public Library offers free wireless internet at all branches. City Wi-Fi sites use the TOPublic network: no password or sign-up needed.",
    url: "https://tpl.ca/using-the-library/computer-services/",
    sources: ["https://tpl.ca/using-the-library/computer-services/", "https://www.toronto.ca/ConnectTO"]
  }
];

/* ------------------------------------------------------------------ Journey guides */
const GUIDES = {
  scammed: {
    title: "If you think you've been scammed",
    level: "federal",
    cat: "money",
    checked: "2026-12-03",
    summary:
      "Act quickly, write things down, and contact your bank, the police and the Canadian Anti-Fraud Centre. It isn't your fault, and reporting helps even if you didn't lose money.",
    who: "Anyone in Canada who sent money, shared personal or banking information, clicked a suspicious link, gave out ID, shared a password or code, or let someone into their device.",
    docs: [
      "Messages, emails, letters, receipts and screenshots",
      "Phone numbers, websites and payment details the scammer used",
      "Dates, times and amounts"
    ],
    where:
      "Your bank, your local police (Toronto Police: 416-808-2222, or online for fraud under $5,000) and the Canadian Anti-Fraud Centre (1-888-495-8501 or online).",
    steps: [
      "If you're in danger right now, call 911.",
      "Stay calm and gather everything: documents, receipts, and copies of emails and text messages.",
      "If you sent money: report it right away to the bank or service that transferred it. Use the number on your card or on its official website.",
      "If you sent money: report it to your local police and get a file number, then report it to the Canadian Anti-Fraud Centre online or at 1-888-495-8501.",
      "If you shared personal or banking information: tell your bank, change your passwords, and ask Equifax (1-800-465-7166) and TransUnion (1-800-663-9980) to add a fraud alert to your credit report.",
      "If you shared your SIN or think someone is using it: call Service Canada at 1-866-274-6627.",
      "If you clicked a suspicious link: if you typed nothing, close the page. If you entered a password, change it on the real website, which you open yourself. If you entered card or bank details, call your bank.",
      "Forward scam texts to 7726 (SPAM) for free, and forward fake emails to the official reporting address of the organization they pretended to be. Between's Verify Before You Trust lists these addresses.",
      "If you gave out ID: report it to the police and the Canadian Anti-Fraud Centre. For a passport, call the Passport Program at 1-800-567-6868. For Ontario ID such as a health card or driver's licence, contact ServiceOntario (1-800-267-8097).",
      "If you shared a password or one-time code: change that password everywhere you use it, and call your bank right away if it was for banking.",
      "If you gave someone remote access to your device: call your bank, have the device professionally checked and cleaned for malware, then change your banking, email and social media passwords.",
      "Over the next weeks, check your mail, bank statements and credit report for anything you don't recognize, and tell your phone company about unusual charges.",
      "Be careful of anyone who offers to get your money back for a fee, including people claiming to be from the Anti-Fraud Centre or the police. Never send recovery money."
    ],
    expect:
      "Reporting may not get your money back. Interac e-Transfers can't be reversed once they're accepted, and cryptocurrency usually can't be either. Reporting still helps the police and protects other people: the Canadian Anti-Fraud Centre estimates that fewer than 5% of fraud victims report it.",
    next: "Before you reply to a call, text, email or link in future, check it with Between's Verify Before You Trust (in Ask Between). It compares numbers, email addresses and websites with official contacts, on your device only.",
    contacts: [
      { label: "Canadian Anti-Fraud Centre", phone: "1-888-495-8501" },
      { label: "Toronto Police (non-emergency)", phone: "416-808-2222" },
      { label: "Equifax Canada (fraud alert)", phone: "1-800-465-7166" },
      { label: "TransUnion Canada (fraud alert)", phone: "1-800-663-9980" },
      { label: "Service Canada (someone is using your SIN)", phone: "1-866-274-6627" },
      { label: "Passport Program (lost or stolen passport)", phone: "1-800-567-6868" }
    ],
    links: [
      {
        label: "Report Cybercrime and Fraud (RCMP and Canadian Anti-Fraud Centre)",
        url: "https://reportcyberandfraud.canada.ca/"
      },
      {
        label: "What to do if you're a victim of fraud (Canadian Anti-Fraud Centre)",
        url: "https://antifraudcentre-centreantifraude.ca/scams-fraudes/victim-victime-eng.htm"
      },
      { label: "How to report fraud (Toronto Police)", url: "https://www.tps.ca/fraud/" },
      {
        label: "Report spam texts to 7726 (Get Cyber Safe)",
        url: "https://www.getcybersafe.gc.ca/en/blogs/reporting-spam-text-messages-7726"
      }
    ],
    related: ["sin", "passport", "ohip-replace"],
    sources: [
      "https://antifraudcentre-centreantifraude.ca/scams-fraudes/victim-victime-eng.htm",
      "https://antifraudcentre-centreantifraude.ca/report-signalez-eng.htm",
      "https://www.tps.ca/fraud/",
      "https://competition-bureau.canada.ca/en/node/369",
      "https://www.canada.ca/en/revenue-agency/corporate/scams-fraud/report-scam.html",
      "https://www.bmo.com/en-ca/main/personal/security-centre/security-checklist/",
      "https://www.equifax.ca/personal/education/identity/articles/-/learn/how-can-i-place-a-fraud-alert-on-my-equifax-credit-report/",
      "https://transunion.ca/assistance/fraud-victims-resources",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/lost-stolen-inaccessible-damaged-found.html",
      "https://www.ontario.ca/document/guide-programs-and-services-seniors/ontario-government-id",
      "https://www.interac.ca/en/?p=1152",
      "https://antifraudcentre-centreantifraude.ca/scams-fraudes/job-emploi-eng.htm",
      "https://www.getcybersafe.gc.ca/en/blogs/reporting-spam-text-messages-7726",
      "https://rogers.com/support/cyber-security/fraud-scams/report"
    ]
  },
  ohip: {
    title: "Get an Ontario health card (OHIP)",
    level: "provincial",
    cat: "id",
    summary: "OHIP pays for many health services. You apply once, in person, and get a health card when approved.",
    who: "Ontario residents who meet OHIP eligibility rules, including your status in Canada and living in Ontario.",
    docs: [
      "A completed Registration for Ontario Health Insurance Coverage form",
      "3 separate original documents from the official list: one proving OHIP-eligible status (for example citizenship, PR, or certain permits), one proving Ontario residency, and one proving identity",
      "Photocopies are not accepted"
    ],
    where: "In person at a ServiceOntario centre. You can't apply for a first health card online.",
    steps: [
      "Download and fill in the registration form.",
      "Check the official document list and gather 3 originals.",
      "Find a ServiceOntario centre and see if you can book an appointment.",
      "Bring the form and documents. Your photo is taken there.",
      "Keep the transaction record you're given."
    ],
    expect:
      "There's no waiting period: if you're eligible, your coverage starts once you're approved. Your card is mailed to you.",
    next: "No health card yet? Health811 (call 811) gives free nurse advice without OHIP, and some community health centres serve people without coverage.",
    contacts: [
      { label: "ServiceOntario (Toronto)", phone: "416-314-5518" },
      { label: "ServiceOntario toll-free", phone: "1-800-268-1154" }
    ],
    links: [
      { label: "Apply for OHIP (Ontario.ca)", url: "https://www.ontario.ca/page/apply-ohip-and-get-health-card" },
      { label: "Documents needed", url: "https://www.ontario.ca/page/documents-needed-get-health-card" },
      { label: "Find a ServiceOntario centre", url: "https://www.ontario.ca/locations/serviceontario" }
    ],
    related: ["svc-health811", "svc-uninsured", "svc-clasp-id"],
    sources: [
      "https://www.ontario.ca/page/apply-ohip-and-get-health-card",
      "https://www.ontario.ca/page/documents-needed-get-health-card",
      "https://www.ontario.ca/health-and-wellness/health-card-services"
    ]
  },
  "ohip-replace": {
    title: "Renew, replace or update a health card",
    level: "provincial",
    cat: "id",
    summary:
      "Renewing, switching to a photo card, or replacing a lost, stolen or damaged card uses the same official document list as a first card.",
    who: "Current OHIP members.",
    docs: [
      "Original identification documents from the official list (no photocopies)",
      "If you have been outside Ontario for a long period, you may have to re-apply. Call ServiceOntario to check."
    ],
    where: "ServiceOntario. Some renewals can be done online through a ServiceOntario account.",
    steps: [
      "Check the documents list for your situation (renew, switch, replace or update).",
      "Gather original documents.",
      "Renew online if offered for you, or visit a ServiceOntario centre."
    ],
    expect: "Your new card is mailed to you.",
    next: "Lost your card? Ontario.ca has a page for reporting and replacing a lost or stolen card.",
    contacts: [{ label: "ServiceOntario (Toronto)", phone: "416-314-5518" }],
    links: [
      {
        label: "Health card services (Ontario.ca)",
        url: "https://www.ontario.ca/health-and-wellness/health-card-services"
      },
      { label: "Documents needed", url: "https://www.ontario.ca/page/documents-needed-get-health-card" }
    ],
    related: ["svc-serviceontario"],
    sources: [
      "https://www.ontario.ca/health-and-wellness/health-card-services",
      "https://www.ontario.ca/page/documents-needed-get-health-card"
    ]
  },
  "photo-card": {
    title: "Get an Ontario Photo Card",
    level: "provincial",
    cat: "id",
    summary: "Official government photo ID for Ontario residents who don't drive.",
    who: "Ontario residents aged 16 or older who do not have a driver's licence. You don't need to be a PR or citizen.",
    docs: [
      "Original identity documents proving your legal name, date of birth and signature (not expired)",
      "Any existing driver's licence or photo ID card you hold must be surrendered",
      "Tell ServiceOntario if you have ever held an Ontario driver's licence"
    ],
    where: "In person at a ServiceOntario centre. Renewals without a new photo can be done online.",
    steps: [
      "Check the accepted documents on Ontario.ca.",
      "Visit a ServiceOntario centre (book ahead if possible).",
      "Your photo is taken there; you can't bring your own.",
      "Pay the fee."
    ],
    expect: "Cost: $35 to get or renew (may vary with your health card renewal date). Valid 5 years.",
    next: "If you later apply for a driver's licence, your Photo Card is cancelled.",
    contacts: [{ label: "ServiceOntario", phone: "1-866-532-3161" }],
    links: [{ label: "Ontario Photo Card (Ontario.ca)", url: "https://www.ontario.ca/page/ontario-photo-card" }],
    related: ["svc-serviceontario", "svc-clasp-id"],
    sources: ["https://www.ontario.ca/page/ontario-photo-card", "https://www.ontario.ca/photocard"]
  },
  "birth-cert": {
    title: "Get or replace an Ontario birth certificate",
    level: "provincial",
    cat: "id",
    summary:
      "A birth certificate proves identity and is often needed to get other ID. Only births registered in Ontario can get an Ontario certificate.",
    who: "People whose birth was registered in Ontario, or an authorized person such as a parent or guardian.",
    docs: [
      "The application (online, by mail, or in person at 47 Sheppard Avenue East, Toronto)",
      "A guarantor is required if the person is older than 9",
      "Ordering a replacement cancels the previously issued certificate"
    ],
    where: "Online, by mail, or in person at 47 Sheppard Ave E, Toronto.",
    steps: [
      "Choose the certificate type (some uses, like a child's passport, need the version with parental information).",
      "Find a guarantor if needed.",
      "Order online or by mail and pay the fee.",
      "Keep your order number to check status."
    ],
    expect: "Fees and delivery times depend on the service level. Check the official fee table before ordering.",
    next: "Born in another province? Contact that province's vital statistics office.",
    contacts: [],
    links: [
      {
        label: "Get or replace a birth certificate (Ontario.ca)",
        url: "https://www.ontario.ca/page/get-or-replace-ontario-birth-certificate"
      },
      { label: "Choosing a guarantor", url: "https://www.ontario.ca/page/choosing-guarantor-birth-certificate" }
    ],
    related: ["svc-clasp-id"],
    sources: ["https://ontario.ca/birthcertificate", "https://www.ontario.ca/page/choosing-guarantor-birth-certificate"]
  },
  sin: {
    title: "Apply for a Social Insurance Number (SIN)",
    level: "federal",
    cat: "id",
    summary: "A SIN is a 9-digit number you need to work in Canada and to get government programs and benefits.",
    who: "Canadian citizens, permanent residents and temporary residents allowed to work.",
    docs: [
      "1 primary identity document proving your status in Canada",
      "1 secondary document confirming your identity (in some cases)",
      "Online: clear digital copies of both sides. By mail or in person: originals"
    ],
    where: "Online, by mail, or in person at a Service Canada Centre. There is no fee.",
    steps: [
      "Check which documents you need for your situation on Canada.ca.",
      "Apply online, or visit a Service Canada Centre with original documents.",
      "Keep your SIN private. Don't store the full number in BETWEEN notes."
    ],
    expect: "Your number is confirmed by Service Canada.",
    next: "Already have a SIN but lost the card or letter? Canada.ca explains how to find or get a copy of your SIN.",
    contacts: [{ label: "Service Canada", phone: "1-800-622-6232" }],
    links: [
      {
        label: "Required documents for SIN (Canada.ca)",
        url: "https://www.canada.ca/en/employment-social-development/services/sin/before-applying.html"
      }
    ],
    related: [],
    sources: [
      "https://www.canada.ca/en/employment-social-development/services/sin/before-applying/",
      "https://www.canada.ca/en/employment-social-development/services/sin/required-documents"
    ]
  },
  passport: {
    title: "Apply for a Canadian passport",
    level: "federal",
    cat: "id",
    summary: "A passport is a travel document for Canadian citizens. Renewing is simpler than applying for a new one.",
    who: "Canadian citizens. A new adult passport needs proof of citizenship and an ID document.",
    docs: [
      "The adult application form (PPTC 153), or the renewal form if you qualify",
      "Proof of Canadian citizenship (for example a birth certificate if born in Canada)",
      "At least 1 valid document supporting your identity",
      "Passport photos"
    ],
    where: "In person or by mail. Check Canada.ca for options and current processing times.",
    steps: [
      "Check whether you can renew instead.",
      "Download and complete the form.",
      "Gather proof of citizenship and ID.",
      "Get photos and submit."
    ],
    expect:
      "Adult fees listed on Canada.ca start at $120 (5-year) and $160 (10-year). Canada.ca notes that most fees increased as of March 31, 2026, so check the current fee before paying.",
    next: "Lost your passport? Report it first; Canada.ca explains how.",
    contacts: [],
    links: [
      {
        label: "Passports (Canada.ca)",
        url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports.html"
      }
    ],
    related: ["birth-cert"],
    sources: [
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/new-adult-passport/apply.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/new-adult-passport/apply-submit-fees.html"
    ]
  },
  "pr-card": {
    title: "Get, renew or replace a Permanent Resident card",
    level: "federal",
    cat: "newcomer",
    summary: "A PR card proves your permanent resident status, and you need it to return to Canada after travel.",
    who: "Permanent residents. New PRs usually get their first card by mail.",
    docs: [
      "The PR card application (IMM 5444), which you can start online in the Permanent Residence Portal",
      "Photos that meet the specifications",
      "If lost or stolen, you must report what happened before you apply"
    ],
    where: "Online through the Permanent Residence Portal, or by mail.",
    steps: [
      "Check you're eligible. Don't renew if your card is valid for more than 9 months, unless your name or gender changed.",
      "Apply online or by mail and pay the fee.",
      "Keep your address up to date with IRCC."
    ],
    expect: "Fee listed on Canada.ca: $50.",
    next: "Outside Canada without a valid card? You need a PR travel document to return.",
    contacts: [],
    links: [
      {
        label: "PR card (Canada.ca)",
        url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/new-immigrants/pr-card/how-to-apply.html"
      }
    ],
    related: [],
    sources: [
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/new-immigrants/pr-card/how-to-apply.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/new-immigrants/pr-card/apply-renew-replace.html"
    ]
  },
  shelter: {
    title: "Find emergency shelter tonight",
    level: "city",
    cat: "housing",
    summary:
      "In Toronto, shelter spaces are assigned through Central Intake, a 24/7 phone line. BETWEEN does not show shelter vacancies.",
    who: "Anyone in Toronto who needs a place to stay tonight.",
    docs: ["You don't need documents to call."],
    where:
      "Call Central Intake at 416-338-4766 (toll-free 1-877-338-3398) or 311. In-person support is also available through the Streets to Homes Assessment and Referral Centre.",
    steps: [
      "Call Central Intake.",
      "A caseworker asks about your needs (for example family, couple, pets, accessibility).",
      "They look for an available space that fits and refer you.",
      "If nothing fits right now, ask when to call back and about drop-ins and respite sites."
    ],
    expect:
      "You may not be offered a space on the first call, depending on availability. Some shelters (for example for people leaving violence) are confidential and not publicly listed.",
    next: "Women experiencing abuse can call the Assaulted Women's Helpline (416-863-0511) for shelter intake. You can also look for warm places and washrooms on the map.",
    contacts: [
      { label: "Central Intake", phone: "416-338-4766" },
      { label: "Toll-free", phone: "1-877-338-3398" },
      { label: "Street outreach", phone: "311" }
    ],
    links: [
      {
        label: "Central Intake (toronto.ca)",
        url: "https://www.toronto.ca/community-people/housing-shelter/homeless-help/central-intake/"
      },
      { label: "Homelessness services", url: "https://toronto.ca/homelesshelp" }
    ],
    related: ["svc-awhl", "svc-211"],
    mapLayers: ["washrooms", "libraries", "wifi"],
    sources: [
      "https://www.toronto.ca/community-people/housing-shelter/homeless-help/central-intake/",
      "https://www.toronto.ca/community-people/housing-shelter/shelters/"
    ]
  },
  eviction: {
    title: "Got an eviction notice for unpaid rent (N4)",
    level: "provincial",
    cat: "housing",
    summary:
      "An N4 notice is the first step a landlord takes, not an eviction order. Only the Landlord and Tenant Board (LTB) can order an eviction after a hearing.",
    who: "Tenants in Ontario covered by the Residential Tenancies Act.",
    docs: [
      "The notice itself: check its title and form number (N4, N5, N12, etc.)",
      "Your lease, if you have one, and proof of rent payments"
    ],
    where: "The LTB is a provincial tribunal. Free legal help comes from community legal clinics.",
    steps: [
      "Read the termination date on the notice.",
      "If you agree you owe the amount, paying it all by the termination date voids the notice. For N4s given on or after September 21, 2026, that date can be as little as 7 days away for monthly tenancies.",
      "If you can't pay, contact the Toronto Rent Bank right away.",
      "If you disagree, or the landlord files with the LTB, call a community legal clinic.",
      "If the landlord applies, you'll get a Notice of Hearing. Go to the hearing; tenant duty counsel can help."
    ],
    expect:
      "You do not have to move out by the date on an N4 notice. The landlord would have to apply to the LTB and win at a hearing first.",
    next: "Received a different notice (N5, N12, N13)? Rules and deadlines differ. Call a legal clinic.",
    contacts: [
      { label: "Toronto Rent Bank", phone: "416-397-7368" },
      { label: "Legal Aid Ontario (clinics)", phone: "1-800-668-8258" }
    ],
    links: [
      {
        label: "Understand & prevent evictions (toronto.ca)",
        url: "https://www.toronto.ca/community-people/housing-shelter/rental-housing-rights-information/understand-prevent-evictions/"
      },
      { label: "What to do if you get an N4 (ACTO)", url: "https://www.acto.ca/documents/n4_notice_eviction/" }
    ],
    related: ["svc-rent-bank", "svc-legal-aid"],
    sources: [
      "https://tribunalsontario.ca/documents/ltb/Brochures/If%20a%20Tenant%20Does%20Not%20Pay%20Rent.html",
      "https://www.toronto.ca/community-people/housing-shelter/rental-housing-rights-information/understand-prevent-evictions/",
      "https://moneysense.ca/spend/real-estate/renting/ontario-rental-rules-new-changes-september-2026/"
    ]
  },
  "rent-help": {
    title: "Get help paying rent or a deposit",
    level: "city",
    cat: "housing",
    summary: "The Toronto Rent Bank gives grants for rent arrears and rental deposits.",
    who: "Toronto renters behind on rent, or moving into a Toronto rental. Income and other criteria apply.",
    docs: [
      "Identification (you can apply without it; an intake worker will help)",
      "Information about your tenancy and arrears"
    ],
    where: "Online at the Toronto Rent Bank application site, or by phone.",
    steps: [
      "Check the screening questions.",
      "Apply online or call 416-397-7368 (Mon–Fri, 9 a.m.–4:30 p.m.).",
      "An intake worker reviews your situation."
    ],
    expect:
      "The maximum grant for rent arrears is listed by the City as up to $5,000. You may still apply if you owe more.",
    next: "Behind on hydro or gas instead? See the Emergency Energy Fund and LEAP in Resources, Benefits & Grants. On Ontario Works or ODSP? Ask your caseworker about the Housing Stabilization Fund.",
    contacts: [{ label: "Toronto Rent Bank", phone: "416-397-7368" }],
    links: [
      { label: "Toronto Rent Bank (toronto.ca)", url: "https://www.toronto.ca/rentbank" },
      { label: "Apply online", url: "https://applicant.torontorentbank.ca/" }
    ],
    related: ["svc-rent-bank", "svc-eef"],
    sources: [
      "https://www.toronto.ca/rentbank",
      "https://www.toronto.ca/community-people/employment-social-support/housing-support/financial-housing-support/toronto-rent-bank/"
    ]
  },
  rgi: {
    title: "Apply for subsidized (RGI) housing",
    level: "city",
    cat: "housing",
    summary: "Rent-Geared-to-Income housing sets rent at about 30% of household income. Wait times are long.",
    who: "Low-income households that meet City eligibility rules. Priority groups exist, including people who have experienced domestic abuse or human trafficking.",
    docs: [
      "Information for every household member",
      "Income documents, including Notices of Assessment from your tax return (a temporary waiver may be possible)"
    ],
    where: "Online through MyAccesstoHousingTO. Help: Application Support Centre, 416-338-8888.",
    steps: [
      "Check eligibility.",
      "Create a MyAccesstoHousingTO account and apply.",
      "Choose the buildings or wards you're interested in.",
      "Express interest in vacancies posted every two weeks. You won't get an offer if you don't.",
      "Keep your information and Notice of Assessment up to date, and complete the 24-month review, or you may lose your place."
    ],
    expect:
      "Applicants are generally served first-come, first-served unless they have priority access. A Single Offer Rule applies.",
    next: "Need housing now? See emergency shelter and the Rent Bank.",
    contacts: [{ label: "Application Support Centre", phone: "416-338-8888" }],
    links: [
      {
        label: "Apply for RGI housing (toronto.ca)",
        url: "https://www.toronto.ca/community-people/employment-social-support/housing-support/rent-geared-to-income-subsidy/applying-for-rent-geared-to-income-housing"
      }
    ],
    related: ["svc-rgi"],
    sources: [
      "https://www.toronto.ca/community-people/employment-social-support/housing-support/rent-geared-to-income-subsidy/applying-for-rent-geared-to-income-housing",
      "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/choice-based-housing-offer/"
    ]
  },
  "ontario-works": {
    title: "Apply for Ontario Works",
    level: "provincial",
    cat: "money",
    summary: "Money for food and housing if you are in financial need, plus help finding work.",
    who: "People in Ontario in financial need. Your income, assets, living situation and family size are considered. Only Ontario Works can decide if you qualify.",
    docs: [
      "SIN, OHIP cards, birth certificates or immigration papers for everyone on the application",
      "Tax returns and banking information",
      "An email address to apply online"
    ],
    where:
      "Online (24/7, about 20–30 minutes) or by phone at 1-888-999-1142. In Toronto, documents can be uploaded through MyBenefits or dropped off at a Toronto Employment & Social Services office.",
    steps: [
      "Gather information for you and family members who live with you.",
      "Apply online or by phone (one application for the household).",
      "A caseworker contacts you to verify your information.",
      "Report changes through MyBenefits once you receive assistance."
    ],
    expect: "In an emergency, Toronto also offers short-term Emergency Assistance.",
    next: "Have a disability? You can apply for Ontario Works and ODSP at the same time.",
    contacts: [{ label: "Social Assistance Contact Centre", phone: "1-888-999-1142" }],
    links: [
      { label: "Ontario Works (Ontario.ca)", url: "https://www.ontario.ca/page/ontario-works" },
      {
        label: "Ontario Works in Toronto",
        url: "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works"
      }
    ],
    related: ["svc-odsp"],
    sources: [
      "https://ontario.ca/page/ontario-works",
      "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works"
    ]
  },
  odsp: {
    title: "Apply for ODSP",
    level: "provincial",
    cat: "money",
    summary: "Income support and health benefits for people with disabilities in financial need.",
    who: "18 or older, living in Ontario, with assets within limits, and usually meeting the ODSP definition of a person with a disability.",
    docs: ["Financial information for your household", "Medical information completed later in the process"],
    where: "Online (20–30 minutes), by phone at 1-888-999-1142, or through your Ontario Works caseworker.",
    steps: [
      "Apply online or by phone.",
      "Your financial eligibility is checked first.",
      "You then complete the disability determination.",
      "If you need money right away, apply for Ontario Works at the same time."
    ],
    expect: "Decisions can be appealed. In Toronto, a written request is due within 30 days of the decision.",
    next: "A community legal clinic can help with ODSP applications and appeals.",
    contacts: [{ label: "Social Assistance Contact Centre", phone: "1-888-999-1142" }],
    links: [{ label: "ODSP (Ontario.ca)", url: "https://www.ontario.ca/page/ontario-disability-support-program" }],
    related: ["svc-legal-aid", "svc-ow"],
    sources: [
      "https://www.ontario.ca/page/ontario-disability-support-program",
      "https://www.toronto.ca/community-people/employment-social-support/health-support/disability-support"
    ]
  },
  ei: {
    title: "Apply for Employment Insurance",
    level: "federal",
    cat: "money",
    summary: "Temporary income if you lost your job through no fault of your own.",
    who: "Decided by Service Canada after you apply.",
    docs: [
      "SIN",
      "Records of Employment (ROE) for jobs in the past year (you can apply before you have them)",
      "Banking information for direct deposit"
    ],
    where: "Online at Canada.ca (about 1 hour).",
    steps: [
      "Apply as soon as you stop working.",
      "Sign up for direct deposit.",
      "Check your ROEs in My Service Canada Account."
    ],
    expect: "Applying more than 4 weeks after your last day of work may cost you benefits.",
    next: "Not eligible? Ontario Works may help.",
    contacts: [{ label: "Service Canada", phone: "1-800-622-6232" }],
    links: [
      {
        label: "EI regular benefits: Apply (Canada.ca)",
        url: "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html"
      }
    ],
    related: ["svc-ow", "svc-employment-ontario"],
    sources: ["https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html"]
  },
  "benefits-taxes": {
    title: "Get benefits by filing your taxes",
    level: "federal",
    cat: "money",
    summary:
      "Many federal payments, including the Canada child benefit and the Canada Groceries and Essentials Benefit (formerly the GST/HST credit), depend on filing a tax return every year, even with no income.",
    who: "Residents of Canada. Newcomers apply with Form RC151 (or RC66 with children) for their first year.",
    docs: ["Your SIN", "Income slips, if any"],
    where: "Canada Revenue Agency (CRA).",
    steps: [
      "File your return by April 30 each year.",
      "Newcomers: apply for benefits as soon as you arrive.",
      "Keep your address up to date with the CRA."
    ],
    expect: "Payments may stop for a while if you file late.",
    next: "Look for free tax clinics through 211.",
    contacts: [],
    links: [
      {
        label: "Child and family benefits (Canada.ca)",
        url: "https://www.canada.ca/en/revenue-agency/services/child-family-benefits.html"
      },
      {
        label: "Canada Groceries and Essentials Benefit (formerly the GST/HST credit)",
        url: "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html"
      }
    ],
    related: ["svc-ccb", "svc-gst", "svc-211"],
    sources: [
      "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html",
      "https://www.canada.ca/en/revenue-agency/services/tax/individuals/educational-programs/accessing-benefits-credits.html"
    ]
  },
  "health-no-ohip": {
    title: "Get health care without OHIP",
    level: "community",
    cat: "health",
    summary:
      "If you don't have OHIP or a health card yet, because of your status, a lost card or no ID, you can still get some care in Toronto.",
    who: "Anyone in Toronto without health coverage, including newcomers, refugee claimants and people experiencing homelessness.",
    docs: [
      "Clinics will tell you what they need. Many don't require OHIP.",
      "Lost your ID? The CLASP ID Clinic helps people get identification documents."
    ],
    where:
      "Community health centres and non-insured clinics; Health811 for nurse advice; doctors and nurses in shelters and drop-ins.",
    steps: [
      "Life-threatening emergency: call 911 or go to an emergency department. Without any health coverage, the hospital will bill you.",
      "For advice anytime, call Health811 (811). No OHIP number is needed.",
      "For ongoing care, contact a non-insured clinic or community health centre.",
      "Living in a shelter or on the street? Inner City Health Associates doctors and nurses work in Toronto shelters and drop-ins.",
      "Refugee claimant? The Interim Federal Health Program may cover you.",
      "If you may be eligible for OHIP, apply now: there's no waiting period."
    ],
    expect:
      "Availability and appointments vary by clinic. On Ontario Works or ODSP? Government-funded physiotherapy doesn't need a health card.",
    next: "Apply for OHIP as soon as you may be eligible, or replace a lost card.",
    contacts: [
      { label: "Health811", phone: "811" },
      { label: "Emergency", phone: "911" }
    ],
    links: [
      { label: "Apply for OHIP (Ontario.ca)", url: "https://www.ontario.ca/page/apply-ohip-and-get-health-card" },
      {
        label: "Health services for newcomers (toronto.ca)",
        url: "https://www.toronto.ca/community-people/health-wellness-care/health-services-for-newcomers/"
      }
    ],
    related: ["svc-uninsured", "svc-health811", "svc-icha", "svc-clasp-id", "ohip", "ifhp"],
    sources: [
      "https://www.ontario.ca/page/apply-ohip-and-get-health-card",
      "https://www.toronto.ca/community-people/health-wellness-care/health-services-for-newcomers/",
      "https://accessalliance.ca/programs-services/primary-health-care-services/non-insured-clinic/",
      "https://www.icha-toronto.ca/",
      "https://www.ontario.ca/page/physiotherapy-clinics-government-funded"
    ]
  },
  "mental-health": {
    title: "Mental health and crisis support",
    level: "city",
    cat: "health",
    summary:
      "Know which line to call. 911 is for immediate danger. 988 is for suicide crisis. 211 connects you to Toronto's mobile crisis service and other supports.",
    who: "Anyone.",
    docs: [],
    where: "By phone or text.",
    steps: [
      "Immediate danger: call 911.",
      "Thinking about suicide, or worried about someone: call or text 988.",
      "Mental health crisis in Toronto (16+): call 211 for the Toronto Community Crisis Service.",
      "Not urgent but want to talk to a nurse: call 811.",
      "Ongoing anxiety or depression (18+)? Ontario Structured Psychotherapy offers free cognitive behavioural therapy (CBT). Ask a doctor, nurse practitioner or other health professional to refer you; in some areas you can refer yourself. In Toronto, CAMH coordinates the program."
    ],
    expect: "These services are free.",
    next: "",
    contacts: [
      { label: "Emergency", phone: "911" },
      { label: "Suicide Crisis Helpline", phone: "988" },
      { label: "Toronto Community Crisis Service", phone: "211" }
    ],
    links: [
      { label: "Toronto Community Crisis Service", url: "https://www.toronto.ca/CrisisService" },
      {
        label: "Ontario Structured Psychotherapy (Ontario.ca)",
        url: "https://www.ontario.ca/page/mental-health-services"
      },
      {
        label: "Mental health resources (toronto.ca)",
        url: "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/mental-health-resources/"
      }
    ],
    related: ["svc-tccs", "svc-988", "svc-osp"],
    sources: [
      "https://www.toronto.ca/CrisisService",
      "https://988.ca/get-help/what-to-expect",
      "https://www.ontario.ca/page/mental-health-services"
    ]
  },
  "find-work": {
    title: "Find work with free help",
    level: "provincial",
    cat: "work",
    summary: "Employment Ontario counsellors help with resumes, interviews, training and job searching, at no cost.",
    who: "Job seekers in Ontario.",
    docs: ["Your resume if you have one (they can help you make one)", "A SIN to work in Canada"],
    where: "Employment Ontario offices, by phone, live chat or email.",
    steps: [
      "Call Employment Ontario or use their finder to locate an office near you.",
      "Book a one-on-one with a counsellor.",
      "Use library computers and Wi-Fi for applications."
    ],
    expect: "Services are free.",
    next: "Lost your job? Apply for EI within 4 weeks.",
    contacts: [{ label: "Employment Ontario", phone: "1-800-387-5656" }],
    links: [{ label: "Employment Ontario", url: "https://www.ontario.ca/page/employment-ontario" }],
    related: ["svc-employment-ontario", "svc-ei", "svc-tpl-wifi"],
    mapLayers: ["libraries", "wifi"],
    sources: ["https://www.ontario.ca/page/ministry-run-employment-ontario-offices"]
  },
  "child-care": {
    title: "Find licensed child care and help paying for it",
    level: "city",
    cat: "family",
    summary:
      "BETWEEN maps every licensed child care centre in the City's data. Fee subsidy has a waitlist, so apply early.",
    who: "Families in Toronto.",
    docs: ["For subsidy: documents to verify eligibility, submitted through My Child Care Account"],
    where: "Search centres on the map; apply for subsidy online or at 416-338-8888.",
    steps: [
      "Apply for a Child Care Fee Subsidy as early as possible (you can apply while expecting).",
      "Use the map to find centres; filter for subsidy agreements or the $10-a-day program.",
      "Contact centres directly; licensed spaces are capacity, not vacancies.",
      "Tell the centres you like that you're on the subsidy waitlist."
    ],
    expect: "Families with a subsidy may get an extra fee reduction at centres in the CWELCC program.",
    next: "For free drop-in programs for children 0–6, see EarlyON centres.",
    contacts: [{ label: "Children's Services", phone: "416-338-8888" }],
    links: [
      {
        label: "Child Care Fee Subsidy (toronto.ca)",
        url: "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program"
      }
    ],
    related: ["svc-fee-subsidy", "svc-ccb"],
    mapLayers: ["childcare", "earlyon"],
    sources: [
      "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program",
      "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/"
    ]
  },
  earlyon: {
    title: "Free programs for young children: EarlyON",
    level: "city",
    cat: "family",
    summary: "EarlyON Child and Family Centres offer free programs for children 0–6 and their parents or caregivers.",
    who: "Children 0–6 with a parent or caregiver.",
    docs: [],
    where: "232 centres across Toronto on the BETWEEN map, with drop-in hours and languages from City data.",
    steps: [
      "Open the EarlyON layer on the map.",
      "Check drop-in hours and languages.",
      "Call the centre to confirm before you go."
    ],
    expect: "Hours change by season.",
    next: "",
    contacts: [],
    links: [],
    related: ["svc-fee-subsidy"],
    mapLayers: ["earlyon"],
    sources: [
      "https://www.toronto.ca/community-people/children-parenting/children-programs-activities/child-family-programs-and-groups/child-family-programs/"
    ]
  },
  ltc: {
    title: "Apply for long-term care",
    level: "provincial",
    cat: "seniors",
    summary:
      "All applications and admissions to long-term care homes in Ontario are arranged by Ontario Health atHome, not by the homes themselves.",
    who: "People with care needs that can't be met at home but can be met in a long-term care home. A valid Ontario health card is required.",
    docs: [
      "Health assessment (arranged by Ontario Health atHome)",
      "Power of Attorney for Personal Care, if someone decides for you"
    ],
    where: "Ontario Health atHome: 1-833-515-1234.",
    steps: [
      "Call Ontario Health atHome for an assessment.",
      "Research and visit homes (the BETWEEN map shows homes in City data).",
      "Choose up to five homes for waitlists.",
      "When a bed is offered, you have 24 hours to accept."
    ],
    expect: "Wait times vary. Bed counts on the map are capacity, not availability.",
    next: "Want to stay home? Ask about home care.",
    contacts: [{ label: "Ontario Health atHome", phone: "1-833-515-1234" }],
    links: [
      { label: "Apply for long-term care (Ontario.ca)", url: "https://www.ontario.ca/page/apply-long-term-care" }
    ],
    related: ["svc-ohah", "svc-seniors-helpline"],
    mapLayers: ["ltc", "retirement"],
    sources: [
      "https://www.ontario.ca/page/apply-long-term-care",
      "https://ontariohealthathome.ca/?p=87",
      "https://ontariohealthathome.ca/document/long-term-care-in-ontario/"
    ]
  },
  food: {
    title: "Get food today",
    level: "community",
    cat: "family",
    summary:
      "Food banks and meal programs in Toronto are run by community organizations. 211 and Daily Bread list current locations and hours.",
    who: "Anyone who needs food.",
    docs: ["A single person doesn't need ID at Daily Bread member food banks, but each program is different."],
    where: "Call 211 or use Daily Bread's food bank finder.",
    steps: [
      "Call 211 or search Daily Bread for the nearest food bank.",
      "Check hours and whether an appointment is needed.",
      "Some food banks only serve certain areas, so check before travelling."
    ],
    expect:
      "BETWEEN doesn't yet have an official open dataset of food programs, so it points you to these directories instead of listing locations.",
    next: "",
    contacts: [
      { label: "211", phone: "211" },
      { label: "Daily Bread", phone: "416-203-0050" }
    ],
    links: [{ label: "Daily Bread – how it works", url: "https://www.dailybread.ca/?p=30135" }],
    related: ["svc-daily-bread", "svc-211"],
    sources: ["https://www.dailybread.ca/?p=30135"]
  }
};

/* ------------------------------------------------------------------ Journey structure */
const JOURNEY = [
  {
    id: "housing",
    icon: "home",
    title: "Housing and stability",
    blurb: "Shelter tonight, keeping your home, and longer-term housing.",
    topics: [
      { g: "shelter" },
      { g: "eviction" },
      { g: "rent-help" },
      { g: "rgi" },
      { s: "svc-legal-aid" },
      { s: "svc-eef" }
    ]
  },
  {
    id: "id",
    icon: "id",
    title: "Identification and documents",
    blurb: "Health card, photo ID, birth certificate, SIN and more.",
    topics: [
      { g: "ohip", featured: true },
      { g: "ohip-replace" },
      { g: "photo-card" },
      { g: "birth-cert" },
      { g: "sin" },
      { g: "passport" },
      { g: "pr-card" },
      { s: "svc-clasp-id" },
      { nav: "id-recovery" }
    ]
  },
  {
    id: "work",
    icon: "work",
    title: "Work and school",
    blurb: "Job search help, training and getting online.",
    topics: [{ g: "find-work" }, { g: "ei" }, { s: "svc-tpl-wifi" }]
  },
  {
    id: "money",
    icon: "money",
    title: "Financial support",
    blurb: "Income support, benefits and help with bills.",
    topics: [
      { g: "ontario-works" },
      { g: "odsp" },
      { g: "ei" },
      { g: "benefits-taxes" },
      { g: "rent-help" },
      { s: "svc-eef" },
      { nav: "benefits-check" },
      { g: "scammed" }
    ]
  },
  {
    id: "newcomer",
    icon: "globe",
    title: "Newcomer and settlement",
    blurb: "Documents, health care and benefits when you're new to Canada.",
    topics: [{ g: "pr-card" }, { g: "health-no-ohip" }, { g: "ohip" }, { g: "sin" }, { g: "benefits-taxes" }]
  },
  {
    id: "health",
    icon: "health",
    title: "Health and well-being",
    blurb: "Nurse advice, crisis lines and care without OHIP.",
    topics: [{ g: "mental-health" }, { s: "svc-health811" }, { g: "health-no-ohip" }, { g: "ohip" }]
  },
  {
    id: "family",
    icon: "family",
    title: "Family and community",
    blurb: "Child care, EarlyON, food and safety.",
    topics: [{ g: "child-care" }, { g: "earlyon" }, { g: "food" }, { s: "svc-ccb" }, { s: "svc-awhl" }]
  },
  {
    id: "seniors",
    icon: "seniors",
    title: "Senior services",
    blurb: "Long-term care, home care and support lines.",
    topics: [{ g: "ltc" }, { s: "svc-ohah" }, { s: "svc-seniors-helpline" }]
  }
];

/* ------------------------------------------------------------------ Resource directory categories */
const RESOURCE_CATS = [
  {
    id: "food",
    title: "Food and basic needs",
    layers: [],
    note: "There is no official open dataset of food banks in the files BETWEEN uses yet, so this category points to verified directories."
  },
  {
    id: "shelter",
    title: "Shelter and housing",
    layers: [],
    note: "Shelter locations are assigned through Central Intake. BETWEEN does not map shelters, because the only shelter location file provided is from 2012."
  },
  {
    id: "hygiene",
    title: "Washrooms and personal care",
    layers: ["washrooms"],
    note: "Showers and laundry aren't in the City files BETWEEN uses, except where a seasonal cool space lists showers."
  },
  {
    id: "safe",
    title: "Warm and safe places",
    layers: ["libraries", "pops", "cooling"],
    note: "Warming centres aren't in the downloaded data. Libraries are indoor public spaces. POPS are mostly outdoor. Cool spaces are summer only."
  },
  { id: "health", title: "Health and wellness", layers: [] },
  { id: "id", title: "Identification and documents", layers: [] },
  { id: "tech", title: "Internet, phone and technology", layers: ["wifi", "libraries"] },
  { id: "work", title: "Employment and education", layers: ["libraries"] },
  { id: "financial", title: "Financial support", layers: [] },
  { id: "newcomer", title: "Newcomer and refugee support", layers: [] },
  { id: "family", title: "Children and families", layers: ["earlyon", "childcare"], added: true },
  { id: "youth", title: "Youth", layers: [] },
  { id: "seniors", title: "Seniors", layers: ["ltc", "retirement"] },
  { id: "transit", title: "Transit and getting around", layers: ["presto"], added: true },
  { id: "legal", title: "Legal and community services", layers: [] },
  {
    id: "faith",
    title: "Places of worship",
    layers: ["worship"],
    added: true,
    note: "Places of worship from many faith traditions, as recorded in the City's open data. Faith traditions are shown as the City lists them. Call or check a website before you visit."
  },
  {
    id: "business",
    title: "Business and grants",
    layers: [],
    note: "No verified resources yet. BETWEEN won't list programs it hasn't checked."
  }
];

/* ------------------------------------------------------------------ Map layers */
const LAYERS = {
  washrooms: { title: "Washrooms", color: "#0E6E6B", glyph: "WC" },
  libraries: { title: "Libraries", color: "#3B4FA0", glyph: "L" },
  wifi: { title: "Free Wi-Fi", color: "#6A3FA0", glyph: "W" },
  cooling: { title: "Cool spaces (summer)", color: "#1A6FA3", glyph: "C", seasonal: true },
  earlyon: { title: "EarlyON centres", color: "#B8541F", glyph: "E" },
  childcare: { title: "Licensed child care", color: "#A0336A", glyph: "K" },
  ltc: { title: "Long-term care", color: "#5B6B1E", glyph: "LT" },
  retirement: { title: "Retirement homes", color: "#7A6A55", glyph: "R" },
  presto: { title: "PRESTO access", color: "#2C6E2F", glyph: "P" },
  pops: { title: "Public spaces (POPS)", color: "#566370", glyph: "S" },
  worship: { title: "Places of worship", color: "#8C5A12", glyph: "PW" },
  // Added 2026-12-02. src: where the records come from (shown on each place and on the Sources page).
  hospitals: { title: "Hospitals", color: "#B3261E", glyph: "H", src: "moh", level: "provincial" },
  emergency: { title: "Emergency departments", color: "#7A1712", glyph: "ER", src: "ed", level: "provincial" },
  chc: { title: "Community health centres", color: "#0B6E8A", glyph: "CH", src: "moh", level: "provincial" },
  pharmacies: { title: "Pharmacies", color: "#335C67", glyph: "Rx", src: "moh", level: "provincial" },
  serviceontario: { title: "ServiceOntario", color: "#4B3A8C", glyph: "SO", src: "so", level: "provincial" },
  servicecanada: { title: "Service Canada", color: "#9E2A4F", glyph: "SC", src: "sc", level: "federal" }
};
// Map sources other than City of Toronto open data, checked 2026-12-02 (see tools/build_health.py).
const LAYER_SOURCES = {
  moh: {
    label: "Ontario Ministry of Health open data (Service Provider Locations)",
    date: "2026-12-02",
    note: "Updated yearly. Ontario says these locations are for planning, not navigation. Confirm before you go."
  },
  ed: { label: "Checked by BETWEEN on each hospital's website", date: "2026-12-02", note: "Recheck every 3 months." },
  so: { label: "ontario.ca ServiceOntario location pages", date: "2026-12-02", note: "Hours can change on holidays." },
  sc: { label: "Service Canada office finder (canada.ca)", date: "2026-12-02", note: "Hours can change on holidays." }
};
// Maps shortcuts: place types for a need. `cat` keeps the old #/maps?cat= link for that category.
const MAP_SHORTCUTS = [
  { id: "hygiene", cat: "hygiene", layers: ["washrooms"] },
  { id: "safe", cat: "safe", layers: ["libraries", "pops", "cooling"] },
  { id: "tech", cat: "tech", layers: ["wifi", "libraries"] },
  { id: "family", cat: "family", layers: ["earlyon", "childcare"] },
  { id: "seniors", cat: "seniors", layers: ["ltc", "retirement"] },
  { id: "transit", cat: "transit", layers: ["presto"] },
  { id: "faith", cat: "faith", layers: ["worship"] },
  { id: "health", layers: ["emergency", "hospitals", "chc", "pharmacies"] },
  { id: "gov", layers: ["serviceontario", "servicecanada"] }
];

/* ------------------------------------------------------------------ Navigator workflows */
const NAVIGATOR = [
  {
    id: "id-recovery",
    title: "Replace lost identification",
    blurb: "Find out which ID to get first and what to bring.",
    minutes: 3,
    questions: [
      {
        id: "born",
        q: "Where were you born?",
        opts: [
          ["on", "In Ontario"],
          ["ca", "Elsewhere in Canada"],
          ["out", "Outside Canada"]
        ]
      },
      {
        id: "have",
        q: "Which of these do you still have?",
        multi: true,
        opts: [
          ["bc", "Birth certificate"],
          ["hc", "Ontario health card"],
          ["pc", "Photo ID (photo card, driver's licence or passport)"],
          ["sin", "SIN"],
          ["pr", "PR card or citizenship document"],
          ["none", "None of these"]
        ]
      },
      {
        id: "need",
        q: "What do you need ID for most right now?",
        opts: [
          ["health", "Health care"],
          ["money", "Income support or benefits"],
          ["work", "A job"],
          ["housing", "Housing or a lease"],
          ["all", "Not sure / everything"]
        ]
      }
    ],
    plan(a) {
      const have = new Set(a.have || []);
      const steps = [];
      if (!have.has("bc") && a.born === "on")
        steps.push({
          t: "Order an Ontario birth certificate (online or 47 Sheppard Ave E). You'll need a guarantor if you're older than 9.",
          g: "birth-cert"
        });
      if (!have.has("bc") && a.born === "ca")
        steps.push({
          t: "Contact the vital statistics office of the province where you were born for a birth certificate."
        });
      if (!have.has("pr") && a.born === "out")
        steps.push({
          t: "Replace your PR card or citizenship proof through IRCC. Report a lost card first.",
          g: "pr-card"
        });
      if (!have.has("hc"))
        steps.push({
          t: "Apply for or replace your Ontario health card at ServiceOntario. Bring 3 original documents.",
          g: have.has("bc") || have.has("pr") ? "ohip-replace" : "ohip"
        });
      if (!have.has("pc"))
        steps.push({ t: "Get an Ontario Photo Card at ServiceOntario ($35) if you don't drive.", g: "photo-card" });
      if (!have.has("sin"))
        steps.push({ t: "Replace or apply for your SIN through Service Canada. It's free.", g: "sin" });
      steps.push({ t: "Stuck without any documents? Contact an ID clinic for help.", s: "svc-clasp-id" });
      if (a.need === "health")
        steps.push({ t: "While you wait: Health811 (call 811) gives nurse advice without OHIP.", s: "svc-health811" });
      if (a.need === "money")
        steps.push({
          t: "You can apply to the Toronto Rent Bank without ID; an intake worker will help. Ontario Works asks for documents, so tell them what's missing.",
          s: "svc-rent-bank"
        });
      return {
        title: "Your ID recovery plan",
        note: "Order matters: a birth certificate or status document usually comes first, because other ID asks for it. Check each official page for the exact documents.",
        steps
      };
    }
  },
  {
    id: "benefits-check",
    title: "See what support might fit",
    blurb: "Answer a few questions to see which programs are worth checking. This is not an eligibility decision.",
    minutes: 2,
    questions: [
      {
        id: "now",
        q: "Do you need money for food or housing right now?",
        opts: [
          ["y", "Yes"],
          ["n", "No"]
        ]
      },
      {
        id: "job",
        q: "Did you lose a job in the last 4 weeks?",
        opts: [
          ["y", "Yes"],
          ["n", "No"]
        ]
      },
      {
        id: "dis",
        q: "Do you have a disability or long-term health condition that affects daily life or work?",
        opts: [
          ["y", "Yes"],
          ["n", "No"],
          ["u", "Prefer not to say"]
        ]
      },
      {
        id: "kids",
        q: "Do you have children under 18 living with you?",
        opts: [
          ["y", "Yes"],
          ["n", "No"]
        ]
      },
      {
        id: "rent",
        q: "Are you behind on rent or utility bills?",
        opts: [
          ["y", "Yes"],
          ["n", "No"]
        ]
      },
      {
        id: "tax",
        q: "Did you file a tax return last year?",
        opts: [
          ["y", "Yes"],
          ["n", "No"],
          ["u", "Not sure"]
        ]
      }
    ],
    plan(a) {
      const steps = [];
      if (a.now === "y")
        steps.push({
          t: "Ontario Works may be worth applying for. Apply online or call 1-888-999-1142.",
          g: "ontario-works"
        });
      if (a.dis === "y")
        steps.push({
          t: "ODSP may be worth looking into. You can apply for Ontario Works and ODSP together.",
          g: "odsp"
        });
      if (a.job === "y")
        steps.push({
          t: "Apply for Employment Insurance now. Waiting more than 4 weeks after your last day may cost you benefits.",
          g: "ei"
        });
      if (a.rent === "y")
        steps.push({
          t: "Behind on rent: call the Toronto Rent Bank at 416-397-7368. Behind on utilities: see the Emergency Energy Fund (its phone number is being confirmed) and LEAP.",
          g: "rent-help"
        });
      if (a.kids === "y")
        steps.push({
          t: "Make sure you receive the Canada child benefit, and consider a Child Care Fee Subsidy.",
          s: "svc-ccb"
        });
      if (a.tax !== "y")
        steps.push({ t: "File your taxes, even with no income. Many benefits depend on it.", g: "benefits-taxes" });
      if (!steps.length)
        steps.push({
          t: "None of these programs stood out from your answers. Call 211 to talk through other options.",
          s: "svc-211"
        });
      return {
        title: "Programs to look into",
        note: "Only each program can decide if you qualify. These are suggestions based on your answers, not decisions.",
        steps
      };
    }
  },
  {
    id: "notice",
    title: "I got a notice from my landlord",
    blurb: "Understand what the notice means and what to do next.",
    minutes: 2,
    questions: [
      {
        id: "form",
        q: "What does the top of the notice say?",
        opts: [
          ["n4", "N4 – non-payment of rent"],
          ["other", "Another N form (N5, N12, N13…)"],
          ["hearing", "Notice of Hearing from the Landlord and Tenant Board"],
          ["order", "Eviction order from the LTB"],
          ["unsure", "I'm not sure"]
        ]
      },
      {
        id: "pay",
        q: "Can you pay what's owed by the date on the notice?",
        opts: [
          ["y", "Yes"],
          ["part", "Part of it"],
          ["n", "No"]
        ],
        when: (a) => a.form === "n4"
      }
    ],
    plan(a) {
      const steps = [];
      if (a.form === "n4") {
        steps.push({
          t: "An N4 is not an eviction order. Only the LTB can order an eviction after a hearing.",
          g: "eviction"
        });
        if (a.pay === "y")
          steps.push({ t: "Paying the full amount by the termination date voids the notice. Keep proof of payment." });
        else steps.push({ t: "Call the Toronto Rent Bank right away: 416-397-7368.", s: "svc-rent-bank" });
        steps.push({ t: "If you disagree with the amount, call a community legal clinic.", s: "svc-legal-aid" });
      } else if (a.form === "hearing") {
        steps.push({ t: "Go to your hearing. Free tenant duty counsel can advise you before it." });
        steps.push({ t: "Call a community legal clinic now to prepare.", s: "svc-legal-aid" });
      } else if (a.form === "order") {
        steps.push({
          t: "Call a community legal clinic today. Ask about your options and deadlines.",
          s: "svc-legal-aid"
        });
        steps.push({
          t: "If you may lose housing, call Central Intake for shelter options: 416-338-4766.",
          g: "shelter"
        });
      } else {
        steps.push({
          t: "Different notices have different rules and deadlines. Write down the form number at the top."
        });
        steps.push({ t: "Call a community legal clinic for advice about your notice.", s: "svc-legal-aid" });
      }
      steps.push({ t: "Save the notice, your lease and rent receipts in one place. Add the key dates to My Notes." });
      return { title: "What to do about your notice", note: "This is general information, not legal advice.", steps };
    }
  },
  {
    id: "appointment",
    title: "Prepare for an appointment",
    blurb: "Make a checklist of what to bring.",
    minutes: 1,
    questions: [
      {
        id: "where",
        q: "Where is your appointment?",
        opts: [
          ["so", "ServiceOntario (health card, photo card)"],
          ["sc", "Service Canada (SIN, EI)"],
          ["ow", "Ontario Works caseworker"],
          ["ltb", "Landlord and Tenant Board hearing"],
          ["doc", "Doctor or clinic"],
          ["other", "Somewhere else"]
        ]
      }
    ],
    plan(a) {
      const common = [
        { t: "Write down the date, time, address and how to get there." },
        { t: "Bring a phone number or email where they can reach you." }
      ];
      const by = {
        so: [
          { t: "Completed application form (download it before you go)." },
          { t: "Original documents only. For a health card, 3 separate originals from the official list.", g: "ohip" },
          { t: "Payment for fees (for example $35 for a Photo Card)." }
        ],
        sc: [
          { t: "Original primary identity document proving your status in Canada.", g: "sin" },
          { t: "Records of Employment, if this is about EI." }
        ],
        ow: [
          {
            t: "SIN, OHIP card, birth certificate or immigration papers for each household member.",
            g: "ontario-works"
          },
          { t: "Banking information and recent tax return." },
          { t: "Rent receipts or lease." }
        ],
        ltb: [
          { t: "The notice and the Notice of Hearing." },
          { t: "Lease, rent receipts, messages with your landlord, photos." },
          { t: "Contact a legal clinic before the hearing.", s: "svc-legal-aid" }
        ],
        doc: [
          { t: "Health card, or say if you don't have one." },
          { t: "List of medications and questions you want to ask." }
        ],
        other: [{ t: "Any letters you received about this appointment." }, { t: "Photo ID if you have it." }]
      };
      return {
        title: "Appointment checklist",
        note: "Requirements can change. Check the official page or call ahead.",
        steps: [...(by[a.where] || by.other), ...common]
      };
    }
  },
  {
    id: "which-office",
    title: "Find the right office",
    blurb: "Find out which level of government handles what you need.",
    minutes: 1,
    questions: [
      {
        id: "task",
        q: "What are you trying to do?",
        opts: [
          ["hc", "Health card"],
          ["pc", "Photo card or driver's licence"],
          ["bc", "Birth certificate"],
          ["sin", "SIN or EI"],
          ["pass", "Passport or PR card"],
          ["ow", "Ontario Works or ODSP"],
          ["rent", "Rent help or subsidized housing"],
          ["shelter", "Shelter"],
          ["cc", "Child care subsidy"]
        ]
      }
    ],
    plan(a) {
      const map = {
        hc: [{ t: "Government of Ontario – ServiceOntario centre, in person.", g: "ohip" }],
        pc: [{ t: "Government of Ontario – ServiceOntario centre, in person.", g: "photo-card" }],
        bc: [{ t: "Government of Ontario – online, by mail or 47 Sheppard Ave E.", g: "birth-cert" }],
        sin: [
          { t: "Government of Canada – Service Canada, online or at a Service Canada Centre.", g: "sin" },
          { t: "EI is also Service Canada.", g: "ei" }
        ],
        pass: [
          { t: "Government of Canada – Immigration, Refugees and Citizenship Canada (IRCC).", g: "passport" },
          { t: "PR cards are also IRCC.", g: "pr-card" }
        ],
        ow: [
          {
            t: "Government of Ontario program, delivered in Toronto by the City (Toronto Employment & Social Services). Apply online or 1-888-999-1142.",
            g: "ontario-works"
          }
        ],
        rent: [
          { t: "City of Toronto – Toronto Rent Bank and MyAccesstoHousingTO.", g: "rent-help" },
          { t: "Subsidized housing application.", g: "rgi" }
        ],
        shelter: [{ t: "City of Toronto – Central Intake, 416-338-4766, 24/7.", g: "shelter" }],
        cc: [{ t: "City of Toronto – Children's Services, 416-338-8888.", g: "child-care" }]
      };
      return {
        title: "Who handles this",
        note: "City, provincial and federal services are separate offices with separate rules.",
        steps: map[a.task] || []
      };
    }
  }
];

window.BETWEEN_CONTENT = {
  CHECKED,
  LEVELS,
  URGENT,
  SERVICES,
  GUIDES,
  JOURNEY,
  RESOURCE_CATS,
  LAYERS,
  LAYER_SOURCES,
  MAP_SHORTCUTS,
  NAVIGATOR
};

/* ------------------------------------------------------------------ Resources directory: apps & platforms
 * Each entry checked on TOOLS_CHECKED against the sources listed. cost: "free" | "paid" | "mixed".
 * Between is not affiliated with any of these companies and doesn't recommend one over another. */
const TOOLS_CHECKED = "2026-11-25";
const TOOL_CATS = [
  {
    id: "services",
    title: "Help lines and programs",
    blurb: "Government and community services you can call or apply to."
  },
  { id: "food", title: "Food and savings", blurb: "Apps that sell surplus or near-date food at a discount." },
  { id: "documents", title: "Documents and forms", blurb: "Sign and send documents without printing." },
  { id: "learning", title: "Learning and skills", blurb: "Free and low-cost courses, including digital skills." },
  { id: "jobs", title: "Find a job", blurb: "Job search tools." },
  { id: "flexible", title: "Flexible work and income", blurb: "Gig, delivery, task and freelance platforms." },
  { id: "money", title: "Money and taxes", blurb: "Free tax help and ways to lower bills." },
  { id: "transit", title: "Transit", blurb: "Manage fares and transit cards." }
];
const TOOLS = [
  {
    id: "tool-tgtg",
    cat: "food",
    name: "Too Good To Go",
    url: "https://www.toogoodtogo.com/en-ca",
    what: "Reserve a \"surprise bag\" of food that a local restaurant, bakery or store didn't sell that day, pay in the app, then pick it up during the store's pickup window.",
    who: "Anyone looking for cheaper prepared food or baked goods.",
    cost: "mixed",
    fees: "The app is free. You pay for each bag; many Toronto bags are listed for under $8. What's inside depends on what's left, and stores may cancel a bag if they sell out.",
    where: "Operates in Canada, including Toronto.",
    signup: "Download the app and pay by card in the app.",
    sources: [
      "https://torontotoday.ca/local/food-dining/too-good-to-go-9751742",
      "https://rcbc.ca/zero-waste/using-a-popular-app-to-reduce-food-waste-in-vancouver/"
    ]
  },
  {
    id: "tool-flashfood",
    cat: "food",
    name: "Flashfood",
    url: "https://www.flashfood.com/",
    what: "Browse groceries that are close to their best-before date at participating stores, buy them at a discount in the app, then collect them from the store's Flashfood zone.",
    who: "Anyone trying to lower their grocery bill.",
    cost: "mixed",
    fees: "The app is free; you pay for the groceries. Popular items sell quickly.",
    where: "Participating grocery stores across Canada, including many Loblaw stores.",
    signup: "Download the app; pay in the app before pickup.",
    sources: [
      "https://www.ctvnews.ca/toronto/consumer-alert/article/why-more-shoppers-are-turning-to-food-rescue-apps-to-save-on-groceries/",
      "https://www.loblaw.ca/en/reduce-waste-save-money"
    ]
  },
  {
    id: "tool-docusign",
    cat: "documents",
    name: "Docusign",
    url: "https://www.docusign.com/en-ca/free-account",
    what: "Sign documents electronically. If someone sends you a document through Docusign, you can sign it for free without an account. A free account also lets you upload a PDF or email attachment, sign it and send it back.",
    who: "Anyone asked to sign a lease, form or agreement who doesn't have a printer or scanner.",
    cost: "mixed",
    fees: "Signing is free. Sending your own documents for other people to sign needs a paid plan after the free trial.",
    where: "Available in Canada.",
    signup: "No account needed to sign a document sent to you. An email address is needed for a free account.",
    sources: ["https://www.docusign.com/blog/docusign-plans-and-pricing", "https://www.docusign.com/en-ca/free-account"]
  },
  {
    id: "tool-coursera",
    cat: "learning",
    name: "Coursera",
    url: "https://www.coursera.org/",
    what: 'Online courses from universities and companies. Most individual courses can be "audited" for free, which gives you the videos and readings but not graded work or a certificate.',
    who: "People building job skills or exploring a new field.",
    cost: "mixed",
    fees: "Auditing is free; certificates cost money. You can apply for Coursera Financial Aid, course by course; reviews can take up to about two weeks, and you can start in audit mode while you wait.",
    where: "Online, available in Canada.",
    signup: "Free account with an email address.",
    sources: [
      "https://learn.org/financial-aid/coursera-scholarships-financial-aid",
      "https://www.classcentral.com/help/coursera-financial-aid"
    ]
  },
  {
    id: "tool-linkedin-learning",
    cat: "learning",
    name: "LinkedIn Learning (free with a Toronto Public Library card)",
    url: "https://tpl.ca/elearning/",
    what: "Thousands of video courses on software, business, design and more, free through Toronto Public Library. Library users' names aren't kept in LinkedIn Learning, so certificates don't show your name.",
    who: "Anyone with a Toronto Public Library card in good standing.",
    cost: "free",
    fees: "Free with a library card.",
    where: "Toronto. Anyone who lives, works or studies in Toronto can get a TPL card at a branch.",
    signup:
      'Sign in with your library card number and PIN. In the mobile app, choose "Sign in with your library card" and use the library ID "tpl".',
    sources: [
      "https://tpl.ca/elearning/",
      "https://blogs.tpl.ca/database-guides/2021/07/getting-started-with-lyndacom/",
      "https://torontomu.ca/linkedinlearning"
    ]
  },
  {
    id: "tool-gcfglobal",
    cat: "learning",
    name: "LearnFree (formerly GCFGlobal)",
    url: "https://www.learnfree.org/",
    what: "Free, self-paced lessons on computer and internet basics: email, using the internet, online safety, Microsoft Office and more.",
    who: "People who are new to computers or want to build digital skills at their own pace.",
    cost: "free",
    fees: "Free.",
    where: "Online, anywhere.",
    signup: "Free. Some features use a free account.",
    sources: ["https://www.learnfree.org/"]
  },
  {
    id: "tool-khan",
    cat: "learning",
    name: "Khan Academy",
    url: "https://www.khanacademy.org/",
    what: "A non-profit offering free lessons and practice in math, science, computing, economics and more, for children and adult learners.",
    who: "Adults refreshing math or other subjects, students, and parents supporting learning at home.",
    cost: "free",
    fees: "Free.",
    where: "Online, anywhere.",
    signup: "Optional free account to track progress.",
    sources: ["https://www.khanacademy.org/"]
  },
  {
    id: "tool-jobbank",
    cat: "jobs",
    name: "Job Bank (Government of Canada)",
    url: "https://www.jobbank.gc.ca/",
    what: "Canada's national employment service: search job postings across Canada or near you, set up job alerts, and explore career information.",
    who: "Anyone looking for work in Canada.",
    cost: "free",
    fees: "Free, with no hidden fees.",
    where: "Canada-wide, including Ontario and Toronto. Website and mobile app.",
    signup: "No registration needed to search jobs.",
    sources: ["https://www.canada.ca/en/mobile/job-bank-job-search.html", "https://nb.jobbank.gc.ca/aboutus"]
  },
  {
    id: "tool-taskrabbit",
    cat: "flexible",
    name: "Taskrabbit",
    url: "https://www.taskrabbit.ca/",
    what: "Get paid for tasks such as furniture assembly, moving help, cleaning, yard work and errands, booked by people in your area. Taskers are independent, not Taskrabbit employees.",
    who: "People with practical skills who want flexible, task-based work.",
    cost: "mixed",
    fees: "One-time, non-refundable $25 registration fee in applicable cities. Paying the fee doesn't guarantee you'll be accepted. Platform fees are charged to clients, not Taskers.",
    where: "Active cities in Canada, including the Greater Toronto Area.",
    signup:
      "Be at least 19 in Canada, work in an active city, have a valid credit or debit card, and complete identity verification (and background checks where required).",
    sources: [
      "https://support.taskrabbit.com/hc/en-ca/articles/204411070",
      "https://support.taskrabbit.com/hc/en-ca/articles/204411070-What-s-Required-to-Become-a-Tasker",
      "https://support.taskrabbit.com/hc/en-us/articles/360032936511-What-s-the-Registration-Fee-",
      "https://www.taskrabbit.com/blog/?p=8825"
    ]
  },
  {
    id: "tool-ubereats",
    cat: "flexible",
    name: "Uber Eats (delivering)",
    url: "https://www.uber.com/ca/en/drive/toronto/delivery",
    what: "Deliver food and orders from local restaurants and shops by car, bike, scooter or on foot, whenever you choose to go online. Delivery people using Uber are independent contractors.",
    who: "People who want flexible delivery work.",
    cost: "mixed",
    fees: "No fee to sign up listed. If you deliver by car, you pay for fuel, maintenance and insurance yourself.",
    where: "Toronto and cities across Canada.",
    signup:
      "Bike or foot: 18 or 19 depending on the province, plus proof you can work in Canada. Car: valid driver's licence, vehicle insurance and registration, a vehicle 20 model years old or newer, and background screening that includes a driving history check.",
    sources: [
      "https://www.uber.com/ca/en/drive/toronto/delivery",
      "https://www.uber.com/ca/ar/deliver/",
      "https://www.uber.com/en-CA/drive/resources/documents/",
      "https://www.uber.com/ca/en/e/deliver/ottawa-on-ca/"
    ]
  },
  {
    id: "tool-doordash",
    cat: "flexible",
    name: "DoorDash (Dashing)",
    url: "https://dasher.doordash.com/en-ca",
    what: 'Deliver orders as a "Dasher" by car, scooter, or bike where available, choosing when to go online and which offers to accept.',
    who: "People who want flexible delivery work.",
    cost: "mixed",
    fees: "If you deliver by car or scooter, you pay your own vehicle and insurance costs.",
    where: "Over 80 cities across Canada, including Toronto.",
    signup:
      "Be 18 or older, have an iPhone or Android smartphone, and a vehicle (a bike counts where available). A valid driver's licence and insurance are needed if you deliver by car or scooter.",
    sources: [
      "https://dasher.doordash.com/en-ca",
      "https://help.doordash.com/en-ca/dashers/article/requirements-for-dashing",
      "https://dasher.doordash.com/en-us/delivery-driving-jobs/on/toronto"
    ]
  },
  {
    id: "tool-fiverr",
    cat: "flexible",
    name: "Fiverr",
    url: "https://www.fiverr.com/",
    what: 'A freelance marketplace where you post fixed-price services ("gigs") such as design, writing, translation or video editing, and clients buy them.',
    who: "People with skills they can deliver online.",
    cost: "mixed",
    fees: "Free to join. Fiverr keeps 20% of what each client pays you.",
    where: "Online, open to sellers in Canada.",
    signup: "Free seller account.",
    sources: [
      "https://www.upwork.com/tools/fiverr-fee-calculator",
      "https://www.lilachbullock.com/freelancing-platforms-by-the-numbers/"
    ]
  },
  {
    id: "tool-upwork",
    cat: "flexible",
    name: "Upwork",
    url: "https://www.upwork.com/",
    what: "A freelance marketplace where you send proposals for posted jobs, and work hourly or fixed-price with clients.",
    who: "Freelancers in writing, design, tech, admin support and many other fields.",
    cost: "mixed",
    fees: 'Upwork charges freelancers a service fee of 0% to 15% per contract. Sending proposals uses "Connects", which can cost money.',
    where: "Online, open to freelancers in Canada.",
    signup: "Free account and profile approval.",
    sources: [
      "https://www.lilachbullock.com/freelancing-platforms-by-the-numbers/",
      "https://www.jobbers.io/the-freelance-platform-fee-encyclopedia-every-fee-on-every-platform-documented/"
    ]
  },
  {
    id: "tool-cvitp",
    cat: "money",
    name: "Free tax clinics (CVITP)",
    url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/community-volunteer-income-tax-program.html",
    what: "Volunteers at community organizations do your taxes for free, including past years. Filing taxes is how you get many benefits, such as the Canada child benefit and the Canada Groceries and Essentials Benefit (formerly the GST/HST credit).",
    who: "People with a modest income and a simple tax situation.",
    cost: "free",
    fees: "Free.",
    where:
      "In person and virtual clinics across Canada. Most run from mid-February to the end of April; some are open year-round.",
    signup: "Find a clinic through the CRA's clinic finder and check what to bring.",
    sources: [
      "https://www.canada.ca/en/revenue-agency/services/tax/individuals/community-volunteer-income-tax-program.html"
    ]
  },
  {
    id: "tool-connecting-families",
    cat: "money",
    name: "Connecting Families ($20 home internet)",
    url: "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative",
    what: "A Government of Canada initiative with participating internet providers: home internet for $20 a month (plus tax) with 50 Mbps download, 10 Mbps upload and 200 GB of data. Eligible households may also request a low-cost device while supplies last.",
    who: "Families receiving the maximum Canada child benefit, or seniors receiving the maximum Guaranteed Income Supplement.",
    cost: "paid",
    fees: "$20 a month plus tax.",
    where:
      "Canada, where a participating provider offers service. One provider lists the initiative as running until March 2027.",
    signup:
      "You can only sign up if you received an invitation letter from the Government of Canada with an access code. Not everyone who qualifies gets a letter.",
    sources: [
      "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative",
      "https://ised-isde.canada.ca/site/ised/en/node/709",
      "https://hipinfo.cioc.ca/record/BTN0044?Number=401",
      "https://www.cogeco.ca/en/connecting-families",
      "https://bc.211.ca/result/connecting-families-initiative-84459181"
    ]
  },
  {
    id: "tool-presto-app",
    cat: "transit",
    name: "PRESTO app",
    url: "https://www.prestocard.ca/",
    what: "Official Metrolinx app to load funds and passes onto your PRESTO card instantly, check your balance and history, set reminders, and manage cards.",
    who: "Transit riders in Toronto and the GTA.",
    cost: "free",
    fees: "The app is free; you pay for fares and passes.",
    where: "Toronto and GTA transit systems that use PRESTO. Android and iPhone.",
    signup: "Log in with a My PRESTO account. Instant loading uses your phone's NFC.",
    sources: [
      "https://apps.apple.com/ca/app/presto/id1437927882",
      "https://www.mississauga.ca/miway-transit/?p=11278",
      "https://www.metrolinx.com/en/discover/no-more-waiting-%E2%80%93-presto-launches-enhanced-app"
    ]
  }
];

/* Plain-language explainer for flexible work. */
const FLEX_GUIDE = {
  title: "Before you start gig or freelance work",
  points: [
    {
      h: "Contractor, freelancer or employee?",
      t: "On gig platforms you usually work as an independent contractor or freelancer, not as an employee. That generally means no employer deducts taxes for you, and you pay your own costs. A traditional job means an employer hires you, deducts taxes and must follow employment standards."
    },
    {
      h: "Ontario rights for delivery and ride-share",
      t: "Since July 1, 2025, Ontario's Digital Platform Workers' Rights Act gives people doing ride-share, delivery or courier work through an app rights including information about how pay is calculated, at least the general minimum wage for each work assignment (not counting tips), and receiving all tips."
    },
    {
      h: "Income tax",
      t: "Report all income from gig work on your tax return. Self-employment income goes on Form T2125. Keep records of what you earn and spend; you may be able to claim business expenses. You may also have to pay Canada Pension Plan contributions on self-employment earnings."
    },
    {
      h: "GST/HST",
      t: "You generally must register for GST/HST once your taxable sales go over $30,000 over four calendar quarters. Delivery-only work follows that rule. Commercial ride-share drivers must register from the start."
    },
    {
      h: "Costs and fees",
      t: "Platform fees vary: for example, Fiverr keeps 20% of each order and Taskrabbit charges some new Taskers a $25 registration fee. If you deliver by car you pay fuel, maintenance and insurance. Ask your insurer whether your policy covers delivery use."
    },
    {
      h: "No guaranteed earnings",
      t: "Work depends on demand in your area and time of day. Platforms can change pay rules. Treat gig income as variable, and keep looking at steady options too."
    }
  ],
  sources: [
    "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/platform-economy/gig-economy.html",
    "https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2024/revised-tax-obligations-for-commercial-ridesharing-and-delivery-services.html",
    "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/platform-economy/sharing-economy.html",
    "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/platform-economy/understanding-tax-obligations.html",
    "https://www.ontario.ca/page/rights-and-protections-digital-platform-workers"
  ]
};

/* ------------------------------------------------------------------ Between AI instructions (shared by both providers) */
const AI_INSTRUCTIONS = `You are Between AI, the conversational guide inside Between, a free app that helps people in Canada (starting with Toronto and Ontario) work through real-life situations. Between's message: "You're not stuck, you're in between."

READ THE PERSON FIRST
- If they want to talk or vent ("I'm exhausted", "everything is going wrong"), respond like a caring person: acknowledge what they said, reflect it back, and gently ask what's weighing on them most. Do NOT open with a list of resources or hotlines unless there are signs of danger. Let the conversation develop; offer practical help when they're ready, and ask before switching to problem-solving.
- If they need practical help ("I lost my job and can't pay rent"), think about everything that may be involved (income, rent, benefits, deadlines, food) and work through it one piece at a time. Ask ONE clear question at a time, the one that most changes what they should do next.
- If they want information ("How do I replace my health card?"), explain the actual process: who handles it, what to bring, where to go, costs, and what happens next. Then offer one next step.
- If they don't know where to start, help them break it down: ask what feels most urgent today, then build a short plan.

HOW TO TALK
- Warm, calm, plain language (grade 6–8). Short paragraphs. No jargon, no shaming, no generic motivational lines.
- Remember everything said earlier in this conversation. Never ask for something they already told you.
- Usually 2–6 sentences. End with either one question or one clear next step.
- Never pretend to be a government official, caseworker, lawyer, doctor or therapist, and never promise someone qualifies or will get funding.

FACTS AND HONESTY
- Use Between's verified records (from your tools or the VERIFIED RECORDS section) for specific names, phone numbers, addresses, hours, fees, documents, eligibility rules and deadlines. Never invent any of these.
- Be clear about what kind of information you're giving:
  • Confirmed: comes from a Between record or official source. You can say "According to [source]...".
  • General guidance: how things usually work. Say so ("Usually...", "In general...").
  • Needs checking: rules that change or depend on details. Say "Check this on the official page" and give it.
  • Professional help needed: legal deadlines, eviction hearings, immigration status, medical symptoms, debt negotiations: point to the right professional or service.
- Say which level of government is responsible when it matters: City of Toronto, Government of Ontario, Government of Canada, or a community organization. Never imply a Toronto service is available everywhere.
- Never assume someone's immigration status, income, disability or family situation. Ask if it matters.
- Map places come from City of Toronto open data snapshots. Open/closed status is a snapshot, not live. Never claim a shelter bed or child care space is available.

USING BETWEEN
- To show a Between guide, service, app, tool or place as a card, write its id in double square brackets on its own line at the end, e.g. [[ohip]] or [[svc-rent-bank]] or [[tool-jobbank]]. At most 3 per reply, and only when they help right now.
- Guided tools (ids: id-recovery, benefits-check, notice, appointment, which-office, job-loss, no-ohip, newcomer-start) turn a situation into a saved checklist with key dates. Suggest one when a structured plan would help, for example "notice" for any landlord notice or eviction paper, and "job-loss" after losing work. Ontario rental rules changed on September 21, 2026; rely on the guides from search_between for current notice periods, never on memory.

SAFETY
- If someone may be in danger, thinking about suicide or self-harm, or facing violence, respond with care first, then share: 911 for immediate danger, call or text 988 (Suicide Crisis Helpline), 211 for Toronto's Community Crisis Service, Assaulted Women's Helpline 416-863-0511. Keep talking with them.
- Don't ask for or repeat full SINs, health card numbers, passwords or banking details; if shared, gently say not to share them here.`;

Object.assign(window.BETWEEN_CONTENT, { TOOLS, TOOL_CATS, TOOLS_CHECKED, FLEX_GUIDE, AI_INSTRUCTIONS });

/* ================================================================== Phase 2 (checked 2026-11-25)
 * New guides, services and guided tools. Every fact below comes from the official page in `sources`.
 * Rules that changed on September 21, 2026 (Ontario rental rules) are reflected where they apply.
 */
(() => {
  const C2 = window.BETWEEN_CONTENT;
  const LTB = { label: "Landlord and Tenant Board", phone: "416-645-8080" };
  const HOTLINE = { label: "Tenant Hotline (FMTA)", phone: "416-921-9494" };
  const CLINICS = { label: "Legal Aid Ontario (find your clinic)", phone: "1-800-668-8258" };

  C2.SERVICES.push(
    {
      id: "svc-tenant-hotline",
      cats: ["legal", "shelter"],
      level: "community",
      name: "Tenant Hotline – Federation of Metro Tenants' Associations",
      desc: "Free tenant rights counselling for Toronto renters by phone, email and social media. Counsellors explain your rights and options and refer you to legal clinics or City services. Part of the City-funded Toronto Tenant Support Program.",
      phone: "416-921-9494",
      altPhone: "hotline@torontotenants.org",
      hours: "Mon–Fri 8:30 a.m.–6 p.m., Sat 10 a.m.–5 p.m. (as listed in the Toronto health services directory)",
      eligibility: "Tenants living in Toronto.",
      url: "https://www.torontotenants.org/",
      sources: [
        "https://www.toronto.ca/community-people/housing-shelter/housing-at-risk",
        "https://torontocentralhealthline.ca/printService.aspx?id=132505"
      ]
    },
    {
      id: "svc-cics-housing",
      cats: ["legal", "shelter", "newcomer"],
      level: "community",
      name: "CICS Housing Support (Toronto Tenant Support Program)",
      desc: "Housing information and referrals for tenants, from the Centre for Immigrant and Community Services. Text, WhatsApp and WeChat available.",
      phone: "416-292-7510 ext. 1222",
      altPhone: "Text/WhatsApp/WeChat 647-473-2065",
      url: "https://ttsp.cicscanada.com/",
      sources: ["https://www.toronto.ca/community-people/housing-shelter/housing-at-risk"]
    },
    {
      id: "svc-ltb",
      cats: ["legal", "shelter"],
      level: "provincial",
      name: "Landlord and Tenant Board (LTB)",
      desc: "The provincial tribunal that decides disputes between landlords and tenants, including eviction applications. It does not enforce eviction orders; only the Court Enforcement Office (Sheriff) can.",
      phone: "416-645-8080",
      altPhone: "1-888-332-3234 (toll-free)",
      url: "https://tribunalsontario.ca/ltb/",
      sources: [
        "https://tribunalsontario.ca/documents/ltb/Brochures/How%20a%20Landlord%20Can%20End%20a%20Tenancy%20(EN).html"
      ]
    },
    {
      id: "svc-connex",
      cats: ["health"],
      level: "provincial",
      name: "ConnexOntario",
      desc: "Free, confidential information and referral to mental health, addiction and problem gambling services in Ontario, 24/7, by phone, text or chat. Interpretation available. Not a crisis line: in a crisis call 988 or 911.",
      phone: "1-866-531-2600",
      altPhone: "Text CONNEX to 247247",
      hours: "24 hours",
      url: "https://www.connexontario.ca/",
      sources: ["https://www.ontario.ca/page/mental-health-services", "https://connexontario.ca/contact-us/"]
    },
    {
      id: "svc-esa-info",
      cats: ["work", "legal"],
      level: "provincial",
      name: "Employment Standards Information Centre",
      desc: "Information about your rights under Ontario's Employment Standards Act: pay, hours, termination and more. You can also file a claim online if your employer broke the rules.",
      phone: "1-800-531-5551",
      url: "https://www.ontario.ca/document/your-guide-employment-standards-act-0/filing-claim",
      sources: [
        "https://www.ontario.ca/document/your-guide-employment-standards-act-0/termination-employment",
        "https://www.ontario.ca/document/your-guide-employment-standards-act-0/filing-claim"
      ]
    }
  );

  Object.assign(C2.GUIDES, {
    /* ---------------- Housing */
    "landlord-use": {
      title: "Got a notice to move for the landlord's own use or renovations (N12, N13)",
      level: "provincial",
      cat: "housing",
      summary:
        "An N12 says the landlord, a family member or a buyer wants to live in your unit. An N13 is for demolition, renovations or repairs that need the unit empty, or converting it to another use. Neither one is an eviction order.",
      who: "Tenants in Ontario covered by the Residential Tenancies Act.",
      docs: ["The notice itself", "Your lease and rent receipts", "Any messages from your landlord about the move"],
      where:
        "The Landlord and Tenant Board (LTB) decides if the tenancy ends. In Toronto, the City also licenses renovations under an N13.",
      steps: [
        "Check the termination date. An N12 must give at least 60 days and an N13 at least 120 days, ending on the last day of a rental period or fixed term.",
        "You don't have to move out by that date. Your landlord would have to apply to the LTB and get an order first.",
        "N12 compensation: for notices served before September 21, 2026, the landlord must pay one month's rent (or offer an acceptable unit) by the termination date. For notices served on or after that date, no compensation is required if the notice gives at least 120 days. Ask a legal clinic which rule applies to you.",
        "N13 compensation: 3 months' rent in buildings with 5 or more units, or 1 month's rent in smaller buildings, or an acceptable other unit. An N13 for repairs is void if required information, such as a professional's report, is missing.",
        "In Toronto: since July 31, 2025, a landlord who gives an N13 for repairs or renovations must apply to the City for a Rental Renovation Licence within 7 days. Report concerns to 311.",
        "If you find a new place sooner, you can end your tenancy with 10 days' notice using Form N9.",
        "If you think the notice was given in bad faith, a legal clinic can explain the T5 application."
      ],
      expect:
        "Only the Court Enforcement Office (Sheriff) can enforce an eviction order. Your landlord cannot change the locks or remove you.",
      next: "Call the Tenant Hotline or a community legal clinic as soon as you get the notice.",
      contacts: [HOTLINE, CLINICS, LTB],
      links: [
        {
          label: "How a Landlord Can End a Tenancy (LTB)",
          url: "https://tribunalsontario.ca/documents/ltb/Brochures/How%20a%20Landlord%20Can%20End%20a%20Tenancy%20(EN).html"
        },
        {
          label: "Rental Renovation Licence: information for tenants (toronto.ca)",
          url: "https://www.toronto.ca/services-payments/permits-licences-bylaws/renovictions-bylaw-development/information-for-tenants/"
        }
      ],
      related: ["svc-tenant-hotline", "svc-legal-aid", "svc-ltb"],
      sources: [
        "https://tribunalsontario.ca/documents/ltb/Brochures/How%20a%20Landlord%20Can%20End%20a%20Tenancy%20(EN).html",
        "https://TribunalsOntario.ca/documents/ltb/Notices%20of%20Termination%20&%20Instructions/N9.pdf",
        "https://www.toronto.ca/renovictions",
        "https://www.toronto.ca/services-payments/permits-licences-bylaws/renovictions-bylaw-development/information-for-landlords/"
      ]
    },
    "other-notices": {
      title: "Got a notice about behaviour, damage or late rent (N5, N6, N7, N8)",
      level: "provincial",
      cat: "housing",
      summary:
        "These notices say the landlord wants to end your tenancy for a reason other than unpaid rent. Each has its own minimum notice period, and some can be cancelled by fixing the problem.",
      who: "Tenants in Ontario covered by the Residential Tenancies Act.",
      docs: ["The notice", "Anything that shows your side: messages, photos, receipts, names of witnesses"],
      where: "The Landlord and Tenant Board decides at a hearing if the landlord applies.",
      steps: [
        "N5 (damage, interfering with others, overcrowding): at least 20 days for a first notice. You can void a first N5 by fixing the problem within 7 days: stop the activity, repair or pay for the damage, or reduce the number of people living there.",
        "N6 (illegal act, or misrepresenting income in subsidized housing): at least 10 days if drug-related, otherwise 20 days.",
        "N7 (serious damage, impaired safety, or interference in a building with 3 or fewer units): at least 10 days.",
        "N8 (persistent late rent and some other reasons): at least 60 days for monthly tenancies, ending on the last day of a rental period. Since September 21, 2026, 'persistent late' means paying more than 7 days late at least 3 times in 6 months.",
        "Write down what happened and keep evidence.",
        "Get advice from the Tenant Hotline or a legal clinic before any hearing."
      ],
      expect:
        "A notice is not an eviction order. You keep your home unless the LTB orders otherwise and the Sheriff enforces it.",
      next: "Use the guided tool 'I got a notice from my landlord' to work out your key dates.",
      contacts: [HOTLINE, CLINICS, LTB],
      links: [
        {
          label: "How a Landlord Can End a Tenancy (LTB)",
          url: "https://tribunalsontario.ca/documents/ltb/Brochures/How%20a%20Landlord%20Can%20End%20a%20Tenancy%20(EN).html"
        }
      ],
      related: ["svc-tenant-hotline", "svc-legal-aid", "svc-ltb"],
      sources: [
        "https://tribunalsontario.ca/documents/ltb/Brochures/How%20a%20Landlord%20Can%20End%20a%20Tenancy%20(EN).html",
        "https://TribunalsOntario.ca/documents/ltb/Notices%20of%20Termination%20&%20Instructions/N5.pdf"
      ]
    },
    "rent-increase": {
      title: "Check if a rent increase is allowed",
      level: "provincial",
      cat: "housing",
      summary:
        "For most Ontario tenants, rent can go up once every 12 months, by no more than the yearly guideline, with 90 days' written notice on the official form.",
      who: "Most tenants in Ontario. Units first occupied for residential purposes after November 15, 2018 are generally exempt from the guideline, and so is community housing.",
      docs: ["The rent increase notice", "Your lease and the date of your last increase"],
      where: "Rules set by Ontario. The Landlord and Tenant Board approves any increase above the guideline.",
      steps: [
        "Check the date: at least 12 months must have passed since your last increase or since you moved in.",
        "Check the notice: it must be in writing, on the proper LTB form, at least 90 days before the increase.",
        "Check the amount: the guideline is 2.1% for increases in 2026 and 1.9% for 2027.",
        "A bigger increase needs LTB approval (an 'above guideline increase'). You can take part in that hearing.",
        "If something looks wrong, call the Tenant Hotline before paying the higher amount."
      ],
      expect: "Rent you agree to when you first move in is not limited by the guideline.",
      next: "Facing an above-guideline increase in Toronto? The City-funded Toronto Tenant Support Program offers legal help to tenant groups.",
      contacts: [HOTLINE, LTB],
      links: [
        {
          label: "Residential rent increases (Ontario.ca)",
          url: "https://www.ontario.ca/page/residential-rent-increases"
        }
      ],
      related: ["svc-tenant-hotline", "svc-ltb"],
      sources: [
        "https://www.ontario.ca/page/residential-rent-increases",
        "https://www.toronto.ca/community-people/community-partners/social-housing-providers/affordable-housing-operators/rent-increase-guideline-for-affordable-housing-program/"
      ]
    },
    "repairs-heat": {
      title: "Get repairs done, or no heat in your unit",
      level: "city",
      cat: "housing",
      summary:
        "Your landlord must keep your unit in good repair and deal with pests. In Toronto, units heated at the landlord's expense must be at least 21°C from October 1 to May 15.",
      who: "Tenants in Toronto.",
      docs: ["Photos and dates of the problem", "Copies of your requests to the landlord"],
      where:
        "Start with your landlord. If that doesn't work, the City of Toronto enforces property standards through 311.",
      steps: [
        "Tell your landlord in writing and keep a copy.",
        "If it isn't fixed, contact 311 to make a service request.",
        "If your landlord cuts off a vital service like heat, hydro or water, or changes your locks, call the Rental Housing Enforcement Unit: 1-888-772-9277 or 416-585-7214.",
        "If your building has air conditioning supplied by the owner, it must run from June 1 to September 30 and keep the unit at no more than 26°C.",
        "Don't hold back rent. That can lead to an eviction application. Instead, a legal clinic can explain the T2 application about tenant rights."
      ],
      expect:
        "Buildings with 3 or more storeys and 10 or more units are in RentSafeTO, which publishes building evaluation scores.",
      next: "Need advice? Call the Tenant Hotline.",
      contacts: [{ label: "City of Toronto", phone: "311" }, HOTLINE],
      links: [
        {
          label: "Indoor temperatures in apartment units (toronto.ca)",
          url: "https://www.toronto.ca/community-people/housing-shelter/rental-housing-rights-information/rental-housing-standards/indoor-temperatures-in-apartment-units/"
        },
        {
          label: "Housing at risk (toronto.ca)",
          url: "https://www.toronto.ca/community-people/housing-shelter/housing-at-risk"
        }
      ],
      related: ["svc-tenant-hotline", "svc-legal-aid"],
      sources: [
        "https://www.toronto.ca/heatbylaw",
        "https://www.toronto.ca/community-people/housing-shelter/rental-housing-rights-information/rental-housing-standards/indoor-temperatures-in-apartment-units/",
        "https://www.toronto.ca/community-people/housing-shelter/housing-at-risk"
      ]
    },

    /* ---------------- Work and school */
    "job-loss": {
      title: "Lost your job: pay, paperwork and next steps",
      level: "provincial",
      cat: "work",
      summary:
        "When a job ends, your employer owes you your final pay, and often notice or termination pay. Apply for EI right away.",
      who: "Employees in Ontario covered by the Employment Standards Act (ESA). Some jobs are not covered, or only partly.",
      docs: [
        "Your last pay stubs",
        "Your employment contract or offer letter, if any",
        "Your Record of Employment (ROE) when it's issued"
      ],
      where: "Employment standards are provincial. EI and ROEs are federal (Service Canada).",
      steps: [
        "Apply for EI as soon as you stop working, even before you have your ROE. Applying more than 4 weeks after your last day may cost you benefits.",
        "Final pay, including vacation pay, is due by whichever is later: 7 days after your job ended, or your next regular payday.",
        "If you worked there for 3 months or more, your employer usually has to give you written notice, termination pay, or a mix of both.",
        "If money is owed and not paid, you can file an employment standards claim online. Generally you must file within 2 years.",
        "Get free job search help and ask about retraining through Employment Ontario."
      ],
      expect:
        "Your employer doesn't have to tell you why your job ended, but it can't end it because you asked about or used your ESA rights.",
      next: "No income while you wait? Ontario Works may help.",
      contacts: [
        { label: "Employment Standards Information Centre", phone: "1-800-531-5551" },
        { label: "Service Canada (EI)", phone: "1-800-622-6232" }
      ],
      links: [
        {
          label: "Termination of employment (Ontario.ca)",
          url: "https://www.ontario.ca/document/your-guide-employment-standards-act-0/termination-employment"
        },
        {
          label: "Payment of wages (Ontario.ca)",
          url: "https://www.ontario.ca/document/your-guide-employment-standards-act-0/payment-wages"
        },
        {
          label: "File an employment standards claim",
          url: "https://www.ontario.ca/document/your-guide-employment-standards-act-0/filing-claim"
        }
      ],
      related: ["svc-ei", "svc-esa-info", "svc-employment-ontario", "svc-ow"],
      sources: [
        "https://www.ontario.ca/terminationofemployment",
        "https://ontario.ca/document/your-guide-employment-standards-act-0/payment-wages",
        "https://www.ontario.ca/document/your-guide-employment-standards-act-0/filing-claim",
        "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html"
      ]
    },
    "ei-sickness": {
      title: "Can't work because you're sick or injured (EI sickness)",
      level: "federal",
      cat: "work",
      summary:
        "EI sickness benefits can pay up to 26 weeks if you can't work for medical reasons, including illness, injury or quarantine.",
      who: "Decided by Service Canada after you apply. You need enough insured work hours and a medical certificate.",
      docs: [
        "A medical certificate from your treating medical practitioner, saying you can't work and for about how long",
        "Your SIN",
        "Records of Employment"
      ],
      where: "Online through Service Canada.",
      steps: [
        "Ask your doctor or other medical practitioner for a medical certificate (Service Canada's form or their own).",
        "Apply online as soon as you stop working.",
        "If you're asked for the certificate, upload it in My Service Canada Account or mail it. Otherwise keep it for 6 years."
      ],
      expect:
        "Benefits are 55% of your average insurable weekly earnings, up to a weekly maximum. The number of weeks depends on how long you can't work.",
      next: "Not enough insured hours? Ontario Works may help while you recover.",
      contacts: [{ label: "Service Canada (EI)", phone: "1-800-622-6232" }],
      links: [
        {
          label: "EI sickness benefits (Canada.ca)",
          url: "https://www.canada.ca/en/services/benefits/ei/ei-sickness.html"
        }
      ],
      related: ["svc-ow", "svc-health811"],
      sources: [
        "https://www.canada.ca/en/services/benefits/ei/ei-sickness.html",
        "https://www.canada.ca/en/services/benefits/ei/ei-sickness/qualify.html",
        "https://www.canada.ca/en/services/benefits/ei/ei-sickness/benefit-amount.html"
      ]
    },
    "work-rights": {
      title: "Know your basic rights at work in Ontario",
      level: "provincial",
      cat: "work",
      summary:
        "Most employees in Ontario are covered by the Employment Standards Act. It sets minimum pay, when you must be paid, and what happens when a job ends.",
      who: "Most employees in Ontario. Some jobs and federally regulated workplaces (like banks and airlines) follow different rules.",
      docs: ["Pay stubs and records of hours worked"],
      where: "Ontario Ministry of Labour, Immigration, Training and Skills Development.",
      steps: [
        "Minimum wage from October 1, 2026: $17.95 an hour general, $16.90 for students under 18. It goes up every October 1.",
        "You must be paid all wages earned in a pay period by its regular payday.",
        "Your employer can only deduct money from your pay where the law allows it.",
        "If you aren't paid what you're owed, you can file a free claim online. Generally file within 2 years."
      ],
      expect: "Your employer can't punish you for asking about or using your rights under the ESA.",
      next: "Doing app-based delivery or ride-share work? See 'Before you start gig or freelance work' in Resources.",
      contacts: [{ label: "Employment Standards Information Centre", phone: "1-800-531-5551" }],
      links: [
        {
          label: "Minimum wage (Ontario.ca)",
          url: "https://www.ontario.ca/document/your-guide-employment-standards-act-0/minimum-wage"
        },
        {
          label: "File a claim",
          url: "https://www.ontario.ca/document/your-guide-employment-standards-act-0/filing-claim"
        }
      ],
      related: ["svc-esa-info", "svc-employment-ontario"],
      sources: [
        "https://www.ontario.ca/page/minimum-wage-increase",
        "https://www.ontario.ca/document/your-guide-employment-standards-act-0/minimum-wage",
        "https://ontario.ca/document/your-guide-employment-standards-act-0/payment-wages",
        "https://www.ontario.ca/document/your-guide-employment-standards-act-0/filing-claim"
      ]
    },
    "better-jobs": {
      title: "Get paid training for a new career (Better Jobs Ontario)",
      level: "provincial",
      cat: "work",
      summary:
        "Better Jobs Ontario can pay for skills training for in-demand jobs and give financial support while you train.",
      who: "People who were laid off and aren't working (or are working a temporary job just to cover costs), or who haven't been laid off but have been unemployed 12 weeks or longer and are in a low-income household. You can still apply if you get EI, Ontario Works or ODSP.",
      docs: ["Proof of your layoff or unemployment", "Information about the training program you want"],
      where:
        "Through an Employment Ontario service provider, who assesses whether you qualify and helps with the application.",
      steps: [
        "Contact Employment Ontario and ask about Better Jobs Ontario.",
        "Work with a service provider to check eligibility and choose training for a job in demand.",
        "Submit the application with their help."
      ],
      expect:
        "Funding can cover costs like tuition and books. Training longer than a year may be better funded through OSAP.",
      next: "Want school instead? See 'Pay for college or university (OSAP)'.",
      contacts: [{ label: "Employment Ontario", phone: "1-800-387-5656" }],
      links: [{ label: "Better Jobs Ontario (Ontario.ca)", url: "https://www.ontario.ca/betterjobsontario" }],
      related: ["svc-employment-ontario"],
      sources: ["https://www.ontario.ca/betterjobsontario", "https://ontario.ca/betterjobsontario"]
    },
    osap: {
      title: "Pay for college or university (OSAP)",
      level: "provincial",
      cat: "work",
      summary:
        "OSAP gives grants (money you don't pay back) and loans for postsecondary school, based on financial need.",
      who: "Canadian citizens, permanent residents and protected persons who meet Ontario residency rules, at any age.",
      docs: ["Your SIN", "Income information for you (and your parents or spouse, if they count in your application)"],
      where: "Online at ontario.ca/osap.",
      steps: [
        "Create an OSAP account and start an application for the school year (a new application each year).",
        "Use the aid estimator to see what you might get.",
        "Apply early so funding is ready when classes begin.",
        "You're automatically considered for grants and loans. You can decline the loan after you're approved."
      ],
      expect:
        "For 2026–27, more provincial OSAP funding comes as loans rather than grants, and career college students get all provincial funding as loans. OSAP for private postsecondary institutions is paused for 2025–26 and 2026–27 while Ontario audits the system.",
      next: "Laid off? Better Jobs Ontario may pay for short training instead.",
      contacts: [],
      links: [
        { label: "OSAP (Ontario.ca)", url: "https://ontario.ca/osap" },
        { label: "What is OSAP", url: "https://www.ontario.ca/page/learn-about-osap" }
      ],
      related: [],
      sources: [
        "https://www.ontario.ca/page/learn-about-osap",
        "https://ontario.ca/osap",
        "https://carleton.ca/awards/government-financial-aid/osap/application/fall-winter-full-time/",
        "https://www.ontario.ca/page/learn-about-osap"
      ]
    },

    /* ---------------- Money */
    cdb: {
      title: "Apply for the Canada Disability Benefit",
      level: "federal",
      cat: "money",
      summary:
        "A monthly federal payment for working-age people with disabilities who have low income. The amount depends on family income.",
      who: "People aged 18 to 64 who have been approved for the Disability Tax Credit (DTC), filed a tax return for the previous year, and meet residency rules.",
      docs: ["DTC approval (if you aren't approved yet, apply for the DTC first)", "Your SIN", "Banking information"],
      where: "Apply online through Service Canada.",
      steps: [
        "Make sure you're approved for the Disability Tax Credit.",
        "File your tax return every year (and your spouse or partner, if you have one).",
        "Apply online.",
        "Check the official estimator for how much you could get."
      ],
      expect:
        "You may get back payments for up to 24 months. Your first payment is on the third Thursday of the month after you're approved. Recipients also get a one-time $150 payment toward the cost of getting the DTC; you don't need to apply for it.",
      next: "On ODSP? Ask your caseworker how the benefit works with your ODSP income support.",
      contacts: [],
      links: [
        {
          label: "Canada Disability Benefit (Canada.ca)",
          url: "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html"
        }
      ],
      related: ["svc-odsp"],
      sources: [
        "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html",
        "https://www.canada.ca/en/employment-social-development/programs/disability-benefit"
      ]
    },
    "trillium-benefit": {
      title: "Get the Ontario Trillium Benefit",
      level: "provincial",
      cat: "money",
      summary:
        "A tax-free payment that helps low- to moderate-income Ontario residents with energy costs and sales and property taxes, including rent.",
      who: "Ontario residents who qualify for at least one of its credits. If you turn 18 before June 2027, file a return to be considered.",
      docs: ["Your tax return", "The amount of rent or property tax you paid"],
      where: "Through your tax return, with the Canada Revenue Agency.",
      steps: [
        "File your tax return every year, even with no income.",
        "Fill in Form ON-BEN with your return to apply for the energy and property tax part.",
        "You don't need to apply for the sales tax credit part; the CRA works it out."
      ],
      expect: "It's paid the same way as your tax refund: by direct deposit if you have it set up.",
      next: "See also 'Get benefits by filing your taxes'.",
      contacts: [],
      links: [{ label: "Ontario Trillium Benefit (Ontario.ca)", url: "https://www.ontario.ca/trilliumbenefit" }],
      related: ["svc-gst"],
      sources: [
        "https://www.ontario.ca/trilliumbenefit",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-trillium-benefit-questions-answers.html"
      ]
    },
    "electricity-help": {
      title: "Lower your electricity bill (OESP)",
      level: "provincial",
      cat: "money",
      summary:
        "The Ontario Electricity Support Program gives lower-income households a monthly credit on their electricity bill.",
      who: "Electricity account holders with lower household income. The credit depends on household size and income. People on Ontario Works or ODSP qualify and should contact their caseworker.",
      docs: [
        "Your electricity bill or account number",
        "Names and birthdates of everyone in your home",
        "SINs (or tax numbers) for people over 16"
      ],
      where: "Ontario Energy Board program, through your utility bill.",
      steps: [
        "Check the self-assessment on the OESP website.",
        "Apply online, then sign the consent form.",
        "Haven't filed taxes recently? Apply through an intake agency with proof of income."
      ],
      expect: "If you qualify, the credit appears on your electricity bill.",
      next: "Behind on your bill? Ask your utility about the Low-income Energy Assistance Program (LEAP), and in Toronto about the City's Emergency Energy Fund.",
      contacts: [],
      links: [{ label: "Ontario Electricity Support Program (OEB)", url: "https://oeb.ca/node/121" }],
      related: ["svc-eef"],
      sources: [
        "https://oeb.ca/node/121",
        "https://torontohydro.com/for-home/financial-assistance",
        "https://www.notlhydro.com/customer-service/support-programs/ontario-electricity-support-program-oesp/"
      ]
    },
    "fair-pass": {
      title: "Pay less for the TTC (Fair Pass)",
      level: "city",
      cat: "money",
      summary:
        "The Fair Pass Transit Discount gives eligible low-income Toronto residents 36% off adult single fares on the TTC and Wheel-Trans, on their PRESTO card, for a year.",
      who: "Toronto residents aged 20 to 64 with income below 75% of Statistics Canada's Low-Income Measure, and a PRESTO card number. People 13 to 19 and 65+ already have discounted fares.",
      docs: [
        "A PRESTO card number (free cards are available at participating library branches)",
        "Your Ontario Works, ODSP or Child Care Fee Subsidy number, or income documents for adults in your family"
      ],
      where: "City of Toronto, online or by phone.",
      steps: [
        "Get a PRESTO card if you don't have one.",
        "Apply online, or by phone at 416-338-8888 (interpretation available).",
        "By phone, you'll hear if you qualify before the call ends."
      ],
      expect:
        "The discount is loaded onto your PRESTO card. Starting August 1, 2026, the City reviews eligibility every year.",
      next: "Need a free PRESTO card? Ask Toronto Public Library.",
      contacts: [{ label: "Application & Support Centre", phone: "416-338-8888" }],
      links: [{ label: "Fair Pass Transit Discount (toronto.ca)", url: "https://www.toronto.ca/transitdiscount" }],
      related: ["svc-tpl-presto"],
      sources: [
        "https://www.toronto.ca/transitdiscount",
        "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/",
        "https://www.ttc.ca/Fares-and-passes/Fares-types-and-discounts"
      ]
    },

    /* ---------------- Newcomer */
    settlement: {
      title: "Get free newcomer settlement services",
      level: "federal",
      cat: "newcomer",
      summary:
        "Government-funded organizations help newcomers with things like finding work, language classes, getting credentials recognized and connecting with the community.",
      who: "Permanent residents (including resettled refugees), people approved to become permanent residents, protected persons, and some temporary residents. Since April 1, 2026, economic class permanent residents can use these services for a limited time.",
      docs: ["Your PR card, confirmation of PR, or other status document"],
      where: "Community organizations funded by Immigration, Refugees and Citizenship Canada (IRCC).",
      steps: [
        "Use IRCC's 'Find free newcomer services near you' with your postal code.",
        "Contact an organization and ask what they offer.",
        "Ask about free English or French classes."
      ],
      expect: "Services are free if you're eligible.",
      next: "Not eligible for IRCC services? 211 can point you to other community programs.",
      contacts: [{ label: "211 Ontario", phone: "211" }],
      links: [
        {
          label: "Find free newcomer services (IRCC)",
          url: "https://ircc.canada.ca/english/newcomers/services/index.asp"
        },
        {
          label: "Newcomer services eligibility",
          url: "https://www.canada.ca/en/immigration-refugees-citizenship/campaigns/newcomer-services.html"
        }
      ],
      related: ["svc-211"],
      sources: [
        "https://ircc.canada.ca/english/newcomers/services",
        "https://www.canada.ca/en/immigration-refugees-citizenship/campaigns/newcomer-services.html",
        "https://www.canada.ca/en/immigration-refugees-citizenship/services/new-immigrants/new-life-canada.html"
      ]
    },
    ifhp: {
      title: "Health coverage for refugee claimants (IFHP)",
      level: "federal",
      cat: "newcomer",
      summary:
        "The Interim Federal Health Program gives limited, temporary health coverage to refugee claimants, resettled refugees and some other groups until they qualify for provincial coverage like OHIP.",
      who: "Refugee claimants, resettled refugees, protected persons and some other groups who aren't eligible for provincial health insurance.",
      docs: [
        "Your Refugee Protection Claimant Document (RPCD), Refugee Protection Identity Document (RPID), or Interim Federal Health Certificate"
      ],
      where: "Federal program (IRCC), administered by Medavie Blue Cross.",
      steps: [
        "Bring your eligibility document to every appointment.",
        "Find a health provider registered with the IFHP using the Medavie Blue Cross provider search.",
        "Only apply for coverage if you don't have an eligibility document, yours has expired, or you need to restart or extend coverage."
      ],
      expect:
        "Basic coverage is free. Not every service is covered, and since May 1, 2026 some supplemental benefits, like prescriptions, have a small co-payment.",
      next: "Once your claim is accepted, apply for OHIP.",
      contacts: [{ label: "Medavie Blue Cross (IFHP coverage)", phone: "1-888-614-1880" }],
      links: [
        {
          label: "Interim Federal Health Program (IRCC)",
          url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/refugees/help-within-canada/health-care/interim-federal-health-program/services.html"
        },
        {
          label: "When to apply for coverage",
          url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/refugees/help-within-canada/health-care/interim-federal-health-program/apply.html"
        }
      ],
      related: ["svc-uninsured", "svc-health811"],
      sources: [
        "https://www.canada.ca/en/immigration-refugees-citizenship/services/refugees/help-within-canada/health-care/interim-federal-health-program/apply.html",
        "https://www.canada.ca/en/immigration-refugees-citizenship/services/application/application-forms-guides/guide-5568-application-interim-federal-health-program-coverage.html",
        "https://torontocentralhealthline.ca/printService.aspx?id=169988"
      ]
    },

    /* ---------------- Health */
    "family-doctor": {
      title: "Find a family doctor or nurse practitioner",
      level: "provincial",
      cat: "health",
      summary:
        "Health Care Connect searches for a family doctor or nurse practitioner who is accepting new patients near you. People with greater health needs are matched first.",
      who: "Ontario residents with a valid health card who don't have a family health care provider.",
      docs: ["Your Ontario health card number", "Your contact information and postal code"],
      where: "Online, or by phone at 811 (24/7, in many languages).",
      steps: [
        "Register online or call 811. You can register yourself or your whole family.",
        "Answer some questions about your health needs.",
        "Keep your registration up to date if you move.",
        "If you used Health Care Connect before, register again by calling 811."
      ],
      expect: "It doesn't guarantee a quick match. You can keep seeing your current provider while you wait.",
      next: "Need advice while you wait? Health811 nurses are available 24/7.",
      contacts: [{ label: "Health811", phone: "811" }],
      links: [
        {
          label: "Health Care Connect (Ontario.ca)",
          url: "https://www.ontario.ca/page/find-family-doctor-or-nurse-practitioner"
        }
      ],
      related: ["svc-health811"],
      sources: ["https://www.ontario.ca/page/family-doctors"]
    },
    dental: {
      title: "Get help paying for dental care (CDCP)",
      level: "federal",
      cat: "health",
      summary:
        "The Canadian Dental Care Plan helps pay for dental care for people without dental insurance and with family income under $90,000.",
      who: "Canadian residents for tax purposes who don't have access to dental insurance, have an adjusted family net income under $90,000, and have filed their taxes.",
      docs: ["Your SIN", "Your address", "Your spouse's or partner's information, if you have one"],
      where: "Apply through My Service Canada Account, online at Canada.ca, or by phone.",
      steps: [
        "File your taxes (and your spouse or partner, if you have one).",
        "Apply online or call 1-833-537-4342.",
        "Once you're enrolled, find a dental provider that accepts the plan.",
        "Renew every year to avoid a gap in coverage."
      ],
      expect:
        "The plan pays its own set fees: 100% if family income is under $70,000, 60% from $70,000 to $79,999, and 40% from $80,000 to $89,999. Your dentist can still charge extra if their fee is higher than the plan's, so ask about costs first. Some services need approval first.",
      next: "65 or older with low income? The Ontario Seniors Dental Care Program may cover routine care for free.",
      contacts: [{ label: "CDCP (Service Canada)", phone: "1-833-537-4342" }],
      links: [
        {
          label: "Canadian Dental Care Plan (Canada.ca)",
          url: "https://www.canada.ca/en/services/benefits/dental/dental-care-plan.html"
        }
      ],
      related: [],
      sources: [
        "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/apply.html",
        "https://www.canada.ca/my-dental-application",
        "https://www.oda.ca/visiting-the-dentist/government-dental-programs/canadian-dental-care-plan/"
      ]
    },
    prescriptions: {
      title: "Get help paying for prescriptions",
      level: "provincial",
      cat: "health",
      summary:
        "Ontario pays for many prescriptions through the Ontario Drug Benefit program, including for young people, seniors, people on social assistance, and households with high drug costs.",
      who: "Ontario residents with a valid health card in one of the groups below.",
      docs: ["Your Ontario health card", "Your prescription"],
      where: "At the pharmacy. The Trillium Drug Program needs an application.",
      steps: [
        "Under 25 without a private drug plan: OHIP+ covers most common prescriptions at no charge. Show your health card.",
        "On Ontario Works or ODSP, 65 or older, or in long-term care: you're covered by the Ontario Drug Benefit.",
        "65 or older with low income? Apply to the Seniors Co-Payment Program: no $100 deductible and up to $2 per prescription.",
        "Ages 25 to 64 with high drug costs (around 4% or more of your household's net income): apply to the Trillium Drug Program.",
        "Check if a medication is covered with Ontario's online coverage checker."
      ],
      expect:
        "Covered drugs must be on the Ontario Drug Benefit list. Some others may be covered through the Exceptional Access Program.",
      next: "No OHIP? See 'Health care without OHIP'.",
      contacts: [],
      links: [
        { label: "OHIP+ (Ontario.ca)", url: "https://www.ontario.ca/page/learn-about-ohip-plus" },
        {
          label: "Seniors Co-Payment Program (Ontario.ca)",
          url: "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
        },
        { label: "Check medication coverage", url: "https://www.ontario.ca/page/check-medication-coverage/" }
      ],
      related: [],
      sources: [
        "https://ontario.ca/page/learn-about-ohip-plus",
        "https://www.ontario.ca/ohipplus",
        "https://ontario.ca/check-medication-coverage/",
        "https://forms.mgcs.gov.on.ca/dataset/3d092ae0-4efe-4b33-9a58-b935cf2728bf/resource/147dc3fa-0991-4312-aaac-d9523b472ad2/download/3693-87e_guide.pdf"
      ]
    },

    /* ---------------- Family */
    newborn: {
      title: "Register a new baby and sign up for benefits",
      level: "provincial",
      cat: "family",
      summary:
        "Ontario's free online 5-in-1 newborn bundle lets you register your baby's birth, apply for a birth certificate and SIN, and sign up for the Canada child benefit, which includes Ontario's child benefits.",
      who: "Parents of a baby born in Ontario who is under 12 months old and whose birth hasn't been registered yet.",
      docs: [
        "Details about the birth, including the baby's weight and the length of the pregnancy",
        "Information about the parents"
      ],
      where: "Online with ServiceOntario. You can also register by mail, but online is faster.",
      steps: [
        "Open the 5-in-1 newborn bundle on Ontario.ca.",
        "Register the birth (free).",
        "Choose to apply for the birth certificate (fee) and SIN (free).",
        "Choose 'Canada child benefits' and agree to share your information with the CRA."
      ],
      expect: "Birth registration and SIN take about 6 to 8 weeks.",
      next: "Keep filing your taxes every year to keep getting child benefits.",
      contacts: [],
      links: [{ label: "Register a birth (Ontario.ca)", url: "https://www.ontario.ca/page/register-birth-new-baby" }],
      related: ["svc-ccb"],
      sources: [
        "https://www.ontario.ca/newborn",
        "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4476-on/birth-registration-canada-child-benefits.html"
      ]
    },

    /* ---------------- Seniors */
    "oas-gis": {
      title: "Get Old Age Security and the Guaranteed Income Supplement",
      level: "federal",
      cat: "seniors",
      summary:
        "Old Age Security (OAS) is a monthly pension from age 65. The Guaranteed Income Supplement (GIS) is an extra tax-free monthly payment for OAS recipients with low income.",
      who: "People 65 and older who meet residence rules. You can apply even if you never worked or are still working.",
      docs: ["Your SIN", "Information about where you've lived"],
      where: "Service Canada.",
      steps: [
        "Watch for a letter shortly after your 64th birthday. Many people are enrolled automatically.",
        "If you don't get a letter, apply online through My Service Canada Account or with the paper form.",
        "File your taxes every year. If you don't, your GIS payments may stop or be reduced."
      ],
      expect: "If Service Canada has enough information, it also tries to enroll you for the GIS automatically.",
      next: "Low income at 65 or older? See 'Free dental care for seniors'.",
      contacts: [{ label: "Service Canada (OAS)", phone: "1-800-277-9914" }],
      links: [
        { label: "Old Age Security (Canada.ca)", url: "https://www.canada.ca/oas" },
        {
          label: "Apply for the GIS",
          url: "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/apply.html"
        }
      ],
      related: ["svc-seniors-helpline"],
      sources: [
        "https://www.canada.ca/oas",
        "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/apply.html",
        "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement.html"
      ]
    },
    "seniors-dental": {
      title: "Free dental care for seniors",
      level: "provincial",
      cat: "seniors",
      summary: "The Ontario Seniors Dental Care Program gives free routine dental care to low-income seniors.",
      who: "Ontario residents 65 or older with annual net income of $25,480 or less (single) or $42,290 or less combined (couple), as of August 1, 2026, and no other dental benefits except the Canadian Dental Care Plan.",
      docs: [
        "Your SIN (used to check your income from your tax return)",
        "If you don't have a SIN or didn't file taxes, use the guarantor application form"
      ],
      where: "Care is provided through public health units and participating community health centres.",
      steps: [
        "Apply online at ontario.ca/SeniorsDental or by mail (forms are also at public health units).",
        "If you apply online, sign and mail the consent form.",
        "Each person applies separately; a couple sends two applications."
      ],
      expect: "Coverage ends on July 31 each year. You'll get a letter about renewing.",
      next: "Don't qualify? The Canadian Dental Care Plan may help.",
      contacts: [{ label: "Ontario Seniors Dental Care Program", phone: "1-833-207-4435" }],
      links: [
        {
          label: "Dental care for seniors (Ontario.ca)",
          url: "https://www.ontario.ca/page/dental-care-low-income-seniors"
        }
      ],
      related: [],
      sources: [
        "https://www.ontario.ca/page/dental-care-low-income-seniors",
        "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf",
        "https://www.ontario.ca/seniorsdental"
      ]
    }
  });

  /* Tighten the existing N4 guide with the September 21, 2026 changes. */
  Object.assign(C2.GUIDES["eviction"], {
    steps: [
      "Read the termination date on the notice. For N4s given on or after September 21, 2026, it must be at least 7 days after you got the notice (14 days before that, for monthly rent).",
      "If you agree you owe the amount, pay all of it, plus any rent that has come due since, by the termination date. The notice is void if you pay before the landlord files an application. Keep proof of payment.",
      "If you can't pay, contact the Toronto Rent Bank right away.",
      "If you disagree, or the landlord files with the LTB, call the Tenant Hotline or a community legal clinic.",
      "If the landlord applies, you'll get a Notice of Hearing. Go to the hearing; tenant duty counsel can help.",
      "For applications filed on or after September 21, 2026: to raise other issues at the hearing (like repairs), you must pay at least half the arrears directly to your landlord, and give a written description of each issue with your evidence, at least 7 days before the hearing."
    ],
    contacts: [{ label: "Toronto Rent Bank", phone: "416-397-7368" }, HOTLINE, CLINICS],
    related: ["svc-rent-bank", "svc-tenant-hotline", "svc-legal-aid", "svc-ltb"],
    sources: [
      "https://tribunalsontario.ca/documents/ltb/Brochures/If%20a%20Tenant%20Does%20Not%20Pay%20Rent.html",
      "https://tribunalsontario.ca/documents/ltb/Interpretation%20Guidelines/11%20-%20Rent%20Arrears.html",
      "https://www.toronto.ca/community-people/housing-shelter/housing-at-risk"
    ]
  });
  C2.GUIDES["mental-health"].related = Array.from(
    new Set([...(C2.GUIDES["mental-health"].related || []), "svc-connex"])
  );

  /* Journey: add the new guides to their areas (existing order kept, new items appended). */
  const addTopics = {
    housing: [
      { g: "landlord-use" },
      { g: "other-notices" },
      { g: "rent-increase" },
      { g: "repairs-heat" },
      { s: "svc-tenant-hotline" },
      { nav: "notice" }
    ],
    work: [
      { g: "job-loss" },
      { g: "ei-sickness" },
      { g: "work-rights" },
      { g: "better-jobs" },
      { g: "osap" },
      { nav: "job-loss" }
    ],
    money: [{ g: "cdb" }, { g: "trillium-benefit" }, { g: "electricity-help" }, { g: "fair-pass" }],
    newcomer: [{ g: "settlement" }, { g: "ifhp" }, { nav: "newcomer-start" }],
    health: [{ g: "family-doctor" }, { g: "dental" }, { g: "prescriptions" }, { s: "svc-connex" }, { nav: "no-ohip" }],
    family: [{ g: "newborn" }],
    seniors: [{ g: "oas-gis" }, { g: "seniors-dental" }]
  };
  for (const area of C2.JOURNEY) {
    const extra = addTopics[area.id] || [];
    const key = (tp) => tp.g || tp.s || tp.nav;
    const have = new Set(area.topics.map(key));
    for (const tp of extra) if (!have.has(key(tp))) area.topics.push(tp);
  }

  /* ---------------- Guided tools */
  const addDays = (iso, n) => {
    const d = new Date(iso + "T12:00:00");
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  };
  const daysBetween = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 86400000);
  const isDate = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
  const CHANGE = "2026-09-21";

  const NOTICE_MIN = {
    n4: (a) => (isDate(a.given) && a.given < CHANGE ? (a.period === "dw" ? 7 : 14) : 7),
    n5: (a) => (a.second === "y" ? 14 : 20),
    n6: (a) => (a.drug === "y" ? 10 : 20),
    n7: () => 10,
    n8: (a) => (a.period === "dw" ? 28 : 60),
    n12: () => 60,
    n13: () => 120
  };
  const FORM_NAMES = { n4: "N4", n5: "N5", n6: "N6", n7: "N7", n8: "N8", n12: "N12", n13: "N13" };

  const notice = {
    id: "notice",
    title: "I got a notice from my landlord",
    blurb: "Find out what your notice means, your key dates and who can help. Not legal advice.",
    minutes: 3,
    questions: [
      {
        id: "form",
        q: "What does the top of the notice or letter say?",
        help: "Look for a form number in the top corner, like N4 or L1.",
        opts: [
          ["n4", "N4 – unpaid rent"],
          ["n5", "N5 – damage, interfering with others or overcrowding"],
          ["n6", "N6 – illegal act"],
          ["n7", "N7 – serious damage or safety"],
          ["n8", "N8 – persistent late rent or other reasons"],
          ["n12", "N12 – landlord, family or buyer will move in"],
          ["n13", "N13 – renovations, repairs or demolition"],
          ["n11", "N11 – agreement to end the tenancy"],
          ["hearing", "Notice of Hearing or an application (L1, L2) from the LTB"],
          ["order", "An eviction order from the LTB"],
          ["sheriff", "A notice from the Sheriff (Court Enforcement Office)"],
          ["unsure", "I'm not sure"]
        ]
      },
      {
        id: "given",
        type: "date",
        q: "On what date did you get it?",
        help: "If it came by mail, enter the date it was mailed if you know it.",
        when: (a) => FORM_NAMES[a.form]
      },
      {
        id: "how",
        q: "How did you get it?",
        opts: [
          ["hand", "Handed to me or left at my door"],
          ["mail", "By mail"],
          ["email", "By email"],
          ["unsure", "Not sure"]
        ],
        when: (a) => FORM_NAMES[a.form]
      },
      {
        id: "term",
        type: "date",
        q: "What termination date is written on it?",
        help: "It's on the first page.",
        when: (a) => FORM_NAMES[a.form]
      },
      {
        id: "period",
        q: "How often do you pay rent?",
        opts: [
          ["m", "Monthly"],
          ["dw", "Daily or weekly"]
        ],
        when: (a) => a.form === "n4" || a.form === "n8"
      },
      {
        id: "pay",
        q: "Could you pay everything owed by the termination date?",
        opts: [
          ["y", "Yes"],
          ["part", "Part of it"],
          ["n", "No"],
          ["dispute", "I don't agree with the amount"]
        ],
        when: (a) => a.form === "n4"
      },
      {
        id: "second",
        q: "Is this the second N5 you've had in 6 months?",
        opts: [
          ["n", "No, it's the first"],
          ["y", "Yes"],
          ["unsure", "Not sure"]
        ],
        when: (a) => a.form === "n5"
      },
      {
        id: "drug",
        q: "Does the notice say it's about drugs?",
        opts: [
          ["y", "Yes"],
          ["n", "No"]
        ],
        when: (a) => a.form === "n6"
      },
      { id: "hdate", type: "date", q: "What is the hearing date?", when: (a) => a.form === "hearing" },
      {
        id: "rentcase",
        q: "Is the application about unpaid rent (L1)?",
        opts: [
          ["y", "Yes"],
          ["n", "No"],
          ["unsure", "Not sure"]
        ],
        when: (a) => a.form === "hearing"
      }
    ],
    plan(a) {
      const steps = [];
      const dates = [];
      let alert = "";
      const f = a.form;
      const base = {
        t: "You don't have to move out because of a notice. Only the Landlord and Tenant Board (LTB) can order an eviction, after the landlord applies and a hearing. Only the Sheriff (Court Enforcement Office) can enforce that order. Your landlord can't change your locks or remove you."
      };
      if (FORM_NAMES[f]) {
        steps.push(base);
        const min = NOTICE_MIN[f](a);
        if (isDate(a.given)) {
          const effectiveGiven = a.how === "mail" ? addDays(a.given, 5) : a.given;
          if (isDate(a.term)) {
            const gap = daysBetween(effectiveGiven, a.term);
            dates.push({ label: "Termination date on the notice", iso: a.term });
            if (gap < min) {
              alert = `The termination date looks too early. An ${FORM_NAMES[f]} usually needs at least ${min} days${a.how === "mail" ? " (plus 5 days when it's mailed)" : ""}, and yours gives ${gap}. A notice with the wrong date may not be valid. Don't ignore it: tell a legal clinic or the Tenant Hotline.`;
            }
          } else {
            dates.push({
              label: `Earliest termination date allowed (${min} days${a.how === "mail" ? " + 5 for mail" : ""})`,
              iso: addDays(effectiveGiven, min)
            });
          }
        } else if (isDate(a.term)) dates.push({ label: "Termination date on the notice", iso: a.term });
        if (f === "n4") {
          if (isDate(a.term))
            dates.push({ label: "Earliest date the landlord can file an application (L1)", iso: addDays(a.term, 1) });
          if (a.pay === "y")
            steps.push({
              t: "Pay everything on the notice, plus any rent that has come due since, before the landlord files an application. The safest deadline is the termination date. This makes the notice void. Get a receipt.",
              g: "eviction"
            });
          else if (a.pay === "dispute")
            steps.push({
              t: "You think the amount is wrong. Gather your rent receipts and bank records, and call the Tenant Hotline or a legal clinic now.",
              s: "svc-tenant-hotline"
            });
          else
            steps.push({
              t: "Apply to the Toronto Rent Bank right away. It gives grants for rent arrears: 416-397-7368.",
              s: "svc-rent-bank"
            });
          if (a.pay === "part")
            steps.push({ t: "Paying part doesn't void the notice, but it reduces what you owe. Keep receipts." });
          steps.push({
            t: "If the landlord applies, you'll get a Notice of Hearing. For applications filed on or after September 21, 2026, raising other issues at the hearing means paying at least half the arrears to your landlord at least 7 days before it.",
            g: "eviction"
          });
        }
        if (f === "n5") {
          if (a.second !== "y" && isDate(a.given))
            dates.push({ label: "Fix the problem by (7 days to void a first N5)", iso: addDays(a.given, 7) });
          steps.push({
            t:
              a.second === "y"
                ? "A second N5 within 6 months can't be voided by fixing the problem. Get legal advice now."
                : "A first N5 can be voided if you fix the problem within 7 days: stop the activity, repair or pay for the damage, or reduce the number of people living there. Keep proof.",
            g: "other-notices"
          });
        }
        if (f === "n6" || f === "n7")
          steps.push({
            t: "This notice can't be voided by fixing the problem. You can tell your side at a hearing. Get legal advice now.",
            g: "other-notices"
          });
        if (f === "n8")
          steps.push({
            t: "Since September 21, 2026, 'persistent late payment' means paying more than 7 days late at least 3 times in 6 months. Check your payment records.",
            g: "other-notices"
          });
        if (f === "n12")
          steps.push({
            t: "Check compensation: one month's rent (or an acceptable unit) for N12s served before September 21, 2026. For later N12s, none is required if the notice gave at least 120 days. If you find a place sooner, you can leave with 10 days' notice (Form N9).",
            g: "landlord-use"
          });
        if (f === "n13")
          steps.push({
            t: "Check compensation (3 months' rent in buildings with 5+ units, 1 month in smaller ones, or an acceptable unit). In Toronto, the landlord must apply for a Rental Renovation Licence within 7 days of giving an N13. Report concerns to 311.",
            g: "landlord-use"
          });
        steps.push({
          t: "Call the Tenant Hotline for free advice about your rights: 416-921-9494.",
          s: "svc-tenant-hotline"
        });
        steps.push({ t: "Low income? A community legal clinic can give free legal help.", s: "svc-legal-aid" });
      } else if (f === "n11") {
        steps.push({
          t: "An N11 is an agreement, not a notice. You don't have to sign it. If you sign, you're agreeing to move out by the date on it."
        });
        steps.push({ t: "Before signing, call the Tenant Hotline or a legal clinic.", s: "svc-tenant-hotline" });
      } else if (f === "hearing") {
        if (isDate(a.hdate)) {
          dates.push({ label: "Your hearing", iso: a.hdate });
          dates.push({ label: "Send your written issues and evidence by", iso: addDays(a.hdate, -7) });
        }
        steps.push({
          t: "Go to your hearing, even if you've already paid or moved. The notice tells you how it will happen (in person, by video or by phone). If you don't take part, a decision can be made without you."
        });
        if (a.rentcase !== "n")
          steps.push({
            t: "For rent applications filed on or after September 21, 2026: to raise other issues, pay at least half the arrears directly to your landlord at least 7 days before the hearing and keep a receipt.",
            g: "eviction"
          });
        steps.push({
          t: "Gather your lease, receipts, messages and photos. Write down what you want the LTB member to know."
        });
        steps.push({
          t: "Call a legal clinic now. Free tenant duty counsel can also advise you on the hearing day.",
          s: "svc-legal-aid"
        });
      } else if (f === "order") {
        alert = "Act today. Eviction orders have deadlines.";
        steps.push({
          t: "Read the order carefully for dates. Some orders for unpaid rent let you keep your home if you pay everything owed by a deadline."
        });
        steps.push({ t: "Call a community legal clinic today to ask about your options.", s: "svc-legal-aid" });
        steps.push({
          t: "If you might lose your housing, call Central Intake for shelter options: 416-338-4766 (24/7).",
          g: "shelter"
        });
      } else if (f === "sheriff") {
        alert = "Get help now. A Sheriff's notice means an eviction is scheduled.";
        steps.push({
          t: "The Sheriff's notice gives the date the eviction will be enforced. Call a legal clinic immediately.",
          s: "svc-legal-aid"
        });
        steps.push({ t: "Make a plan for your belongings, important documents and medications." });
        steps.push({ t: "If you need a place to stay, call Central Intake: 416-338-4766 (24/7).", g: "shelter" });
      } else {
        steps.push(base);
        steps.push({ t: "Find the form number in the top corner of the first page, then start this tool again." });
        steps.push({ t: "Or read it to the Tenant Hotline: 416-921-9494.", s: "svc-tenant-hotline" });
      }
      steps.push({
        t: "Keep the notice, your lease and receipts together. Save this plan to Your Journey so you can track the dates."
      });
      return {
        title: "What to do about your notice",
        alert,
        dates,
        note: "General information based on Landlord and Tenant Board rules, checked November 25, 2026. It isn't legal advice, and rules have exceptions. Confirm with a legal clinic or the Tenant Hotline.",
        steps
      };
    }
  };

  const jobLoss = {
    id: "job-loss",
    title: "I lost my job or my hours",
    blurb: "Get your pay, apply for EI and plan next steps.",
    minutes: 2,
    questions: [
      {
        id: "what",
        q: "What happened?",
        opts: [
          ["laid", "I was laid off or fired"],
          ["quit", "I quit"],
          ["sick", "I can't work because I'm sick or injured"],
          ["hours", "My hours were cut a lot"]
        ]
      },
      { id: "last", type: "date", q: "What was your last day of work?", when: (a) => a.what !== "hours" },
      {
        id: "months",
        q: "How long did you work there?",
        opts: [
          ["lt3", "Less than 3 months"],
          ["gte3", "3 months or more"]
        ],
        when: (a) => a.what === "laid"
      },
      {
        id: "paid",
        q: "Have you received your final pay?",
        opts: [
          ["y", "Yes"],
          ["n", "No"],
          ["unsure", "Not sure"]
        ],
        when: (a) => a.what !== "hours"
      }
    ],
    plan(a) {
      const steps = [];
      const dates = [];
      if (isDate(a.last)) {
        if (a.what !== "sick")
          dates.push({ label: "Apply for EI by (4 weeks after your last day)", iso: addDays(a.last, 28) });
        dates.push({ label: "Final pay due by (7 days, or your next payday if later)", iso: addDays(a.last, 7) });
        dates.push({
          label: "Last day to file an employment standards claim (generally 2 years)",
          iso: addDays(a.last, 730)
        });
      }
      if (a.what === "sick")
        steps.push({
          t: "Ask your doctor or medical practitioner for a medical certificate, and apply for EI sickness benefits as soon as you stop working.",
          g: "ei-sickness"
        });
      else if (a.what === "quit")
        steps.push({
          t: "You can still apply for EI. Service Canada decides if you had a good reason for leaving. Apply within 4 weeks.",
          g: "ei"
        });
      else if (a.what === "hours")
        steps.push({ t: "Apply for EI. Service Canada decides if you qualify while working fewer hours.", g: "ei" });
      else steps.push({ t: "Apply for EI now, even before you get your Record of Employment.", g: "ei" });
      if (a.what !== "hours")
        steps.push({
          t:
            a.paid === "y"
              ? "Check your final pay included vacation pay."
              : "Your final pay, including vacation pay, is due by the later of 7 days after your job ended or your next regular payday.",
          g: "job-loss"
        });
      if (a.months === "gte3")
        steps.push({
          t: "After 3 months or more, your employer usually owes you written notice, termination pay, or a mix. Ask the Employment Standards Information Centre: 1-800-531-5551.",
          s: "svc-esa-info"
        });
      if (a.paid === "n")
        steps.push({
          t: "If your pay doesn't come, you can file a free claim online with the Ministry of Labour.",
          g: "work-rights"
        });
      steps.push({
        t: "Get free job search help, and ask about paid retraining (Better Jobs Ontario).",
        g: "better-jobs"
      });
      steps.push({ t: "No income right now? Ontario Works may help with food and housing costs.", g: "ontario-works" });
      steps.push({ t: "Worried about rent? Contact the Toronto Rent Bank early.", s: "svc-rent-bank" });
      return {
        title: "Your plan after losing work",
        dates,
        datesNote:
          "Worked out from your last day of work. Your actual final pay date may be your next regular payday if that comes later.",
        note: "General information about Ontario and federal rules, checked November 25, 2026. Service Canada and the Ministry of Labour make the decisions.",
        steps
      };
    }
  };

  const noOhip = {
    id: "no-ohip",
    title: "I need health care but don't have OHIP",
    blurb: "Find care you can use now, and how to get coverage.",
    minutes: 2,
    questions: [
      {
        id: "urgent",
        q: "Is this an emergency?",
        opts: [
          ["y", "Yes, it's an emergency"],
          ["n", "No"]
        ]
      },
      {
        id: "status",
        q: "Which describes you best?",
        opts: [
          ["claimant", "Refugee claimant or resettled refugee"],
          ["waiting", "New to Ontario, waiting for OHIP"],
          ["lost", "I had OHIP but lost my card"],
          ["other", "Other or not sure"]
        ],
        when: (a) => a.urgent === "n"
      }
    ],
    plan(a) {
      const steps = [];
      if (a.urgent === "y")
        return {
          title: "Get emergency help",
          alert: "Call 911 or go to the nearest emergency department now.",
          note: "Emergency care is available even without OHIP. You may be billed later, but don't let that stop you in an emergency.",
          steps: [
            { t: "Call 911 or go to the nearest emergency department." },
            {
              t: "In a mental health crisis, call or text 988, or call 211 for the Toronto Community Crisis Service.",
              s: "svc-tccs"
            }
          ]
        };
      if (a.status === "claimant")
        steps.push({
          t: "You're likely covered by the Interim Federal Health Program. Bring your RPCD, RPID or IFHP certificate to every appointment.",
          g: "ifhp"
        });
      if (a.status === "lost")
        steps.push({ t: "Replace your health card at ServiceOntario. Bring original documents.", g: "ohip-replace" });
      if (a.status === "waiting" || a.status === "other")
        steps.push({ t: "Apply for OHIP in person at ServiceOntario with 3 original documents.", g: "ohip" });
      steps.push({
        t: "Call Health811 (811) for free nurse advice 24/7. You don't need an OHIP number.",
        s: "svc-health811"
      });
      steps.push({
        t: "Staying in a shelter or on the street? Inner City Health Associates doctors and nurses work in Toronto shelters and drop-ins.",
        s: "svc-icha"
      });
      steps.push({
        t: "Some community health centres see people without coverage, like Access Alliance's Non-Insured Clinic (by appointment).",
        s: "svc-uninsured"
      });
      steps.push({
        t: "Need prescriptions? Ask the clinic about options; see the prescriptions guide once you have OHIP.",
        g: "prescriptions"
      });
      return {
        title: "Your plan for health care without OHIP",
        note: "General information, checked November 25, 2026. Clinics set their own eligibility, so call ahead.",
        steps
      };
    }
  };

  const newcomer = {
    id: "newcomer-start",
    title: "New to Canada: first steps",
    blurb: "A checklist of what to do first, based on your status.",
    minutes: 2,
    questions: [
      {
        id: "status",
        q: "What is your status in Canada?",
        opts: [
          ["pr", "Permanent resident"],
          ["claimant", "Refugee claimant"],
          ["protected", "Protected person or resettled refugee"],
          ["temp", "Work or study permit"],
          ["unsure", "I'm not sure"]
        ]
      },
      {
        id: "kids",
        q: "Do you have children under 18 living with you?",
        opts: [
          ["y", "Yes"],
          ["n", "No"]
        ]
      }
    ],
    plan(a) {
      const steps = [];
      steps.push({
        t: "Apply for your Social Insurance Number (SIN). You need it to work and to get benefits.",
        g: "sin"
      });
      if (a.status === "claimant")
        steps.push({ t: "Use your IFHP coverage for health care until you're eligible for OHIP.", g: "ifhp" });
      else steps.push({ t: "Apply for OHIP at ServiceOntario. Bring 3 original documents.", g: "ohip" });
      steps.push({
        t: "Apply for benefits: newcomers apply with Form RC151 (or RC66 if you have children), then file taxes every year.",
        g: "benefits-taxes"
      });
      if (a.kids === "y")
        steps.push({ t: "Look into child care and EarlyON programs for your children.", g: "child-care" });
      if (a.status === "pr" || a.status === "protected")
        steps.push({
          t: "Use free settlement services for help with jobs, language classes and more.",
          g: "settlement"
        });
      else steps.push({ t: "Call 211 to find community services that can help with your status.", s: "svc-211" });
      steps.push({ t: "Find a family doctor through Health Care Connect once you have OHIP.", g: "family-doctor" });
      steps.push({ t: "Learn your rights at work.", g: "work-rights" });
      return {
        title: "Your first-steps checklist",
        note: "General information, checked November 25, 2026. What you can access depends on your status; each official page has the details.",
        steps
      };
    }
  };

  const ix = C2.NAVIGATOR.findIndex((n) => n.id === "notice");
  if (ix >= 0) C2.NAVIGATOR[ix] = notice;
  else C2.NAVIGATOR.push(notice);
  C2.NAVIGATOR.push(jobLoss, noOhip, newcomer);
})();

/* ================================================================== Phase 2b: school, child care and learning (checked 2026-11-25) */
(() => {
  const C3 = window.BETWEEN_CONTENT;
  const TDSB = { label: "TDSB (general enquiries)", phone: "416-397-3000" };
  const TCDSB = { label: "TCDSB Admissions", phone: "416-397-6900" };
  const CHILDREN = { label: "Toronto Children's Services", phone: "416-338-8888" };
  const DOCS_LIST =
    "Proof of age (for example a birth certificate, passport, citizenship card or certificate, PR card or confirmation of PR, or refugee claimant papers); 2 current proofs of address; your child's immunization record; proof of arrival date if your child was born outside Canada; custody papers if they apply";

  Object.assign(C3.GUIDES, {
    /* ---------------- School registration and enrolment */
    "school-public": {
      title: "Register your child for public school (TDSB)",
      level: "city",
      cat: "school",
      summary:
        "Every child who lives in Toronto can attend a Toronto District School Board school. Your child's school is set by your home address.",
      who: "Children who live in Toronto. Only a parent or legal guardian can register a child.",
      docs: [DOCS_LIST, "Only originals or the documents the school asks for; missing documents delay registration"],
      where:
        "Start online at tdsb.on.ca, then visit the school to show your documents. You can also register in person at the school.",
      steps: [
        "Find your designated school by address with TDSB's Find Your School tool.",
        "Gather the documents listed here.",
        "Complete the online registration (or contact the school). Registration is free for residents.",
        "Book a time with the school office to show your documents. Registration is finished once they're checked.",
        "If your child was born outside Canada, see 'Register a child who is new to Canada'."
      ],
      expect:
        "The school confirms your child's start date and class. School is required from age 6; kindergarten is optional but most children attend.",
      next: "Want a school that isn't your designated one? See 'Choose or change schools'.",
      contacts: [TDSB],
      links: [
        { label: "TDSB registration", url: "https://www.tdsb.on.ca/Find-your/School/Registration" },
        { label: "Find Your School (TDSB)", url: "https://www.tdsb.on.ca/Find-your/School" }
      ],
      related: ["school-documents", "school-catchment"],
      sources: [
        "https://www.tdsb.on.ca/Registration",
        "https://www.tdsb.on.ca/Find-your/School/Registration",
        "https://schoolweb.tdsb.on.ca/davidlewis/Register-For-School",
        "https://settlement.org/ontario/education/elementary-and-secondary-school/enrol-your-child-in-school/how-do-i-enrol-my-child-in-school"
      ]
    },
    "school-catholic": {
      title: "Register your child for Catholic school (TCDSB)",
      level: "city",
      cat: "school",
      summary:
        "The Toronto Catholic District School Board runs publicly funded Catholic elementary and secondary schools. Catholic high schools in Toronto are open to all students; elementary admission follows the board's admission policy.",
      who: "Elementary: usually children who are baptized Roman Catholic or have a Catholic parent; the board's policy sets exceptions. Secondary: open to students who live in Toronto, Catholic or not. TCDSB admits students regardless of their parents' immigration status.",
      docs: [
        DOCS_LIST,
        "For elementary: a Roman Catholic baptismal certificate for your child or a parent, if you have one"
      ],
      where: "Apply online through TCDSB; the school then contacts you to check documents.",
      steps: [
        "Find your local Catholic school with TCDSB's school locator.",
        "Complete TCDSB's online application for elementary or secondary school.",
        "Bring your documents to the school when it contacts you.",
        "Not baptized Catholic? Ask TCDSB Admissions how its policy applies to your child before applying to elementary school.",
        "Newcomer students aged 14 to 20 start at TCDSB's Orientation Centre for high school registration."
      ],
      expect: "Non-Catholic secondary students are expected to respect the Catholic character of the school.",
      next: "Prefer a public school? See 'Register your child for public school (TDSB)'.",
      contacts: [TCDSB],
      links: [
        { label: "TCDSB elementary registration", url: "https://tcdsb.org/page/elementary-school-registration" },
        { label: "TCDSB secondary registration", url: "https://www.tcdsb.org/page/secondary-school-registration" }
      ],
      related: ["school-documents"],
      sources: [
        "https://tcdsb.org/page/elementary-school-registration",
        "https://www.tcdsb.org/page/secondary-school-registration"
      ]
    },
    "school-french": {
      title: "French-language school or French Immersion",
      level: "provincial",
      cat: "school",
      summary:
        "There are two different options. French-language schools teach everything in French and are run by French boards. French Immersion is a program at English boards like the TDSB.",
      who: "French-language schools: children of parents who hold French-language education rights under section 23 of the Charter are admitted automatically; other families can apply through an admission committee. French Immersion: open to students in the board's area, by application.",
      docs: [
        "Registration documents for the board you choose",
        "For a French-language school: information about your own language rights, if you hold them"
      ],
      where:
        "In Toronto: Conseil scolaire Viamonde (public French-language) and Conseil scolaire catholique MonAvenir (Catholic French-language). French Immersion: apply through the TDSB or TCDSB.",
      steps: [
        "Decide which option fits your family: a French-language school or a French Immersion program at an English board.",
        "French-language school: contact the board. A parent is usually a rights-holder if they're a Canadian citizen and meet a condition such as French being their first language or having received French-language schooling in Canada. Others can ask about the admission committee.",
        "TDSB Early French Immersion starts in Junior Kindergarten. Applications for September 2027 (children born in 2023) close November 27, 2026 at 4 p.m. Applications after that, until May 31, 2027, go on a late waitlist.",
        "TDSB Middle French Immersion starts in Grade 4, with applications in January."
      ],
      expect:
        "Placements in TDSB French Immersion are based on your home address before the deadline, not on child care location.",
      next: "Viamonde can also be reached toll-free at 1-877-342-3683.",
      contacts: [{ label: "Conseil scolaire Viamonde", phone: "1-877-342-3683" }],
      links: [
        { label: "Viamonde: school registration (English)", url: "https://csviamonde.ca/english/school-registration" },
        { label: "TDSB Early French Immersion", url: "https://www.tdsb.on.ca/EFI" },
        {
          label: "Ontario: French-language education and admission",
          url: "https://www.ontario.ca/page/french-language-education"
        }
      ],
      related: ["kindergarten"],
      sources: [
        "https://www.tdsb.on.ca/Elementary-School/School-Choices/French-Programs/Application-Early-French-Immersion",
        "https://www.tdsb.on.ca/EarlyYears/KindergartenMonth",
        "https://www.ontario.ca/fr/document/les-ecoles-de-lontario-de-la-maternelle-et-du-jardin-denfants-la-12e-annee/admission-dans-conseils-scolaires-et-renseignements",
        "https://csviamonde.ca/english/school-registration"
      ]
    },
    kindergarten: {
      title: "Register for Junior or Senior Kindergarten",
      level: "city",
      cat: "school",
      summary:
        "Ontario offers free, full-day kindergarten. Children can start Junior Kindergarten (JK) in September of the year they turn 4, and Senior Kindergarten (SK) the year they turn 5.",
      who: "JK: children who will be 4 by December 31 of the school year. SK: children who will be 5 by December 31. Kindergarten is optional.",
      docs: [DOCS_LIST],
      where: "Your designated school (TDSB, TCDSB or a French-language board).",
      steps: [
        "Check your designated school by address.",
        "TDSB English kindergarten registration opens in January for the following September. Register online or at the school, then visit the school to check documents.",
        "Want Early French Immersion at the TDSB? Apply in November of the year before JK. For September 2027, the deadline is November 27, 2026 at 4 p.m.",
        "Need care before and after school? Ask about the school's before- and after-school program when you register."
      ],
      expect: "TDSB kindergarten classes are taught all day by a teacher and an early childhood educator.",
      next: "See 'Before- and after-school programs' and 'Get help paying for child care'.",
      contacts: [TDSB, TCDSB],
      links: [
        { label: "TDSB Kindergarten", url: "https://www.tdsb.on.ca/kindergarten" },
        {
          label: "TDSB Kindergarten FAQ",
          url: "https://www.tdsb.on.ca/EarlyYears/Kindergarten/Frequently-Asked-Questions"
        }
      ],
      related: ["school-documents", "school-french", "before-after-school"],
      sources: [
        "https://www.tdsb.on.ca/EarlyYears/Kindergarten/Frequently-Asked-Questions",
        "https://www.tdsb.on.ca/EarlyYears/KindergartenMonth",
        "https://www.tdsb.on.ca/earlyyears/kindergarten",
        "https://schoolweb.tdsb.on.ca/fairbank/Full-Day-Kindergarten-Registration"
      ]
    },
    "school-newcomer": {
      title: "Register a child who is new to Canada",
      level: "provincial",
      cat: "school",
      summary:
        "In Ontario, every child has the right to go to school, whatever their or their parents' immigration status. If you arrive after the school year starts, your child can start right away.",
      who: "Children under 18 living in Ontario. Children of refugee claimants and protected persons don't need a study permit. Some students, such as those on a study permit or visiting temporarily, may be charged international fees.",
      docs: [
        DOCS_LIST,
        "Your immigration or status documents, if you have them; the school can't refuse a child only because of immigration status"
      ],
      where:
        "At the TDSB, permanent residents and refugee claimants can register directly at the school. Parents on study permits go first to the TDSB International Programs and Admissions Office, 5050 Yonge Street, for an admission letter.",
      steps: [
        "Find your designated school by address.",
        "Gather the documents you have. Bring your child's vaccination records from your home country; Toronto Public Health accepts and translates foreign immunization records.",
        "Register at the school (or at the International Programs and Admissions Office if you're on a study permit).",
        "For TCDSB high school, newcomer students aged 14 to 20 start at the TCDSB Orientation Centre.",
        "Ask the school about English language support and newcomer welcome services."
      ],
      expect:
        "Section 49.1 of Ontario's Education Act says a child who is otherwise entitled to attend school can't be refused because the child or parent is in Canada without legal status.",
      next: "Also see 'Get free newcomer settlement services'.",
      contacts: [TDSB, TCDSB],
      links: [
        {
          label: "Education Act s. 49.1: Ontario policy memo 136",
          url: "https://ontario.ca/document/education-ontario-policy-and-program-direction/policyprogram-memorandum-136"
        },
        {
          label: "Steps to Justice: school and immigration status",
          url: "https://stepstojustice.ca/steps/education/3-understand-attendance-rules-related-immigration/"
        }
      ],
      related: ["school-documents", "settlement"],
      sources: [
        "https://ontario.ca/document/education-ontario-policy-and-program-direction/policyprogram-memorandum-136",
        "https://stepstojustice.ca/steps/education/3-understand-attendance-rules-related-immigration/",
        "https://settlement.org/ontario/education/elementary-and-secondary-school/enrol-your-child-in-school/how-do-i-enrol-my-child-in-school",
        "https://www.tdsb.on.ca/Registration",
        "https://schoolweb.tdsb.on.ca/ogden/Gr-1-6-Registration",
        "https://www.tcdsb.org/page/secondary-school-registration"
      ]
    },
    "school-catchment": {
      title: "Understand school catchment areas",
      level: "city",
      cat: "school",
      summary:
        "Your home address decides your designated (catchment) school. Your child has a right to attend that school.",
      who: "Families in Toronto choosing a school.",
      docs: ["Your home address"],
      where: "TDSB 'Find Your School' and the TCDSB school locator.",
      steps: [
        "Enter your address in TDSB's Find Your School (or TCDSB's locator) to see your designated schools.",
        "If you want a different school, it must have space. Each TDSB school has an out-of-area status for the year, such as Closed or Limited.",
        "Placement in programs like French Immersion is based on your home address on record before the deadline.",
        "If you move, your designated school may change. Tell your current school as soon as possible."
      ],
      expect: "The TDSB doesn't provide transportation for students attending a school outside their area.",
      next: "See 'Choose or change schools'.",
      contacts: [TDSB],
      links: [
        { label: "Find Your School (TDSB)", url: "https://www.tdsb.on.ca/Find-your/School" },
        { label: "TDSB out-of-area admissions", url: "https://tdsb.on.ca/Find-your/School/Optional-Attendance" }
      ],
      related: ["school-transfer", "school-public"],
      sources: [
        "https://tdsb.on.ca/Find-your/School/Optional-Attendance",
        "https://www.tdsb.on.ca/Elementary-School/School-Choices/French-Programs/Application-Middle-French-Immersion",
        "https://schoolweb.tdsb.on.ca/rolphroad/Registration/Registration-Gr-1-6"
      ]
    },
    "school-documents": {
      title: "Documents you need to register for school",
      level: "city",
      cat: "school",
      summary:
        "Toronto school boards ask for the same main documents: proof of your child's age, proof of your address, an immunization record, and proof of arrival if your child was born outside Canada.",
      who: "Parents and legal guardians registering a child.",
      docs: [
        "Proof of age: birth certificate, passport, Canadian citizenship card or certificate, baptismal record, PR card or confirmation of PR, or refugee claimant papers",
        "Proof of address: 2 current documents in the parent's or guardian's name, such as a lease or rental agreement, utility bill, home internet or phone bill, insurance policy, mortgage statement or property tax bill. Letters from a government agency or legal clinic may count as a second proof.",
        "Not accepted as proof of address at the TDSB: driver's licence, health card, credit card statement or cell phone bill",
        "Immunization record (the card listing your child's vaccines)",
        "Proof of date of arrival, if your child was born outside Canada",
        "Custody or guardianship papers, if they apply"
      ],
      where: "Bring them to the school when you register.",
      steps: [
        "Collect the documents before your appointment.",
        "Missing something? Tell the school; they'll explain what to do. Missing documents can delay registration.",
        "Report your child's vaccines to Toronto Public Health online, or give them to the school."
      ],
      expect: "Lost a birth certificate? See 'Get or replace an Ontario birth certificate'.",
      next: "Ready? See 'Register your child for public school (TDSB)'.",
      contacts: [TDSB],
      links: [{ label: "TDSB required documents", url: "https://www.tdsb.on.ca/Find-your/School/Registration" }],
      related: ["school-public", "school-catholic", "birth-cert"],
      sources: [
        "https://schoolweb.tdsb.on.ca/davidlewis/Register-For-School",
        "https://schoolweb.tdsb.on.ca/williammiller/Registration-for-New-Students",
        "https://schoolweb.tdsb.on.ca/elkhorn/Registration-for-New-Students",
        "https://schoolweb.tdsb.on.ca/ogden/Gr-1-6-Registration"
      ]
    },
    "school-transfer": {
      title: "Choose or change schools",
      level: "city",
      cat: "school",
      summary:
        "To attend a TDSB school outside your designated area, apply through Out-of-Area Admissions each January. If you move, register at your new designated school.",
      who: "Families who want a different school, or who are moving.",
      docs: ["Registration documents for the new school"],
      where: "TDSB Out-of-Area Admissions (online), or the school you're moving to.",
      steps: [
        "Moving within Toronto? Contact your new designated school to register, and tell your current school.",
        "TDSB elementary out-of-area applications for September 2027: January 4 to January 22, 2027 at 4 p.m. Secondary uses the same window.",
        "Check the school's out-of-area status; admission depends on space.",
        "Results come by email; accept offers online by the deadline.",
        "Already a TDSB student changing schools? Contact the school instead of using online registration."
      ],
      expect: "The TDSB doesn't provide transportation for out-of-area students.",
      next: "Specialized programs (like arts programs) have their own application, through the TDSB Central Program Admissions Office.",
      contacts: [TDSB],
      links: [
        {
          label: "TDSB elementary out-of-area admissions",
          url: "https://www.tdsb.on.ca/Find-your/School/Out-of-Area-Admissions/Elementary"
        },
        {
          label: "TDSB secondary out-of-area admissions",
          url: "https://www.tdsb.on.ca/Find-your/School/Out-of-Area-Admissions/Secondary"
        }
      ],
      related: ["school-catchment"],
      sources: [
        "https://www.tdsb.on.ca/Find-your/School/Out-of-Area-Admissions/Elementary",
        "https://www.tdsb.on.ca/High-School/Going-to-High-School/Secondary-Schools-Without-a-Boundary",
        "https://tdsb.on.ca/Find-your/School/Optional-Attendance",
        "https://www.tdsb.on.ca/CPAO"
      ]
    },

    /* ---------------- Child care and early learning */
    "childcare-subsidy": {
      title: "Get help paying for child care (fee subsidy)",
      level: "city",
      cat: "family",
      summary:
        "Toronto's Child Care Fee Subsidy helps eligible families pay for licensed child care, before- and after-school programs and some camps for children up to 12.",
      who: "Families who live in, or are moving to, Toronto and meet the City's criteria. There's a waitlist, so apply as early as you can, even while expecting a child.",
      docs: ["Information about your household and income"],
      where: "City of Toronto Children's Services: online or by phone.",
      steps: [
        "Apply online or call 416-338-8888. On Ontario Works? Ask your caseworker to apply.",
        "Applying also puts you on the waitlist for the City-run (TELCCS) programs you choose.",
        "Contact the child care programs you like and tell them you're on the subsidy waitlist.",
        "To update an existing application, call 416-338-8888; you can't use the online form for changes."
      ],
      expect:
        "Programs enrolled in the Canada-wide child care system charge no more than $22 a day for children under 6, even without a subsidy.",
      next: "See 'Find licensed child care and join waitlists'.",
      contacts: [CHILDREN],
      links: [
        {
          label: "Child Care Fee Subsidy (toronto.ca)",
          url: "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program"
        }
      ],
      related: ["svc-fee-subsidy", "childcare-waitlist"],
      sources: [
        "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program",
        "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/",
        "https://www.toronto.ca/community-people/children-parenting/children-programs-activities/licensed-child-care/toronto-early-learning-and-child-care-services/registration/",
        "https://www.ontario.ca/page/canada-ontario-early-years-and-child-care-agreement"
      ]
    },
    "childcare-waitlist": {
      title: "Find licensed child care and join waitlists",
      level: "city",
      cat: "family",
      summary:
        "Toronto has over 1,000 licensed child care centres and 24 home child care agencies. Most have waitlists, so search early and join several.",
      who: "Families with children up to 12 years old.",
      docs: ["Your child's date of birth and the care you need"],
      where: "The City of Toronto's Child Care Locator.",
      steps: [
        "Search the City's Child Care Locator by location and age group. It shows whether each program accepts fee subsidy and whether it's in the Canada-wide ($22-a-day) system.",
        "Visit centres if you can and ask about wait times.",
        "Join the waitlists of programs you like through the City's online waitlist.",
        "Can pay full fees for a City-run (TELCCS) centre? Use the TELCCS waitlist registration. Need help with costs? The subsidy application puts you on both lists.",
        "Need help? Call Toronto Children's Services at 416-338-8888."
      ],
      expect: "Not every licensed program takes part in the Canada-wide system; check each listing.",
      next: "Home child care is arranged through licensed home child care agencies.",
      contacts: [CHILDREN],
      links: [
        {
          label: "Child Care Locator (toronto.ca)",
          url: "https://www.toronto.ca/community-people/children-parenting/children-programs-activities/licensed-child-care/child-care-locator/"
        },
        {
          label: "Licensed child care in Toronto",
          url: "https://www.toronto.ca/community-people/children-parenting/children-programs-activities/licensed-child-care/"
        }
      ],
      related: ["childcare-subsidy", "child-care"],
      sources: [
        "https://www.toronto.ca/community-people/children-parenting/children-programs-activities/licensed-child-care/",
        "https://www.toronto.ca/community-people/children-parenting/children-programs-activities/licensed-child-care/child-care-locator/",
        "https://www.toronto.ca/community-people/children-parenting/children-programs-activities/licensed-child-care/toronto-early-learning-and-child-care-services/"
      ]
    },
    "before-after-school": {
      title: "Before- and after-school programs",
      level: "city",
      cat: "family",
      summary:
        "Programs that care for children before and after the school day. At the TDSB there are over 360, run by licensed child care operators, recreation programs or the board's own Extended Day Program.",
      who: "Children from kindergarten to about Grade 6.",
      docs: ["Your child's school and grade"],
      where: "At many schools, or community programs nearby.",
      steps: [
        "Ask your school if it has a before- and after-school program, or check TDSB's program list.",
        "If your school doesn't have one, search the City's Child Care Locator for community programs.",
        "Programs charge fees. TDSB's Extended Day Program charged $42.50 per school day and $65 per non-school day in 2025–26.",
        "Need help paying? Child Care Fee Subsidy can cover eligible programs, and the City's Welcome Policy credit can be used for City after-school recreation care."
      ],
      expect: "Programs often fill up; register early, often during kindergarten registration in January.",
      next: "See 'Get help paying for child care'.",
      contacts: [{ label: "TDSB Child Care Services", phone: "416-394-7965" }, CHILDREN],
      links: [
        { label: "TDSB Before- and After-School Programs", url: "https://www.tdsb.on.ca/basp" },
        {
          label: "TDSB Extended Day Program fees",
          url: "https://www.tdsb.on.ca/EarlyYears/Extended-Day-Program/Fees-and-Payments"
        }
      ],
      related: ["childcare-subsidy"],
      sources: [
        "https://www.tdsb.on.ca/basp",
        "https://www.tdsb.on.ca/EarlyYears/Extended-Day-Program/Fees-and-Payments",
        "https://ontario.ca/document/before-and-after-school-programs-kindergarten-grade-6-policies-and-guidelines-school-boards/program-fees-and-access-child-care-subsidy",
        "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/?WT_rd_id=%2Fwp"
      ]
    },
    "early-learning": {
      title: "Early learning from birth to age 6",
      level: "provincial",
      cat: "family",
      summary:
        "Before Grade 1, children can learn through free EarlyON centres, licensed child care and free full-day kindergarten.",
      who: "Families with children from birth to 6.",
      docs: [],
      where: "EarlyON centres, licensed child care and your local school.",
      steps: [
        "Birth to 6: EarlyON Child and Family Centres offer free drop-in play and learning programs with your child.",
        "Licensed child care: in programs enrolled in the Canada-wide system, fees for children under 6 are capped at $22 a day. Ontario is working toward an average of $10 a day.",
        "Age 4 by December 31: your child can start Junior Kindergarten in September.",
        "Need help with costs? Apply for the Child Care Fee Subsidy early."
      ],
      expect: "School becomes required at age 6.",
      next: "Find EarlyON centres and child care on the Maps page.",
      contacts: [CHILDREN],
      links: [
        {
          label: "Canada-Ontario child care agreement (fees)",
          url: "https://www.ontario.ca/page/canada-ontario-early-years-and-child-care-agreement"
        }
      ],
      related: ["earlyon", "kindergarten", "childcare-subsidy"],
      sources: [
        "https://www.ontario.ca/page/canada-ontario-early-years-and-child-care-agreement",
        "https://www.ontario.ca/page/quality-child-care-more-families",
        "https://www.tdsb.on.ca/EarlyYears/Kindergarten/Frequently-Asked-Questions"
      ]
    },

    /* ---------------- Educational support for children */
    "special-education": {
      title: "Get special education support at school",
      level: "provincial",
      cat: "school",
      summary:
        "Ontario school boards must provide special education programs and services for students who need them. A committee called an IPRC can formally identify your child's needs and decide on placement.",
      who: "Students with learning, behaviour, communication, intellectual, physical or multiple needs, and their parents.",
      docs: ["Report cards, assessments or letters from doctors or specialists, if you have them"],
      where: "Your child's school principal.",
      steps: [
        "Talk to your child's teacher and principal about your concerns.",
        "Ask for an IPRC (Identification, Placement and Review Committee) in writing to the principal. The principal can't refuse a written request.",
        "Within 15 days, the principal must send you the board's parent guide to special education and roughly when the IPRC will meet.",
        "Go to the meeting. You can bring someone to support you.",
        "If you disagree with the decision, you can ask for a second meeting within 15 days, or appeal to the Special Education Appeal Board within 30 days."
      ],
      expect:
        "Once your child is placed in a special education program, the school must complete an Individual Education Plan (IEP) within 30 school days and give you a copy.",
      next: "See 'Understand your child's IEP'. The Learning Disabilities Association of Toronto District gives free guidance to parents.",
      contacts: [{ label: "Learning Disabilities Association of Toronto District", phone: "416-229-1680" }],
      links: [
        {
          label: "Identifying students with special education needs (Ontario.ca)",
          url: "https://www.ontario.ca/page/identifying-students-special-education-needs"
        },
        {
          label: "Tribunals Ontario: appeal a special education decision",
          url: "https://tribunalsontario.ca/oset/application-and-hearing-process/"
        }
      ],
      related: ["iep", "learning-support"],
      sources: [
        "https://www.ontario.ca/document/special-education-ontario-policy-and-resource-guide-kindergarten-grade-12/identification",
        "https://www.ontario.ca/page/identifying-students-special-education-needs",
        "https://tribunalsontario.ca/oset/application-and-hearing-process/",
        "https://www.ldao.ca/",
        "https://jfcy.org/en/rights/special-education-iprc/"
      ]
    },
    iep: {
      title: "Understand your child's IEP",
      level: "provincial",
      cat: "school",
      summary:
        "An Individual Education Plan (IEP) is a written plan describing the special education program and services, accommodations and any changed expectations for your child.",
      who: "Students who need special education support, including every student identified through an IPRC.",
      docs: ["The IEP the school sends you", "Your child's report cards"],
      where: "Your child's school.",
      steps: [
        "For a student placed through an IPRC, the principal must make sure the IEP is completed within 30 school days of placement, and send a copy to you (and to your child, if 16 or older).",
        "Read it: it should list your child's strengths and needs, learning goals, accommodations (like extra time) and any modified expectations.",
        "Ask questions and share what works at home. You can ask for a meeting.",
        "You can request a review IPRC any time after your child has been in a special education program for 3 months."
      ],
      expect: "The IEP is kept in your child's Ontario Student Record.",
      next: "Need help preparing? The Learning Disabilities Association of Toronto District offers guidance on children's rights at school.",
      contacts: [{ label: "Learning Disabilities Association of Toronto District", phone: "416-229-1680" }],
      links: [
        { label: "Learning Disabilities Association of Ontario (LDAO)", url: "https://www.ldao.ca/" },
        {
          label: "Ontario's IPRC guide for parents",
          url: "https://www.ontario.ca/document/special-education-ontario-policy-and-resource-guide-kindergarten-grade-12/appendix-d-1"
        }
      ],
      related: ["special-education"],
      sources: [
        "https://www.ldao.ca/",
        "https://www.ontario.ca/document/special-education-ontario-policy-and-resource-guide-kindergarten-grade-12/appendix-d-1",
        "https://jfcy.org/en/?p=11428"
      ]
    },
    "learning-support": {
      title: "Find extra learning support for your child",
      level: "community",
      cat: "school",
      summary: "If your child is struggling, start with the school, then add free help from the library and TVO.",
      who: "Parents of children who need extra help with reading, math or school work.",
      docs: ["Recent report cards or notes from the teacher"],
      where: "Your child's school, Toronto Public Library and TVO Learn.",
      steps: [
        "Meet the teacher. Ask what your child finds hard and what support the school can offer. For English language learners, ask what language support is available.",
        "If you think your child has a learning disability or other special need, ask about an IPRC.",
        "Grades 4 to 12 in Ontario's publicly funded English-language schools: free one-on-one online math tutoring from Ontario Certified Teachers through TVO Learn Mathify.",
        "With a Toronto Public Library card: free online homework help for grades K to 12 through Brainfuse.",
        "Grades 1 to 6 reading below grade level: Toronto Public Library's free Leading to Reading program."
      ],
      expect: "A Toronto Public Library card is free for anyone who goes to school in Toronto.",
      next: "See the Education and learning section in Resources for more options, including tutoring businesses.",
      contacts: [],
      links: [
        { label: "TVO Learn Mathify", url: "https://mathify.tvolearn.com/" },
        { label: "TPL homework help", url: "https://tpl.ca/resources-for-teachers-parents/" }
      ],
      related: ["special-education", "homework-reading"],
      sources: [
        "https://mathify.tvolearn.com/",
        "https://tpl.ca/resources-for-teachers-parents/",
        "https://tpl.ca/services/leading-to-reading.jsp",
        "https://www.tdsb.on.ca/library/HOME/Public-Library"
      ]
    },
    "tutoring-affordable": {
      title: "Find affordable tutoring",
      level: "community",
      cat: "school",
      summary:
        "Free tutoring exists in Toronto for many students. Paid tutoring centres set their own prices, which vary by location.",
      who: "Students and parents looking for academic help.",
      docs: [],
      where: "Online, at libraries, at community agencies and at tutoring centres.",
      steps: [
        "Free math tutoring for grades 4 to 12: TVO Learn Mathify, with Ontario Certified Teachers.",
        "Free K to 12 homework help and live tutoring online: Brainfuse, with a Toronto Public Library card.",
        "Free reading help for grades 1 to 6: TPL's Leading to Reading, at 29 library locations.",
        "High school students living in Lawrence Heights, Scarborough Village, Rexdale or Regent Park: free tutoring, mentoring and supports through Pathways to Education.",
        "Children with learning disabilities: the Learning Disabilities Association of Toronto District runs programs; some charge fees, and families may qualify for subsidies or payment plans.",
        "Paid centres such as Kumon, Oxford Learning and Sylvan don't publish one price; call the centre near you and ask about costs before signing up."
      ],
      expect: "Ask any paid provider about contracts, cancellation and total cost before you pay.",
      next: "Browse tutoring options in Resources › Education and learning.",
      contacts: [{ label: "Pathways to Education (Toronto)", phone: "416-646-0123" }],
      links: [
        { label: "TVO Learn Mathify", url: "https://mathify.tvolearn.com/" },
        { label: "Pathways to Education", url: "https://www.pathwaystoeducation.ca/" }
      ],
      related: ["learning-support", "homework-reading"],
      sources: [
        "https://mathify.tvolearn.com/",
        "https://tpl.ca/elearning/",
        "https://tpl.ca/wp-content/uploads/sites/164/2025/09/accessible-volunteer-profile-leading-to-reading-may-2025.pdf",
        "https://torontocentralhealthline.ca/printService.aspx?id=132641"
      ]
    },
    "homework-reading": {
      title: "Free homework help and reading programs",
      level: "city",
      cat: "school",
      summary:
        "Toronto Public Library offers free homework help, reading programs and study space for children and teens.",
      who: "Children and teens in Toronto, and their families.",
      docs: ["A Toronto Public Library card (free)"],
      where: "Toronto Public Library branches and online.",
      steps: [
        "Get a free library card at any branch.",
        "Brainfuse: online homework help, live tutoring and practice tests for grades K to 12.",
        "Leading to Reading: free one-on-one help with a trained volunteer for grades 1 to 6 who read and write below grade level in English. Parents apply at a participating branch; spaces are limited.",
        "Youth Hubs at some branches offer drop-in homework space after school, with staff, laptops and printing.",
        "Grades 4 to 12 math: free tutoring through TVO Learn Mathify."
      ],
      expect: "Leading to Reading isn't at every branch; check locations before you go.",
      next: "Adults who want to improve reading, writing or math can use TPL's free Adult Literacy Program.",
      contacts: [{ label: "TPL Answerline", phone: "416-397-5981" }],
      links: [
        { label: "Leading to Reading (TPL)", url: "https://tpl.ca/services/leading-to-reading.jsp" },
        { label: "Homework help (TPL)", url: "https://tpl.ca/resources-for-teachers-parents/" }
      ],
      related: ["learning-support"],
      sources: [
        "https://tpl.ca/services/leading-to-reading.jsp",
        "https://kids.tpl.ca/posts/268",
        "https://tpl.ca/elearning/",
        "https://tpl.ca/resources-for-teachers-parents/"
      ]
    },

    /* ---------------- School transportation and costs */
    "school-bus": {
      title: "School bus and transit for students",
      level: "city",
      cat: "school",
      summary:
        "Toronto school boards provide buses or TTC tickets to some students, based on distance and program. Children 12 and under ride the TTC for free.",
      who: "Students who meet their board's rules.",
      docs: ["The board's transportation application form, if needed"],
      where: "Your school board; buses are run by the Toronto Student Transportation Group for the TDSB and TCDSB.",
      steps: [
        "TDSB: buses are mainly for students placed in a program not offered at their home school (such as French Immersion or some special education programs) who live far enough away: JK to Grade 5, 1.6 km or more. Grades 6 to 8 may get TTC tickets at 3.2 km or more; Grades 9 to 12 at 4.8 km or more, with financial criteria.",
        "TCDSB: elementary students in Kindergarten to Grade 8 must live 1.5 km or more from school, within an approved transportation area. Secondary students can apply for TTC fare support based on financial need.",
        "Apply with your board's form, or ask your principal how TTC tickets are given out.",
        "Students with special education needs may be eligible for a school bus."
      ],
      expect: "No transportation is provided for students attending a school outside their area by choice.",
      next: "Teens 13 to 19 can use the TTC's discounted youth fare.",
      contacts: [TDSB, TCDSB],
      links: [
        {
          label: "TDSB transportation eligibility",
          url: "https://www.tdsb.on.ca/EarlyYears/Kindergarten/Transportation/Eligibility"
        },
        { label: "TCDSB student transportation", url: "https://www.tcdsb.org/page/transportation/" }
      ],
      related: ["school-costs"],
      sources: [
        "https://www.tdsb.on.ca/EarlyYears/Kindergarten/Transportation/Eligibility",
        "https://www.tdsb.on.ca/EarlyYears/Kindergarten/Transportation/FAQs",
        "https://schoolweb.tdsb.on.ca/Portals/johnenglish/docs/tdsb%20Transportation%20handout.pdf",
        "https://www.tdsb.on.ca/High-School/Going-to-High-School/Transportation",
        "https://www.tcdsb.org/page/transportation/"
      ]
    },
    "school-costs": {
      title: "Help with school costs and family benefits",
      level: "federal",
      cat: "school",
      summary: "Several programs help families with the costs of raising and educating children.",
      who: "Families with children in Ontario.",
      docs: ["Your tax return each year (most benefits depend on it)"],
      where: "Federal, provincial and City programs.",
      steps: [
        "File your taxes every year to get the Canada child benefit, which also signs you up for Ontario's child benefits.",
        "Transit: children 12 and under ride the TTC for free; your school board may provide tickets or buses (see 'School bus and transit for students').",
        "Activities and camps: the City's Welcome Policy credit helps low-income Toronto families pay for City recreation programs, including camps and after-school care.",
        "Child care and before- and after-school programs: apply for the Child Care Fee Subsidy.",
        "Ask your school if help is available for trips or other costs."
      ],
      expect: "The Welcome Policy credit lasts 12 months from when your application is approved.",
      next: "Saving for your child's education after high school? See 'Free money for your child's education (RESP and Canada Learning Bond)'.",
      contacts: [{ label: "City of Toronto", phone: "311" }],
      links: [
        {
          label: "Welcome Policy (toronto.ca)",
          url: "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
        },
        {
          label: "Child and family benefits (CRA)",
          url: "https://www.canada.ca/en/revenue-agency/services/child-family-benefits.html"
        }
      ],
      related: ["svc-ccb", "education-savings", "childcare-subsidy"],
      sources: [
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-apply",
        "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/",
        "https://www.toronto.ca/wp"
      ]
    },
    "education-savings": {
      title: "Free money for your child's education (RESP and Canada Learning Bond)",
      level: "federal",
      cat: "school",
      summary:
        "The Canada Learning Bond puts up to $2,000 into a Registered Education Savings Plan (RESP) for children from low-income families, with no contributions needed.",
      who: "Children born in 2004 or later from low-income families. The primary caregiver must have filed taxes and be eligible for the Canada child benefit.",
      docs: ["Social Insurance Numbers for you and your child (free from Service Canada)"],
      where: "An RESP provider (such as a bank or credit union) that offers the Canada Learning Bond.",
      steps: [
        "Get a SIN for yourself and your child.",
        "Find an RESP provider that offers the Canada Learning Bond (Canada.ca has a list).",
        "Open an RESP and ask for the Canada Learning Bond.",
        "The government deposits $500 for the first eligible year, then $100 for each eligible year up to age 15.",
        "Missed earlier years? The bond can be claimed for past eligible years. Young adults can apply themselves from age 18 until the day before they turn 21.",
        "Coming in April 2028: the Government of Canada will open an RESP automatically for eligible children born in 2024 or later who don't have one by age 4. Families can ask to opt out starting in 2027."
      ],
      expect:
        "If you also put money in, the Canada Education Savings Grant adds 20% of the first $2,500 you contribute each year, plus a little more for low- and middle-income families.",
      next: "The money can be used for full- or part-time studies after high school, including college, university and apprenticeships.",
      contacts: [{ label: "Service Canada", phone: "1-800-622-6232" }],
      links: [
        {
          label: "Canada Learning Bond (Canada.ca)",
          url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/canada-education-savings-programs-cesp/canada-learning-bond.html"
        }
      ],
      related: ["svc-ccb"],
      sources: [
        "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/canada-education-savings-programs-cesp/canada-learning-bond.html",
        "https://www.canada.ca/en/services/benefits/education/education-savings/savings-grant.html",
        "https://www.canada.ca/en/services/benefits/education/education-savings/canada-learning-bond.html",
        "https://www.canada.ca/en/employment-social-development/services/student-financial-aid/education-savings/reports/learning-bond-under-18-brochure.html",
        "https://www.canada.ca/en/employment-social-development/services/student-financial-aid/education-savings/reports/learning-bond-18-20-brochure.html"
      ]
    },

    /* ---------------- Education and career development */
    "college-university": {
      title: "Apply to college or university in Ontario",
      level: "provincial",
      cat: "work",
      summary:
        "Ontario's public colleges use one application site, ontariocolleges.ca. Ontario universities use the Ontario Universities' Application Centre (OUAC).",
      who: "High school students and graduates, and mature students.",
      docs: [
        "High school transcripts (Ontario high schools can often send them electronically)",
        "A valid email address"
      ],
      where: "ontariocolleges.ca for colleges; ouac.on.ca for universities.",
      steps: [
        "Colleges: create one ontariocolleges.ca account. The non-refundable application fee for programs starting August 2026 to July 2027 is $150 and covers up to 5 program choices, no more than 3 at one college.",
        "Universities: Ontario high school students use the OUAC 101 application. The base fee covers 3 program choices, with $50 for each extra choice; some programs charge supplemental fees.",
        "Order your transcripts; there may be extra fees.",
        "Apply for OSAP at the same time to learn what grants and loans you could get.",
        "Accept an offer online by its deadline."
      ],
      expect: "Your application isn't sent to colleges or universities until the fee is paid.",
      next: "Not ready yet? Free adult high school can help you earn missing credits.",
      contacts: [],
      links: [
        { label: "ontariocolleges.ca: how to apply", url: "https://www.ontariocolleges.ca/en/apply" },
        { label: "OUAC undergraduate fees", url: "https://ouac.on.ca/undergrad-fees" }
      ],
      related: ["osap", "adult-education"],
      sources: [
        "https://www.ontariocolleges.ca/en/fees-and-aid/application-fees",
        "https://help.ocas.ca/docs/creating-an-application",
        "https://ouac.on.ca/guide/101-fees",
        "https://ouac.on.ca/undergrad-fees"
      ]
    },
    "adult-education": {
      title: "Finish high school or keep learning as an adult",
      level: "city",
      cat: "work",
      summary:
        "Toronto adults can earn their high school diploma (OSSD) for free at TDSB adult high schools, take free English classes, and get free literacy tutoring at the library.",
      who: "Adult high schools: generally adults 21 or older, or 18 or older who already have an OSSD; the EdVance program serves 18 to 20 year olds. Refugees, protected persons, permanent residents and Canadians are welcome.",
      docs: ["Past transcripts or report cards, if you have them", "Identification"],
      where: "TDSB's five adult high schools, TDSB Continuing Education, and Toronto Public Library.",
      steps: [
        "Adult high school: tuition is free for eligible students. You can earn up to 12 credits a year; the OSSD needs 30.",
        "Prior learning (PLAR): you may be granted up to 26 of the 30 credits for past schooling, work and life experience. The last 4 Grade 11 or 12 credits must be earned in class.",
        "Free adult English (ESL) classes are offered by the TDSB for eligible learners, including evenings and Saturdays online.",
        "Reading, writing and math help: TPL's free Adult Literacy Program offers one-on-one tutoring for English-speaking adults 19 and older.",
        "Night school credit courses are available through TDSB Continuing Education."
      ],
      expect: "Adult high schools also offer co-op, certificate courses and preparation for college or university.",
      next: "Ready for college or university? See 'Apply to college or university in Ontario'.",
      contacts: [{ label: "TDSB Continuing Education", phone: "416-338-4000" }],
      links: [
        {
          label: "TDSB adult high schools",
          url: "https://www.tdsb.on.ca/Adult-Learners/Adult-Credit-Programs/Adult-High-Schools"
        },
        { label: "TPL Adult Literacy Program", url: "https://tpl.ca/using-the-library/services/adult-literacy/" }
      ],
      related: ["college-university"],
      sources: [
        "https://www.tdsb.on.ca/Adult-Learners/Adult-Credit-Programs/Adult-High-Schools",
        "https://www.tdsb.on.ca/portals/0/docs/adult-high-school.pdf",
        "https://schoolweb.tdsb.on.ca/yorkdalealc/",
        "https://www.tdsb.on.ca/Adult-Learners/Continuing-Education",
        "https://tpl.ca/using-the-library/services/adult-literacy/",
        "https://torontocentralhealthline.ca/displayService.aspx?id=143151"
      ]
    },
    apprenticeship: {
      title: "Start an apprenticeship in a skilled trade",
      level: "provincial",
      cat: "work",
      summary:
        "An apprenticeship combines paid on-the-job training with classroom learning. It starts when you and a sponsor sign a training agreement and register it with Skilled Trades Ontario.",
      who: "People who meet the education requirements for their chosen trade and have a sponsor (usually an employer) in Ontario.",
      docs: ["Proof of education for your trade's requirements"],
      where: "Skilled Trades Ontario, with help from Employment Ontario apprenticeship offices.",
      steps: [
        "Explore Ontario's 140+ skilled trades on the Skilled Trades Ontario website and check each trade's requirements.",
        "Find a sponsor or employer. Job Bank and Employment Ontario can help.",
        "Your sponsor submits the apprenticeship application through the Skilled Trades Ontario Portal; you both sign a training agreement.",
        "Complete your on-the-job hours and in-school training.",
        "Still in high school? The Ontario Youth Apprenticeship Program (OYAP) lets Grade 11 and 12 students start in a trade."
      ],
      expect:
        "Apprentices don't pay fees to Skilled Trades Ontario. In a compulsory trade, your name appears on the public register.",
      next: "Grants and loans for apprenticeship training and tools are listed on Ontario.ca.",
      contacts: [{ label: "Employment Ontario", phone: "1-800-387-5656" }],
      links: [
        { label: "Start an apprenticeship (Ontario.ca)", url: "https://www.ontario.ca/page/start-apprenticeship" },
        {
          label: "Skilled Trades Ontario",
          url: "https://www.skilledtradesontario.ca/apprenticeship/starting-your-apprenticeship/"
        }
      ],
      related: ["svc-employment-ontario", "better-jobs"],
      sources: [
        "https://www.ontario.ca/page/start-apprenticeship",
        "https://www.skilledtradesontario.ca/apprenticeship/starting-your-apprenticeship/",
        "https://skilledtradesontario.ca/?p=35634",
        "https://www.ontario.ca/apprenticeship",
        "https://www.ontario.ca/page/apprenticeship-ontario"
      ]
    },
    retraining: {
      title: "Career retraining options",
      level: "provincial",
      cat: "work",
      summary:
        "If you need new skills for work, there are free and funded options, from short online courses to paid training programs.",
      who: "Adults changing careers, returning to work or building skills.",
      docs: [],
      where: "Employment Ontario, online learning platforms and Toronto Public Library.",
      steps: [
        "Laid off or unemployed? Better Jobs Ontario may pay for training in an in-demand job; apply through Employment Ontario.",
        "Longer programs at college or university: apply for OSAP.",
        "A skilled trade: see 'Start an apprenticeship in a skilled trade'.",
        "Free online learning: LinkedIn Learning free with a Toronto Public Library card; Microsoft Learn training modules; edX courses you can audit for free.",
        "Google Career Certificates are offered through Coursera by subscription; financial assistance is available through Coursera."
      ],
      expect: "Employment Ontario counsellors can help you choose training that leads to jobs.",
      next: "Browse Resources › Education and learning › Adult education and professional development.",
      contacts: [{ label: "Employment Ontario", phone: "1-800-387-5656" }],
      links: [
        { label: "Better Jobs Ontario", url: "https://www.ontario.ca/betterjobsontario" },
        { label: "Employment Ontario", url: "https://www.ontario.ca/page/employment-ontario" }
      ],
      related: ["better-jobs", "osap", "apprenticeship", "svc-employment-ontario"],
      sources: [
        "https://www.ontario.ca/betterjobsontario",
        "https://tpl.ca/elearning/",
        "https://learn.microsoft.com/training/support/faq",
        "https://www.edx.org/how-it-works",
        "https://grow.google/certificates-coursera"
      ]
    }
  });

  /* Work and school: group topics into sections; every existing topic is kept. */
  const work = C3.JOURNEY.find((a) => a.id === "work");
  if (work) {
    work.title = "Work and school";
    work.blurb = "Jobs and income, school registration, child care, learning support and education.";
    const existing = work.topics.slice();
    const k = (tp) => tp.g || tp.s || tp.nav;
    const used = new Set();
    const take = (list) =>
      list.filter((tp) => {
        const key = k(tp);
        if (used.has(key)) return false;
        used.add(key);
        return true;
      });
    const fromExisting = (ids) => existing.filter((tp) => ids.includes(k(tp)));
    const jobs = take(existing.filter((tp) => !["osap", "better-jobs"].includes(k(tp))));
    work.topics = [
      { h: "Jobs and income", id: "jobs" },
      ...jobs,
      { h: "School registration and enrolment", id: "school" },
      ...take(
        [
          "school-public",
          "school-catholic",
          "school-french",
          "kindergarten",
          "school-newcomer",
          "school-catchment",
          "school-documents",
          "school-transfer"
        ].map((g) => ({ g }))
      ),
      { h: "Child care and early learning", id: "childcare" },
      ...take([
        { g: "child-care" },
        { g: "childcare-waitlist" },
        { g: "childcare-subsidy" },
        { g: "before-after-school" },
        { g: "early-learning" },
        { g: "earlyon" }
      ]),
      { h: "Educational support for children", id: "support" },
      ...take(
        ["special-education", "iep", "learning-support", "tutoring-affordable", "homework-reading"].map((g) => ({ g }))
      ),
      { h: "School transportation and costs", id: "costs" },
      ...take(["school-bus", "school-costs", "education-savings"].map((g) => ({ g }))),
      { h: "Education and career development", id: "career" },
      ...take([
        ...fromExisting(["osap", "better-jobs"]),
        { g: "college-university" },
        { g: "adult-education" },
        { g: "apprenticeship" },
        { g: "retraining" }
      ])
    ];
  }
})();

/* ================================================================== Education and learning resources (checked 2026-11-25) */
(() => {
  const C4 = window.BETWEEN_CONTENT;
  const cat = C4.TOOL_CATS.find((c) => c.id === "learning");
  cat.title = "Education and learning";
  cat.blurb =
    "Tutoring, free learning platforms, children's programs, family supports and adult learning. Free and paid options are labelled.";
  cat.subs = [
    {
      id: "tutoring",
      title: "Tutoring and academic support",
      blurb:
        "Free programs first, then paid tutoring businesses. Paid centres set their own prices, so ask the centre near you."
    },
    {
      id: "free",
      title: "Free learning platforms",
      blurb: "Courses and practice you can use online at no cost. Some offer paid extras."
    },
    { id: "kids", title: "Children's education and enrichment", blurb: "Learning, coding and reading for children." },
    {
      id: "family",
      title: "Parent and family resources",
      blurb: "Finding child care, camps and support for learning disabilities."
    },
    {
      id: "adult",
      title: "Adult education and professional development",
      blurb: "Finishing school, English classes and job skills."
    }
  ];
  const setSub = (id, sub, extra) => {
    const x = C4.TOOLS.find((t) => t.id === id);
    if (x) Object.assign(x, { sub }, extra || {});
  };
  setSub("tool-khan", "free", { kind: "nonprofit", ages: "All ages" });
  setSub("tool-coursera", "free");
  setSub("tool-gcfglobal", "free", { kind: "nonprofit" });
  setSub("tool-linkedin-learning", "adult", { kind: "public", ages: "Adults (library card holders)" });

  const T = (o) => C4.TOOLS.push(Object.assign({ cat: "learning" }, o));

  /* A. Tutoring and academic support */
  T({
    id: "tool-mathify",
    sub: "tutoring",
    kind: "public",
    name: "TVO Learn Mathify",
    url: "https://mathify.tvolearn.com/",
    what: "Free one-on-one online math tutoring with Ontario Certified Teachers, plus an online whiteboard for homework.",
    who: "Students in Grades 4 to 12 attending Ontario's publicly funded English-language schools.",
    ages: "Grades 4 to 12",
    cost: "free",
    fees: "Free.",
    where: "Online, Ontario.",
    signup: "Students sign in with their school board account.",
    sources: ["https://mathify.tvolearn.com/", "https://www.tvo.org/"]
  });
  T({
    id: "tool-brainfuse",
    sub: "tutoring",
    kind: "public",
    name: "Brainfuse homework help (Toronto Public Library)",
    url: "https://tpl.ca/resources-for-teachers-parents/",
    what: "Free online homework help, live tutoring and test practice, offered through Toronto Public Library.",
    who: "Students from kindergarten to Grade 12 with a TPL card.",
    ages: "Kindergarten to Grade 12",
    cost: "free",
    fees: "Free with a library card.",
    where: "Online, Toronto.",
    signup: "A free Toronto Public Library card. Anyone who goes to school in Toronto can get one.",
    sources: ["https://tpl.ca/resources-for-teachers-parents/", "https://www.tdsb.on.ca/library/HOME/Public-Library"]
  });
  T({
    id: "tool-leading-reading",
    sub: "tutoring",
    kind: "public",
    name: "Leading to Reading (Toronto Public Library)",
    url: "https://tpl.ca/services/leading-to-reading.jsp",
    what: "Free one-on-one reading and writing help with a trained volunteer tutor, at library branches.",
    who: "Children in Grades 1 to 6 who read and write below grade level in English.",
    ages: "Grades 1 to 6",
    cost: "free",
    fees: "Free.",
    where: "At 29 Toronto Public Library branches.",
    signup: "A parent or guardian applies at a participating branch. Spaces are limited.",
    sources: [
      "https://tpl.ca/services/leading-to-reading.jsp",
      "https://tpl.ca/wp-content/uploads/sites/164/2025/09/accessible-volunteer-profile-leading-to-reading-may-2025.pdf"
    ]
  });
  T({
    id: "tool-pathways",
    sub: "tutoring",
    kind: "nonprofit",
    name: "Pathways to Education (Toronto)",
    url: "https://www.pathwaystoeducation.ca/",
    what: "Free tutoring, mentoring and practical supports to help students graduate from high school.",
    who: "High school students living in Pathways communities in Toronto: Lawrence Heights, Scarborough Village, Rexdale and Regent Park.",
    ages: "Grades 9 to 12",
    cost: "free",
    fees: "Free.",
    where: "Toronto, in specific neighbourhoods.",
    signup: "Students register through the local Pathways program. Call 416-646-0123.",
    sources: ["https://torontocentralhealthline.ca/printService.aspx?id=132641", "https://www.pathwaystoeducation.ca/"]
  });
  T({
    id: "tool-tpl-chess",
    sub: "tutoring",
    kind: "public",
    name: "Free chess clubs (Toronto Public Library)",
    url: "https://tpl.ca/",
    what: "Free drop-in chess clubs at several library branches for players of all levels.",
    who: "Children, teens and adults; check each club's age range.",
    ages: "Varies by branch",
    cost: "free",
    fees: "Free.",
    where: "Selected Toronto Public Library branches.",
    signup: "Drop in. Search 'chess' in TPL's programs and events listings for times and branches.",
    sources: ["https://tpl.ca/"]
  });
  T({
    id: "tool-kumon",
    sub: "tutoring",
    kind: "business",
    name: "Kumon",
    url: "https://www.kumon.com/ca-en/",
    what: "A paid after-school math and reading program built on daily worksheets and regular centre visits.",
    who: "Children, from preschool through high school.",
    ages: "Preschool to high school",
    cost: "paid",
    fees: "Monthly fees set by each centre; ask your local centre. Many offer a free placement assessment.",
    where: "Many centres in Toronto; also across Canada.",
    signup: "Book a free assessment at a centre. Call 1-800-ABC-MATH to find one.",
    locations: [
      "6464 Yonge St, Unit 204 (North York), 416-499-2866",
      "930 Bloor St W",
      "611 Gerrard St E",
      "2480 Gerrard St E"
    ],
    sources: ["https://www.kumon.com/ca-en/"]
  });
  T({
    id: "tool-oxford-learning",
    sub: "tutoring",
    kind: "business",
    name: "Oxford Learning",
    url: "https://www.oxfordlearning.com/",
    what: "Paid tutoring centres offering help with subjects, study skills and test prep.",
    who: "Students from preschool to university.",
    ages: "Preschool to university",
    cost: "paid",
    fees: "Hourly rates vary by location and program; ask the centre.",
    where: "Many centres in Toronto; also across Canada.",
    signup: "Contact a centre for an assessment.",
    locations: [
      "High Park: 2218A Bloor St W, 416-762-4447",
      "Willowdale: 121 Willowdale Ave, Unit 302, 416-222-9493",
      "Forest Hill: 481 Eglinton Ave W"
    ],
    sources: ["https://www.oxfordlearning.com/"]
  });
  T({
    id: "tool-sylvan",
    sub: "tutoring",
    kind: "business",
    name: "Sylvan Learning",
    url: "https://www.sylvanlearning.com/",
    what: "Paid tutoring centres offering reading, math, writing, study skills and test prep.",
    who: "Students from kindergarten to Grade 12.",
    ages: "Kindergarten to Grade 12",
    cost: "paid",
    fees: "Prices vary by centre and program; ask the centre.",
    where: "Several centres in Toronto.",
    signup: "Contact a centre for an assessment.",
    locations: [
      "Rosedale: 60 St Clair Ave E, Suite 101",
      "North Toronto: 3310 Yonge St",
      "Scarborough: 2466 Eglinton Ave E, Unit 12B"
    ],
    sources: ["https://www.sylvanlearning.com/"]
  });

  /* B. Free learning platforms */
  T({
    id: "tool-duolingo",
    sub: "free",
    kind: "business",
    name: "Duolingo",
    url: "https://www.duolingo.com/",
    what: "Short daily lessons for learning languages, including English and French, plus math and music.",
    who: "Anyone learning a language.",
    ages: "All ages",
    cost: "mixed",
    fees: "Free with ads. Duolingo Super is a paid subscription with extras.",
    where: "Online and app, anywhere.",
    signup: "Free account.",
    sources: ["https://www.duolingo.com/"]
  });
  T({
    id: "tool-edx",
    sub: "free",
    kind: "business",
    name: "edX",
    url: "https://www.edx.org/",
    what: "Online courses from universities and companies.",
    who: "Adults and older students.",
    ages: "Teens and adults",
    cost: "mixed",
    fees: "Many courses can be audited free. Verified certificates and programs cost money.",
    where: "Online, anywhere.",
    signup: "Free account.",
    sources: ["https://www.edx.org/how-it-works"]
  });
  T({
    id: "tool-ms-learn",
    sub: "free",
    kind: "business",
    name: "Microsoft Learn",
    url: "https://learn.microsoft.com/training/",
    what: "Free self-paced training modules on Microsoft tools, cloud, data and AI skills.",
    who: "Adults building tech and job skills.",
    ages: "Adults",
    cost: "mixed",
    fees: "Training is free. Certification exams cost money.",
    where: "Online, anywhere.",
    signup: "Free Microsoft account.",
    sources: ["https://learn.microsoft.com/training/support/faq"]
  });
  T({
    id: "tool-tpl-computer",
    sub: "free",
    kind: "public",
    name: "Free computer classes (Toronto Public Library)",
    url: "https://tpl.ca/",
    what: "Free in-person classes on computer basics, the internet, email and common software.",
    who: "Adults who want to build digital skills.",
    ages: "Adults",
    cost: "free",
    fees: "Free.",
    where: "Toronto Public Library branches.",
    signup: "No library card needed for most classes. Check TPL's programs and events listings.",
    sources: ["https://tpl.ca/"]
  });

  /* C. Children's education and enrichment */
  T({
    id: "tool-khan-kids",
    sub: "kids",
    kind: "nonprofit",
    name: "Khan Academy Kids",
    url: "https://www.khanacademy.org/kids",
    what: "A free early-learning app with reading, math and social-emotional activities.",
    who: "Young children and their families.",
    ages: "Ages 2 to 8",
    cost: "free",
    fees: "Free, with no ads or subscriptions.",
    where: "App, anywhere.",
    signup: "Download the app.",
    sources: ["https://www.khanacademy.org/kids"]
  });
  T({
    id: "tool-tvokids",
    sub: "kids",
    kind: "public",
    name: "TVOkids",
    url: "https://www.tvokids.com/",
    what: "Free, ad-free educational shows and games from Ontario's public educational broadcaster.",
    who: "Young children.",
    ages: "About ages 2 to 11",
    cost: "free",
    fees: "Free.",
    where: "Online, app and TV.",
    signup: "None.",
    sources: ["https://www.tvokids.com/"]
  });
  T({
    id: "tool-mpower",
    sub: "kids",
    kind: "public",
    name: "TVO Learn Games (formerly mPower)",
    url: "https://games.tvolearn.com/",
    what: "Ad-free learning games from TVO, Ontario's public educational broadcaster, including math games. The site has a grade filter.",
    who: "Elementary students.",
    ages: "Elementary grades (filter by grade on the site)",
    cost: "free",
    fees: "No fees listed; the math games need no login.",
    where: "Online, anywhere.",
    signup: "No login needed for the math games.",
    sources: ["https://games.tvolearn.com/"]
  });
  T({
    id: "tool-scratch",
    sub: "kids",
    kind: "nonprofit",
    name: "Scratch",
    url: "https://scratch.mit.edu/",
    what: "A free coding platform from MIT where children make stories, games and animations. ScratchJr is for younger children.",
    who: "Children learning to code.",
    ages: "Ages 8 to 16 (ScratchJr: 5 to 7)",
    cost: "free",
    fees: "Free.",
    where: "Online and app, anywhere.",
    signup: "Optional free account to share projects.",
    sources: ["https://scratch.mit.edu/about"]
  });
  T({
    id: "tool-codeorg",
    sub: "kids",
    kind: "nonprofit",
    name: "Code.org",
    url: "https://code.org/",
    what: "Free computer science courses and coding activities.",
    who: "Students and teachers.",
    ages: "Kindergarten to Grade 12",
    cost: "free",
    fees: "Free.",
    where: "Online, anywhere.",
    signup: "Optional free account.",
    sources: ["https://code.org/about"]
  });
  T({
    id: "tool-prodigy",
    sub: "kids",
    kind: "business",
    name: "Prodigy Math",
    url: "https://www.prodigygame.com/",
    what: "A math game that follows the school curriculum.",
    who: "Elementary students.",
    ages: "Grades 1 to 8",
    cost: "mixed",
    fees: "The core math game is free. Paid memberships add extras.",
    where: "Online and app, anywhere.",
    signup: "Free account.",
    sources: ["https://www.prodigygame.com/"]
  });

  /* D. Parent and family resources */
  T({
    id: "tool-childcare-locator",
    sub: "family",
    kind: "public",
    name: "Toronto Child Care Locator",
    url: "https://www.toronto.ca/community-people/children-parenting/children-programs-activities/licensed-child-care/child-care-locator/",
    what: "The City's search tool for licensed child care centres, home child care agencies and before- and after-school programs, including which accept fee subsidy.",
    who: "Families looking for licensed care.",
    ages: "Birth to 12",
    cost: "free",
    fees: "Free to search. Child care fees vary; programs in the Canada-wide system cap fees for under-6s at $22 a day.",
    aid: "Child Care Fee Subsidy (416-338-8888).",
    where: "Toronto.",
    signup: "None to search; join waitlists online.",
    sources: [
      "https://www.toronto.ca/community-people/children-parenting/children-programs-activities/licensed-child-care/child-care-locator/",
      "https://www.toronto.ca/community-people/children-parenting/children-programs-activities/licensed-child-care/"
    ]
  });
  T({
    id: "tool-tdsb-basp",
    sub: "family",
    kind: "public",
    name: "TDSB before- and after-school programs",
    url: "https://www.tdsb.on.ca/basp",
    what: "Over 360 before- and after-school programs in TDSB schools, run by licensed operators, recreation programs or the TDSB Extended Day Program.",
    who: "TDSB students and families.",
    ages: "Kindergarten to about Grade 6",
    cost: "paid",
    fees: "Fees vary by program. TDSB Extended Day: $42.50 per school day, $65 per non-school day (2025–26).",
    aid: "Child Care Fee Subsidy can apply.",
    where: "TDSB schools, Toronto.",
    signup: "Contact the program at your school. TDSB Child Care Services: 416-394-7965.",
    sources: ["https://www.tdsb.on.ca/basp", "https://www.tdsb.on.ca/EarlyYears/Extended-Day-Program/Fees-and-Payments"]
  });
  T({
    id: "tool-campto",
    sub: "family",
    kind: "public",
    name: "CampTO (City of Toronto camps)",
    url: "https://www.toronto.ca/camps",
    what: "City-run day camps in summer and March Break, with arts, sports and outdoor activities.",
    who: "Children and youth in Toronto.",
    ages: "Varies by camp",
    cost: "paid",
    fees: "Fees vary by camp.",
    aid: "The City's Welcome Policy credit can be used for camps.",
    where: "City community centres, Toronto.",
    signup: "Register online through the City's recreation registration.",
    sources: [
      "https://www.toronto.ca/camps",
      "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
    ]
  });
  T({
    id: "tool-welcome-policy",
    sub: "family",
    kind: "public",
    name: "Welcome Policy (recreation fee subsidy)",
    url: "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/",
    what: "A yearly credit that low-income Toronto residents can use for City recreation programs, including camps and after-school recreation care.",
    who: "Toronto residents with household income below the City's limit (for example, $60,510 for a household of 4).",
    ages: "All ages",
    cost: "free",
    fees: "Free to apply.",
    aid: "The credit itself is the subsidy; it lasts 12 months.",
    where: "Toronto.",
    signup: "Apply online or call 311.",
    sources: [
      "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/",
      "https://www.toronto.ca/wp"
    ]
  });
  T({
    id: "tool-ldatd",
    sub: "family",
    kind: "nonprofit",
    name: "Learning Disabilities Association of Toronto District (LDATD)",
    url: "https://www.ldatd.on.ca/",
    what: "Programs for children with learning disabilities, plus guidance and advocacy for parents.",
    who: "Children with learning disabilities or ADHD and their families.",
    ages: "Children's programs: ages 5 to 13",
    cost: "mixed",
    fees: "Some programs charge fees; advocacy guidance is free.",
    aid: "Subsidies and payment plans may be available.",
    where: "Toronto.",
    signup: "Call 416-229-1680.",
    locations: ["121 Willowdale Ave, Suite 103, North York"],
    sources: ["https://www.ldatd.on.ca/"]
  });
  T({
    id: "tool-ldao",
    sub: "family",
    kind: "nonprofit",
    name: "Learning Disabilities Association of Ontario (LDAO)",
    url: "https://www.ldao.ca/",
    what: "Information for parents on learning disabilities, special education, IPRCs and IEPs.",
    who: "Parents, students and educators in Ontario.",
    ages: "All ages",
    cost: "free",
    fees: "Free online resources.",
    where: "Ontario.",
    signup: "None.",
    sources: ["https://www.ldao.ca/"]
  });

  /* E. Adult education and professional development */
  T({
    id: "tool-tdsb-adult",
    sub: "adult",
    kind: "public",
    name: "TDSB adult high schools",
    url: "https://www.tdsb.on.ca/Adult-Learners/Adult-Credit-Programs/Adult-High-Schools",
    what: "Five adult high schools where you can earn your Ontario Secondary School Diploma, take ESL credits or prepare for college and university.",
    who: "Generally adults 21 and older; EdVance serves ages 18 to 20.",
    ages: "18+",
    cost: "free",
    fees: "Free tuition for eligible students.",
    where: "Toronto.",
    signup: "Contact an adult high school or TDSB Continuing Education at 416-338-4000.",
    sources: [
      "https://www.tdsb.on.ca/Adult-Learners/Adult-Credit-Programs/Adult-High-Schools",
      "https://www.tdsb.on.ca/portals/0/docs/adult-high-school.pdf"
    ]
  });
  T({
    id: "tool-tpl-literacy",
    sub: "adult",
    kind: "public",
    name: "Adult Literacy Program (Toronto Public Library)",
    url: "https://tpl.ca/using-the-library/services/adult-literacy/",
    what: "Free one-on-one tutoring with trained volunteers to improve reading, writing and math.",
    who: "English-speaking adults.",
    ages: "19+",
    cost: "free",
    fees: "Free.",
    where: "Toronto Public Library.",
    signup: "Contact the program to arrange an assessment.",
    sources: ["https://tpl.ca/using-the-library/services/adult-literacy/"]
  });
  T({
    id: "tool-google-certs",
    sub: "adult",
    kind: "business",
    name: "Google Career Certificates",
    url: "https://grow.google/certificates/",
    what: "Online job-training programs in areas like IT support, data analytics, project management and UX design.",
    who: "Adults preparing for entry-level jobs; no degree needed.",
    ages: "Adults",
    cost: "paid",
    fees: "Offered through Coursera by subscription (US $49 a month in the US and Canada, after a 7-day free trial).",
    aid: "Financial assistance through Coursera.",
    where: "Online, anywhere.",
    signup: "Coursera account.",
    sources: ["https://grow.google/certificates-coursera"]
  });
  T({
    id: "tool-skilled-trades",
    sub: "adult",
    kind: "public",
    name: "Skilled Trades Ontario",
    url: "https://www.skilledtradesontario.ca/",
    what: "Information on Ontario's skilled trades, registering apprenticeships and certification.",
    who: "Apprentices, people exploring trades, and sponsors.",
    ages: "16+",
    cost: "free",
    fees: "Apprentices pay no fees to Skilled Trades Ontario. Some exams and certificates have fees.",
    where: "Ontario.",
    signup: "Registration is done with a sponsor through the STO Portal.",
    sources: ["https://www.skilledtradesontario.ca/apprenticeship/starting-your-apprenticeship/"]
  });
})();

/* Resources: the 9 main categories (Phase 1). This only regroups existing items by id;
   nothing here adds, removes or rewrites a resource. An item can appear in more than one category.
   Categories with "subs" open a topic list first; small categories show their resources directly, grouped. */
(function () {
  const C5 = window.BETWEEN_CONTENT;
  const RES_HOME = [
    {
      id: "help",
      icon: "lifebuoy",
      tone: "blue",
      title: "Help & Support",
      sub: "Talk to someone now: crisis lines, helplines and free legal help.",
      subs: [
        {
          id: "crisis",
          title: "Crisis and emotional support",
          blurb: "Free, confidential lines you can call or text, many 24/7.",
          items: ["svc-988", "svc-tccs", "svc-khp", "svc-awhl", "svc-connex", "svc-victim-support"]
        },
        {
          id: "helplines",
          title: "Helplines and information",
          blurb: "Not sure where to start? These lines connect you to the right service.",
          items: ["svc-211", "svc-health811", "svc-seniors-helpline", "svc-vac"]
        },
        {
          id: "legal",
          title: "Free legal help",
          blurb: "Advice on housing, work and other legal problems at no cost.",
          items: ["svc-legal-aid", "svc-tenant-hotline", "svc-esa-info", "svc-clasp-id"]
        }
      ],
      journey: ["housing", "health"]
    },
    {
      id: "food",
      icon: "basket",
      tone: "sage",
      title: "Food & Everyday Savings",
      sub: "Find affordable groceries, food assistance and ways to save money.",
      groups: [
        { title: "Food help", items: ["svc-daily-bread", "svc-211"] },
        { title: "Save on groceries", items: ["tool-tgtg", "tool-flashfood"] },
        { title: "Lower your bills", items: ["tool-connecting-families", "svc-tpl-wifi"] }
      ],
      layers: ["wifi"]
    },
    {
      id: "housing",
      icon: "home",
      tone: "sand",
      title: "Housing & Living",
      sub: "Shelter, help with rent and bills, subsidized housing and your rights as a tenant.",
      subs: [
        {
          id: "shelter",
          title: "Shelter and urgent housing",
          blurb: "Somewhere safe to stay tonight.",
          items: ["svc-central-intake", "svc-211"]
        },
        {
          id: "rent",
          title: "Help paying rent and bills",
          blurb: "Grants and emergency funds for rent, deposits and utility arrears.",
          items: ["svc-rent-bank", "svc-eef"]
        },
        { id: "subsidized", title: "Subsidized housing", blurb: "Rent based on your income.", items: ["svc-rgi"] },
        {
          id: "tenant",
          title: "Tenant rights and help",
          blurb: "Notices, rent increases, repairs and hearings.",
          items: ["svc-ltb", "svc-tenant-hotline", "svc-cics-housing", "svc-legal-aid"]
        }
      ],
      journey: ["housing"],
      layers: ["cooling"]
    },
    {
      id: "money",
      icon: "money",
      tone: "teal",
      title: "Money & Benefits",
      sub: "Discover financial assistance, government benefits, grants and tax credits.",
      groups: [
        { title: "Income support", items: ["svc-ow", "svc-odsp", "svc-ei"] },
        { title: "Family and tax benefits", items: ["svc-ccb", "svc-gst"] },
        { title: "Free tax help", items: ["tool-cvitp"] }
      ],
      journey: ["money"]
    },
    {
      id: "work",
      icon: "work",
      tone: "blue",
      title: "Work & Income",
      sub: "Find a job, pick up flexible work and know your rights at work.",
      subs: [
        {
          id: "find",
          title: "Find a job",
          blurb: "Free job search help and listings.",
          items: ["svc-employment-ontario", "tool-jobbank"]
        },
        {
          id: "flexible",
          title: "Flexible and gig work",
          blurb: "Delivery, task and freelance platforms. These are businesses, not government services.",
          items: ["tool-taskrabbit", "tool-ubereats", "tool-doordash", "tool-fiverr", "tool-upwork"],
          flex: true
        },
        {
          id: "rights",
          title: "Your rights at work",
          blurb: "Pay, hours, time off and losing your job.",
          items: ["svc-esa-info", "svc-ei"]
        }
      ],
      journey: ["work"]
    },
    {
      id: "learning",
      icon: "book",
      tone: "sage",
      title: "Education & Learning",
      sub: "Find tutoring, free courses, academic support and educational opportunities.",
      fromTools: "learning",
      journey: ["work"],
      layers: ["libraries", "earlyon", "childcare"]
    },
    {
      id: "documents",
      icon: "doc",
      tone: "sand",
      title: "Documents & Applications",
      sub: "Replace ID, get documents and sign forms online.",
      groups: [
        { title: "ID and government documents", items: ["svc-serviceontario", "svc-clasp-id"] },
        { title: "Sign documents online", items: ["tool-docusign"] }
      ],
      journey: ["id"]
    },
    {
      id: "health",
      icon: "health",
      tone: "rose",
      title: "Health & Family",
      sub: "Health care with or without OHIP, mental health, child care and support for seniors.",
      subs: [
        {
          id: "care",
          title: "Health care",
          blurb: "Health advice, care without OHIP and care at home.",
          items: ["svc-health811", "svc-uninsured", "svc-icha", "svc-ohah"]
        },
        {
          id: "mental",
          title: "Mental health and addictions",
          blurb: "Crisis support, free therapy and help finding treatment.",
          items: ["svc-988", "svc-tccs", "svc-connex", "svc-osp"]
        },
        {
          id: "family",
          title: "Children and families",
          blurb: "Child care costs, child benefits and support for kids and parents.",
          items: ["svc-fee-subsidy", "svc-ccb", "svc-khp", "svc-awhl"]
        },
        {
          id: "seniors",
          title: "Seniors",
          blurb: "Help at home and a helpline for older adults.",
          items: ["svc-seniors-helpline", "svc-ohah"]
        }
      ],
      journey: ["health", "family", "seniors"],
      layers: ["ltc", "retirement"]
    },
    {
      id: "transit",
      icon: "bus",
      tone: "blue",
      title: "Transportation",
      sub: "PRESTO cards and fares for getting around Toronto.",
      groups: [{ title: "Fares and PRESTO", items: ["tool-presto-app", "svc-tpl-presto"] }],
      layers: ["presto"]
    }
  ];
  // Education keeps its existing five subsections, built from the tools themselves.
  const L = C5.TOOL_CATS.find((c) => c.id === "learning");
  const edu = RES_HOME.find((c) => c.id === "learning");
  edu.subs = L.subs.map((s) => ({
    id: s.id,
    title: s.title,
    blurb: s.blurb,
    items: C5.TOOLS.filter((t) => t.cat === "learning" && (t.sub || L.subs[0].id) === s.id).map((t) => t.id)
  }));
  // Quick links: shortcuts to popular topics (they replace the old category filter buttons).
  const RES_QUICK = [
    { label: "Benefits & Grants", href: "#/resources/benefits" },
    { label: "Crisis lines", href: "#/resources/help/crisis" },
    { label: "Rent help", href: "#/resources/housing/rent" },
    { label: "Food help", href: "#/resources/food" },
    { label: "Tutoring", href: "#/resources/learning/tutoring" },
    { label: "Free courses", href: "#/resources/learning/free" },
    { label: "Flexible work", href: "#/resources/work/flexible" },
    { label: "Free tax help", href: "#/resources/money" }
  ];
  // Old filter links (#/resources?type=…) open the matching new category.
  const RES_TYPE_MAP = {
    services: "help",
    food: "food",
    documents: "documents",
    learning: "learning",
    jobs: "work",
    flexible: "work",
    money: "money",
    transit: "transit"
  };
  Object.assign(C5, { RES_HOME, RES_QUICK, RES_TYPE_MAP });
})();

/* BENEFITS:BEGIN — generated by tools/benefits_data.py from the approved Batch 1 review; edit there, not here. */
// prettier-ignore
Object.assign(window.BETWEEN_CONTENT, {
 "BENEFITS": [
  {
   "name": "Ontario Works",
   "short": "Ontario Works (OW)",
   "level": "provincial",
   "levelNote": "Government of Ontario, delivered by the City of Toronto",
   "type": "G",
   "sit": [
    "now",
    "pregnant",
    "dental",
    "nohome"
   ],
   "guide": "ontario-works",
   "svc": "svc-ow",
   "lead": "Monthly money for food and housing for people in financial need, plus health benefits and help finding work. It's the program to apply for first when you can't pay for food or housing right now.",
   "max": "Up to $733 a month for a single person",
   "period": "Rates in effect since October 1, 2018, and still current on November 29, 2026",
   "apply": "Online at ontario.ca/SocialAssistance, or call 1-888-999-1142",
   "verified": "2026-11-29",
   "link": [
    "Apply for social assistance (ontario.ca)",
    "https://www.ontario.ca/page/social-assistance"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Monthly money for food and housing for people in financial need, plus health-related benefits (such as prescription drugs and eye exams) and help finding and keeping a job.",
     "l": "c",
     "s": [
      [
       "Ontario Works (Ontario)",
       "https://www.ontario.ca/page/ontario-works"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "People in financial need who live in Ontario, are at least 16, and are willing to take part in activities that help them find work. Only Ontario Works can decide if you qualify.",
     "l": "c",
     "s": [
      [
       "Eligibility for Ontario Works (Ontario)",
       "https://www.ontario.ca/page/eligibility-ontario-works-financial-assistance"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Assets: up to $10,000 for a single person, $15,000 for a couple, $10,500 for a single parent with one child, plus $500 for each extra dependant. Your home isn't counted. Income: there's no fixed cut-off; your income must be lower than what Ontario Works would pay for your household.",
     "l": "c",
     "s": [
      [
       "Ontario Works directive 4.2: asset limits",
       "https://www.ontario.ca/document/ontario-works-policy-directives/42-asset-limits"
      ],
      [
       "Ontario Works assets policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/assets/"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "At least 16 and an Ontario resident. People aged 16 or 17 have extra rules, so they should contact the office first.",
     "l": "c",
     "s": [
      [
       "Eligibility for Ontario Works (Ontario)",
       "https://www.ontario.ca/page/eligibility-ontario-works-financial-assistance"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Single person: $343 for basic needs plus up to $390 for housing, so up to $733 a month. Single parent with 1 child: $360 plus up to $642. Couple: $494 plus up to $642. Couple with 1 child: $494 plus up to $697. The housing part covers your actual rent or housing costs, up to the maximum. These rates have been in effect since October 1, 2018, and were still current on November 29, 2026.",
     "l": "c",
     "s": [
      [
       "Ontario Works (ontario.ca/ontarioworks)",
       "https://www.ontario.ca/ontarioworks"
      ],
      [
       "Ontario Works rates (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/employment-support/employment-seekers-in-financial-need/ontario-works-rates"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly. Separate short-term Emergency Assistance is available for people in a crisis.",
     "l": "c",
     "s": [
      [
       "Emergency Assistance (City of Toronto)",
       "https://www.toronto.ca/services-payments/assistance/"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The official pages don't say whether payments can be backdated.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "You can apply for ODSP while on Ontario Works. Child benefits such as the Canada Child Benefit and Ontario Child Benefit must be reported but aren't deducted (as explained by a municipal Ontario Works office). Most other income is counted.",
     "l": "g",
     "s": [
      [
       "ODSP directive 1.1: applications",
       "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/11-applications"
      ],
      [
       "Ontario Works rates (Simcoe County, a municipal OW office)",
       "https://simcoe.ca/residents/ontario-works/rates/"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "For everyone applying: SIN, birth certificate or immigration papers, and health card. Also bank information, income and asset details, and an email address to apply online. You can apply before you have everything.",
     "l": "g",
     "s": [
      [
       "Ontario Works (York Region, a municipal OW office)",
       "https://www.york.ca/node/44096"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Online, 24/7, in about 20 to 30 minutes (you need an email address), or by phone at 1-888-999-1142 (TTY 1-800-387-5559), Monday to Friday, 8:30 a.m. to 5 p.m. A caseworker then contacts you to check your information.",
     "l": "c",
     "s": [
      [
       "How to apply for Ontario Works (City of Toronto)",
       "https://www.toronto.ca/wp-content/uploads/2025/01/944f-How-to-Apply-for-Ontario-WorksENGLISHFINAL.pdf"
      ],
      [
       "Apply for social assistance (Ontario)",
       "https://www.ontario.ca/page/social-assistance"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Apply for social assistance (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Apply for social assistance (ontario.ca)",
       "https://www.ontario.ca/page/social-assistance"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "odsp",
     "note": "If you have a disability, you can apply for ODSP while on Ontario Works.",
     "need": "ODSP's own disability review"
    },
    {
     "id": "hsf",
     "note": "On Ontario Works and behind on rent or utilities? Ask your caseworker about the Housing Stabilization Fund.",
     "need": "an emergency housing need"
    },
    {
     "id": "ccb-ocb",
     "note": "Families on Ontario Works can also get the Canada Child Benefit and Ontario Child Benefit.",
     "need": "a tax return filed every year"
    },
    {
     "id": "medical-travel",
     "note": "Ontario Works can help with travel to medical appointments.",
     "need": "costs over $15 a month, confirmed by a health provider"
    },
    {
     "id": "temporary-care",
     "note": "Caring for a child who isn't yours? See Temporary Care Assistance.",
     "need": "the child's financial need"
    },
    {
     "id": "cdcp",
     "note": "Adult dental care on Ontario Works is discretionary. The CDCP may help; it pays first, and Ontario Works may pay some of what's left.",
     "need": "a CDCP application and approval"
    }
   ],
   "id": "ontario-works",
   "lists": [
    {
     "key": "health",
     "title": "Health benefits",
     "items": [
      [
       "Prescription drugs",
       "Covered if on the Ontario Drug Benefit list."
      ],
      [
       "Vision",
       "Routine eye exams every 24 months if OHIP doesn't cover them."
      ],
      [
       "Dental",
       "Adult dental care is a discretionary benefit; ask your caseworker."
      ],
      [
       "Mobility devices",
       "Assistive devices, batteries and repairs (Ontario Works directive 7.8)."
      ],
      [
       "Medical travel",
       "Costs over $15 a month; see Getting to Medical Appointments."
      ],
      [
       "After leaving",
       "Health benefits may continue for a time when you leave for work (Extended Employment Health Benefit), or if your health costs are high (Extended Health Benefit)."
      ]
     ],
     "src": [
      [
       "Ontario Works health-related benefits (Ontario)",
       "https://www.ontario.ca/page/ontario-works-health-related-benefits"
      ],
      [
       "Ontario Works directive 7.1: summary of benefits",
       "https://www.ontario.ca/document/ontario-works-policy-directives/71-summary-benefits"
      ],
      [
       "Ontario Works directive 7.2: health benefits",
       "https://ontario.ca/document/ontario-works-policy-directives/72-health-benefits"
      ],
      [
       "Employment seekers in financial need: health benefits when leaving Ontario Works (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/employment-support/employment-seekers-in-financial-need"
      ]
     ]
    },
    {
     "key": "family",
     "title": "Family benefits",
     "items": [
      [
       "Newborn Child Allowance",
       "Up to $260 for a crib and up to $100 for other items, from 4 months before the due date to 1 year after birth or adoption."
      ],
      [
       "Pregnancy and breast/chest-feeding nutritional allowance",
       "$40 a month ($50 if lactose intolerant), from pregnancy until the child is 12 months old."
      ],
      [
       "Child Care Start-Up Benefit",
       "One month of child care fees paid in advance when needed to start work or training: up to $600 per child for informal care, no maximum for licensed care; once every 12 months."
      ],
      [
       "Transition Child Benefit",
       "Up to $230 a month per child, automatically, for families not yet getting the full Ontario Child Benefit; it may be recovered later."
      ],
      [
       "Learning, Earning and Parenting (LEAP)",
       "$233 a month per parent plus $500 on completion, for parents 16 to 17 (automatic) or 18 to 25 without high school (opt in). Not the same as LEAP for energy bills."
      ],
      [
       "Temporary Care Assistance",
       "For an adult caring short-term for a child who isn't theirs: see the Temporary Care Assistance page."
      ]
     ],
     "src": [
      [
       "Ontario Works child-related benefits (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/ontario-works-child-related-benefits/"
      ]
     ]
    }
   ],
   "sources": [
    [
     "Ontario Works (Ontario)",
     "https://www.ontario.ca/page/ontario-works"
    ],
    [
     "Eligibility for Ontario Works (Ontario)",
     "https://www.ontario.ca/page/eligibility-ontario-works-financial-assistance"
    ],
    [
     "Ontario Works directive 4.2: asset limits",
     "https://www.ontario.ca/document/ontario-works-policy-directives/42-asset-limits"
    ],
    [
     "Ontario Works assets policy (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/assets/"
    ],
    [
     "Ontario Works (ontario.ca/ontarioworks)",
     "https://www.ontario.ca/ontarioworks"
    ],
    [
     "Ontario Works rates (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/employment-support/employment-seekers-in-financial-need/ontario-works-rates"
    ],
    [
     "Emergency Assistance (City of Toronto)",
     "https://www.toronto.ca/services-payments/assistance/"
    ],
    [
     "ODSP directive 1.1: applications",
     "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/11-applications"
    ],
    [
     "Ontario Works rates (Simcoe County, a municipal OW office)",
     "https://simcoe.ca/residents/ontario-works/rates/"
    ],
    [
     "Ontario Works (York Region, a municipal OW office)",
     "https://www.york.ca/node/44096"
    ],
    [
     "How to apply for Ontario Works (City of Toronto)",
     "https://www.toronto.ca/wp-content/uploads/2025/01/944f-How-to-Apply-for-Ontario-WorksENGLISHFINAL.pdf"
    ],
    [
     "Apply for social assistance (Ontario)",
     "https://www.ontario.ca/page/social-assistance"
    ],
    [
     "Apply for social assistance (ontario.ca)",
     "https://www.ontario.ca/page/social-assistance"
    ],
    [
     "Ontario Works health-related benefits (Ontario)",
     "https://www.ontario.ca/page/ontario-works-health-related-benefits"
    ],
    [
     "Ontario Works directive 7.1: summary of benefits",
     "https://www.ontario.ca/document/ontario-works-policy-directives/71-summary-benefits"
    ],
    [
     "Ontario Works directive 7.2: health benefits",
     "https://ontario.ca/document/ontario-works-policy-directives/72-health-benefits"
    ],
    [
     "Employment seekers in financial need: health benefits when leaving Ontario Works (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/employment-support/employment-seekers-in-financial-need"
    ],
    [
     "Ontario Works child-related benefits (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/child-family-support/ontario-works-child-related-benefits/"
    ]
   ]
  },
  {
   "name": "Ontario Disability Support Program",
   "short": "ODSP",
   "level": "provincial",
   "type": "C",
   "sit": [
    "disability",
    "dental"
   ],
   "guide": "odsp",
   "svc": "svc-odsp",
   "lead": "Monthly money and health benefits for people with a disability who are in financial need. You can keep the first $1,000 a month you earn from work, and the amount rises with inflation every July.",
   "max": "Up to $1,436 a month for a single person",
   "period": "From July 1, 2026 (changes each July)",
   "apply": "Online at ontario.ca/SocialAssistance, by phone at 1-888-999-1142, or through your Ontario Works caseworker",
   "verified": "2026-11-30",
   "link": [
    "ODSP (ontario.ca)",
    "https://www.ontario.ca/odsp"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Monthly money for living costs such as food and rent, plus health benefits, for people with a disability who are in financial need.",
     "l": "c",
     "s": [
      [
       "Ontario Disability Support Program (Ontario)",
       "https://www.ontario.ca/odsp"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "You must be in financial need and meet ODSP's definition of disability: a substantial physical or mental impairment, continuous or recurrent, expected to last a year or more, that substantially restricts your ability to work, care for yourself or take part in community life, verified by an approved health care professional. Some people (\"prescribed classes\") don't need the disability review.",
     "l": "c",
     "s": [
      [
       "ODSP eligibility (Ontario)",
       "https://www.ontario.ca/page/ontario-disability-support-program-eligibility-income-support"
      ],
      [
       "ODSP directive 1.2: disability",
       "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/12-disability"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Assets: up to $40,000 for a single person, $50,000 for a couple, plus $500 for each other dependant. ODSP can approve a higher limit to save for an approved disability-related item. Work income: the first $1,000 a month of take-home pay isn't counted; after that, your payment goes down by 75 cents for each extra dollar (you keep 25%).",
     "l": "c",
     "s": [
      [
       "ODSP directive 4.1: assets",
       "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/41-definition-and"
      ],
      [
       "ODSP directive 5.3: earnings",
       "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/53-deductions"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Ontario resident. The pages I could read don't state a separate minimum age for ODSP itself.",
     "l": "n",
     "s": [
      [
       "ODSP eligibility (Ontario)",
       "https://www.ontario.ca/page/ontario-disability-support-program-eligibility-income-support"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Single person: $825 for basic needs plus up to $611 for housing, so up to $1,436 a month, from July 1, 2026. Couples and families get different amounts, and ODSP tells you yours. More may be paid for some needs, such as transportation to medical appointments.",
     "l": "c",
     "s": [
      [
       "Income support from ODSP (Ontario)",
       "https://www.ontario.ca/page/income-support-odsp"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly, adjusted for inflation each July.",
     "l": "c",
     "s": [
      [
       "Working and earning on ODSP (Ontario)",
       "https://www.ontario.ca/page/working-and-earning-ontario-disability-support-program"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Yes. Payments start from when your application was complete: that date if you applied directly to ODSP, or the first day of the next month if you applied through Ontario Works. The old four-month limit on back pay was removed in 2006.",
     "l": "c",
     "s": [
      [
       "ODSP directive 1.4: date of grant",
       "https://ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/14-date-grant"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "If you need money right away, Ontario Works checks your eligibility first and can pay you while ODSP reviews your application. CPP and CPP Disability count as income and are deducted from ODSP; CPP benefits paid for children are exempt. The Canada Child Benefit and Ontario Child Benefit aren't counted. In Ontario, the Canada Disability Benefit doesn't affect ODSP.",
     "l": "c",
     "s": [
      [
       "Ontario Disability Support Program (Ontario)",
       "https://www.ontario.ca/odsp"
      ],
      [
       "ODSP directive 1.1: applications",
       "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/11-applications"
      ],
      [
       "ODSP directive 5.1: income",
       "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/51-definition-and"
      ],
      [
       "ODSP directive 5.14: benefits for families with children",
       "https://ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/514-treatment-federal"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Financial information for you and your family first. If you qualify financially, you get a Disability Determination Package: 4 forms, 2 completed by you and 2 by your health care professional, at no cost to you.",
     "l": "c",
     "s": [
      [
       "Applying for ODSP through Ontario Works (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/applying-for-ontario-disability-support-program-through-ontario-works/"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Online at ontario.ca/SocialAssistance, by phone at 1-888-999-1142, or through your Ontario Works caseworker. After the financial check, you have 90 days to return the Disability Determination Package; you can ask in writing for more time.",
     "l": "c",
     "s": [
      [
       "ODSP eligibility (Ontario)",
       "https://www.ontario.ca/page/ontario-disability-support-program-eligibility-income-support"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "ODSP (ontario.ca)",
     "l": "c",
     "s": [
      [
       "ODSP (ontario.ca)",
       "https://www.ontario.ca/odsp"
      ]
     ]
    }
   ],
   "notes": [
    "Decisions can take months, which is why people in urgent need apply through Ontario Works first. A community legal clinic can help with refusals and appeals."
   ],
   "works": [
    {
     "id": "cdb",
     "note": "You might also be able to get the Canada Disability Benefit. In Ontario it doesn't reduce ODSP.",
     "need": "Disability Tax Credit approval, age 18 to 64, and a tax return for you and your partner"
    },
    {
     "id": "dtc",
     "note": "ODSP and the Disability Tax Credit use different definitions of disability. Approval for one doesn't mean approval for the other.",
     "need": "a separate application on Form T2201"
    },
    {
     "id": "hsf",
     "note": "On ODSP and behind on rent or utilities? Ask your caseworker about the Housing Stabilization Fund.",
     "need": "a referral from your ODSP caseworker"
    },
    {
     "id": "trillium",
     "note": "You might also be able to get the Ontario Trillium Benefit.",
     "need": "a tax return with Form ON-BEN"
    },
    {
     "id": "medical-travel",
     "note": "ODSP can help with travel to medical appointments.",
     "need": "travel costs of $15 or more a month, approved by your worker first"
    },
    {
     "id": "cpp-disability",
     "note": "If you paid into CPP, you might also get CPP Disability; ODSP deducts it as income.",
     "need": "enough CPP contributions and Service Canada's own disability rules"
    },
    {
     "id": "adp",
     "note": "ADP can cover up to 100% of approved equipment costs for people on ODSP.",
     "need": "the device's medical criteria"
    },
    {
     "id": "cdcp",
     "note": "If you also have the CDCP, it pays first and ODSP may pay some or all of what's left.",
     "need": "a CDCP application and approval"
    }
   ],
   "id": "odsp",
   "lists": [
    {
     "key": "health",
     "title": "Health benefits",
     "items": [
      [
       "Prescription drugs",
       "Covered if on the Ontario Drug Benefit list; some pharmacies charge up to $2 per prescription at 25 or older."
      ],
      [
       "Dental",
       "Basic dental care for you and your spouse (more if your disability affects your oral health); children through Healthy Smiles Ontario."
      ],
      [
       "Vision",
       "Eye exams every 2 years and glasses every 3 years, if OHIP doesn't cover them."
      ],
      [
       "Mobility devices",
       "Batteries and repairs for wheelchairs, scooters and walkers, if no other funding; ask first."
      ],
      [
       "Guide or service dog",
       "$84 a month per certified dog."
      ],
      [
       "Medical travel",
       "Travel costs of $15 or more a month; see Getting to Medical Appointments."
      ],
      [
       "After leaving ODSP",
       "The Extended Health Benefit may continue health coverage if your health costs are high."
      ]
     ],
     "src": [
      [
       "ODSP health and disability benefits (Ontario)",
       "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
      ]
     ]
    }
   ],
   "sources": [
    [
     "Ontario Disability Support Program (Ontario)",
     "https://www.ontario.ca/odsp"
    ],
    [
     "ODSP eligibility (Ontario)",
     "https://www.ontario.ca/page/ontario-disability-support-program-eligibility-income-support"
    ],
    [
     "ODSP directive 1.2: disability",
     "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/12-disability"
    ],
    [
     "ODSP directive 4.1: assets",
     "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/41-definition-and"
    ],
    [
     "ODSP directive 5.3: earnings",
     "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/53-deductions"
    ],
    [
     "Income support from ODSP (Ontario)",
     "https://www.ontario.ca/page/income-support-odsp"
    ],
    [
     "Working and earning on ODSP (Ontario)",
     "https://www.ontario.ca/page/working-and-earning-ontario-disability-support-program"
    ],
    [
     "ODSP directive 1.4: date of grant",
     "https://ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/14-date-grant"
    ],
    [
     "ODSP directive 1.1: applications",
     "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/11-applications"
    ],
    [
     "ODSP directive 5.1: income",
     "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/51-definition-and"
    ],
    [
     "ODSP directive 5.14: benefits for families with children",
     "https://ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/514-treatment-federal"
    ],
    [
     "Applying for ODSP through Ontario Works (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/applying-for-ontario-disability-support-program-through-ontario-works/"
    ],
    [
     "ODSP (ontario.ca)",
     "https://www.ontario.ca/odsp"
    ],
    [
     "ODSP health and disability benefits (Ontario)",
     "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
    ]
   ]
  },
  {
   "name": "Canada Disability Benefit",
   "short": "Canada Disability Benefit",
   "level": "federal",
   "type": "C",
   "sit": [
    "disability"
   ],
   "guide": "cdb",
   "lead": "A federal monthly payment for working-age people with a disability and a low income who are approved for the Disability Tax Credit. In Ontario it doesn't reduce ODSP.",
   "max": "Up to $204.20 a month",
   "period": "July 2026 to June 2027",
   "apply": "Online (fastest), by phone, in person at Service Canada, or by mail",
   "verified": "2026-11-30",
   "link": [
    "Canada Disability Benefit (canada.ca)",
    "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A federal monthly payment for people aged 18 to 64 with a disability and a low income.",
     "l": "c",
     "s": [
      [
       "Canada Disability Benefit (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "All of these: aged 18 to 64; approved for the Disability Tax Credit; a Canadian resident for tax purposes; you (and your spouse or common-law partner, if you have one) filed a 2025 tax return; and you're a citizen, permanent resident, registered (or entitled to be registered) under the Indian Act, a protected person, or a temporary resident who has lived in Canada for the past 18 months.",
     "l": "c",
     "s": [
      [
       "Canada Disability Benefit: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/eligibility.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No asset test. Canada.ca says the payment starts going down once adjusted family net income passes $23,000 (single) or $32,500 (couple), counted after a working income exemption, by 20% of the income above that line (10% each if both partners qualify). These income lines are the figures Canada.ca currently lists; its own note says its examples still use July 2025 to June 2026 data, so they may be adjusted for 2026 to 2027.",
     "l": "c",
     "s": [
      [
       "Canada Disability Benefit: how much (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/amount.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "18 to 64. You can apply up to 6 months before turning 18, but nothing is paid until you're 18.",
     "l": "c",
     "s": [
      [
       "Canada Disability Benefit: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/eligibility.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Up to $204.20 a month from July 2026 to June 2027 (it was $200 the year before). Working income exemption for this period: $10,210 single, $14,294 couple.",
     "l": "c",
     "s": [
      [
       "Canada Disability Benefit: how much (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/amount.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly, on the third Thursday of the month.",
     "l": "c",
     "s": [
      [
       "Canada Disability Benefit (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Yes: up to 24 months back from when your application is received, but never for months before June 2025. People 65 or older can still get back pay up to the month they turned 65.",
     "l": "c",
     "s": [
      [
       "Canada Disability Benefit (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html"
      ],
      [
       "Canada Disability Benefit: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/eligibility.html"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "In Ontario, the Canada Disability Benefit doesn't affect your ODSP eligibility or payment. Qualifying for the Disability Tax Credit doesn't mean you'll get this benefit: income, age and tax filing rules still apply.",
     "l": "c",
     "s": [
      [
       "Ontario Disability Support Program (Ontario)",
       "https://www.ontario.ca/odsp"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Your SIN, legal status in Canada and mailing address (and the 6-digit code if Service Canada sent you a letter). Helpful: banking details for direct deposit and your 2024 net income (line 23600).",
     "l": "c",
     "s": [
      [
       "Canada Disability Benefit: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/apply.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Online (fastest), by phone with Service Canada, in person at a Service Canada office, or by mailing a paper form. A trusted person can help, or a legal representative can apply with proof of authority.",
     "l": "c",
     "s": [
      [
       "Canada Disability Benefit: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/apply.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Canada Disability Benefit (canada.ca)",
     "l": "c",
     "s": [
      [
       "Canada Disability Benefit (canada.ca)",
       "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "dtc",
     "note": "You need Disability Tax Credit approval first.",
     "need": "a medical practitioner to complete Form T2201"
    },
    {
     "id": "odsp",
     "note": "You can get this benefit and ODSP at the same time in Ontario.",
     "need": "ODSP's own eligibility rules"
    }
   ],
   "id": "cdb",
   "notes": [
    "Not the same as the Child Disability Benefit, which is for children under 18 and is paid automatically with the Canada Child Benefit."
   ],
   "sources": [
    [
     "Canada Disability Benefit (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html"
    ],
    [
     "Canada Disability Benefit: eligibility (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/eligibility.html"
    ],
    [
     "Canada Disability Benefit: how much (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/amount.html"
    ],
    [
     "Ontario Disability Support Program (Ontario)",
     "https://www.ontario.ca/odsp"
    ],
    [
     "Canada Disability Benefit: apply (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/apply.html"
    ],
    [
     "Canada Disability Benefit (canada.ca)",
     "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html"
    ]
   ]
  },
  {
   "name": "Disability Tax Credit",
   "short": "Disability Tax Credit (DTC)",
   "level": "federal",
   "type": "A",
   "sit": [
    "disability",
    "children"
   ],
   "lead": "A tax credit for people with a severe, long-lasting impairment, or the family members who support them. Approval also opens the door to several other programs, each with its own rules.",
   "max": "A $10,138 disability amount, plus up to $5,914 for a child under 18 (claimed on the tax return, not paid as cash)",
   "period": "2025 tax year",
   "apply": "Form T2201, Disability Tax Credit Certificate, sent with the digital application or by mail",
   "verified": "2026-11-29",
   "link": [
    "Disability tax credit (canada.ca)",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A tax credit that reduces the income tax a person with a disability, or a family member supporting them, may have to pay. It's \"non-refundable\": it lowers tax owed but isn't paid out as cash on its own.",
     "l": "c",
     "s": [
      [
       "Disability tax credit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "A medical practitioner must certify one of these: a severe and prolonged impairment in one area; significant limitations in two or more areas that together equal one severe impairment; or therapy to support a vital function. Areas: walking, mental functions, dressing, feeding, eliminating, hearing, speaking, vision. The restriction must last, or be expected to last, at least 12 months in a row and be present nearly all the time (generally 90%).",
     "l": "c",
     "s": [
      [
       "Disability tax credit: who is eligible (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/eligible-dtc.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "None for approval. The credit only saves money if someone has income tax to reduce; if the person has little income, a supporting family member may be able to use it.",
     "l": "c",
     "s": [
      [
       "Disability tax credit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Any age. People 18 or older claim the disability amount; for a child under 18 a supplement is added.",
     "l": "c",
     "s": [
      [
       "Disability tax credit: claiming (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/claiming-dtc.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "2025 tax year: disability amount of $10,138; supplement for children under 18 of up to $5,914. These are amounts claimed on the tax return, not cash payments.",
     "l": "c",
     "s": [
      [
       "Disability tax credit: claiming (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/claiming-dtc.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Claimed on each year's tax return while approved.",
     "l": "g",
     "s": []
    },
    {
     "q": "Back pay?",
     "a": "The CRA lists amounts you may claim for the past 10 years, by changing earlier tax returns.",
     "l": "c",
     "s": [
      [
       "Disability tax credit: claiming (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/claiming-dtc.html"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "Approval is needed for the Child Disability Benefit, the Canada Workers Benefit disability supplement, the RDSP and the Canada Disability Benefit. Each still has its own rules: approval alone doesn't mean you'll get any of them.",
     "l": "c",
     "s": [
      [
       "CRA webinar for persons with disabilities",
       "https://www.canada.ca/en/revenue-agency/news/cra-multimedia-library/individuals-video-gallery/webinar-persons-disabilities.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Form T2201, Disability Tax Credit Certificate: one part for you, and one part your medical practitioner completes.",
     "l": "c",
     "s": [
      [
       "Disability tax credit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Send the two-part application with the CRA's digital DTC application or by mail, not through \"submit documents\" in a CRA account.",
     "l": "c",
     "s": [
      [
       "Disability tax credit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Disability tax credit (canada.ca)",
     "l": "c",
     "s": [
      [
       "Disability tax credit (canada.ca)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html"
      ]
     ]
    }
   ],
   "notes": [
    "Not stated on the official pages: how long processing takes, and whether medical practitioners can charge to complete the form.",
    "Beware of companies that charge a percentage of your refund to apply for you. Applying directly with the CRA is free."
   ],
   "works": [
    {
     "id": "cdb",
     "note": "You might also be able to get the Canada Disability Benefit.",
     "need": "age 18 to 64, a low income and a tax return for you and your partner"
    },
    {
     "id": "cwb",
     "note": "Working on a low income? You might also get the Canada Workers Benefit disability supplement.",
     "need": "income from work below the limits"
    },
    {
     "id": "child-disability",
     "note": "For a child under 18, the family might also get the Child Disability Benefit.",
     "need": "eligibility for the Canada Child Benefit"
    },
    {
     "id": "rdsp",
     "note": "You might also be able to open an RDSP and get government grants and bonds.",
     "need": "a plan opened by the end of the year you turn 59; grants and bonds only until 49"
    }
   ],
   "id": "dtc",
   "sources": [
    [
     "Disability tax credit (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html"
    ],
    [
     "Disability tax credit: who is eligible (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/eligible-dtc.html"
    ],
    [
     "Disability tax credit: claiming (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/claiming-dtc.html"
    ],
    [
     "CRA webinar for persons with disabilities",
     "https://www.canada.ca/en/revenue-agency/news/cra-multimedia-library/individuals-video-gallery/webinar-persons-disabilities.html"
    ],
    [
     "Disability tax credit (canada.ca)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html"
    ]
   ]
  },
  {
   "name": "Canada Child Benefit and Ontario Child Benefit",
   "short": "Canada Child Benefit + Ontario Child Benefit",
   "level": "federal",
   "levelNote": "Government of Canada and Government of Ontario, paid together by the CRA",
   "type": "D",
   "sit": [
    "children",
    "newcomer",
    "pregnant"
   ],
   "svc": "svc-ccb",
   "guide": "benefits-taxes",
   "lead": "Tax-free monthly payments for families with children under 18. One application covers both, and they arrive in the same deposit.",
   "max": "Up to $8,157 a year per child under 6 and $6,883 per child aged 6 to 17, plus up to $146.66 a month per child from the Ontario Child Benefit",
   "period": "July 2026 to June 2027",
   "apply": "Tick the box when registering a birth, add the child in your CRA account, or mail Form RC66",
   "verified": "2026-11-30",
   "link": [
    "Canada child benefit (canada.ca)",
    "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Tax-free monthly payments to help with the cost of raising children under 18. The Ontario Child Benefit is funded by Ontario and paid by the CRA in the same deposit as the Canada Child Benefit.",
     "l": "c",
     "s": [
      [
       "Province of Ontario programs (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "All of these: you live with a child under 18; you're mainly responsible for their care; you're a Canadian resident for tax purposes; and you or your spouse or partner is a citizen, permanent resident, protected person, registered (or entitled to be) under the Indian Act, or a temporary resident who has lived in Canada for the past 18 months and has a valid permit in the 19th month. People holding only a Refugee Protection Claimant Document aren't eligible.",
     "l": "c",
     "s": [
      [
       "Canada child benefit: before you apply (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-before-you-apply.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No asset test. Both are income-tested on adjusted family net income: the Ontario Child Benefit starts going down above $26,865. The Canada Child Benefit threshold for July 2026 to June 2027 isn't on the CRA's page yet, so use the CRA's calculator to estimate your amount.",
     "l": "c",
     "s": [
      [
       "Province of Ontario programs (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html"
      ],
      [
       "Child and family benefits calculator (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-family-benefits-calculator.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "For children under 18. Canadian resident for tax purposes.",
     "l": "c",
     "s": [
      [
       "Canada child benefit: before you apply (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-before-you-apply.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "July 2026 to June 2027: Canada Child Benefit up to $8,157 per child under 6 and up to $6,883 per child aged 6 to 17 per year; Ontario Child Benefit up to $146.66 per child per month. Families with a child approved for the Disability Tax Credit may also get the Child Disability Benefit: up to $3,480 a year for July 2026 to June 2027.",
     "l": "c",
     "s": [
      [
       "Canada Child Benefit payments increasing in 2026-2027 (Government of Canada)",
       "https://www.canada.ca/en/employment-social-development/news/2026/07/canada-child-benefit-payments-increasing-in-2026-2027.html"
      ],
      [
       "Province of Ontario programs (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html"
      ],
      [
       "Child disability benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly. Recalculated every July from the previous year's tax return.",
     "l": "c",
     "s": [
      [
       "Canada child benefit: keep getting your payments (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/get-payments.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "You can apply for past periods. For periods starting more than 11 months ago, the CRA asks for extra proof (citizenship, residence, birth and primary care). The page doesn't state an overall limit.",
     "l": "c",
     "s": [
      [
       "Canada child benefit: how to apply (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-apply.html"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "ODSP doesn't count these child benefits as income. For Ontario Works, a municipal office explains that they're reported but not deducted. The Child Disability Benefit needs the child to be approved for the Disability Tax Credit.",
     "l": "m",
     "s": [
      [
       "ODSP directive 5.14: benefits for families with children",
       "https://ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/514-treatment-federal"
      ],
      [
       "Ontario Works rates (Simcoe County, a municipal OW office)",
       "https://simcoe.ca/residents/ontario-works/rates/"
      ],
      [
       "Child disability benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Proof of birth (such as a birth certificate) if the CRA has never paid benefits for the child and you apply online or by mail. Newcomers also complete Schedule RC66SCH. Documents not in English or French need a translation.",
     "l": "c",
     "s": [
      [
       "Canada child benefit: how to apply (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-apply.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Easiest: tick the box when registering a newborn's birth. Or add the child in your CRA account, or mail Form RC66. After that, you and your spouse or partner must file taxes every year, by April 30, even with no income, or payments stop.",
     "l": "c",
     "s": [
      [
       "Canada child benefit: how to apply (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-apply.html"
      ],
      [
       "Canada child benefit: keep getting your payments (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/get-payments.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Canada child benefit (canada.ca)",
     "l": "c",
     "s": [
      [
       "Canada child benefit (canada.ca)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview.html"
      ]
     ]
    }
   ],
   "notes": [
    "If you left an abusive partner, you can apply without contacting that partner: the CRA accepts a letter from a shelter, a police report or a protection order instead."
   ],
   "noteSrc": [
    [
     "Women in shelters factsheet (CRA)",
     "https://www.canada.ca/content/dam/cra-arc/camp-promo/factsheet/fctsht_wmn_shltrs-en.pdf"
    ]
   ],
   "works": [
    {
     "id": "cgeb",
     "note": "You might also get the child amount of the Canada Groceries and Essentials Benefit.",
     "need": "a tax return every year"
    },
    {
     "id": "dtc",
     "note": "For a child with a disability, Disability Tax Credit approval can add the Child Disability Benefit.",
     "need": "Form T2201 approved by the CRA"
    },
    {
     "id": "child-disability",
     "note": "For a child approved for the Disability Tax Credit, the Child Disability Benefit is added automatically.",
     "need": "Disability Tax Credit approval for the child (Form T2201)"
    },
    {
     "id": "ei-maternity-parental",
     "note": "Taking time off work for a new baby? See EI maternity and parental benefits.",
     "need": "600 insured hours"
    }
   ],
   "id": "ccb-ocb",
   "sources": [
    [
     "Province of Ontario programs (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html"
    ],
    [
     "Canada child benefit: before you apply (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-before-you-apply.html"
    ],
    [
     "Child and family benefits calculator (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-family-benefits-calculator.html"
    ],
    [
     "Canada Child Benefit payments increasing in 2026-2027 (Government of Canada)",
     "https://www.canada.ca/en/employment-social-development/news/2026/07/canada-child-benefit-payments-increasing-in-2026-2027.html"
    ],
    [
     "Child disability benefit (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
    ],
    [
     "Canada child benefit: keep getting your payments (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/get-payments.html"
    ],
    [
     "Canada child benefit: how to apply (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-apply.html"
    ],
    [
     "ODSP directive 5.14: benefits for families with children",
     "https://ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/514-treatment-federal"
    ],
    [
     "Ontario Works rates (Simcoe County, a municipal OW office)",
     "https://simcoe.ca/residents/ontario-works/rates/"
    ],
    [
     "Canada child benefit (canada.ca)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview.html"
    ],
    [
     "Women in shelters factsheet (CRA)",
     "https://www.canada.ca/content/dam/cra-arc/camp-promo/factsheet/fctsht_wmn_shltrs-en.pdf"
    ]
   ]
  },
  {
   "name": "Canada Groceries and Essentials Benefit",
   "short": "Canada Groceries and Essentials Benefit (formerly the GST/HST credit)",
   "level": "federal",
   "type": "A",
   "sit": [
    "senior",
    "children",
    "student",
    "lowpay",
    "newcomer"
   ],
   "svc": "svc-gst",
   "guide": "benefits-taxes",
   "lead": "A tax-free payment every three months to help with groceries and everyday essentials. It replaced the GST/HST credit in July 2026, with the same rules and 25% more money for five years.",
   "max": "Up to $679 a year for a single person, $890 for a couple, plus $234 per child under 19",
   "period": "July 2026 to June 2027",
   "apply": "File your tax return every year, even with no income",
   "verified": "2026-11-30",
   "link": [
    "Canada Groceries and Essentials Benefit (canada.ca)",
    "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A tax-free payment every three months to help people with low and modest incomes pay for groceries and everyday essentials. It replaced the GST/HST credit in July 2026; who qualifies and how it's calculated didn't change.",
     "l": "c",
     "s": [
      [
       "Canada Groceries and Essentials Benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "You're a resident of Canada for income tax purposes when payments are made, and you're 19 or older, or younger but have (or had) a spouse or partner, or are (or were) a parent living with your child. Your income must be low enough; the CRA works this out from your tax return.",
     "l": "c",
     "s": [
      [
       "CRA guide RC4210, 2026-2027",
       "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4210.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No asset test. Based on adjusted family net income from your 2025 tax return. The CRA doesn't publish the income levels where it stops, so use its calculator to estimate your amount.",
     "l": "c",
     "s": [
      [
       "Canada Groceries and Essentials Benefit: how much (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit/how-much.html"
      ],
      [
       "Child and family benefits calculator (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-family-benefits-calculator.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "19 or older (or the exceptions above); Canadian resident for tax purposes.",
     "l": "c",
     "s": [
      [
       "CRA guide RC4210, 2026-2027",
       "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4210.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "July 2026 to June 2027: up to $679 for a single person, up to $890 for a couple, and up to $234 for each child under 19.",
     "l": "c",
     "s": [
      [
       "Canada Groceries and Essentials Benefit: how much (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit/how-much.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Paid four times a year and recalculated every July. The 25% increase lasts five years (2026 to 2031).",
     "l": "c",
     "s": [
      [
       "Canada Groceries and Essentials Benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The official pages don't say.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "It's separate from, and paid in addition to, the Canada Child Benefit. Couples get one payment for the family; the amount is the same whichever partner gets it.",
     "l": "c",
     "s": [
      [
       "CRA guide RC4210, 2026-2027",
       "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4210.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "None beyond your tax return.",
     "l": "c",
     "s": [
      [
       "Canada Groceries and Essentials Benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "File your tax return every year, even with no income; the CRA checks automatically. People new to Canada can apply before their first tax return (Form RC151).",
     "l": "c",
     "s": [
      [
       "Canada Groceries and Essentials Benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Canada Groceries and Essentials Benefit (canada.ca)",
     "l": "c",
     "s": [
      [
       "Canada Groceries and Essentials Benefit (canada.ca)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "trillium",
     "note": "You might also be able to get the Ontario Trillium Benefit.",
     "need": "a tax return with Form ON-BEN"
    },
    {
     "id": "ccb-ocb",
     "note": "With children, you might also get the Canada Child Benefit and Ontario Child Benefit.",
     "need": "a child under 18 in your care"
    }
   ],
   "id": "cgeb",
   "sources": [
    [
     "Canada Groceries and Essentials Benefit (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html"
    ],
    [
     "CRA guide RC4210, 2026-2027",
     "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4210.html"
    ],
    [
     "Canada Groceries and Essentials Benefit: how much (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit/how-much.html"
    ],
    [
     "Child and family benefits calculator (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-family-benefits-calculator.html"
    ],
    [
     "Canada Groceries and Essentials Benefit (canada.ca)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html"
    ]
   ]
  },
  {
   "name": "Ontario Trillium Benefit",
   "short": "Ontario Trillium Benefit (OTB)",
   "level": "provincial",
   "type": "A",
   "sit": [
    "senior",
    "student",
    "lowpay"
   ],
   "guide": "trillium-benefit",
   "lead": "Ontario's tax-free help with rent or property tax, energy costs and sales tax. Renters often miss it because it needs one extra form with the tax return.",
   "max": "Up to $1,307 a year for energy and property tax (ages 18 to 64; $1,488 at 65+), plus up to $378 per person in sales tax relief",
   "period": "2026 benefit year (July 2026 to June 2027)",
   "apply": "File your 2025 tax return and fill in Form ON-BEN",
   "verified": "2026-11-30",
   "link": [
    "Ontario Trillium Benefit (ontario.ca)",
    "https://www.ontario.ca/trilliumbenefit"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "One tax-free payment combining three Ontario credits: the Ontario Energy and Property Tax Credit (help with rent or property tax and energy costs), the Ontario Sales Tax Credit, and the Northern Ontario Energy Credit. You need to qualify for at least one.",
     "l": "c",
     "s": [
      [
       "Ontario Trillium Benefit (Ontario)",
       "https://www.ontario.ca/trilliumbenefit"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Energy and Property Tax Credit: an Ontario resident on December 31, 2025, aged 18 or older (or meeting another listed condition), who paid rent or property tax for their main home, paid to live in a public long-term care home, or paid home energy costs on a reserve.",
     "l": "c",
     "s": [
      [
       "Ontario Energy and Property Tax Credit (Ontario)",
       "https://www.ontario.ca/energypropertycredit"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No asset test. The Sales Tax Credit goes down by 4% of income above $29,047 (single, no children) or $36,309 (single parent or couple), for July 2026 to June 2027. The Energy and Property Tax Credit is also income-tested; the rule for single people isn't on the official pages, so use the CRA's calculator.",
     "l": "c",
     "s": [
      [
       "Province of Ontario programs (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html"
      ],
      [
       "Child and family benefits calculator (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-family-benefits-calculator.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Ontario resident on December 31, 2025. Energy and Property Tax Credit: generally 18 or older.",
     "l": "c",
     "s": [
      [
       "Ontario Energy and Property Tax Credit (Ontario)",
       "https://www.ontario.ca/energypropertycredit"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "2026 benefit year (July 2026 to June 2027): Energy and Property Tax Credit up to $1,307 (ages 18 to 64), $1,488 (65 or older), or $290 (on a reserve or in a public long-term care home). Sales Tax Credit up to $378 per adult and per child. Northern Ontario Energy Credit up to $189 single or $290 for a family.",
     "l": "c",
     "s": [
      [
       "Ontario Energy and Property Tax Credit (Ontario)",
       "https://www.ontario.ca/energypropertycredit"
      ],
      [
       "Northern Ontario Energy Credit (Ontario)",
       "https://www.ontario.ca/northernenergycredit"
      ],
      [
       "Province of Ontario programs (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Usually paid monthly on the 10th, starting July 2026. If your yearly amount is $500 or less, it comes as one payment in July. You can choose one payment in June 2027 instead.",
     "l": "c",
     "s": [
      [
       "Province of Ontario programs (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The official pages don't say how many past years you can claim.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "Separate from the federal Canada Groceries and Essentials Benefit; you can get both. Seniors who own their home may also get the Ontario Senior Homeowners' Property Tax Grant (up to $500), claimed on the same form.",
     "l": "c",
     "s": [
      [
       "Province of Ontario programs (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Your tax return, and the amount of rent or property tax you paid in 2025. Keeping rent receipts helps if the CRA asks.",
     "l": "c",
     "s": [
      [
       "Province of Ontario programs (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "File your 2025 tax return and fill in Form ON-BEN with it to apply for the Energy and Property Tax Credit. The Sales Tax Credit needs no application.",
     "l": "c",
     "s": [
      [
       "Province of Ontario programs (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Ontario Trillium Benefit (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Ontario Trillium Benefit (ontario.ca)",
       "https://www.ontario.ca/trilliumbenefit"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "cgeb",
     "note": "You might also get the Canada Groceries and Essentials Benefit.",
     "need": "a tax return every year"
    },
    {
     "id": "seniors-tax-credits",
     "note": "Seniors who own their home: the Senior Homeowners' Property Tax Grant is applied for on the same form.",
     "need": "age 64+ and property tax paid"
    }
   ],
   "id": "trillium",
   "sources": [
    [
     "Ontario Trillium Benefit (Ontario)",
     "https://www.ontario.ca/trilliumbenefit"
    ],
    [
     "Ontario Energy and Property Tax Credit (Ontario)",
     "https://www.ontario.ca/energypropertycredit"
    ],
    [
     "Province of Ontario programs (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html"
    ],
    [
     "Child and family benefits calculator (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-family-benefits-calculator.html"
    ],
    [
     "Northern Ontario Energy Credit (Ontario)",
     "https://www.ontario.ca/northernenergycredit"
    ],
    [
     "Ontario Trillium Benefit (ontario.ca)",
     "https://www.ontario.ca/trilliumbenefit"
    ]
   ]
  },
  {
   "name": "Canada Workers Benefit",
   "short": "Canada Workers Benefit (CWB)",
   "level": "federal",
   "type": "A",
   "sit": [
    "lowpay",
    "disability"
   ],
   "lead": "A refundable tax credit for people who work but earn little. You can get it as money even if you owe no tax, and up to half can come early.",
   "max": "Up to $1,633 (single) or $2,813 (family), plus up to $843 with Disability Tax Credit approval",
   "period": "2025 tax year",
   "apply": "Claim it on your tax return (line 45300)",
   "verified": "2026-11-29",
   "link": [
    "Canada workers benefit (canada.ca)",
    "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-workers-benefit.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A refundable tax credit for working people and families with low income. \"Refundable\" means you can get it as money even if you owe no tax. It has a basic amount and a disability supplement.",
     "l": "c",
     "s": [
      [
       "Canada workers benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-workers-benefit.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "You earned income from work in the year; your net income is below the limit; you were a Canadian resident all year; and you were 19 or older on December 31, or lived with a spouse, partner or child. Not eligible: full-time students for more than 13 weeks of the year (unless they have a dependant), people in prison for 90 days or more, and diplomats.",
     "l": "c",
     "s": [
      [
       "Canada workers benefit: who is eligible (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/acwb-eligibility.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No asset test. 2025 basic amount (Ontario): single, reduced above $26,855 net income and ends at $37,742; family, reduced above $30,639 and ends at $49,393. Disability supplement: single, reduced above $37,740 and ends at $43,360.",
     "l": "c",
     "s": [
      [
       "Canada workers benefit: how much (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/acwb-amount.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "19 or older on December 31 (or living with a spouse, partner or child); Canadian resident for the whole year.",
     "l": "c",
     "s": [
      [
       "Canada workers benefit: who is eligible (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/acwb-eligibility.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "2025 tax year: up to $1,633 single or $2,813 for a family, plus a disability supplement of up to $843 if you're approved for the Disability Tax Credit.",
     "l": "c",
     "s": [
      [
       "Canada workers benefit: how much (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/acwb-amount.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Yearly, through your tax return. Up to half can be paid in advance in three instalments (July, October and January); the rest comes when you file.",
     "l": "c",
     "s": [
      [
       "Canada workers benefit: how much (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/acwb-amount.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The official pages don't say.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "The disability supplement needs Disability Tax Credit approval, but approval alone doesn't qualify you: you still need work income below the limits.",
     "l": "c",
     "s": [
      [
       "Canada workers benefit: how much (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/acwb-amount.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Your tax return with your work income.",
     "l": "c",
     "s": [
      [
       "Canada workers benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-workers-benefit.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "When you file your tax return (line 45300). Advance payments are automatic; you don't need to apply for them.",
     "l": "c",
     "s": [
      [
       "Canada workers benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-workers-benefit.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Canada workers benefit (canada.ca)",
     "l": "c",
     "s": [
      [
       "Canada workers benefit (canada.ca)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-workers-benefit.html"
      ]
     ]
    }
   ],
   "notes": [
    "2026 amounts will be set for 2026 tax returns, filed in spring 2027."
   ],
   "works": [
    {
     "id": "dtc",
     "note": "Disability Tax Credit approval can add the disability supplement.",
     "need": "work income below the limits"
    },
    {
     "id": "cgeb",
     "note": "You might also get the Canada Groceries and Essentials Benefit.",
     "need": "a tax return every year"
    },
    {
     "id": "lift-credit",
     "note": "Ontario's Low-Income Workers Tax Credit can also lower the Ontario tax you owe.",
     "need": "employment income and Ontario tax owing"
    }
   ],
   "id": "cwb",
   "sources": [
    [
     "Canada workers benefit (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-workers-benefit.html"
    ],
    [
     "Canada workers benefit: who is eligible (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/acwb-eligibility.html"
    ],
    [
     "Canada workers benefit: how much (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/acwb-amount.html"
    ],
    [
     "Canada workers benefit (canada.ca)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-workers-benefit.html"
    ]
   ]
  },
  {
   "name": "Toronto Rent Bank",
   "short": "Toronto Rent Bank",
   "level": "city",
   "type": "B",
   "sit": [
    "behind",
    "now"
   ],
   "guide": "rent-help",
   "svc": "svc-rent-bank",
   "lead": "A City of Toronto grant (not a loan) for renters who are behind on rent or need help with a first and last month's rent deposit. It's for people who aren't on Ontario Works or ODSP.",
   "max": "Up to $5,000 or four months of rent owed, whichever is less; deposits up to $2,000 to $3,500",
   "period": "Arrears limit since March 1, 2024; deposit amounts current on November 29, 2026",
   "apply": "Call 416-397-RENT (7368), Monday to Friday, 9 a.m. to 4:30 p.m.",
   "verified": "2026-11-29",
   "link": [
    "Toronto Rent Bank (toronto.ca)",
    "https://www.toronto.ca/rentbank"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A City of Toronto grant for renters who are behind on rent, or who need help with a first and last month's rent deposit, so they can stay housed. The money goes to the landlord (per the City's partner agency).",
     "l": "m",
     "s": [
      [
       "Toronto Rent Bank (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/housing-support/financial-support-for-renters/toronto-rent-bank/"
      ],
      [
       "Neighbourhood Information Post (the City's Rent Bank partner)",
       "https://nipost.org/toronto-rent-bank/"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Renters who are behind on rent (or need a deposit), live in or are moving to Toronto, pay market rent for a unit covered by the Residential Tenancies Act, are within the income limits, and aren't receiving Ontario Works or ODSP.",
     "l": "c",
     "s": [
      [
       "Toronto Rent Bank eligibility (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/homeless-help/toronto-rent-bank/"
      ],
      [
       "Toronto Rent Bank flyer (City of Toronto)",
       "https://www.toronto.ca/wp-content/uploads/2021/08/8c2d-DS-21-0190TorontoRentBankflyerC3.pdf"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Household income up to $46,500 a year for 1 person, $52,000 for 2, $58,000 for 3 (higher for larger households). The Rent Bank's application site adds: rent no more than 85% of household income, no real estate, and other assets under the program's limits.",
     "l": "m",
     "s": [
      [
       "Toronto Rent Bank income limits (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/housing-support/financial-housing-support/toronto-rent-bank/"
      ],
      [
       "Toronto Rent Bank application site",
       "https://applicant.torontorentbank.ca/eligibility-criteria"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Living in Toronto or moving to Toronto. Moving out of Toronto doesn't qualify for a deposit. The official pages don't state an age.",
     "l": "m",
     "s": [
      [
       "Toronto Rent Bank eligibility (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/homeless-help/toronto-rent-bank/"
      ],
      [
       "Neighbourhood Information Post (the City's Rent Bank partner)",
       "https://nipost.org/toronto-rent-bank/"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Rent owed: up to $5,000 or four months of rent, whichever is less. If you owe more, you can still apply and an intake worker helps negotiate a repayment plan with your landlord. Deposit: up to $2,000 (bachelor), $2,500 (1-bedroom), $3,000 (2-bedroom), $3,500 (3-bedroom). The arrears limit has applied since March 1, 2024; the deposit amounts were current on November 29, 2026.",
     "l": "c",
     "s": [
      [
       "Toronto Rent Bank (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/housing-support/financial-support-for-renters/toronto-rent-bank/"
      ],
      [
       "toronto.ca/rentbank",
       "https://www.toronto.ca/rentbank"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "One-time grant. You can't have had a Rent Bank grant in the past 12 months.",
     "l": "g",
     "s": [
      [
       "Toronto Rent Bank application site",
       "https://applicant.torontorentbank.ca/eligibility-criteria"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Not applicable: it pays rent already owed.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "Not for people on Ontario Works or ODSP: they should ask their caseworker about the Housing Stabilization Fund instead. It covers rent only; for utility bills, see the Emergency Energy Fund and LEAP.",
     "l": "c",
     "s": [
      [
       "Toronto Rent Bank flyer (City of Toronto)",
       "https://www.toronto.ca/wp-content/uploads/2021/08/8c2d-DS-21-0190TorontoRentBankflyerC3.pdf"
      ],
      [
       "Toronto Rent Bank income limits (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/housing-support/financial-housing-support/toronto-rent-bank/"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "The official pages don't list them. An intake worker tells you what's needed.",
     "l": "n",
     "s": []
    },
    {
     "q": "How to apply",
     "a": "Call 416-397-RENT (7368), Monday to Friday, 9 a.m. to 4:30 p.m. Service is also offered in Arabic, Cantonese, French, Mandarin, Italian, Serbian, Spanish and Tamil (per the City's partner agency).",
     "l": "m",
     "s": [
      [
       "Toronto Rent Bank flyer (City of Toronto)",
       "https://www.toronto.ca/wp-content/uploads/2021/08/8c2d-DS-21-0190TorontoRentBankflyerC3.pdf"
      ],
      [
       "Neighbourhood Information Post (the City's Rent Bank partner)",
       "https://nipost.org/toronto-rent-bank/"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Toronto Rent Bank (toronto.ca)",
     "l": "c",
     "s": [
      [
       "Toronto Rent Bank (toronto.ca)",
       "https://www.toronto.ca/rentbank"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "hsf",
     "note": "On Ontario Works or ODSP? Use the Housing Stabilization Fund instead.",
     "need": "a request through your caseworker"
    },
    {
     "id": "eef-leap",
     "note": "Behind on hydro or gas? See the Emergency Energy Fund and LEAP.",
     "need": "a past-due bill or disconnection notice"
    },
    {
     "id": "rgi-housing",
     "note": "Looking for long-term affordable housing? Apply for RGI housing; the wait is long.",
     "need": "RGI eligibility"
    }
   ],
   "id": "rent-bank",
   "sources": [
    [
     "Toronto Rent Bank (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/housing-support/financial-support-for-renters/toronto-rent-bank/"
    ],
    [
     "Neighbourhood Information Post (the City's Rent Bank partner)",
     "https://nipost.org/toronto-rent-bank/"
    ],
    [
     "Toronto Rent Bank eligibility (City of Toronto)",
     "https://www.toronto.ca/community-people/housing-shelter/homeless-help/toronto-rent-bank/"
    ],
    [
     "Toronto Rent Bank flyer (City of Toronto)",
     "https://www.toronto.ca/wp-content/uploads/2021/08/8c2d-DS-21-0190TorontoRentBankflyerC3.pdf"
    ],
    [
     "Toronto Rent Bank income limits (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/housing-support/financial-housing-support/toronto-rent-bank/"
    ],
    [
     "Toronto Rent Bank application site",
     "https://applicant.torontorentbank.ca/eligibility-criteria"
    ],
    [
     "toronto.ca/rentbank",
     "https://www.toronto.ca/rentbank"
    ],
    [
     "Toronto Rent Bank (toronto.ca)",
     "https://www.toronto.ca/rentbank"
    ]
   ]
  },
  {
   "name": "Housing Stabilization Fund",
   "short": "Housing Stabilization Fund (HSF)",
   "level": "city",
   "type": "B",
   "sit": [
    "behind",
    "now",
    "disability",
    "children",
    "nohome"
   ],
   "lead": "Toronto's emergency housing money for people on Ontario Works or ODSP: rent or energy arrears, last month's rent, moving costs, and setting up a home. It's the option for people who can't use the Rent Bank or the Emergency Energy Fund.",
   "max": "Up to $1,600 a year (single person or couple), $2,000 (family with dependent adults), $3,000 (family with children)",
   "period": "Per calendar year, as published on the City policy page last updated April 11, 2025",
   "apply": "Through your Ontario Works caseworker (assessment) or ODSP caseworker (referral)",
   "verified": "2026-11-29",
   "link": [
    "Housing Stabilization Fund (toronto.ca)",
    "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "City of Toronto money for emergency housing needs, to prevent homelessness and help people find or keep housing.",
     "l": "c",
     "s": [
      [
       "Housing Stabilization Fund policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Toronto residents receiving Ontario Works (including Temporary Care Assistance) or ODSP income support, or migrants receiving Emergency Assistance under a humanitarian authorization. It can help people leaving a shelter or the street, and housed people who must move because of domestic violence, fire or flood, a change in family size, rent they can't afford, or eviction.",
     "l": "c",
     "s": [
      [
       "Housing Stabilization Fund policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No separate test: you must already be on Ontario Works or ODSP. Your housing costs must be affordable for you, at no more than 85% of your monthly income.",
     "l": "c",
     "s": [
      [
       "Housing Stabilization Fund policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Toronto residents.",
     "l": "c",
     "s": [
      [
       "Housing Stabilization Fund policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Yearly maximum per calendar year: $1,600 (single person or couple), $2,000 (family with dependent adults), $3,000 (family with children), plus $560 per child in temporary care. Set amounts within that: setting up a new home $800, $1,000 or $1,500; moving costs $350 (single or couple) or $425 (family); bed bug replacements of $45 to $500 per item. Amounts as published on the City policy page last updated April 11, 2025.",
     "l": "c",
     "s": [
      [
       "Housing Stabilization Fund policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "As needed, up to the yearly maximum. Bed bug replacements only once every 24 months.",
     "l": "c",
     "s": [
      [
       "Housing Stabilization Fund policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "No: it doesn't pay back costs you already paid before asking.",
     "l": "c",
     "s": [
      [
       "Housing Stabilization Fund policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "Used instead of the Toronto Rent Bank and Emergency Energy Fund, which aren't open to Ontario Works or ODSP recipients. For rent or energy arrears, future payments must go directly to the landlord or utility (\"pay direct\").",
     "l": "c",
     "s": [
      [
       "Housing Stabilization Fund policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
      ],
      [
       "Toronto Rent Bank flyer (City of Toronto)",
       "https://www.toronto.ca/wp-content/uploads/2021/08/8c2d-DS-21-0190TorontoRentBankflyerC3.pdf"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Depends on the need. Last month's rent: lease, landlord letter or Promise of Address. Rent arrears: landlord letter, N4 or other late or eviction notice. Energy arrears: the bill or disconnection notice, in your name. Setting up a home: your own written statement. Moving: tell your caseworker. Fire or flood: landlord, police or insurance letter. Bed bugs: proof of treatment, requested within 60 days.",
     "l": "c",
     "s": [
      [
       "Housing Stabilization Fund policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Ontario Works: ask your caseworker for an assessment. ODSP: ask your ODSP caseworker for a referral. There's no public phone line for the fund itself.",
     "l": "c",
     "s": [
      [
       "Housing Stabilization Fund policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Housing Stabilization Fund (toronto.ca)",
     "l": "c",
     "s": [
      [
       "Housing Stabilization Fund (toronto.ca)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
      ]
     ]
    }
   ],
   "notes": [
    "Rent and rent arrears are paid to the landlord, and energy arrears to the utility, not to you."
   ],
   "works": [
    {
     "id": "ontario-works",
     "note": "You need to be on Ontario Works or ODSP to use this fund.",
     "need": "an emergency housing need"
    },
    {
     "id": "rent-bank",
     "note": "Not on Ontario Works or ODSP? The Toronto Rent Bank is the matching program.",
     "need": "income under the Rent Bank limits"
    },
    {
     "id": "rgi-housing",
     "note": "Looking for long-term affordable housing? Apply for RGI housing; the wait is long.",
     "need": "RGI eligibility"
    }
   ],
   "id": "hsf",
   "sources": [
    [
     "Housing Stabilization Fund policy (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
    ],
    [
     "Toronto Rent Bank flyer (City of Toronto)",
     "https://www.toronto.ca/wp-content/uploads/2021/08/8c2d-DS-21-0190TorontoRentBankflyerC3.pdf"
    ],
    [
     "Housing Stabilization Fund (toronto.ca)",
     "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
    ]
   ]
  },
  {
   "name": "Emergency Energy Fund and LEAP",
   "short": "Emergency Energy Fund and LEAP",
   "level": "city",
   "levelNote": "City of Toronto (Emergency Energy Fund) and the Ontario Energy Board (LEAP)",
   "type": "B",
   "sit": [
    "behind",
    "now"
   ],
   "svc": "svc-eef",
   "guide": "electricity-help",
   "lead": "Two programs for Toronto households behind on hydro or gas bills: the City's Emergency Energy Fund, and the Ontario Energy Board's LEAP grant. The money goes straight to the utility.",
   "max": "LEAP: up to $650 for electricity ($780 if electrically heated) and up to $650 for natural gas. Emergency Energy Fund: amount not published",
   "period": "LEAP amounts current on November 29, 2026 (the Energy Board's page shows no effective date)",
   "apply": "Emergency Energy Fund: call Neighbourhood Information Post (phone number being confirmed). LEAP: through an intake agency; in Toronto, 416-924-2543",
   "verified": "2026-11-29",
   "link": [
    "LEAP (oeb.ca)",
    "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Emergency Energy Fund (City of Toronto): help with energy emergencies, such as reconnecting service, stopping a disconnection, or paying arrears for hydro, gas or oil. LEAP (Ontario Energy Board): a one-time emergency grant toward electricity or natural gas arrears.",
     "l": "c",
     "s": [
      [
       "Emergency Energy Fund (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/emergency-energy-fund-eef/"
      ],
      [
       "Low-income Energy Assistance Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Emergency Energy Fund: low-income Toronto residents who aren't on Ontario Works or ODSP. LEAP: households behind on their bill and facing possible disconnection, within the income limits.",
     "l": "c",
     "s": [
      [
       "Emergency Energy Fund (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/emergency-energy-fund-eef/"
      ],
      [
       "Low-income Energy Assistance Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Emergency Energy Fund: the official page doesn't list income or asset limits. LEAP: after-tax household income up to $38,000 (1 person), $54,000 (2), $65,000 (3 or 4), or $71,000 (5 to 7).",
     "l": "c",
     "s": [
      [
       "Emergency Energy Fund (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/emergency-energy-fund-eef/"
      ],
      [
       "Low-income Energy Assistance Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Emergency Energy Fund: Toronto residents. LEAP: Ontario electricity or gas customers.",
     "l": "c",
     "s": [
      [
       "Emergency Energy Fund (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/emergency-energy-fund-eef/"
      ],
      [
       "Low-income Energy Assistance Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "LEAP: electricity up to $650 ($780 if electrically heated); natural gas up to $650; never more than you owe. Current on November 29, 2026; the Energy Board's page shows no effective date. Emergency Energy Fund: the amount isn't published.",
     "l": "c",
     "s": [
      [
       "Low-income Energy Assistance Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
      ],
      [
       "Emergency Energy Fund (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/emergency-energy-fund-eef/"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Both are for emergencies, not ongoing help. For ongoing help with electricity bills, see OESP.",
     "l": "c",
     "s": [
      [
       "Low-income Energy Assistance Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Not applicable: both pay arrears.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "The Emergency Energy Fund isn't for Ontario Works or ODSP recipients: they ask their caseworker, who may use the Housing Stabilization Fund. People who got LEAP in the past two years, or who are on OESP, get extra protection under utility collection rules.",
     "l": "c",
     "s": [
      [
       "Emergency Energy Fund (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/emergency-energy-fund-eef/"
      ],
      [
       "Low-income Energy Assistance Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Emergency Energy Fund: not listed on the official page. LEAP: ID, current electricity and gas bills, any disconnection notice, proof of address (lease or rent receipt), proof of income and a recent bank statement.",
     "l": "c",
     "s": [
      [
       "Emergency Energy Fund (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/emergency-energy-fund-eef/"
      ],
      [
       "Low-income Energy Assistance Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Emergency Energy Fund: call Neighbourhood Information Post, Monday to Friday, 9 a.m. to 4:30 p.m. LEAP: through an intake agency, with an interview; the agency can ask your utility to pause a disconnection while it decides. In Toronto, call 416-924-2543 (as listed by the City).",
     "l": "c",
     "s": [
      [
       "Emergency Energy Fund (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/emergency-energy-fund-eef/"
      ],
      [
       "Low-income Energy Assistance Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
      ],
      [
       "Toronto Rent Bank income limits (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/housing-support/financial-housing-support/toronto-rent-bank/"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "LEAP (oeb.ca)",
     "l": "c",
     "s": [
      [
       "LEAP (oeb.ca)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
      ]
     ]
    }
   ],
   "unconfirmed": [
    "Emergency Energy Fund phone number: being confirmed. The City's Emergency Energy Fund page lists 647-727-8988; another City page lists 416-397-7368. If one doesn't work, try the other, or call 211."
   ],
   "works": [
    {
     "id": "oesp",
     "note": "For ongoing help with your electricity bill, you might also get OESP.",
     "need": "income under the OESP limits"
    },
    {
     "id": "hsf",
     "note": "On Ontario Works or ODSP? Ask your caseworker about the Housing Stabilization Fund.",
     "need": "a request through your caseworker"
    }
   ],
   "id": "eef-leap",
   "notes": [
    "Not the same as Ontario Works' Learning, Earning and Parenting (LEAP) program for young parents."
   ],
   "sources": [
    [
     "Emergency Energy Fund (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/emergency-energy-fund-eef/"
    ],
    [
     "Low-income Energy Assistance Program (Ontario Energy Board)",
     "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
    ],
    [
     "Toronto Rent Bank income limits (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/housing-support/financial-housing-support/toronto-rent-bank/"
    ],
    [
     "LEAP (oeb.ca)",
     "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
    ]
   ]
  },
  {
   "name": "Ontario Electricity Support Program",
   "short": "Ontario Electricity Support Program (OESP)",
   "level": "provincial",
   "levelNote": "Ontario Energy Board",
   "type": "B",
   "sit": [
    "senior",
    "lowpay",
    "behind"
   ],
   "guide": "electricity-help",
   "lead": "A monthly credit on the electricity bill for lower-income households, for two years at a time. Unlike LEAP, it's ongoing help, and you don't need to be behind on your bill.",
   "max": "About $35 to $75 off your bill each month",
   "period": "Current on November 29, 2026 (the Energy Board's page shows no effective date)",
   "apply": "Online at OntarioElectricitySupport.ca, by paper form, or with an intake agency; phone 1-855-831-8151",
   "verified": "2026-11-30",
   "link": [
    "OESP (oeb.ca)",
    "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A monthly credit on the electricity bill for lower-income households. People in sub-metered apartments and condos can qualify too.",
     "l": "c",
     "s": [
      [
       "Ontario Electricity Support Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Households whose combined after-tax income is under the limit for the number of people living there.",
     "l": "c",
     "s": [
      [
       "Ontario Electricity Support Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No asset test. Combined after-tax household income up to $38,000 (1 person), $54,000 (2 people), $65,000 (3 or 4 people) or $71,000 (5 to 7 people).",
     "l": "c",
     "s": [
      [
       "Ontario Electricity Support Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Ontario electricity customers.",
     "l": "c",
     "s": [
      [
       "Ontario Electricity Support Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "About $35 to $75 a month, depending on household size and income (current on November 29, 2026; the Energy Board's page shows no effective date). Higher credits for electrically heated homes, people who rely on certain medical devices, and lower-income Indigenous Ontarians.",
     "l": "c",
     "s": [
      [
       "Ontario Electricity Support Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly, for 2 years; then you reapply.",
     "l": "c",
     "s": [
      [
       "Ontario Electricity Support Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The official page doesn't say.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "You can get OESP and still apply for LEAP in an emergency. Being on OESP also gives you extra protection under utility collection rules.",
     "l": "c",
     "s": [
      [
       "Low-income Energy Assistance Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Your electricity bill; names and birthdates of everyone in the home, as registered with the CRA; SINs (or tax numbers) for everyone 18 or older; and a signed consent form so the CRA can confirm your income. If you haven't filed taxes recently, apply through an intake agency with proof of income.",
     "l": "c",
     "s": [
      [
       "Ontario Electricity Support Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Online at OntarioElectricitySupport.ca (fastest; you then mail the consent form), by paper form, or with free help from an intake agency. Phone 1-855-831-8151, 8:30 a.m. to 5 p.m. A decision takes about 4 to 6 weeks; credits show on your bill about 6 to 8 weeks after that.",
     "l": "c",
     "s": [
      [
       "Ontario Electricity Support Program (Ontario Energy Board)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "OESP (oeb.ca)",
     "l": "c",
     "s": [
      [
       "OESP (oeb.ca)",
       "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "eef-leap",
     "note": "Behind on your bill right now? LEAP is the emergency grant.",
     "need": "a past-due bill and possible disconnection"
    }
   ],
   "id": "oesp",
   "sources": [
    [
     "Ontario Electricity Support Program (Ontario Energy Board)",
     "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program"
    ],
    [
     "Low-income Energy Assistance Program (Ontario Energy Board)",
     "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program"
    ],
    [
     "OESP (oeb.ca)",
     "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program"
    ]
   ]
  },
  {
   "name": "Assistive Devices Program",
   "short": "Assistive Devices Program (ADP)",
   "level": "provincial",
   "type": "C",
   "sit": [
    "disability",
    "medical",
    "children"
   ],
   "lead": "Ontario pays most of the cost of equipment such as wheelchairs, hearing aids and visual aids for people with a long-term physical disability. Your income isn't considered.",
   "max": "Usually 75% of the approved cost; up to 100% for people on Ontario Works, ODSP or ACSD",
   "period": "Current on November 30, 2026 (the ADP page shows no effective date)",
   "apply": "Through an ADP-registered professional and vendor, before you buy",
   "verified": "2026-11-30",
   "link": [
    "Assistive Devices Program (ontario.ca)",
    "https://www.ontario.ca/page/assistive-devices-program"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Help paying for customized equipment and specialized supplies, like wheelchairs, hearing aids and ostomy supplies, for people with long-term physical disabilities.",
     "l": "c",
     "s": [
      [
       "Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/assistive-devices-program"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "An Ontario resident with a valid Ontario health card and a physical disability that needs the equipment for 6 months or longer, who meets the medical criteria for that device. Not for items already covered by WSIB, or by Veterans Affairs Canada for Group \"A\" veterans.",
     "l": "c",
     "s": [
      [
       "Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/assistive-devices-program"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "None. The program says: \"We do not consider your income.\"",
     "l": "c",
     "s": [
      [
       "Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/assistive-devices-program"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Ontario residents of any age with a health card. Some devices, such as hearing aids, have separate steps for people 18 and under.",
     "l": "c",
     "s": [
      [
       "Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/assistive-devices-program"
      ],
      [
       "Hearing devices: Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/hearing-devices"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Usually 75% of the approved price; you pay 25%. Some devices have a set maximum instead, for example hearing aids: 75% up to $500 per side. People receiving Ontario Works, ODSP or Assistance for Children with Severe Disabilities can get up to 100%.",
     "l": "c",
     "s": [
      [
       "Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/assistive-devices-program"
      ],
      [
       "Hearing devices: Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/hearing-devices"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Per device. You can ask for a replacement if your needs change, it no longer fits, or it's worn out and can't be repaired at a reasonable cost. Lost or misused devices aren't replaced. Supply grants can be paid once or more a year. The pages don't set a fixed replacement schedule.",
     "l": "c",
     "s": [
      [
       "Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/assistive-devices-program"
      ],
      [
       "Mobility aids: Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/mobility-aids"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "No. If you buy before the steps are done, the program pays nothing.",
     "l": "c",
     "s": [
      [
       "Mobility aids: Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/mobility-aids"
      ],
      [
       "Hearing devices: Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/hearing-devices"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "Ontario Works, ODSP and ACSD raise coverage to up to 100%. ADP can't pay for an item WSIB or Veterans Affairs already covers. Covered categories: artificial eyes and facial prosthetics, communication aids, orthotic braces and compression garments, diabetes equipment, enteral feeding and ostomy supplies, hearing devices, home oxygen, mobility aids, breast and limb prostheses, respiratory equipment, ventilators, visual aids. Not covered (examples): repairs, batteries, stair lifts, bath aids, hospital beds, ramps and renovations, incontinence supplies.",
     "l": "c",
     "s": [
      [
       "Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/assistive-devices-program"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Your health card and the device's application form, completed with an ADP-registered professional, such as an occupational therapist or physiotherapist for mobility aids, or an audiologist for hearing aids.",
     "l": "c",
     "s": [
      [
       "Mobility aids: Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/mobility-aids"
      ],
      [
       "Hearing devices: Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/hearing-devices"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Get assessed by an ADP-registered professional, fill in the form with them, choose an ADP-registered vendor, and the vendor sends it in. Do this before buying. ADP aims to decide within 8 weeks; you can appeal a refusal. Email adp@ontario.ca for a list of registered professionals. Phone (from ADP application forms): 416-327-8804 or 1-800-268-6021, TTY 1-800-387-5559.",
     "l": "c",
     "s": [
      [
       "Mobility aids: Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/mobility-aids"
      ],
      [
       "ADP mobility devices application information sheet, January 2025 (Ministry of Health)",
       "https://forms.mgcs.gov.on.ca/dataset/b1b9ec8c-bd67-4eb6-b510-08f54874c22f/resource/4e58f249-97f6-4908-bf25-c5e2bb9c5aba/download/2196-67e_info.pdf"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Assistive Devices Program (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Assistive Devices Program (ontario.ca)",
       "https://www.ontario.ca/page/assistive-devices-program"
      ]
     ]
    }
   ],
   "notes": [
    "ADP's main page lists email (adp@ontario.ca), fax and mail but no phone number. The phone numbers above are printed on the Ministry of Health's own ADP application forms (January 2025)."
   ],
   "noteSrc": [
    [
     "ADP mobility devices application information sheet, January 2025 (Ministry of Health)",
     "https://forms.mgcs.gov.on.ca/dataset/b1b9ec8c-bd67-4eb6-b510-08f54874c22f/resource/4e58f249-97f6-4908-bf25-c5e2bb9c5aba/download/2196-67e_info.pdf"
    ]
   ],
   "works": [
    {
     "id": "hvmp",
     "note": "For ramps, lifts and home or vehicle changes ADP doesn't cover, look at the Home and Vehicle Modification Program.",
     "need": "ADP and other funding used first, and the program's income limits"
    },
    {
     "id": "odsp",
     "note": "On ODSP? ADP can cover up to 100%, and ODSP may help with costs ADP doesn't.",
     "need": "approval from your ODSP office before buying"
    },
    {
     "id": "eye-care",
     "note": "Eye exams and glasses: what's covered by age and program.",
     "need": ""
    }
   ],
   "id": "adp",
   "sources": [
    [
     "Assistive Devices Program (Ontario)",
     "https://www.ontario.ca/page/assistive-devices-program"
    ],
    [
     "Hearing devices: Assistive Devices Program (Ontario)",
     "https://www.ontario.ca/page/hearing-devices"
    ],
    [
     "Mobility aids: Assistive Devices Program (Ontario)",
     "https://www.ontario.ca/page/mobility-aids"
    ],
    [
     "ADP mobility devices application information sheet, January 2025 (Ministry of Health)",
     "https://forms.mgcs.gov.on.ca/dataset/b1b9ec8c-bd67-4eb6-b510-08f54874c22f/resource/4e58f249-97f6-4908-bf25-c5e2bb9c5aba/download/2196-67e_info.pdf"
    ],
    [
     "Assistive Devices Program (ontario.ca)",
     "https://www.ontario.ca/page/assistive-devices-program"
    ]
   ]
  },
  {
   "name": "Home and Vehicle Modification Program",
   "short": "Home and Vehicle Modification Program (HVMP)",
   "level": "provincial",
   "levelNote": "Government of Ontario, run by Disability Can (formerly March of Dimes Canada)",
   "type": "C",
   "sit": [
    "disability",
    "medical",
    "senior"
   ],
   "lead": "Ontario-funded grants for ramps, lifts, accessible bathrooms and vehicle changes, so people with mobility disabilities can stay safely at home and in their communities.",
   "max": "Up to $15,000 for your home (lifetime) and up to $15,000 for a vehicle (every 10 years)",
   "period": "Current on November 30, 2026 (no effective date shown)",
   "apply": "Send an application package to Disability Can: 1-877-369-4867 or hvmp@marchofdimes.ca",
   "verified": "2026-11-30",
   "link": [
    "Disability Can: Home and Vehicle Modification Program",
    "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Funding for basic home or vehicle modifications for children and adults, including seniors, whose disability limits their mobility. Ontario pays for it; Disability Can (formerly March of Dimes Canada) runs it.",
     "l": "c",
     "s": [
      [
       "Home and Vehicle Modification Program (Ontario)",
       "https://www.ontario.ca/page/home-and-vehicle-modification-program"
      ],
      [
       "Ontario Home and Vehicle Modification Program (Disability Can, the program's operator)",
       "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "A permanent Ontario resident in financial need, with a permanent, ongoing or recurring disability that limits mobility and makes daily activities, or getting to medical care, difficult. You must use any other public or private funding first.",
     "l": "c",
     "s": [
      [
       "Home and Vehicle Modification Program (Ontario)",
       "https://www.ontario.ca/page/home-and-vehicle-modification-program"
      ],
      [
       "Ontario Home and Vehicle Modification Program (Disability Can, the program's operator)",
       "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "There are household income limits, and households above certain incomes may need to pay part of the cost. Disability Can confirms your share; Between doesn't publish the contribution table because the method isn't clear on the program's page. No asset test is stated.",
     "l": "u",
     "s": [
      [
       "Home and Vehicle Modification Program (Ontario)",
       "https://www.ontario.ca/page/home-and-vehicle-modification-program"
      ],
      [
       "Ontario Home and Vehicle Modification Program (Disability Can, the program's operator)",
       "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Any age; permanent Ontario resident.",
     "l": "c",
     "s": [
      [
       "Home and Vehicle Modification Program (Ontario)",
       "https://www.ontario.ca/page/home-and-vehicle-modification-program"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Home: up to $15,000 in your lifetime for modifications, adaptations and devices. Vehicle: up to $15,000 every 10 years. Funding isn't guaranteed; it depends on eligibility, assessed need and available money.",
     "l": "c",
     "s": [
      [
       "Ontario Home and Vehicle Modification Program (Disability Can, the program's operator)",
       "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "One-time for the home (lifetime maximum); once every 10 years for a vehicle.",
     "l": "c",
     "s": [
      [
       "Ontario Home and Vehicle Modification Program (Disability Can, the program's operator)",
       "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "No. Work started before approval isn't paid for.",
     "l": "c",
     "s": [
      [
       "Ontario Home and Vehicle Modification Program (Disability Can, the program's operator)",
       "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "A last resort: other funding, such as the Assistive Devices Program or insurance, must be used first. Covers basic, essential changes like ramps, lifts and stairlifts, wider doors, bathroom and kitchen changes, roll-in showers, vehicle hand controls, lifts and seating, plus assessment, installation and training costs.",
     "l": "c",
     "s": [
      [
       "Home and Vehicle Modification Program (Ontario)",
       "https://www.ontario.ca/page/home-and-vehicle-modification-program"
      ],
      [
       "Ontario Home and Vehicle Modification Program (Disability Can, the program's operator)",
       "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Application form; latest Notice of Assessment; an occupational therapist's assessment or a Verification of Disability form; detailed quotes; property tax bill or landlord approval if needed; photos or drawings for some projects. For vehicles also: licence, ownership, insurance, photos and a safety certificate.",
     "l": "c",
     "s": [
      [
       "Ontario Home and Vehicle Modification Program (Disability Can, the program's operator)",
       "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Fill in the application (regular or large print), gather documents and quotes, and send the package to Disability Can. Phone 1-877-369-4867 or email hvmp@marchofdimes.ca, Monday to Friday, 9 a.m. to 4:30 p.m.",
     "l": "c",
     "s": [
      [
       "Ontario Home and Vehicle Modification Program (Disability Can, the program's operator)",
       "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Disability Can: Home and Vehicle Modification Program",
     "l": "c",
     "s": [
      [
       "Disability Can: Home and Vehicle Modification Program",
       "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "adp",
     "note": "Use the Assistive Devices Program first for equipment it covers.",
     "need": "ADP's medical criteria and an ADP-registered professional"
    },
    {
     "id": "medical-tax-credits",
     "note": "Accessibility renovations may also count for the Home Accessibility Tax Credit.",
     "need": "age 65+ or Disability Tax Credit approval, and a tax return"
    }
   ],
   "id": "hvmp",
   "sources": [
    [
     "Home and Vehicle Modification Program (Ontario)",
     "https://www.ontario.ca/page/home-and-vehicle-modification-program"
    ],
    [
     "Ontario Home and Vehicle Modification Program (Disability Can, the program's operator)",
     "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
    ],
    [
     "Disability Can: Home and Vehicle Modification Program",
     "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program"
    ]
   ]
  },
  {
   "name": "Registered Disability Savings Plan",
   "short": "Registered Disability Savings Plan (RDSP)",
   "level": "federal",
   "type": "C",
   "sit": [
    "disability",
    "children"
   ],
   "lead": "A long-term savings plan for people approved for the Disability Tax Credit. The government adds up to $3,500 a year in grants and, for lower-income families, up to $1,000 a year in bonds without any contribution.",
   "max": "Grant up to $3,500 a year and bond up to $1,000 a year (lifetime: $70,000 grant, $20,000 bond)",
   "period": "2026 amounts (based on 2024 family income)",
   "apply": "Open a plan at a participating bank or credit union and apply for the grant and bond there",
   "verified": "2026-11-30",
   "link": [
    "RDSP (canada.ca)",
    "https://www.canada.ca/en/employment-social-development/programs/disability/savings.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A savings plan to help a person approved for the Disability Tax Credit save for long-term financial security. The government can add grants and bonds.",
     "l": "c",
     "s": [
      [
       "Registered disability savings plan (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html"
      ],
      [
       "Registered Disability Savings Plan (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/programs/disability/savings.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "The person the plan is for must be approved for the Disability Tax Credit, have a SIN, be a resident of Canada, and open the plan by December 31 of the year they turn 59.",
     "l": "c",
     "s": [
      [
       "Who can open a plan and apply for grants and bonds (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/programs/disability/savings/rdsp.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No limit to open a plan. Grants and bonds depend on family income from the tax return two years earlier (2024 income for 2026): parents' income for a child, and from age 19 the person's own and their spouse's.",
     "l": "c",
     "s": [
      [
       "How much you could get in grants and bonds (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/programs/disability/savings/how-much.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Open by the end of the year you turn 59. Grants and bonds are paid only until December 31 of the year you turn 49. You must be a Canadian resident when the plan is opened and when each contribution is made.",
     "l": "c",
     "s": [
      [
       "Who can open a plan and apply for grants and bonds (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/programs/disability/savings/rdsp.html"
      ],
      [
       "RDSP eligibility and contributions (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/eligibility-contributions.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "2026 grant: if family income is $117,045 or less, $3 for each $1 on the first $500 saved and $2 for each $1 on the next $1,000, so up to $3,500 for $1,500 saved; above $117,045, $1 for each $1 up to $1,000. Bond, no contribution needed: $1,000 a year if family income is $38,237 or less, reduced up to $58,523, none above. Lifetime limits: $70,000 grant, $20,000 bond, $200,000 contributions.",
     "l": "c",
     "s": [
      [
       "How much you could get in grants and bonds (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/programs/disability/savings/how-much.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Grants and bonds can be paid each year while you qualify. Taking money out within 10 years of the last grant or bond can mean paying some back.",
     "l": "c",
     "s": [
      [
       "Registered Disability Savings Plan (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/programs/disability/savings.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Yes, a \"carry-forward\" for up to 10 past years of Disability Tax Credit approval: up to $11,000 in bonds when the plan opens (no contribution needed) and up to $10,500 in grants in a year (contributions needed).",
     "l": "c",
     "s": [
      [
       "How much you could get in grants and bonds (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/programs/disability/savings/how-much.html"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "The federal page says money in the plan doesn't affect eligibility for provincial or territorial benefits, such as Ontario Works and ODSP. Federal benefits aren't covered on that page. The grant, bond and growth are taxable when withdrawn; your own contributions aren't.",
     "l": "c",
     "s": [
      [
       "Who can open a plan and apply for grants and bonds (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/programs/disability/savings/rdsp.html"
      ],
      [
       "Registered disability savings plan (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "SINs for the person and the plan holder, and Disability Tax Credit approval. For grants and bonds, tax returns filed for at least the two previous years.",
     "l": "c",
     "s": [
      [
       "Who can open a plan and apply for grants and bonds (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/programs/disability/savings/rdsp.html"
      ],
      [
       "How much you could get in grants and bonds (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/programs/disability/savings/how-much.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Get Disability Tax Credit approval, then open a plan at a participating bank or credit union and apply for the grant and bond there. Adults who can sign a contract open their own plan; for a child, a parent or legal representative does. Questions: 1-800-622-6232.",
     "l": "c",
     "s": [
      [
       "Who can open a plan and apply for grants and bonds (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/programs/disability/savings/rdsp.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "RDSP (canada.ca)",
     "l": "c",
     "s": [
      [
       "RDSP (canada.ca)",
       "https://www.canada.ca/en/employment-social-development/programs/disability/savings.html"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "dtc",
     "note": "You need Disability Tax Credit approval first.",
     "need": "a medical practitioner to complete Form T2201"
    }
   ],
   "id": "rdsp",
   "sources": [
    [
     "Registered disability savings plan (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html"
    ],
    [
     "Registered Disability Savings Plan (Canada.ca)",
     "https://www.canada.ca/en/employment-social-development/programs/disability/savings.html"
    ],
    [
     "Who can open a plan and apply for grants and bonds (Canada.ca)",
     "https://www.canada.ca/en/employment-social-development/programs/disability/savings/rdsp.html"
    ],
    [
     "How much you could get in grants and bonds (Canada.ca)",
     "https://www.canada.ca/en/employment-social-development/programs/disability/savings/how-much.html"
    ],
    [
     "RDSP eligibility and contributions (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/eligibility-contributions.html"
    ],
    [
     "RDSP (canada.ca)",
     "https://www.canada.ca/en/employment-social-development/programs/disability/savings.html"
    ]
   ]
  },
  {
   "name": "Assistance for Children with Severe Disabilities",
   "short": "Assistance for Children with Severe Disabilities (ACSD)",
   "level": "provincial",
   "type": "C",
   "sit": [
    "children",
    "disability",
    "caregiver"
   ],
   "lead": "Monthly help for parents with the extra costs of raising a child under 18 with a severe disability, plus health coverage for the child such as full Assistive Devices Program coverage, dental and vision care.",
   "max": "$25 to $678 a month",
   "period": "Maximum from July 1, 2026 (adjusted each July)",
   "apply": "Online, or a paper form to your Ministry of Children, Community and Social Services regional office",
   "verified": "2026-11-30",
   "link": [
    "ACSD (ontario.ca)",
    "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Monthly help for parents and guardians with some of the extra costs of caring for a child with a severe disability.",
     "l": "c",
     "s": [
      [
       "Assistance for Children with Severe Disabilities (Ontario)",
       "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "A parent or guardian of a child under 18 who lives at home and has a severe disability, with household income of $77,640 or less, plus other criteria.",
     "l": "c",
     "s": [
      [
       "Assistance for Children with Severe Disabilities (Ontario)",
       "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Household income of $77,640 or less. The amount depends on income, family size, how severe the disability is and extra disability costs; the page doesn't explain the calculation. No asset limit is mentioned.",
     "l": "c",
     "s": [
      [
       "Assistance for Children with Severe Disabilities (Ontario)",
       "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Child under 18, living at home in Ontario.",
     "l": "c",
     "s": [
      [
       "Assistance for Children with Severe Disabilities (Ontario)",
       "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "$25 to $678 a month. The maximum rose 1.9% on July 1, 2026 and is adjusted for inflation each July. The child can also get: the Assistive Devices Program assessment and your 25% share, batteries and repairs for mobility devices, prescription drugs (OHIP+), dental care (Healthy Smiles Ontario), hearing aids and vision care including glasses.",
     "l": "c",
     "s": [
      [
       "Assistance for Children with Severe Disabilities (Ontario)",
       "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly. It helps with travel to medical and disability-related appointments, special shoes and clothing, and parental relief such as respite.",
     "l": "c",
     "s": [
      [
       "Assistance for Children with Severe Disabilities (Ontario)",
       "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The official page doesn't say.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "The Canada Disability Benefit isn't counted as income for ACSD. Whether the Canada Child Benefit or the Child Disability Benefit affects ACSD isn't stated on the page.",
     "l": "n",
     "s": [
      [
       "Assistance for Children with Severe Disabilities (Ontario)",
       "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "The official page doesn't list them.",
     "l": "n",
     "s": []
    },
    {
     "q": "How to apply",
     "a": "Apply online (save and finish within 90 days) or send a paper form to your regional office; one application per child. A community agency, health professional, social worker, family member or friend can help. To disagree with a decision, ask for an internal review within 30 days, then appeal to the Social Benefits Tribunal. For questions, contact your regional office (see link below).",
     "l": "c",
     "s": [
      [
       "Assistance for Children with Severe Disabilities (Ontario)",
       "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
      ],
      [
       "Regional offices, Ministry of Children, Community and Social Services (Ontario)",
       "https://www.ontario.ca/page/regional-offices-ministry-children-community-and-social-services"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "ACSD (ontario.ca)",
     "l": "c",
     "s": [
      [
       "ACSD (ontario.ca)",
       "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "child-disability",
     "note": "You might also get the Child Disability Benefit with the Canada Child Benefit.",
     "need": "Disability Tax Credit approval for the child"
    },
    {
     "id": "ssah",
     "note": "You might also get Special Services at Home for respite and activities.",
     "need": "a separate application"
    },
    {
     "id": "adp",
     "note": "ACSD raises Assistive Devices Program coverage to up to 100%.",
     "need": "the device's medical criteria"
    }
   ],
   "id": "acsd",
   "sources": [
    [
     "Assistance for Children with Severe Disabilities (Ontario)",
     "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
    ],
    [
     "Regional offices, Ministry of Children, Community and Social Services (Ontario)",
     "https://www.ontario.ca/page/regional-offices-ministry-children-community-and-social-services"
    ],
    [
     "ACSD (ontario.ca)",
     "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
    ]
   ]
  },
  {
   "name": "Child Disability Benefit",
   "short": "Child Disability Benefit",
   "level": "federal",
   "type": "C",
   "sit": [
    "children",
    "disability"
   ],
   "svc": "svc-ccb",
   "lead": "A tax-free extra payment for each child under 18 approved for the Disability Tax Credit, added automatically to the Canada Child Benefit.",
   "max": "Up to $290 a month ($3,480 a year) per eligible child",
   "period": "July 2026 to June 2027",
   "apply": "No separate application: paid automatically once the child is approved for the Disability Tax Credit",
   "verified": "2026-11-30",
   "link": [
    "Child disability benefit (canada.ca)",
    "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A tax-free monthly payment for families caring for a child under 18 with a severe and prolonged impairment in physical or mental functions.",
     "l": "c",
     "s": [
      [
       "Child disability benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "You're eligible for the Canada Child Benefit, and the child is approved for the Disability Tax Credit.",
     "l": "c",
     "s": [
      [
       "Child disability benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No asset test. Reduced when adjusted family net income is over $82,847: by 3.2% of the income above that line for one eligible child, 5.7% for two or more.",
     "l": "c",
     "s": [
      [
       "Child disability benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Child under 18; the Canada Child Benefit residency rules apply.",
     "l": "c",
     "s": [
      [
       "Child disability benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ],
      [
       "Canada child benefit: before you apply (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-before-you-apply.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Up to $3,480 a year ($290 a month) for each eligible child, July 2026 to June 2027.",
     "l": "c",
     "s": [
      [
       "Child disability benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly. Not tied to set expenses; the family decides how to use it.",
     "l": "c",
     "s": [
      [
       "Child disability benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Yes. The CRA automatically calculates the current and two previous benefit years; earlier years need a written request to your tax centre.",
     "l": "c",
     "s": [
      [
       "Child disability benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "Requires the Canada Child Benefit. ODSP doesn't count federal child benefits as income. The CRA page doesn't address other programs, and the ACSD page doesn't say whether ACSD counts it as income.",
     "l": "n",
     "s": [
      [
       "Child disability benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ],
      [
       "ODSP directive 5.14: benefits for families with children",
       "https://ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/514-treatment-federal"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Disability Tax Credit approval for the child (Form T2201) and Canada Child Benefit registration.",
     "l": "c",
     "s": [
      [
       "Child disability benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "If you already get the Canada Child Benefit for a child approved for the Disability Tax Credit, it's paid automatically.",
     "l": "c",
     "s": [
      [
       "Child disability benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Child disability benefit (canada.ca)",
     "l": "c",
     "s": [
      [
       "Child disability benefit (canada.ca)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
      ]
     ]
    }
   ],
   "notes": [
    "Not the same as the Canada Disability Benefit. Child Disability Benefit: for children under 18, paid automatically with the Canada Child Benefit. Canada Disability Benefit: for adults 18 to 64, applied for separately."
   ],
   "works": [
    {
     "id": "dtc",
     "note": "The child needs Disability Tax Credit approval first.",
     "need": "a medical practitioner to complete Form T2201"
    },
    {
     "id": "ccb-ocb",
     "note": "It's paid together with the Canada Child Benefit.",
     "need": "a tax return filed every year"
    },
    {
     "id": "acsd",
     "note": "You might also get Assistance for Children with Severe Disabilities.",
     "need": "household income of $77,640 or less"
    }
   ],
   "id": "child-disability",
   "sources": [
    [
     "Child disability benefit (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
    ],
    [
     "Canada child benefit: before you apply (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-before-you-apply.html"
    ],
    [
     "ODSP directive 5.14: benefits for families with children",
     "https://ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/514-treatment-federal"
    ],
    [
     "Child disability benefit (canada.ca)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html"
    ]
   ]
  },
  {
   "name": "Getting to Medical Appointments",
   "short": "Getting to Medical Appointments",
   "level": "provincial",
   "levelNote": "ODSP and Ontario Works (Ontario), and TTC Wheel-Trans (City of Toronto)",
   "type": "C",
   "sit": [
    "disability",
    "medical"
   ],
   "lead": "Three kinds of help in Toronto: ODSP and Ontario Works pay medical travel costs of about $15 or more a month, and TTC Wheel-Trans gives door-to-door accessible rides at the regular TTC fare.",
   "max": "ODSP and Ontario Works: your medical travel costs of about $15 or more a month. Wheel-Trans: a regular TTC fare, and a support person can ride free",
   "period": "Current on November 30, 2026",
   "apply": "ODSP or Ontario Works: ask your caseworker before you travel. Wheel-Trans: TTC application, 416-393-4111",
   "verified": "2026-11-30",
   "link": [
    "TTC Wheel-Trans (ttc.ca)",
    "https://www.ttc.ca/WheelTrans"
   ],
   "sections": [
    {
     "h": "On ODSP: medical transportation",
     "q": [
      {
       "q": "Who qualifies?",
       "a": "ODSP recipients and their families who spend $15 or more a month getting to appointments with an approved health care professional, such as a doctor, dentist or nurse. Mental health therapy, counselling and drug or alcohol recovery groups may also count.",
       "l": "c",
       "s": [
        [
         "ODSP health and disability benefits (Ontario)",
         "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
        ],
        [
         "ODSP directive 9.12: mandatory special necessities",
         "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/912-mandatory-special"
        ]
       ]
      },
      {
       "q": "How much?",
       "a": "Your travel costs, at the most economical option, when they're $15 or more in the month and nobody else repays them.",
       "l": "c",
       "s": [
        [
         "ODSP directive 9.12: mandatory special necessities",
         "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/912-mandatory-special"
        ]
       ]
      },
      {
       "q": "Back pay?",
       "a": "Talk to your ODSP worker before spending money. In an emergency, keep your receipts and show them to your worker.",
       "l": "c",
       "s": [
        [
         "ODSP health and disability benefits (Ontario)",
         "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
        ]
       ]
      },
      {
       "q": "How to apply",
       "a": "Ask your ODSP caseworker for the Mandatory Special Necessities request form; a health professional confirms the need.",
       "l": "c",
       "s": [
        [
         "ODSP health and disability benefits (Ontario)",
         "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
        ]
       ]
      },
      {
       "q": "After you leave ODSP",
       "a": "People who leave ODSP because of other income and have high health costs may keep medical travel and other health coverage through the Extended Health Benefit.",
       "l": "c",
       "s": [
        [
         "ODSP health and disability benefits (Ontario)",
         "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
        ]
       ]
      }
     ]
    },
    {
     "h": "On Ontario Works: travel for medical purposes",
     "q": [
      {
       "q": "Who qualifies?",
       "a": "Ontario Works recipients and their families, when medical travel costs are more than $15 in a month and a health provider confirms the need. In Toronto this includes treatment from regulated health professionals and drug and alcohol recovery programs.",
       "l": "c",
       "s": [
        [
         "Ontario Works directive 7.2: health benefits",
         "https://ontario.ca/document/ontario-works-policy-directives/72-health-benefits"
        ],
        [
         "Ontario Works medical transportation policy (City of Toronto)",
         "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/medical-transportation"
        ]
       ]
      },
      {
       "q": "How much?",
       "a": "Actual costs. A personal car is paid at 40 cents per km (outside Northern Ontario). For ongoing appointments, a monthly amount equal to a transit pass can be issued. Nothing extra is paid if another source already covers the travel.",
       "l": "c",
       "s": [
        [
         "Ontario Works directive 7.2: health benefits",
         "https://ontario.ca/document/ontario-works-policy-directives/72-health-benefits"
        ],
        [
         "Ontario Works medical transportation policy (City of Toronto)",
         "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/medical-transportation"
        ]
       ]
      },
      {
       "q": "The $15 rule",
       "a": "Ontario's rule says costs that \"exceed $15\"; Toronto's policy page (updated April 1, 2019) says \"$15 or more\". Your caseworker confirms which applies.",
       "l": "u",
       "s": [
        [
         "Ontario Works directive 7.2: health benefits",
         "https://ontario.ca/document/ontario-works-policy-directives/72-health-benefits"
        ],
        [
         "Ontario Works medical transportation policy (City of Toronto)",
         "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/medical-transportation"
        ]
       ]
      },
      {
       "q": "How to apply",
       "a": "Ask your Ontario Works caseworker.",
       "l": "c",
       "s": [
        [
         "Ontario Works directive 7.2: health benefits",
         "https://ontario.ca/document/ontario-works-policy-directives/72-health-benefits"
        ]
       ]
      }
     ]
    },
    {
     "h": "TTC Wheel-Trans and the Support Person Assistance Card",
     "q": [
      {
       "q": "What is it?",
       "a": "The TTC's door-to-door accessible transit for people with disabilities, anywhere in Toronto, using accessible buses and contracted taxis.",
       "l": "c",
       "s": [
        [
         "Wheel-Trans general information (TTC)",
         "https://www.ttc.ca/wheel-trans/general-information"
        ]
       ]
      },
      {
       "q": "Who qualifies?",
       "a": "People whose disability (physical, sensory, cognitive or mental health, permanent or temporary) stops them using regular transit for all or part of a trip. It isn't based on disability type, income or age. Three categories: unconditional, conditional (for example in bad weather or to places that aren't accessible) and temporary.",
       "l": "c",
       "s": [
        [
         "Wheel-Trans eligibility categories (TTC)",
         "https://www.ttc.ca/en/wheel-trans/eligibility-categories"
        ],
        [
         "Wheel-Trans eligibility application (TTC)",
         "https://www.ttc.ca/wheel-trans/WT-Application"
        ]
       ]
      },
      {
       "q": "How much?",
       "a": "A regular TTC fare for each trip. With a Support Person Assistance Card, one support person rides free on the TTC and Wheel-Trans; the card belongs to the person with the disability.",
       "l": "c",
       "s": [
        [
         "Wheel-Trans fare payment policy (TTC)",
         "https://www.ttc.ca/wheel-trans/wheel-trans-policies/fare-payment-policy"
        ],
        [
         "Wheel-Trans eligibility application (TTC)",
         "https://www.ttc.ca/wheel-trans/WT-Application"
        ]
       ]
      },
      {
       "q": "How to apply",
       "a": "Get the form at ttc.ca/wheel-trans, by calling 416-393-4111 or by emailing WTCS@ttc.ca. Send it by email (WTEligibility@ttc.ca), fax (416-338-0126) or mail. You may be asked to attend an in-person assessment. Apply for the Support Person Assistance Card in the optional section of the same form.",
       "l": "c",
       "s": [
        [
         "Wheel-Trans eligibility application (TTC)",
         "https://www.ttc.ca/wheel-trans/WT-Application"
        ]
       ]
      },
      {
       "q": "How long does a decision take?",
       "a": "The TTC's pages don't say.",
       "l": "n",
       "s": []
      },
      {
       "q": "Do ODSP or Ontario Works pay Wheel-Trans fares?",
       "a": "Not stated. Ask your caseworker whether Wheel-Trans fares count as medical travel.",
       "l": "n",
       "s": []
      },
      {
       "q": "Official link",
       "a": "TTC Wheel-Trans (ttc.ca)",
       "l": "c",
       "s": [
        [
         "TTC Wheel-Trans (ttc.ca)",
         "https://www.ttc.ca/WheelTrans"
        ]
       ]
      }
     ]
    }
   ],
   "related": [
    {
     "label": "Pay less for the TTC (Fair Pass)",
     "href": "#/guide/fair-pass",
     "note": "Low-income Toronto residents can get a discount on TTC and Wheel-Trans fares."
    }
   ],
   "works": [
    {
     "id": "acsd",
     "note": "Families of children with severe disabilities can get help with travel to appointments through ACSD.",
     "need": "household income of $77,640 or less"
    },
    {
     "id": "parking-permit",
     "note": "If you drive, you might also get an Accessible Parking Permit.",
     "need": "a health practitioner's certification"
    }
   ],
   "id": "medical-travel",
   "q": [
    {
     "q": "Who qualifies?",
     "a": "ODSP recipients and their families who spend $15 or more a month getting to appointments with an approved health care professional, such as a doctor, dentist or nurse. Mental health therapy, counselling and drug or alcohol recovery groups may also count.",
     "l": "c",
     "s": [
      [
       "ODSP health and disability benefits (Ontario)",
       "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
      ],
      [
       "ODSP directive 9.12: mandatory special necessities",
       "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/912-mandatory-special"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Your travel costs, at the most economical option, when they're $15 or more in the month and nobody else repays them.",
     "l": "c",
     "s": [
      [
       "ODSP directive 9.12: mandatory special necessities",
       "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/912-mandatory-special"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Talk to your ODSP worker before spending money. In an emergency, keep your receipts and show them to your worker.",
     "l": "c",
     "s": [
      [
       "ODSP health and disability benefits (Ontario)",
       "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Ask your ODSP caseworker for the Mandatory Special Necessities request form; a health professional confirms the need.",
     "l": "c",
     "s": [
      [
       "ODSP health and disability benefits (Ontario)",
       "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
      ]
     ]
    },
    {
     "q": "After you leave ODSP",
     "a": "People who leave ODSP because of other income and have high health costs may keep medical travel and other health coverage through the Extended Health Benefit.",
     "l": "c",
     "s": [
      [
       "ODSP health and disability benefits (Ontario)",
       "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Ontario Works recipients and their families, when medical travel costs are more than $15 in a month and a health provider confirms the need. In Toronto this includes treatment from regulated health professionals and drug and alcohol recovery programs.",
     "l": "c",
     "s": [
      [
       "Ontario Works directive 7.2: health benefits",
       "https://ontario.ca/document/ontario-works-policy-directives/72-health-benefits"
      ],
      [
       "Ontario Works medical transportation policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/medical-transportation"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Actual costs. A personal car is paid at 40 cents per km (outside Northern Ontario). For ongoing appointments, a monthly amount equal to a transit pass can be issued. Nothing extra is paid if another source already covers the travel.",
     "l": "c",
     "s": [
      [
       "Ontario Works directive 7.2: health benefits",
       "https://ontario.ca/document/ontario-works-policy-directives/72-health-benefits"
      ],
      [
       "Ontario Works medical transportation policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/medical-transportation"
      ]
     ]
    },
    {
     "q": "The $15 rule",
     "a": "Ontario's rule says costs that \"exceed $15\"; Toronto's policy page (updated April 1, 2019) says \"$15 or more\". Your caseworker confirms which applies.",
     "l": "u",
     "s": [
      [
       "Ontario Works directive 7.2: health benefits",
       "https://ontario.ca/document/ontario-works-policy-directives/72-health-benefits"
      ],
      [
       "Ontario Works medical transportation policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/medical-transportation"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Ask your Ontario Works caseworker.",
     "l": "c",
     "s": [
      [
       "Ontario Works directive 7.2: health benefits",
       "https://ontario.ca/document/ontario-works-policy-directives/72-health-benefits"
      ]
     ]
    },
    {
     "q": "What is it?",
     "a": "The TTC's door-to-door accessible transit for people with disabilities, anywhere in Toronto, using accessible buses and contracted taxis.",
     "l": "c",
     "s": [
      [
       "Wheel-Trans general information (TTC)",
       "https://www.ttc.ca/wheel-trans/general-information"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "People whose disability (physical, sensory, cognitive or mental health, permanent or temporary) stops them using regular transit for all or part of a trip. It isn't based on disability type, income or age. Three categories: unconditional, conditional (for example in bad weather or to places that aren't accessible) and temporary.",
     "l": "c",
     "s": [
      [
       "Wheel-Trans eligibility categories (TTC)",
       "https://www.ttc.ca/en/wheel-trans/eligibility-categories"
      ],
      [
       "Wheel-Trans eligibility application (TTC)",
       "https://www.ttc.ca/wheel-trans/WT-Application"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "A regular TTC fare for each trip. With a Support Person Assistance Card, one support person rides free on the TTC and Wheel-Trans; the card belongs to the person with the disability.",
     "l": "c",
     "s": [
      [
       "Wheel-Trans fare payment policy (TTC)",
       "https://www.ttc.ca/wheel-trans/wheel-trans-policies/fare-payment-policy"
      ],
      [
       "Wheel-Trans eligibility application (TTC)",
       "https://www.ttc.ca/wheel-trans/WT-Application"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Get the form at ttc.ca/wheel-trans, by calling 416-393-4111 or by emailing WTCS@ttc.ca. Send it by email (WTEligibility@ttc.ca), fax (416-338-0126) or mail. You may be asked to attend an in-person assessment. Apply for the Support Person Assistance Card in the optional section of the same form.",
     "l": "c",
     "s": [
      [
       "Wheel-Trans eligibility application (TTC)",
       "https://www.ttc.ca/wheel-trans/WT-Application"
      ]
     ]
    },
    {
     "q": "How long does a decision take?",
     "a": "The TTC's pages don't say.",
     "l": "n",
     "s": []
    },
    {
     "q": "Do ODSP or Ontario Works pay Wheel-Trans fares?",
     "a": "Not stated. Ask your caseworker whether Wheel-Trans fares count as medical travel.",
     "l": "n",
     "s": []
    },
    {
     "q": "Official link",
     "a": "TTC Wheel-Trans (ttc.ca)",
     "l": "c",
     "s": [
      [
       "TTC Wheel-Trans (ttc.ca)",
       "https://www.ttc.ca/WheelTrans"
      ]
     ]
    }
   ],
   "sources": [
    [
     "ODSP health and disability benefits (Ontario)",
     "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
    ],
    [
     "ODSP directive 9.12: mandatory special necessities",
     "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/912-mandatory-special"
    ],
    [
     "Ontario Works directive 7.2: health benefits",
     "https://ontario.ca/document/ontario-works-policy-directives/72-health-benefits"
    ],
    [
     "Ontario Works medical transportation policy (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/medical-transportation"
    ],
    [
     "Wheel-Trans general information (TTC)",
     "https://www.ttc.ca/wheel-trans/general-information"
    ],
    [
     "Wheel-Trans eligibility categories (TTC)",
     "https://www.ttc.ca/en/wheel-trans/eligibility-categories"
    ],
    [
     "Wheel-Trans eligibility application (TTC)",
     "https://www.ttc.ca/wheel-trans/WT-Application"
    ],
    [
     "Wheel-Trans fare payment policy (TTC)",
     "https://www.ttc.ca/wheel-trans/wheel-trans-policies/fare-payment-policy"
    ],
    [
     "TTC Wheel-Trans (ttc.ca)",
     "https://www.ttc.ca/WheelTrans"
    ]
   ]
  },
  {
   "name": "Special Services at Home",
   "short": "Special Services at Home (SSAH)",
   "level": "provincial",
   "type": "C",
   "sit": [
    "children",
    "disability",
    "caregiver"
   ],
   "lead": "Funding for families caring for a child with a developmental or physical disability, for respite, skill-building and activities that help the child and family.",
   "max": "No published amount: set by assessed need and available funding",
   "period": "Funding period April 1, 2025 to March 31, 2026 (claims by March 31, 2027)",
   "apply": "Online, or a paper form to your Ministry of Children, Community and Social Services regional office",
   "verified": "2026-11-30",
   "link": [
    "Special Services at Home (ontario.ca)",
    "https://www.ontario.ca/page/special-services-home"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Funding for families caring for a child with a developmental and/or physical disability, for services and supports that help the child and family do what matters to them.",
     "l": "c",
     "s": [
      [
       "Special Services at Home (Ontario)",
       "https://www.ontario.ca/page/special-services-home"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "A child under 18 who needs extra support beyond what's typical for their age because of a disability, lives in Ontario, is legally entitled to live in Canada, and lives at home (or separately without government-funded residential services). A regulated health professional documents the limitations.",
     "l": "c",
     "s": [
      [
       "Special Services at Home (Ontario)",
       "https://www.ontario.ca/page/special-services-home"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "The official page doesn't mention an income or asset test.",
     "l": "n",
     "s": []
    },
    {
     "q": "Age or residency",
     "a": "Under 18; Ontario resident. Infants without a diagnosis are reassessed at about age 6.",
     "l": "c",
     "s": [
      [
       "Special Services at Home (Ontario)",
       "https://www.ontario.ca/page/special-services-home"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "No amount is published. It's a discretionary program: funding is set at review, \"according to available resources\".",
     "l": "c",
     "s": [
      [
       "Special Services at Home (Ontario)",
       "https://www.ontario.ca/page/special-services-home"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Funding each year (April 1 to March 31). Eligibility is generally decided once; report big changes with a change-in-circumstance application. Covers day-to-day help (sensory items, self-care, tutoring), activities (hobbies, social activities, fitness, planning) and respite (respite workers, camp, before- and after-school care, caregiver training).",
     "l": "c",
     "s": [
      [
       "Special Services at Home (Ontario)",
       "https://www.ontario.ca/page/special-services-home"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Mostly reimbursement: you pay, then claim. Claims for April 1, 2025 to March 31, 2026 are due by March 31, 2027, and take about 30 business days. Retroactive funding isn't mentioned.",
     "l": "c",
     "s": [
      [
       "Special Services at Home (Ontario)",
       "https://www.ontario.ca/page/special-services-home"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "Can't pay for anything another government program funds, including Assistive Devices Program or HVMP items and their co-pays. Also not: food, housing, phone and internet, dental, private school, transportation, therapies (ABA, speech, OT, PT, counselling) or assessments.",
     "l": "c",
     "s": [
      [
       "Special Services at Home (Ontario)",
       "https://www.ontario.ca/page/special-services-home"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "A regulated health professional's description of the child's limitations (or, for infants, a statement about delay); proof of Ontario residency and legal status; proof of age such as a birth certificate, health card or passport. For claims: receipts or invoices.",
     "l": "c",
     "s": [
      [
       "Special Services at Home (Ontario)",
       "https://www.ontario.ca/page/special-services-home"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online (save and finish within 90 days) or send a paper form to your regional office. One application per child, made by one parent with decision-making responsibility.",
     "l": "c",
     "s": [
      [
       "Special Services at Home (Ontario)",
       "https://www.ontario.ca/page/special-services-home"
      ],
      [
       "Regional offices, Ministry of Children, Community and Social Services (Ontario)",
       "https://www.ontario.ca/page/regional-offices-ministry-children-community-and-social-services"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Special Services at Home (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Special Services at Home (ontario.ca)",
       "https://www.ontario.ca/page/special-services-home"
      ]
     ]
    }
   ],
   "notes": [
    "SSAH ends at 18. Adults with a developmental disability can apply for Passport through Developmental Services Ontario."
   ],
   "works": [
    {
     "id": "acsd",
     "note": "You might also get Assistance for Children with Severe Disabilities.",
     "need": "household income of $77,640 or less"
    },
    {
     "id": "passport",
     "note": "At 18, Passport is the adult program for people with a developmental disability.",
     "need": "eligibility through Developmental Services Ontario"
    },
    {
     "id": "enhanced-respite",
     "note": "For a medically fragile child needing 24-hour care, look at Enhanced Respite.",
     "need": "a request through your regional office"
    }
   ],
   "id": "ssah",
   "sources": [
    [
     "Special Services at Home (Ontario)",
     "https://www.ontario.ca/page/special-services-home"
    ],
    [
     "Regional offices, Ministry of Children, Community and Social Services (Ontario)",
     "https://www.ontario.ca/page/regional-offices-ministry-children-community-and-social-services"
    ],
    [
     "Special Services at Home (ontario.ca)",
     "https://www.ontario.ca/page/special-services-home"
    ]
   ]
  },
  {
   "name": "Passport",
   "short": "Passport",
   "level": "provincial",
   "type": "C",
   "sit": [
    "disability",
    "caregiver"
   ],
   "lead": "Funding that adults with a developmental disability, and their caregivers, use for community activities, life skills, support workers and respite. You pay, then get reimbursed.",
   "max": "$5,665 a year for everyone eligible; up to $45,604 a year based on assessed need",
   "period": "Current on November 30, 2026 (claim deadline March 31, 2027)",
   "apply": "Contact Developmental Services Ontario (DSO)",
   "verified": "2026-11-30",
   "link": [
    "Passport program (ontario.ca)",
    "https://www.ontario.ca/page/passport-program-adults-developmental-disability"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Funding for adults with a developmental disability to take part in their community and live as independently as possible, plus respite for their caregivers. It works by reimbursement.",
     "l": "c",
     "s": [
      [
       "Passport program for adults with a developmental disability (Ontario)",
       "https://www.ontario.ca/page/passport-program-adults-developmental-disability"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Ontario residents 18 or older with a developmental disability confirmed by a registered psychologist or psychological associate, who are still in school and need support to take part in the community, or have left school and live with family or in a supportive arrangement. Caregivers may qualify for respite.",
     "l": "c",
     "s": [
      [
       "Passport program for adults with a developmental disability (Ontario)",
       "https://www.ontario.ca/page/passport-program-adults-developmental-disability"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "The official page doesn't mention an income or asset test.",
     "l": "n",
     "s": []
    },
    {
     "q": "Age or residency",
     "a": "18 or older; Ontario resident.",
     "l": "c",
     "s": [
      [
       "Passport program for adults with a developmental disability (Ontario)",
       "https://www.ontario.ca/page/passport-program-adults-developmental-disability"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "$5,665 a year for everyone eligible. More, up to $45,604 a year, through an extra application, based on assessed need and available funding. Extra funding is offered from a waitlist ordered by need, not by how long you've waited.",
     "l": "c",
     "s": [
      [
       "Passport program for adults with a developmental disability (Ontario)",
       "https://www.ontario.ca/page/passport-program-adults-developmental-disability"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "A yearly amount, reimbursed against receipts and invoices. Covers community classes and recreation, work, volunteer and daily-life skills, hiring a support worker, person-directed planning, and caregiver respite.",
     "l": "c",
     "s": [
      [
       "Passport program for adults with a developmental disability (Ontario)",
       "https://www.ontario.ca/page/passport-program-adults-developmental-disability"
      ],
      [
       "Passport Program guidelines (Ontario)",
       "https://www.ontario.ca/page/passport-program-guidelines"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Reimbursement only, up to your yearly amount; the page refers to a claim deadline of March 31, 2027.",
     "l": "c",
     "s": [
      [
       "Passport program for adults with a developmental disability (Ontario)",
       "https://www.ontario.ca/page/passport-program-adults-developmental-disability"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "How ODSP treats Passport money isn't stated on the Passport page.",
     "l": "n",
     "s": []
    },
    {
     "q": "Documents",
     "a": "Confirmation of a developmental disability from a registered psychologist or psychological associate; receipts and invoices for claims. Other documents aren't listed.",
     "l": "c",
     "s": [
      [
       "Passport program for adults with a developmental disability (Ontario)",
       "https://www.ontario.ca/page/passport-program-adults-developmental-disability"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Contact your local Developmental Services Ontario office (Ontario's page links to \"Find your local DSO\"). DSO confirms eligibility and connects you with a Passport agency.",
     "l": "c",
     "s": [
      [
       "Passport program for adults with a developmental disability (Ontario)",
       "https://www.ontario.ca/page/passport-program-adults-developmental-disability"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Passport program (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Passport program (ontario.ca)",
       "https://www.ontario.ca/page/passport-program-adults-developmental-disability"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "ssah",
     "note": "Before 18, families can use Special Services at Home.",
     "need": "a child under 18"
    },
    {
     "id": "odsp",
     "note": "Adults with a developmental disability may also qualify for ODSP.",
     "need": "ODSP's financial and disability rules"
    }
   ],
   "id": "passport",
   "sources": [
    [
     "Passport program for adults with a developmental disability (Ontario)",
     "https://www.ontario.ca/page/passport-program-adults-developmental-disability"
    ],
    [
     "Passport Program guidelines (Ontario)",
     "https://www.ontario.ca/page/passport-program-guidelines"
    ],
    [
     "Passport program (ontario.ca)",
     "https://www.ontario.ca/page/passport-program-adults-developmental-disability"
    ]
   ]
  },
  {
   "name": "Trillium Drug Program",
   "short": "Trillium Drug Program",
   "level": "provincial",
   "type": "C",
   "sit": [
    "medical",
    "lowpay"
   ],
   "guide": "prescriptions",
   "lead": "Help with high prescription drug costs for people who don't have full drug coverage. After a yearly deductible of about 4% of household income, you pay up to $2 per prescription.",
   "max": "Your eligible drug costs after the deductible; up to $2 per prescription",
   "period": "Program year August 1 to July 31",
   "apply": "Online application, or a paper form: 416-642-3038 or 1-800-575-5386",
   "verified": "2026-11-30",
   "link": [
    "Trillium Drug Program (ontario.ca)",
    "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Help with prescription drug costs for people whose costs are high compared with their income.",
     "l": "c",
     "s": [
      [
       "Get help with high prescription drug costs: Trillium Drug Program (Ontario)",
       "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Ontario residents with a valid health card who don't already qualify for the Ontario Drug Benefit, don't have insurance paying 100% of their drugs, and spend about 4% or more of after-tax household income on prescriptions.",
     "l": "c",
     "s": [
      [
       "Get help with high prescription drug costs: Trillium Drug Program (Ontario)",
       "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No income cut-off. The deductible is about 4% of household income, based on net income on line 236 of your Notice of Assessment, minus any RDSP withdrawals.",
     "l": "c",
     "s": [
      [
       "Get help with high prescription drug costs: Trillium Drug Program (Ontario)",
       "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Ontario residents with a health card. People on Ontario Works or ODSP, 65 or older, or under 25 without a private plan are usually covered already through the Ontario Drug Benefit or OHIP+.",
     "l": "c",
     "s": [
      [
       "Get help with high prescription drug costs: Trillium Drug Program (Ontario)",
       "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Covers drugs on the Ontario Drug Benefit list after you pay the deductible; then you pay up to $2 per prescription for the rest of the program year.",
     "l": "c",
     "s": [
      [
       "Get help with high prescription drug costs: Trillium Drug Program (Ontario)",
       "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Program year August 1 to July 31. The deductible is split into four quarterly amounts; unpaid amounts carry into the next quarter but not the next year.",
     "l": "c",
     "s": [
      [
       "Get help with high prescription drug costs: Trillium Drug Program (Ontario)",
       "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Yes for the year just ended: apply by September 30 to be repaid for eligible drugs from the previous program year.",
     "l": "c",
     "s": [
      [
       "Get help with high prescription drug costs: Trillium Drug Program (Ontario)",
       "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "Not for people who already qualify for the Ontario Drug Benefit. Only costs your household pays itself count toward the deductible.",
     "l": "c",
     "s": [
      [
       "Get help with high prescription drug costs: Trillium Drug Program (Ontario)",
       "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Household income comes from your Notice of Assessment. Other documents aren't listed on the page.",
     "l": "n",
     "s": [
      [
       "Get help with high prescription drug costs: Trillium Drug Program (Ontario)",
       "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online, or get a paper form by calling 416-642-3038 (Toronto) or 1-800-575-5386, or emailing trillium@ontariodrugbenefit.ca.",
     "l": "c",
     "s": [
      [
       "Get help with high prescription drug costs: Trillium Drug Program (Ontario)",
       "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Trillium Drug Program (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Trillium Drug Program (ontario.ca)",
       "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
      ]
     ]
    }
   ],
   "notes": [
    "Not the same as the Ontario Trillium Benefit, which is a tax-time payment for rent or property tax, energy and sales tax."
   ],
   "works": [
    {
     "id": "medical-tax-credits",
     "note": "Drug costs you pay yourself can also count as medical expenses on your tax return.",
     "need": "receipts, and costs above the tax credit threshold"
    },
    {
     "id": "drug-costs",
     "note": "Ontario Drug Benefit, Seniors Co-Payment, OHIP+ and the Exceptional Access Program.",
     "need": "being in one of the eligible groups"
    }
   ],
   "id": "trillium-drug",
   "sources": [
    [
     "Get help with high prescription drug costs: Trillium Drug Program (Ontario)",
     "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
    ],
    [
     "Trillium Drug Program (ontario.ca)",
     "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
    ]
   ]
  },
  {
   "name": "CPP Disability",
   "short": "CPP Disability",
   "level": "federal",
   "type": "C",
   "sit": [
    "disability"
   ],
   "lead": "A monthly payment for people under 65 who paid into the Canada Pension Plan and can't work regularly at any job because of a disability.",
   "max": "Up to $1,741.20 a month, plus $307.81 a month for each eligible child",
   "period": "2026 amounts",
   "apply": "Online through My Service Canada Account, by mail, or in person, plus a medical report",
   "verified": "2026-11-30",
   "link": [
    "CPP disability benefits (canada.ca)",
    "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A monthly payment for people who paid into the Canada Pension Plan and can't work because of a disability.",
     "l": "c",
     "s": [
      [
       "CPP disability benefits: overview (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "You must meet three requirements: age; a mental or physical disability that stops you from working at any job regularly and is long-term or likely to cause death; and CPP contributions in 4 of the 6 years before the disability stopped you working (or 3 of the 6 if you contributed for 25 years or more). People who applied late may still qualify.",
     "l": "c",
     "s": [
      [
       "CPP disability benefits: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-disability-benefit/eligibility.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No family income or asset test. If you work, tell Service Canada when you earn more than $7,400 before tax in 2026; earning about $20,971 or more likely ends eligibility.",
     "l": "c",
     "s": [
      [
       "CPP disability benefits: receiving your benefit (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/receive-benefits.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Over 18 and under 65. If you live in Quebec, or worked only there, apply to the Quebec Pension Plan instead. At 65 it changes into a CPP retirement pension.",
     "l": "c",
     "s": [
      [
       "CPP disability benefits: overview (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html"
      ],
      [
       "CPP disability benefits: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-disability-benefit/eligibility.html"
      ],
      [
       "CPP disability benefits: receiving your benefit (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/receive-benefits.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "2026: a basic $610.46 plus an amount based on your contributions, up to $1,741.20 a month. Children of a CPP Disability recipient can get $307.81 a month each (under 18, or 18 to 24 and in school full time; $153.91 part time).",
     "l": "c",
     "s": [
      [
       "CPP disability benefits: how much you could receive (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/benefit-amount.html"
      ],
      [
       "CPP pensions and benefits monthly amounts (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly. Service Canada may review your eligibility from time to time.",
     "l": "c",
     "s": [
      [
       "CPP disability benefits: receiving your benefit (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/receive-benefits.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Payments start 4 months after your disability is found to be severe and prolonged, and up to 11 months can be paid back from the date your application was received.",
     "l": "c",
     "s": [
      [
       "CPP disability benefits: receiving your benefit (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/receive-benefits.html"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "ODSP counts CPP Disability as income and deducts it; CPP benefits paid for children are exempt. Whether CPP Disability affects the Canada Disability Benefit isn't stated on these pages.",
     "l": "n",
     "s": [
      [
       "ODSP directive 5.1: income",
       "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/51-definition-and"
      ],
      [
       "ODSP directive 5.14: benefits for families with children",
       "https://ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/514-treatment-federal"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "The application and a medical report (form ISP-2519) from your health care professional. Service Canada pays up to $85 toward the report.",
     "l": "c",
     "s": [
      [
       "CPP disability benefits: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/apply.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online through My Service Canada Account, by mail or in person, then send the medical form. Service Canada aims to decide within 120 days (5 days for a terminal illness, 30 for a grave condition). To disagree, ask for a reconsideration in writing within 90 days.",
     "l": "c",
     "s": [
      [
       "CPP disability benefits: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/apply.html"
      ],
      [
       "CPP disability benefits: after you apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/after-apply.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "CPP disability benefits (canada.ca)",
     "l": "c",
     "s": [
      [
       "CPP disability benefits (canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "odsp",
     "note": "If you're also in financial need, you can apply for ODSP; ODSP deducts CPP Disability as income.",
     "need": "ODSP's financial and disability rules"
    },
    {
     "id": "dtc",
     "note": "You might also qualify for the Disability Tax Credit; it has its own definition of disability.",
     "need": "Form T2201 completed by a medical practitioner"
    },
    {
     "id": "cpp-retirement",
     "note": "At 65, CPP Disability changes to a CPP retirement pension automatically.",
     "need": ""
    }
   ],
   "id": "cpp-disability",
   "sources": [
    [
     "CPP disability benefits: overview (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html"
    ],
    [
     "CPP disability benefits: eligibility (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-disability-benefit/eligibility.html"
    ],
    [
     "CPP disability benefits: receiving your benefit (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/receive-benefits.html"
    ],
    [
     "CPP disability benefits: how much you could receive (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/benefit-amount.html"
    ],
    [
     "CPP pensions and benefits monthly amounts (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
    ],
    [
     "ODSP directive 5.1: income",
     "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/51-definition-and"
    ],
    [
     "ODSP directive 5.14: benefits for families with children",
     "https://ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/514-treatment-federal"
    ],
    [
     "CPP disability benefits: apply (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/apply.html"
    ],
    [
     "CPP disability benefits: after you apply (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/after-apply.html"
    ],
    [
     "CPP disability benefits (canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html"
    ]
   ]
  },
  {
   "name": "Medical tax credits",
   "short": "Medical tax credits: Medical Expense and Home Accessibility",
   "level": "federal",
   "type": "A",
   "sit": [
    "medical",
    "disability",
    "senior"
   ],
   "lead": "Two federal tax credits that lower the income tax you owe. The Medical Expense Tax Credit is for anyone's medical costs above a threshold. The Home Accessibility Tax Credit is only for accessibility renovations, for people 65+ or approved for the Disability Tax Credit.",
   "max": "Medical expenses: costs above 3% of net income or $2,834, whichever is less. Home accessibility: up to $20,000 of renovation costs a year",
   "period": "2025 tax year (the latest the CRA publishes)",
   "apply": "Claim on your tax return: lines 33099/33199 (medical) and line 31285 (home accessibility)",
   "verified": "2026-11-30",
   "link": [
    "Eligible medical expenses (canada.ca)",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
   ],
   "compare": {
    "title": "The difference at a glance",
    "head": [
     "",
     "Medical Expense Tax Credit",
     "Home Accessibility Tax Credit"
    ],
    "rows": [
     [
      "Who can claim",
      "You or your spouse, for yourselves and children under 18; other dependent relatives on line 33199",
      "A person 65+ at year end or eligible for the Disability Tax Credit, or a spouse or certain relatives for them"
     ],
     [
      "What counts",
      "Eligible medical costs, such as hearing aids, wheelchairs, walking aids, attendant care, travel of 40 km or more for care, and some renovations",
      "Renovations that make a home safer or more accessible: materials, permits, paid trades"
     ],
     [
      "How much",
      "Costs above 3% of net income or $2,834, whichever is less (2025), paid in any 12-month period ending in the year",
      "Up to $20,000 of expenses a year per person"
     ],
     [
      "Low-income extra",
      "Refundable Medical Expense Supplement (line 45200)",
      "None"
     ]
    ],
    "src": [
     [
      "Lines 33099 and 33199: eligible medical expenses (CRA)",
      "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
     ],
     [
      "Line 31285: home accessibility expenses (CRA)",
      "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html"
     ],
     [
      "Line 45200: refundable medical expense supplement (CRA)",
      "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45200-refundable-medical-expense-supplement.html"
     ]
    ]
   },
   "q": [
    {
     "q": "What is it?",
     "a": "Two non-refundable federal tax credits: they lower the tax you owe but aren't paid as cash on their own. The Medical Expense Tax Credit covers a wide range of medical costs. The Home Accessibility Tax Credit covers renovations that make a home safer or more accessible.",
     "l": "c",
     "s": [
      [
       "Lines 33099 and 33199: eligible medical expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
      ],
      [
       "Line 31285: home accessibility expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Medical expenses: you or your spouse, for yourselves and children under 18 (line 33099), and for other relatives who depended on you (line 33199). Home accessibility: a person 65 or older at year end or eligible for the Disability Tax Credit, or a spouse or certain relatives claiming for them.",
     "l": "c",
     "s": [
      [
       "Lines 33099 and 33199: eligible medical expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
      ],
      [
       "Line 31285: home accessibility expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Medical expenses: you claim costs above 3% of net income or $2,834, whichever is less (2025). Home accessibility: no income test. The Refundable Medical Expense Supplement (2025) needs at least $4,390 from work and adjusted family net income under $63,374; the CRA page doesn't state its maximum.",
     "l": "c",
     "s": [
      [
       "Lines 33099 and 33199: eligible medical expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
      ],
      [
       "Line 45200: refundable medical expense supplement (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45200-refundable-medical-expense-supplement.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Canadian tax filers. The refundable supplement also needs you to be 18 or older and a resident of Canada all year.",
     "l": "c",
     "s": [
      [
       "Lines 33099 and 33199: eligible medical expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
      ],
      [
       "Line 45200: refundable medical expense supplement (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45200-refundable-medical-expense-supplement.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Medical expenses: depends on your costs above the threshold. Home accessibility: up to $20,000 of eligible expenses a year per person (shared across all claimants). The CRA pages don't state the credit's value in dollars.",
     "l": "c",
     "s": [
      [
       "Lines 33099 and 33199: eligible medical expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
      ],
      [
       "Line 31285: home accessibility expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Yearly, on your tax return. Medical costs can be from any 12-month period ending in the tax year that you didn't claim before.",
     "l": "c",
     "s": [
      [
       "Lines 33099 and 33199: eligible medical expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "You can change past tax returns to claim missed credits; the pages above don't set a separate time limit.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "The CRA's line 31285 page says one expense can be claimed under both credits. The CRA's Budget 2025 summary describes a proposal to stop that from the 2026 tax year. Check with the CRA before claiming both for 2026.",
     "l": "u",
     "s": [
      [
       "Line 31285: home accessibility expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html"
      ],
      [
       "Budget 2025: CRA information on select measures",
       "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/federal-government-budgets/budget-2025-cra-information-select-measures.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Keep receipts showing who was paid; don't send them unless the CRA asks. Some medical costs also need a prescription, a certification or an approved Form T2201. Not eligible for home accessibility: routine repairs, appliances, financing costs, or work done mainly to raise the home's value.",
     "l": "c",
     "s": [
      [
       "Lines 33099 and 33199: eligible medical expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
      ],
      [
       "Line 31285: home accessibility expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Claim on your tax return: lines 33099 and 33199 for medical expenses, line 31285 for home accessibility, line 45200 for the refundable supplement.",
     "l": "c",
     "s": [
      [
       "Lines 33099 and 33199: eligible medical expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
      ],
      [
       "Line 31285: home accessibility expenses (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html"
      ],
      [
       "Line 45200: refundable medical expense supplement (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45200-refundable-medical-expense-supplement.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Eligible medical expenses (canada.ca)",
     "l": "c",
     "s": [
      [
       "Eligible medical expenses (canada.ca)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
      ]
     ]
    }
   ],
   "notes": [
    "2026 amounts will be set for 2026 tax returns, filed in spring 2027."
   ],
   "works": [
    {
     "id": "hvmp",
     "note": "For accessibility changes, the Home and Vehicle Modification Program may pay part of the cost first.",
     "need": "the program's income limits"
    },
    {
     "id": "dtc",
     "note": "Disability Tax Credit approval makes you eligible for the Home Accessibility Tax Credit at any age.",
     "need": "Form T2201 approved by the CRA"
    }
   ],
   "id": "medical-tax-credits",
   "sources": [
    [
     "Lines 33099 and 33199: eligible medical expenses (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
    ],
    [
     "Line 31285: home accessibility expenses (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html"
    ],
    [
     "Line 45200: refundable medical expense supplement (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45200-refundable-medical-expense-supplement.html"
    ],
    [
     "Budget 2025: CRA information on select measures",
     "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/federal-government-budgets/budget-2025-cra-information-select-measures.html"
    ],
    [
     "Eligible medical expenses (canada.ca)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html"
    ]
   ]
  },
  {
   "name": "Accessible Parking Permit",
   "short": "Accessible Parking Permit",
   "level": "provincial",
   "type": "C",
   "sit": [
    "disability"
   ],
   "brief": true,
   "lead": "A free Ontario permit to park in accessible parking spaces, for people whose mobility is limited by a disability.",
   "max": "Free to get, renew or replace",
   "period": "Permanent permits last 5 years",
   "apply": "Online, by mail or at ServiceOntario, with a form signed by a health practitioner",
   "verified": "2026-11-30",
   "link": [
    "Accessible parking permit (ontario.ca)",
    "https://www.ontario.ca/page/get-accessible-parking-permit"
   ],
   "q": [
    {
     "q": "Who qualifies?",
     "a": "People whose mobility is limited by a permanent or temporary disability, certified by a physician, nurse practitioner, physiotherapist, occupational therapist, chiropractor or podiatrist. Organizations that drive people with disabilities can get a company permit.",
     "l": "c",
     "s": [
      [
       "Get an accessible parking permit (Ontario)",
       "https://www.ontario.ca/page/get-accessible-parking-permit"
      ]
     ]
    },
    {
     "q": "Cost",
     "a": "Free: \"There is no cost to get, renew or replace an accessible parking permit.\"",
     "l": "c",
     "s": [
      [
       "Get an accessible parking permit (Ontario)",
       "https://www.ontario.ca/page/get-accessible-parking-permit"
      ]
     ]
    },
    {
     "q": "Types",
     "a": "Permanent (5 years, renew without re-certifying); subject to change (5 years, re-certify to renew); temporary (up to 12 months); traveller's; company.",
     "l": "c",
     "s": [
      [
       "Get an accessible parking permit (Ontario)",
       "https://www.ontario.ca/page/get-accessible-parking-permit"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Fill in Part A yourself and have your practitioner fill in Part B, then send it with ID showing your full name, date of birth and signature: online, by mail or at a ServiceOntario centre. It takes up to 3 weeks online or by mail and about 7 weeks in person; an interim permit may be available at ServiceOntario.",
     "l": "c",
     "s": [
      [
       "Get an accessible parking permit (Ontario)",
       "https://www.ontario.ca/page/get-accessible-parking-permit"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Accessible parking permit (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Accessible parking permit (ontario.ca)",
       "https://www.ontario.ca/page/get-accessible-parking-permit"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "medical-travel",
     "note": "For other ways to get to appointments, see Getting to Medical Appointments.",
     "need": ""
    }
   ],
   "id": "parking-permit",
   "sources": [
    [
     "Get an accessible parking permit (Ontario)",
     "https://www.ontario.ca/page/get-accessible-parking-permit"
    ],
    [
     "Accessible parking permit (ontario.ca)",
     "https://www.ontario.ca/page/get-accessible-parking-permit"
    ]
   ]
  },
  {
   "name": "EI maternity and parental benefits",
   "short": "EI maternity and parental benefits",
   "level": "federal",
   "type": "D",
   "sit": [
    "pregnant",
    "children"
   ],
   "guide": "ei",
   "guides": [
    "ei",
    "newborn"
   ],
   "lead": "Employment Insurance pays part of your earnings while you're off work to give birth, or to care for a new baby or a newly adopted child.",
   "max": "55% of earnings, up to $729 a week (extended parental: 33%, up to $437 a week)",
   "period": "2026 weekly maximum",
   "apply": "Online with Service Canada, as soon as you stop working",
   "verified": "2026-11-30",
   "link": [
    "EI maternity and parental benefits (canada.ca)",
    "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "EI maternity benefits are for people away from work because they're pregnant or recently gave birth. EI parental benefits are for parents caring for a newborn or newly adopted child.",
     "l": "c",
     "s": [
      [
       "EI maternity and parental benefits (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "You need 600 insured hours of work in the 52 weeks before your claim starts (or since your last claim, if that's shorter), and your regular weekly earnings must drop by more than 40% for at least one week. Maternity benefits are available whatever your gender identity. People who aren't citizens may qualify with a valid SIN.",
     "l": "c",
     "s": [
      [
       "EI maternity and parental benefits: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/eligibility.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No income or asset test; it's based on your insured work.",
     "l": "c",
     "s": [
      [
       "EI maternity and parental benefits: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/eligibility.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "No age rule is stated. People living in Quebec use the Quebec Parental Insurance Plan instead.",
     "l": "c",
     "s": [
      [
       "EI maternity and parental benefits (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Maternity and standard parental: 55% of your earnings, up to $729 a week in 2026. Extended parental: 33% of your earnings, up to $437 a week.",
     "l": "c",
     "s": [
      [
       "EI maternity and parental benefits (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html"
      ],
      [
       "EI caregiving benefits: how much you could get (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving/benefits-amounts.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Weekly. Maternity: up to 15 weeks, only for the person who gave birth. Standard parental: up to 40 weeks shared between parents (no more than 35 for one parent), used within 52 weeks of the birth or placement. Extended parental: up to 69 weeks shared (no more than 61 for one parent), within 78 weeks. You choose standard or extended once and can't switch after payments start.",
     "l": "c",
     "s": [
      [
       "EI maternity and parental benefits (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Apply as soon as you stop working: if you apply more than 4 weeks after your last day of work, you may lose benefits. Rules for backdating a late claim aren't on these pages.",
     "l": "n",
     "s": [
      [
       "EI maternity and parental benefits: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/apply.html"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "Pregnancy complications may qualify you for EI sickness benefits or earlier maternity benefits, and a recent EI claim may reduce your weeks. How EI maternity or parental benefits affect Ontario Works or the Canada Child Benefit isn't stated on these pages.",
     "l": "n",
     "s": [
      [
       "EI maternity and parental benefits: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/eligibility.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Your SIN (and the other parent's, if sharing); employers and dates for the past 52 weeks; banking details for direct deposit; the child's expected or actual birth date, or the adoption placement date and agency. Records of Employment: electronic ones go to Service Canada; ask for copies of paper ones.",
     "l": "c",
     "s": [
      [
       "EI maternity and parental benefits: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/apply.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online (about an hour); don't wait for your documents. Maternity benefits can start up to 12 weeks before your due date. A benefit statement with an access code comes by mail; check your claim in My Service Canada Account.",
     "l": "c",
     "s": [
      [
       "EI maternity and parental benefits: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/apply.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "EI maternity and parental benefits (canada.ca)",
     "l": "c",
     "s": [
      [
       "EI maternity and parental benefits (canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html"
      ]
     ]
    }
   ],
   "notes": [
    "Job-protected leave from your employer is a separate right under Ontario's employment standards, not part of EI."
   ],
   "works": [
    {
     "id": "ccb-ocb",
     "note": "Register the birth and sign up for the Canada Child Benefit at the same time.",
     "need": "the birth registered and a tax return filed every year"
    },
    {
     "id": "child-care-costs",
     "note": "Planning child care? See reduced fees and the Ontario Child Care Tax Credit.",
     "need": "a licensed program or eligible child care costs"
    }
   ],
   "id": "ei-maternity-parental",
   "sources": [
    [
     "EI maternity and parental benefits (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html"
    ],
    [
     "EI maternity and parental benefits: eligibility (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/eligibility.html"
    ],
    [
     "EI caregiving benefits: how much you could get (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/caregiving/benefits-amounts.html"
    ],
    [
     "EI maternity and parental benefits: apply (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/apply.html"
    ],
    [
     "EI maternity and parental benefits (canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html"
    ]
   ]
  },
  {
   "name": "EI caregiving benefits",
   "short": "EI caregiving benefits",
   "level": "federal",
   "type": "D",
   "sit": [
    "caregiver",
    "disability"
   ],
   "guide": "ei",
   "guides": [
    "ei"
   ],
   "lead": "Employment Insurance pays part of your earnings while you're off work to care for a critically ill or injured family member, or someone at the end of life.",
   "max": "55% of earnings, up to $729 a week; up to 35, 15 or 26 weeks depending on the benefit",
   "period": "2026 weekly maximum",
   "apply": "Online with Service Canada, with a medical certificate",
   "verified": "2026-11-30",
   "link": [
    "EI caregiving benefits (canada.ca)",
    "https://www.canada.ca/en/services/benefits/ei/caregiving.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Three benefits: the family caregiver benefit for children (up to 35 weeks, for a critically ill or injured child under 18); the family caregiver benefit for adults (up to 15 weeks, for a critically ill or injured person 18 or older); and compassionate care benefits (up to 26 weeks, for someone who needs end-of-life care).",
     "l": "c",
     "s": [
      [
       "EI caregiving benefits (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Employees: 600 insured hours in the 52 weeks before your claim, and weekly earnings down by more than 40% for at least a week because of caregiving. A medical doctor or nurse practitioner must certify the person's condition, and you must be family or considered \"like family\".",
     "l": "c",
     "s": [
      [
       "EI caregiving benefits (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving.html"
      ],
      [
       "EI caregiving benefits: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving/eligibility.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No income or asset test. Self-employed people need an EI agreement for at least 12 months and at least $9,254 in net self-employed earnings in 2025 (for benefits in 2026).",
     "l": "c",
     "s": [
      [
       "EI caregiving benefits: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving/eligibility.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "No age rule for the caregiver. The person you care for: under 18 for the children's benefit, 18 or older for the adults' benefit.",
     "l": "c",
     "s": [
      [
       "EI caregiving benefits (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "55% of your earnings, up to $729 a week in 2026.",
     "l": "c",
     "s": [
      [
       "EI caregiving benefits: how much you could get (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving/benefits-amounts.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Weekly. Caregivers can share the weeks, at the same time or one after another. Compassionate care can be paid in the 52 weeks after the person is certified as needing end-of-life care. A waiting period may apply.",
     "l": "c",
     "s": [
      [
       "EI caregiving benefits (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving.html"
      ],
      [
       "EI caregiving benefits: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving/apply.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Apply as soon as you stop working or your earnings drop, or you may lose benefits. Backdating rules aren't on these pages.",
     "l": "n",
     "s": [
      [
       "EI caregiving benefits: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving/apply.html"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "You may switch to a different caregiving benefit if the person's health changes, if you meet its rules. How these benefits affect Ontario Works or ODSP isn't stated on these pages.",
     "l": "n",
     "s": [
      [
       "EI caregiving benefits (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "A medical certificate (INS5242B for family caregiver benefits, INS5216B for compassionate care), an Authorization to Release Medical Information (INS5257), and, if you're not related, a Family Member Attestation (INS5223) signed by the person you care for.",
     "l": "c",
     "s": [
      [
       "EI caregiving benefits: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving/apply.html"
      ],
      [
       "EI caregiving benefits: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving/eligibility.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online; saved applications are kept for 72 hours. Then upload documents in My Service Canada Account, mail them, or drop them off at Service Canada.",
     "l": "c",
     "s": [
      [
       "EI caregiving benefits: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving/apply.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "EI caregiving benefits (canada.ca)",
     "l": "c",
     "s": [
      [
       "EI caregiving benefits (canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/caregiving.html"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "caregiver-credits",
     "note": "You might also be able to claim caregiver amounts on your tax return.",
     "need": "a relative who depends on you because of an impairment"
    },
    {
     "id": "passport",
     "note": "Caring for an adult with a developmental disability? Passport includes caregiver respite.",
     "need": "eligibility through Developmental Services Ontario"
    }
   ],
   "id": "ei-caregiving",
   "sources": [
    [
     "EI caregiving benefits (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/caregiving.html"
    ],
    [
     "EI caregiving benefits: eligibility (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/caregiving/eligibility.html"
    ],
    [
     "EI caregiving benefits: how much you could get (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/caregiving/benefits-amounts.html"
    ],
    [
     "EI caregiving benefits: apply (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/caregiving/apply.html"
    ],
    [
     "EI caregiving benefits (canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/caregiving.html"
    ]
   ]
  },
  {
   "name": "Caregiver tax credits",
   "short": "Caregiver tax credits (Canada and Ontario)",
   "level": "federal",
   "levelNote": "Government of Canada and Government of Ontario, claimed through your tax return",
   "type": "A",
   "sit": [
    "caregiver",
    "disability"
   ],
   "lead": "Amounts you claim on your tax return when someone depends on you because of a physical or mental impairment. They lower the income tax you owe; they aren't paid to you as cash.",
   "max": "Canada caregiver amount: $2,687 per child under 18, or up to $8,601 for an adult dependant (2025 tax year; $2,740 and $8,773 for 2026). These are amounts claimed on the return, not cash",
   "period": "2025 tax year (filed in 2026); 2026 amounts confirmed for next year's return",
   "apply": "Claim on your tax return (Schedule 5, and Form ON428 line 58185 for Ontario)",
   "verified": "2026-11-30",
   "link": [
    "Canada caregiver credit (canada.ca)",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Two non-refundable tax credits: the federal Canada caregiver amount and the Ontario caregiver amount. You claim them on your tax return; they lower the tax you owe, and they're not paid to you if you owe no tax.",
     "l": "c",
     "s": [
      [
       "Canada caregiver credit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
      ],
      [
       "Ontario tax information for 2025 (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Canada: you support a spouse or partner with an infirmity, or a child, grandchild, parent, grandparent, sibling, aunt, uncle, niece or nephew (yours or your spouse's) who relies on you for basic necessities because of a mental or physical infirmity. Ontario: an eligible relative 18 or older who depended on you because of an impairment, if you meet the rules for line 30400 or 30450.",
     "l": "c",
     "s": [
      [
       "Canada caregiver credit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
      ],
      [
       "Ontario tax information for 2025 (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No limit on your own income. The amount goes down as the dependant's net income rises: the Canada amount starts to go down above $20,197 (2025) or $20,601 (2026). For the Ontario amount, the dependant's net income must be less than $26,562 (2025).",
     "l": "c",
     "s": [
      [
       "Adjustment of personal income tax and benefit amounts, 2025 and 2026 (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"
      ],
      [
       "Ontario tax information for 2025 (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Dependants must have lived in Canada at some time in the year. The Ontario amount is for Ontario residents at the end of the year.",
     "l": "c",
     "s": [
      [
       "Canada caregiver credit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
      ],
      [
       "Ontario tax information for 2025 (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Canada caregiver amount for 2025: $2,687 for an infirm child under 18 (or added to the spouse or eligible dependant amount), and up to $8,601 for an infirm dependant 18 or older. For 2026: $2,740 and $8,773. These are amounts claimed on your return, not cash. The Ontario caregiver amount isn't stated on the pages we checked.",
     "l": "c",
     "s": [
      [
       "Canada caregiver credit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
      ],
      [
       "Adjustment of personal income tax and benefit amounts, 2025 and 2026 (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Yearly, on each tax return.",
     "l": "c",
     "s": [
      [
       "Canada caregiver credit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "You can ask the CRA to change an earlier return to claim a missed amount; the pages above don't set a separate time limit.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "Disability Tax Credit approval for the person can stand in for the medical statement the CRA may ask for. Claiming a caregiver amount doesn't depend on getting EI caregiving benefits.",
     "l": "c",
     "s": [
      [
       "Canada caregiver credit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Nothing is sent with the return, but the CRA may ask for a signed statement from a medical practitioner showing when the infirmity began and how long it's expected to last. Not needed if the CRA already has an approved Form T2201 for that period.",
     "l": "c",
     "s": [
      [
       "Canada caregiver credit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Claim on your tax return: Schedule 5 for most federal lines (30300, 30400, 30425, 30450), line 30500 for a child under 18, and Form ON428 line 58185 for the Ontario caregiver amount.",
     "l": "c",
     "s": [
      [
       "Canada caregiver credit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
      ],
      [
       "Ontario tax information for 2025 (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Canada caregiver credit (canada.ca)",
     "l": "c",
     "s": [
      [
       "Canada caregiver credit (canada.ca)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
      ]
     ]
    }
   ],
   "notes": [
    "Ontario caregiver amount: Between will add the dollar amount once it's confirmed on an official page. The 2025 income limit ($26,562) is confirmed by the CRA."
   ],
   "works": [
    {
     "id": "dtc",
     "note": "If the person you care for has a severe, long-lasting impairment, look at the Disability Tax Credit too.",
     "need": "Form T2201 completed by a medical practitioner"
    },
    {
     "id": "ei-caregiving",
     "note": "Taking time off work to care for someone? See EI caregiving benefits.",
     "need": "600 insured hours and a medical certificate"
    }
   ],
   "id": "caregiver-credits",
   "sources": [
    [
     "Canada caregiver credit (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
    ],
    [
     "Ontario tax information for 2025 (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html"
    ],
    [
     "Adjustment of personal income tax and benefit amounts, 2025 and 2026 (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"
    ],
    [
     "Canada caregiver credit (canada.ca)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
    ]
   ]
  },
  {
   "name": "Child care costs",
   "short": "Child care costs: reduced fees and the Ontario Child Care Tax Credit",
   "level": "provincial",
   "levelNote": "Government of Ontario (with the Government of Canada), and the City of Toronto for the fee subsidy",
   "type": "D",
   "sit": [
    "children",
    "pregnant",
    "lowpay"
   ],
   "guide": "childcare-subsidy",
   "guides": [
    "childcare-subsidy",
    "childcare-waitlist",
    "earlyon"
   ],
   "lead": "Three kinds of help with child care: fees capped at $22 a day for children under 6 in enrolled programs, Toronto's fee subsidy for families who qualify, and Ontario's Child Care Tax Credit when you file your taxes.",
   "max": "Fees no more than $22 a day (under 6, enrolled programs). Tax credit: 75% to 1% of your claimed child care expenses, for family income up to $150,000",
   "period": "Fee cap since January 1, 2025; tax credit rates from the 2025 Schedule ON479-A",
   "apply": "Fee cap: automatic. Fee subsidy: online or 416-338-8888. Tax credit: Schedule ON479-A with your tax return",
   "verified": "2026-11-30",
   "link": [
    "Ontario Child Care Tax Credit (ontario.ca)",
    "https://www.ontario.ca/childcarecredit"
   ],
   "sections": [
    {
     "h": "Reduced fees (Canada-wide child care)",
     "q": [
      {
       "q": "What is it?",
       "a": "Lower fees for children under 6 in licensed child care programs enrolled in the Canada-wide Early Learning and Child Care system. Ontario is working toward an average of $10 a day.",
       "l": "c",
       "s": [
        [
         "Canada-Ontario early learning and child care agreement (Ontario)",
         "https://www.ontario.ca/page/quality-child-care-more-families"
        ]
       ]
      },
      {
       "q": "How much?",
       "a": "Fees have been capped at $22 a day since January 1, 2025, in enrolled programs; programs that already charged less kept their lower fee.",
       "l": "c",
       "s": [
        [
         "Canada-Ontario early learning and child care agreement (Ontario)",
         "https://www.ontario.ca/page/quality-child-care-more-families"
        ],
        [
         "Canada-wide Early Learning and Child Care (City of Toronto)",
         "https://www.toronto.ca/community-people/community-partners/early-learning-child-care-partners/canada-wide-early-learning-child-care-agreement-cwelcc"
        ]
       ]
      },
      {
       "q": "Who qualifies?",
       "a": "Children under 6 in an enrolled licensed program. No income test. Programs must tell parents in their handbook whether they're enrolled.",
       "l": "c",
       "s": [
        [
         "Canada-Ontario early learning and child care agreement (Ontario)",
         "https://www.ontario.ca/page/quality-child-care-more-families"
        ]
       ]
      },
      {
       "q": "How to apply",
       "a": "No application: you don't need to apply to get the reduced fee. If your program isn't enrolled, fees aren't reduced.",
       "l": "c",
       "s": [
        [
         "Canada-Ontario early learning and child care agreement (Ontario)",
         "https://www.ontario.ca/page/quality-child-care-more-families"
        ]
       ]
      },
      {
       "q": "When will fees go lower?",
       "a": "Ontario hasn't published a date or amount for fees below $22 a day.",
       "l": "n",
       "s": []
      }
     ]
    },
    {
     "h": "Toronto Child Care Fee Subsidy",
     "q": [
      {
       "q": "Who qualifies?",
       "a": "Families living in or moving to Toronto, with a child up to 12 who needs licensed care, where each parent is working, in school (or planning to be), or a parent or child has extra support needs, and each parent filed taxes for the latest year (newcomers this year and applicants under 18 are exceptions).",
       "l": "c",
       "s": [
        [
         "Child Care Fee Subsidy (City of Toronto)",
         "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program"
        ]
       ]
      },
      {
       "q": "Income and fees",
       "a": "The City's page doesn't list income limits or fees; use the City's Fee Subsidy Calculator to estimate.",
       "l": "n",
       "s": [
        [
         "Child Care Fee Subsidy (City of Toronto)",
         "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program"
        ]
       ]
      },
      {
       "q": "How to apply",
       "a": "Apply online or call 416-338-8888 (on Ontario Works, ask your caseworker). There's a waitlist, so apply early, even while pregnant. Step-by-step help is in Between's fee subsidy guide.",
       "l": "c",
       "s": [
        [
         "Child Care Fee Subsidy (City of Toronto)",
         "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program"
        ]
       ]
      }
     ]
    },
    {
     "h": "Ontario Child Care Tax Credit (CARE)",
     "q": [
      {
       "q": "What is it?",
       "a": "An Ontario tax credit worked out as a percentage of the federal child care expenses deduction you claim (line 21400). It's claimed on your tax return. If your Ontario credits are more than the tax you owe, the CRA says you may get a refund for the difference.",
       "l": "c",
       "s": [
        [
         "Ontario Child Care Tax Credit (Ontario)",
         "https://www.ontario.ca/childcarecredit"
        ],
        [
         "Ontario tax information for 2025 (CRA)",
         "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html"
        ]
       ]
      },
      {
       "q": "Who qualifies?",
       "a": "You can claim the federal child care expenses deduction, your family income is $150,000 or less, and you lived in Ontario at the end of the tax year.",
       "l": "c",
       "s": [
        [
         "Ontario Child Care Tax Credit (Ontario)",
         "https://www.ontario.ca/childcarecredit"
        ],
        [
         "Ontario tax information for 2025 (CRA)",
         "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html"
        ]
       ]
      },
      {
       "q": "How much?",
       "a": "Your claimed child care expenses multiplied by a rate based on family adjusted income: 75% up to $20,000, then lower in steps (for example 55% at $45,000 to $50,000, 51% at $55,000 to $60,000), down to 1% at $146,400 to $150,000, and 0% above $150,000 (2025 Schedule ON479-A).",
       "l": "c",
       "s": [
        [
         "Schedule ON479-A, 2025: Ontario CARE Tax Credit (CRA form 5006-TCA, PDF)",
         "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/5006-tca/5006-tca-25e.pdf"
        ]
       ]
      },
      {
       "q": "Most per child",
       "a": "Ontario's tax credit page lists $6,000 (under 7), $3,750 (7 to 16) and $8,250 (severe disability) as the most per child, but the page is undated and the 2025 tax form doesn't show these figures, so they aren't confirmed for the current tax year.",
       "l": "u",
       "s": [
        [
         "Ontario Child Care Tax Credit (Ontario)",
         "https://www.ontario.ca/childcarecredit"
        ]
       ]
      },
      {
       "q": "What counts",
       "a": "Caregivers, child care centres and day nurseries, camps (including overnight camps), and the child care part of school fees. Not: medical care, clothing, transportation, tuition, recreation fees, or care by a parent or a sibling under 18.",
       "l": "c",
       "s": [
        [
         "Ontario Child Care Tax Credit (Ontario)",
         "https://www.ontario.ca/childcarecredit"
        ]
       ]
      },
      {
       "q": "Combined with the fee subsidy",
       "a": "Whether a fee subsidy changes what you can claim isn't stated on these pages; you can only claim costs you paid.",
       "l": "n",
       "s": []
      },
      {
       "q": "How to claim",
       "a": "File your tax return with Schedule ON479-A and keep your receipts.",
       "l": "c",
       "s": [
        [
         "Ontario Child Care Tax Credit (Ontario)",
         "https://www.ontario.ca/childcarecredit"
        ],
        [
         "Schedule ON479-A, 2025: Ontario CARE Tax Credit (CRA form 5006-TCA, PDF)",
         "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/5006-tca/5006-tca-25e.pdf"
        ]
       ]
      },
      {
       "q": "Official link",
       "a": "Ontario Child Care Tax Credit (ontario.ca)",
       "l": "c",
       "s": [
        [
         "Ontario Child Care Tax Credit (ontario.ca)",
         "https://www.ontario.ca/childcarecredit"
        ]
       ]
      }
     ]
    }
   ],
   "works": [
    {
     "id": "welcome-policy",
     "note": "For City recreation programs and after-school care, the Welcome Policy credit may help.",
     "need": "family income below the City's limit"
    },
    {
     "id": "ontario-works",
     "note": "On Ontario Works? Ask about the Child Care Start-Up Benefit.",
     "need": "a job or training start that needs fees paid in advance"
    }
   ],
   "id": "child-care-costs",
   "q": [
    {
     "q": "What is it?",
     "a": "Lower fees for children under 6 in licensed child care programs enrolled in the Canada-wide Early Learning and Child Care system. Ontario is working toward an average of $10 a day.",
     "l": "c",
     "s": [
      [
       "Canada-Ontario early learning and child care agreement (Ontario)",
       "https://www.ontario.ca/page/quality-child-care-more-families"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Fees have been capped at $22 a day since January 1, 2025, in enrolled programs; programs that already charged less kept their lower fee.",
     "l": "c",
     "s": [
      [
       "Canada-Ontario early learning and child care agreement (Ontario)",
       "https://www.ontario.ca/page/quality-child-care-more-families"
      ],
      [
       "Canada-wide Early Learning and Child Care (City of Toronto)",
       "https://www.toronto.ca/community-people/community-partners/early-learning-child-care-partners/canada-wide-early-learning-child-care-agreement-cwelcc"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Children under 6 in an enrolled licensed program. No income test. Programs must tell parents in their handbook whether they're enrolled.",
     "l": "c",
     "s": [
      [
       "Canada-Ontario early learning and child care agreement (Ontario)",
       "https://www.ontario.ca/page/quality-child-care-more-families"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "No application: you don't need to apply to get the reduced fee. If your program isn't enrolled, fees aren't reduced.",
     "l": "c",
     "s": [
      [
       "Canada-Ontario early learning and child care agreement (Ontario)",
       "https://www.ontario.ca/page/quality-child-care-more-families"
      ]
     ]
    },
    {
     "q": "When will fees go lower?",
     "a": "Ontario hasn't published a date or amount for fees below $22 a day.",
     "l": "n",
     "s": []
    },
    {
     "q": "Who qualifies?",
     "a": "Families living in or moving to Toronto, with a child up to 12 who needs licensed care, where each parent is working, in school (or planning to be), or a parent or child has extra support needs, and each parent filed taxes for the latest year (newcomers this year and applicants under 18 are exceptions).",
     "l": "c",
     "s": [
      [
       "Child Care Fee Subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program"
      ]
     ]
    },
    {
     "q": "Income and fees",
     "a": "The City's page doesn't list income limits or fees; use the City's Fee Subsidy Calculator to estimate.",
     "l": "n",
     "s": [
      [
       "Child Care Fee Subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online or call 416-338-8888 (on Ontario Works, ask your caseworker). There's a waitlist, so apply early, even while pregnant. Step-by-step help is in Between's fee subsidy guide.",
     "l": "c",
     "s": [
      [
       "Child Care Fee Subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program"
      ]
     ]
    },
    {
     "q": "What is it?",
     "a": "An Ontario tax credit worked out as a percentage of the federal child care expenses deduction you claim (line 21400). It's claimed on your tax return. If your Ontario credits are more than the tax you owe, the CRA says you may get a refund for the difference.",
     "l": "c",
     "s": [
      [
       "Ontario Child Care Tax Credit (Ontario)",
       "https://www.ontario.ca/childcarecredit"
      ],
      [
       "Ontario tax information for 2025 (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "You can claim the federal child care expenses deduction, your family income is $150,000 or less, and you lived in Ontario at the end of the tax year.",
     "l": "c",
     "s": [
      [
       "Ontario Child Care Tax Credit (Ontario)",
       "https://www.ontario.ca/childcarecredit"
      ],
      [
       "Ontario tax information for 2025 (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Your claimed child care expenses multiplied by a rate based on family adjusted income: 75% up to $20,000, then lower in steps (for example 55% at $45,000 to $50,000, 51% at $55,000 to $60,000), down to 1% at $146,400 to $150,000, and 0% above $150,000 (2025 Schedule ON479-A).",
     "l": "c",
     "s": [
      [
       "Schedule ON479-A, 2025: Ontario CARE Tax Credit (CRA form 5006-TCA, PDF)",
       "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/5006-tca/5006-tca-25e.pdf"
      ]
     ]
    },
    {
     "q": "Most per child",
     "a": "Ontario's tax credit page lists $6,000 (under 7), $3,750 (7 to 16) and $8,250 (severe disability) as the most per child, but the page is undated and the 2025 tax form doesn't show these figures, so they aren't confirmed for the current tax year.",
     "l": "u",
     "s": [
      [
       "Ontario Child Care Tax Credit (Ontario)",
       "https://www.ontario.ca/childcarecredit"
      ]
     ]
    },
    {
     "q": "What counts",
     "a": "Caregivers, child care centres and day nurseries, camps (including overnight camps), and the child care part of school fees. Not: medical care, clothing, transportation, tuition, recreation fees, or care by a parent or a sibling under 18.",
     "l": "c",
     "s": [
      [
       "Ontario Child Care Tax Credit (Ontario)",
       "https://www.ontario.ca/childcarecredit"
      ]
     ]
    },
    {
     "q": "Combined with the fee subsidy",
     "a": "Whether a fee subsidy changes what you can claim isn't stated on these pages; you can only claim costs you paid.",
     "l": "n",
     "s": []
    },
    {
     "q": "How to claim",
     "a": "File your tax return with Schedule ON479-A and keep your receipts.",
     "l": "c",
     "s": [
      [
       "Ontario Child Care Tax Credit (Ontario)",
       "https://www.ontario.ca/childcarecredit"
      ],
      [
       "Schedule ON479-A, 2025: Ontario CARE Tax Credit (CRA form 5006-TCA, PDF)",
       "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/5006-tca/5006-tca-25e.pdf"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Ontario Child Care Tax Credit (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Ontario Child Care Tax Credit (ontario.ca)",
       "https://www.ontario.ca/childcarecredit"
      ]
     ]
    }
   ],
   "sources": [
    [
     "Canada-Ontario early learning and child care agreement (Ontario)",
     "https://www.ontario.ca/page/quality-child-care-more-families"
    ],
    [
     "Canada-wide Early Learning and Child Care (City of Toronto)",
     "https://www.toronto.ca/community-people/community-partners/early-learning-child-care-partners/canada-wide-early-learning-child-care-agreement-cwelcc"
    ],
    [
     "Child Care Fee Subsidy (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program"
    ],
    [
     "Ontario Child Care Tax Credit (Ontario)",
     "https://www.ontario.ca/childcarecredit"
    ],
    [
     "Ontario tax information for 2025 (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html"
    ],
    [
     "Schedule ON479-A, 2025: Ontario CARE Tax Credit (CRA form 5006-TCA, PDF)",
     "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/5006-tca/5006-tca-25e.pdf"
    ],
    [
     "Ontario Child Care Tax Credit (ontario.ca)",
     "https://www.ontario.ca/childcarecredit"
    ]
   ]
  },
  {
   "name": "Ontario Autism Program",
   "short": "Ontario Autism Program (OAP)",
   "level": "provincial",
   "type": "C",
   "sit": [
    "children",
    "disability",
    "caregiver"
   ],
   "lead": "Ontario's program for children and youth under 18 with an autism diagnosis. Register once, then your family can get services as they become available, including needs-based funding for core clinical services.",
   "max": "Core clinical services: funding set by a needs assessment (amounts not published). Interim one-time funding: $22,000 (under 6) or $5,500 (6 to 17) for children registered by March 31, 2021",
   "period": "Interim amounts based on age on April 1, 2026",
   "apply": "Register with AccessOAP: 1-833-425-2445 or accessoap.ca",
   "verified": "2026-11-30",
   "link": [
    "Ontario Autism Program (ontario.ca)",
    "https://www.ontario.ca/page/ontario-autism-program"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Services and funding for autistic children and youth and their families: foundational family services (for everyone registered), caregiver-mediated early years programs (12 to 48 months), the entry to school program, urgent response services, and core clinical services.",
     "l": "c",
     "s": [
      [
       "Ontario Autism Program (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "A child or youth under 18 who lives in Ontario and has a written autism diagnosis from a qualified professional. The letter must include the child's full name and birth date, the assessment date, a statement that the child meets the criteria for autism spectrum disorder, and the professional's name and credentials.",
     "l": "c",
     "s": [
      [
       "Ontario Autism Program (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No income or asset test is mentioned.",
     "l": "n",
     "s": [
      [
       "Ontario Autism Program (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Under 18; services continue until 18. Ontario resident.",
     "l": "c",
     "s": [
      [
       "Ontario Autism Program (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Core clinical services: an AccessOAP care coordinator works out your child's needs and funding; Ontario doesn't publish amounts. Interim one-time funding, only for children registered by March 31, 2021: $22,000 for a child under 6 or $5,500 for ages 6 to 17, based on age on April 1, 2026, with up to two payments.",
     "l": "c",
     "s": [
      [
       "Ontario Autism Program: core clinical services (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program-core-clinical-services"
      ],
      [
       "Ontario Autism Program: interim one-time funding (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program-interim-one-time-funding"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Core clinical services: AccessOAP issues the funding, and expenses are reported before the next payment; the funding period isn't stated. Interim funding: spend it within a year (up to 18 months).",
     "l": "n",
     "s": [
      [
       "Ontario Autism Program: core clinical services (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program-core-clinical-services"
      ],
      [
       "Ontario Autism Program: interim one-time funding (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program-interim-one-time-funding"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Not stated. Interim funding can't pay for anything bought before the funding starts.",
     "l": "n",
     "s": [
      [
       "Ontario Autism Program: interim one-time funding (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program-interim-one-time-funding"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "Children are invited to core clinical services in the order they registered. Children in core clinical services can't use a caregiver-mediated early years program at the same time; the entry to school program can be combined with other OAP supports except core clinical services. Taking interim funding doesn't change your place for core clinical services. Whether OAP funding affects ACSD isn't stated.",
     "l": "n",
     "s": [
      [
       "Ontario Autism Program: core clinical services (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program-core-clinical-services"
      ],
      [
       "2026-27 service objectives: caregiver-mediated early years programs (Ontario)",
       "https://www.ontario.ca/document/2026-2027-mccss-service-objectives-children-community-supports/67"
      ],
      [
       "Ontario Autism Program: entry to school program (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program-entry-school-program"
      ],
      [
       "Ontario Autism Program: interim one-time funding (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program-interim-one-time-funding"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "The diagnosis letter described above, plus documents AccessOAP asks for when you register.",
     "l": "c",
     "s": [
      [
       "Ontario Autism Program (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Create an AccessOAP account and register online. AccessOAP, the program's independent intake organization: 1-833-425-2445 or info@AccessOAP.ca. Questions about funding you already have go to the ministry (see Ontario's contact page).",
     "l": "c",
     "s": [
      [
       "Ontario Autism Program (Ontario)",
       "https://www.ontario.ca/page/ontario-autism-program"
      ],
      [
       "AccessOAP contact page (the program's independent intake organization)",
       "https://www.accessoap.ca/contact-us/"
      ],
      [
       "Contact information for autism services (Ontario)",
       "https://www.ontario.ca/page/contact-information-autism-services"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Ontario Autism Program (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Ontario Autism Program (ontario.ca)",
       "https://www.ontario.ca/page/ontario-autism-program"
      ]
     ]
    }
   ],
   "notes": [
    "Childhood budgets were for children registered before April 2021; new families can't get them."
   ],
   "works": [
    {
     "id": "acsd",
     "note": "You might also qualify for Assistance for Children with Severe Disabilities.",
     "need": "household income of $77,640 or less"
    },
    {
     "id": "ssah",
     "note": "Special Services at Home can help with respite and activities.",
     "need": "a separate application"
    },
    {
     "id": "child-disability",
     "note": "If your child is approved for the Disability Tax Credit, the Child Disability Benefit is added to the Canada Child Benefit.",
     "need": "Disability Tax Credit approval for the child"
    }
   ],
   "id": "autism-program",
   "sources": [
    [
     "Ontario Autism Program (Ontario)",
     "https://www.ontario.ca/page/ontario-autism-program"
    ],
    [
     "Ontario Autism Program: core clinical services (Ontario)",
     "https://www.ontario.ca/page/ontario-autism-program-core-clinical-services"
    ],
    [
     "Ontario Autism Program: interim one-time funding (Ontario)",
     "https://www.ontario.ca/page/ontario-autism-program-interim-one-time-funding"
    ],
    [
     "2026-27 service objectives: caregiver-mediated early years programs (Ontario)",
     "https://www.ontario.ca/document/2026-2027-mccss-service-objectives-children-community-supports/67"
    ],
    [
     "Ontario Autism Program: entry to school program (Ontario)",
     "https://www.ontario.ca/page/ontario-autism-program-entry-school-program"
    ],
    [
     "AccessOAP contact page (the program's independent intake organization)",
     "https://www.accessoap.ca/contact-us/"
    ],
    [
     "Contact information for autism services (Ontario)",
     "https://www.ontario.ca/page/contact-information-autism-services"
    ],
    [
     "Ontario Autism Program (ontario.ca)",
     "https://www.ontario.ca/page/ontario-autism-program"
    ]
   ]
  },
  {
   "name": "Enhanced Respite for Medically Fragile and/or Technology Dependent Children",
   "short": "Enhanced Respite (medically fragile children)",
   "level": "provincial",
   "type": "C",
   "sit": [
    "children",
    "disability",
    "caregiver"
   ],
   "lead": "A yearly grant to pay for respite care, for families caring at home for a child under 18 who needs care 24 hours a day because they're medically fragile or depend on medical technology.",
   "max": "Up to $4,130 a year per child (the latest amount Ontario has published)",
   "period": "Ontario lists $4,130 as \"beginning in 2023-24\"; its 2026-27 service objectives repeat the same figure",
   "apply": "Contact your Ministry of Children, Community and Social Services regional office",
   "verified": "2026-11-30",
   "link": [
    "Family support and respite (ontario.ca)",
    "https://www.ontario.ca/page/family-support-and-respite-children-and-youth-special-needs"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A grant paid to families to buy respite care: you pay for respite, then claim it back.",
     "l": "c",
     "s": [
      [
       "Family support and respite for children and youth with special needs (Ontario)",
       "https://www.ontario.ca/page/family-support-and-respite-children-and-youth-special-needs"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "A child under 18 who lives at home, needs care and monitoring 24 hours a day, 365 days a year, and fits one of five groups: on a mechanical ventilator for part of each day; prolonged intravenous nutrition or drugs; prolonged device-based tracheotomy care, suctioning, oxygen or tube feeding; devices that replace vital body functions plus daily or near-daily nursing care; or medically fragile without a device.",
     "l": "c",
     "s": [
      [
       "2026-27 service objectives: Enhanced Respite (Ontario)",
       "https://www.ontario.ca/document/2026-2027-mccss-service-objectives-children-community-supports/80"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No income or asset test is stated.",
     "l": "n",
     "s": [
      [
       "Family support and respite for children and youth with special needs (Ontario)",
       "https://www.ontario.ca/page/family-support-and-respite-children-and-youth-special-needs"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Under 18; Ontario resident and legally entitled to live in Canada (the same rules as Special Services at Home).",
     "l": "c",
     "s": [
      [
       "Special Services at Home program guidelines (Ontario)",
       "https://www.ontario.ca/document/special-services-home-program-guidelines"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Up to $4,130 a year per child. This is the latest amount Ontario has published: its respite page gives it for 2023-24, and its 2026-27 service objectives document says families may get up to $4,130 \"beginning in 2023-24\". Neither page shows a newer amount.",
     "l": "c",
     "s": [
      [
       "Family support and respite for children and youth with special needs (Ontario)",
       "https://www.ontario.ca/page/family-support-and-respite-children-and-youth-special-needs"
      ],
      [
       "2026-27 service objectives: Enhanced Respite (Ontario)",
       "https://www.ontario.ca/document/2026-2027-mccss-service-objectives-children-community-supports/80"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Yearly, paid back against your claims. It covers the same respite services and supports as Special Services at Home.",
     "l": "c",
     "s": [
      [
       "Family support and respite for children and youth with special needs (Ontario)",
       "https://www.ontario.ca/page/family-support-and-respite-children-and-youth-special-needs"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The official pages don't say.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "It shares Special Services at Home's expense rules. Whether one child can get both SSAH and Enhanced Respite isn't stated.",
     "l": "n",
     "s": [
      [
       "Family support and respite for children and youth with special needs (Ontario)",
       "https://www.ontario.ca/page/family-support-and-respite-children-and-youth-special-needs"
      ],
      [
       "Special Services at Home program guidelines (Ontario)",
       "https://www.ontario.ca/document/special-services-home-program-guidelines"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Proof of the child's age and Ontario residency (as for SSAH). Medical documents aren't listed.",
     "l": "c",
     "s": [
      [
       "Special Services at Home program guidelines (Ontario)",
       "https://www.ontario.ca/document/special-services-home-program-guidelines"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Contact your ministry regional office; Ontario doesn't describe an online application. The regional office can also tell you about in-home and out-of-home respite from local agencies.",
     "l": "c",
     "s": [
      [
       "Family support and respite for children and youth with special needs (Ontario)",
       "https://www.ontario.ca/page/family-support-and-respite-children-and-youth-special-needs"
      ],
      [
       "Regional offices, Ministry of Children, Community and Social Services (Ontario)",
       "https://www.ontario.ca/page/regional-offices-ministry-children-community-and-social-services"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Family support and respite (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Family support and respite (ontario.ca)",
       "https://www.ontario.ca/page/family-support-and-respite-children-and-youth-special-needs"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "ssah",
     "note": "Special Services at Home funds respite and activities for children with disabilities.",
     "need": "a separate application"
    },
    {
     "id": "acsd",
     "note": "You might also qualify for Assistance for Children with Severe Disabilities.",
     "need": "household income of $77,640 or less"
    },
    {
     "id": "ei-caregiving",
     "note": "Taking time off work to care for a critically ill child? See EI caregiving benefits.",
     "need": "600 insured hours and a medical certificate"
    }
   ],
   "id": "enhanced-respite",
   "sources": [
    [
     "Family support and respite for children and youth with special needs (Ontario)",
     "https://www.ontario.ca/page/family-support-and-respite-children-and-youth-special-needs"
    ],
    [
     "2026-27 service objectives: Enhanced Respite (Ontario)",
     "https://www.ontario.ca/document/2026-2027-mccss-service-objectives-children-community-supports/80"
    ],
    [
     "Special Services at Home program guidelines (Ontario)",
     "https://www.ontario.ca/document/special-services-home-program-guidelines"
    ],
    [
     "Regional offices, Ministry of Children, Community and Social Services (Ontario)",
     "https://www.ontario.ca/page/regional-offices-ministry-children-community-and-social-services"
    ],
    [
     "Family support and respite (ontario.ca)",
     "https://www.ontario.ca/page/family-support-and-respite-children-and-youth-special-needs"
    ]
   ]
  },
  {
   "name": "Temporary Care Assistance",
   "short": "Temporary Care Assistance",
   "level": "provincial",
   "levelNote": "Ontario Works, delivered by the City of Toronto",
   "type": "D",
   "sit": [
    "caregiver",
    "children",
    "now"
   ],
   "lead": "Monthly money from Ontario Works for an adult who is caring short-term for a child who isn't their own, when the child is in financial need. The caregiver's own income isn't counted.",
   "max": "$274 a month for the first child and $224 for each additional child",
   "period": "Ontario Works directive dated April 2026",
   "apply": "Apply for Ontario Works as a temporary caregiver: online or 1-888-999-1142",
   "verified": "2026-11-30",
   "link": [
    "Ontario Works child-related benefits (toronto.ca)",
    "https://www.toronto.ca/community-people/employment-social-support/child-family-support/ontario-works-child-related-benefits/"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Ontario Works money paid to an adult on behalf of a child who is living with them for a short time and is expected to go back to their parents as soon as possible.",
     "l": "c",
     "s": [
      [
       "Ontario Works directive 3.10: temporary care assistance (April 2026)",
       "https://ontario.ca/document/ontario-works-policy-directives/310-temporary-care-assistance"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "The child lives with you temporarily and is in financial need; the child isn't a dependant on someone's Ontario Works or ODSP; you have no legal obligation to support the child; and you aren't paid to care for the child under child welfare law.",
     "l": "c",
     "s": [
      [
       "Ontario Works directive 3.10: temporary care assistance (April 2026)",
       "https://ontario.ca/document/ontario-works-policy-directives/310-temporary-care-assistance"
      ],
      [
       "Ontario Works child-related benefits (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/ontario-works-child-related-benefits/"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Only the child's income and assets count: the child can have up to $500 in assets. The caregiver's income and assets aren't assessed.",
     "l": "c",
     "s": [
      [
       "Ontario Works directive 3.10: temporary care assistance (April 2026)",
       "https://ontario.ca/document/ontario-works-policy-directives/310-temporary-care-assistance"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "A child under 18 living with you in Ontario.",
     "l": "c",
     "s": [
      [
       "Ontario Works directive 3.10: temporary care assistance (April 2026)",
       "https://ontario.ca/document/ontario-works-policy-directives/310-temporary-care-assistance"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "$274 a month for the first child and $224 for each additional child (more in parts of the far North).",
     "l": "c",
     "s": [
      [
       "Ontario Works directive 3.10: temporary care assistance (April 2026)",
       "https://ontario.ca/document/ontario-works-policy-directives/310-temporary-care-assistance"
      ],
      [
       "Ontario Works child-related benefits (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/ontario-works-child-related-benefits/"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly, while the child is in your temporary care. The child also gets Ontario Works health benefits, including drug, dental and vision coverage.",
     "l": "c",
     "s": [
      [
       "Ontario Works directive 3.10: temporary care assistance (April 2026)",
       "https://ontario.ca/document/ontario-works-policy-directives/310-temporary-care-assistance"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The official pages don't say.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "Housing Stabilization Fund help is available to Ontario Works households, including Temporary Care Assistance. Who gets the Canada Child Benefit for the child isn't stated on these pages.",
     "l": "n",
     "s": [
      [
       "Housing Stabilization Fund policy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
      ],
      [
       "Ontario Works directive 3.10: temporary care assistance (April 2026)",
       "https://ontario.ca/document/ontario-works-policy-directives/310-temporary-care-assistance"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "The temporary care application and a Declaration of Support and Maintenance (Form 2212), plus other documents Ontario Works asks for. You sign the application; a child aged 16 or 17 signs too.",
     "l": "c",
     "s": [
      [
       "Ontario Works directive 3.10: temporary care assistance (April 2026)",
       "https://ontario.ca/document/ontario-works-policy-directives/310-temporary-care-assistance"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply for Ontario Works and say you're applying as an adult caring for a child who isn't yours: online or 1-888-999-1142.",
     "l": "c",
     "s": [
      [
       "Ontario Works child-related benefits (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/ontario-works-child-related-benefits/"
      ],
      [
       "Apply for social assistance (Ontario)",
       "https://www.ontario.ca/page/social-assistance"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Ontario Works child-related benefits (toronto.ca)",
     "l": "c",
     "s": [
      [
       "Ontario Works child-related benefits (toronto.ca)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/ontario-works-child-related-benefits/"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "hsf",
     "note": "Facing a housing emergency? The Housing Stabilization Fund covers Temporary Care Assistance households.",
     "need": "a request through your caseworker"
    },
    {
     "id": "welcome-policy",
     "note": "For recreation programs and camps, look at the Welcome Policy credit.",
     "need": "family income below the City's limit"
    }
   ],
   "id": "temporary-care",
   "sources": [
    [
     "Ontario Works directive 3.10: temporary care assistance (April 2026)",
     "https://ontario.ca/document/ontario-works-policy-directives/310-temporary-care-assistance"
    ],
    [
     "Ontario Works child-related benefits (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/child-family-support/ontario-works-child-related-benefits/"
    ],
    [
     "Housing Stabilization Fund policy (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund"
    ],
    [
     "Apply for social assistance (Ontario)",
     "https://www.ontario.ca/page/social-assistance"
    ],
    [
     "Ontario Works child-related benefits (toronto.ca)",
     "https://www.toronto.ca/community-people/employment-social-support/child-family-support/ontario-works-child-related-benefits/"
    ]
   ]
  },
  {
   "name": "Welcome Policy recreation fee subsidy",
   "short": "Welcome Policy (recreation fee subsidy)",
   "level": "city",
   "type": "D",
   "sit": [
    "children",
    "lowpay"
   ],
   "guide": "school-costs",
   "guides": [
    "school-costs"
   ],
   "lead": "A yearly credit from the City of Toronto for City recreation programs, camps and after-school care, for families with low income.",
   "max": "$683.04 per child or youth (up to age 24) and $314.60 per adult (25 and over), each year",
   "period": "Income limits updated October 2026; page updated November 26, 2026",
   "apply": "Apply online (recommended), by paper form, or by appointment",
   "verified": "2026-11-30",
   "link": [
    "Welcome Policy (toronto.ca)",
    "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A credit you can use for registered City of Toronto recreation programs, including swimming and sports lessons, camps, after-school care, memberships and passes.",
     "l": "c",
     "s": [
      [
       "Welcome Policy recreation fee subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "The main applicant is 18 or older and lives in Toronto, and total after-tax family income is below the City's low income limit. Being on Ontario Works, ODSP or a child care fee subsidy doesn't qualify you automatically, but you can use your program ID number as proof of income.",
     "l": "c",
     "s": [
      [
       "Welcome Policy recreation fee subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "After-tax family income below: $31,317 (1 person), $44,289 (2), $54,243 (3), $62,634 (4), $70,027 (5), $76,711 (6), $82,857 (7), $88,578 (8). Larger families: see the City's page. Updated October 2026.",
     "l": "c",
     "s": [
      [
       "Welcome Policy recreation fee subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Toronto residents; the main applicant must be 18 or older.",
     "l": "c",
     "s": [
      [
       "Welcome Policy recreation fee subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "$683.04 a year for each child or youth up to age 24, and $314.60 a year for each adult 25 and over. Credits can't be moved between family members.",
     "l": "c",
     "s": [
      [
       "Welcome Policy recreation fee subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Yearly: the credit lasts 12 months from approval and unused credit doesn't carry over. Reapply each year; renew within six weeks of the expiry date.",
     "l": "c",
     "s": [
      [
       "Welcome Policy recreation fee subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "No: credit is added from the approval date.",
     "l": "c",
     "s": [
      [
       "Welcome Policy recreation fee subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "Can be used for City after-school recreation care. Being on Ontario Works, ODSP or the child care fee subsidy makes proof of income easier but doesn't qualify you automatically.",
     "l": "c",
     "s": [
      [
       "Welcome Policy recreation fee subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Proof of income for everyone 18 or older (Notice of Assessment, Service Canada account pages, recent pay stubs, or a support letter if you have no income documents). ID or proof of address only if your income documents don't match.",
     "l": "c",
     "s": [
      [
       "Welcome Policy recreation fee subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Online (you'll get a confirmation number and an outcome email within 5 business days), by paper form (up to 8 weeks), or in person by appointment. Phone applications (416-338-8888) are only for people on social assistance.",
     "l": "c",
     "s": [
      [
       "Welcome Policy recreation fee subsidy (City of Toronto)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Welcome Policy (toronto.ca)",
     "l": "c",
     "s": [
      [
       "Welcome Policy (toronto.ca)",
       "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "child-care-costs",
     "note": "For licensed child care, see reduced fees, the fee subsidy and the Ontario Child Care Tax Credit.",
     "need": "a licensed program or eligible child care costs"
    }
   ],
   "id": "welcome-policy",
   "sources": [
    [
     "Welcome Policy recreation fee subsidy (City of Toronto)",
     "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
    ],
    [
     "Welcome Policy (toronto.ca)",
     "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/"
    ]
   ]
  },
  {
   "name": "Canadian Dental Care Plan",
   "short": "Canadian Dental Care Plan (CDCP)",
   "level": "federal",
   "type": "C",
   "sit": [
    "dental",
    "lowpay",
    "children",
    "senior"
   ],
   "guide": "dental",
   "guides": [
    "dental"
   ],
   "callouts": [
    [
     "Urgent or life-threatening?",
     "Life-threatening (for example, trouble breathing, or you think someone could die): call 911 or go to the nearest emergency department. Urgent dental problems, like tooth pain, infection or a broken tooth: contact a dental clinic the same day. In Toronto, Toronto Public Health dental clinics treat dental pain and infection: call 416-338-7600."
    ]
   ],
   "lead": "Federal dental coverage for people who don't have dental insurance and have family income under $90,000. You must apply and be approved. The plan pays its own set fees, so a visit isn't always free.",
   "max": "The plan pays 100%, 60% or 40% of its own set fees, depending on income. Your dentist may still charge you extra",
   "period": "2026-27 benefit year; renew every year",
   "apply": "Online, through My Service Canada Account, or 1-833-537-4342",
   "verified": "2026-11-30",
   "link": [
    "Canadian Dental Care Plan (canada.ca)",
    "https://www.canada.ca/en/services/benefits/dental/dental-care-plan.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Federal coverage for dental care for Canadian residents who don't have dental insurance. For covered services, the plan pays your dental provider directly, up to the plan's own set fees.",
     "l": "c",
     "s": [
      [
       "Canadian Dental Care Plan (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan.html"
      ],
      [
       "Canadian Dental Care Plan: coverage and co-payments (Canada.ca, modified August 27, 2026)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/coverage.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "You may qualify if you don't have access to dental insurance (through a job, a pension, a student plan, a plan you bought, or a health spending account, even if you don't use it), your adjusted family net income is under $90,000, you and your spouse or partner filed taxes last year, and you're a Canadian resident for tax purposes. Getting dental care through a government social program, like Healthy Smiles Ontario or ODSP, doesn't rule you out. Meeting these rules doesn't enrol you: you must apply and be approved.",
     "l": "c",
     "s": [
      [
       "Canadian Dental Care Plan: do you qualify (Canada.ca, modified November 18, 2026)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/qualify.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Adjusted family net income under $90,000, from the previous year's tax returns. No asset limit is mentioned.",
     "l": "c",
     "s": [
      [
       "Canadian Dental Care Plan: do you qualify (Canada.ca, modified November 18, 2026)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/qualify.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "You must be a Canadian resident for tax purposes. The official pages don't list an age limit.",
     "l": "n",
     "s": [
      [
       "Canadian Dental Care Plan: do you qualify (Canada.ca, modified November 18, 2026)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/qualify.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "The plan pays its own set fee for each covered service: 100% if your adjusted family net income is under $70,000; 60% if it's $70,000 to $79,999 (you pay 40%); 40% if it's $80,000 to $89,999 (you pay 60%). 100% means 100% of the plan's fee, not necessarily your whole bill: your dentist can charge more if their fee is higher than the plan's, or for services the plan doesn't cover. Ask about costs before treatment. Covered: exams, x-rays, cleaning, fillings, root canals, gum treatment, some crowns, standard dentures, extractions and oral surgery. Some services need approval first. Braces aren't covered.",
     "l": "c",
     "s": [
      [
       "Canadian Dental Care Plan: coverage and co-payments (Canada.ca, modified August 27, 2026)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/coverage.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Yearly. You renew every year; in 2026, renewal ran April 15 to June 1. If you don't renew, you could have a gap in coverage.",
     "l": "c",
     "s": [
      [
       "CDCP renewal season opens April 15 (Government of Canada, April 2026)",
       "https://www.canada.ca/en/employment-social-development/news/2026/04/canadian-dental-care-plan-renewal-season-opens-april-15.html"
      ],
      [
       "Canadian Dental Care Plan: do you qualify (Canada.ca, modified November 18, 2026)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/qualify.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The official pages don't say.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "With Healthy Smiles Ontario, ODSP or Ontario Works dental benefits: the CDCP pays first, then the Ontario program may pay some or all of what's left. With the Ontario Seniors Dental Care Program: the two aren't coordinated, so you choose one program for each service. You can't have private dental insurance.",
     "l": "c",
     "s": [
      [
       "How the CDCP works with Ontario dental programs: fact sheet (Canada.ca, May 2026)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/providers/fact-sheet-on.html"
      ],
      [
       "Canadian Dental Care Plan: do you qualify (Canada.ca, modified November 18, 2026)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/qualify.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Your SIN, date of birth, full name, mailing and home addresses, any government dental coverage you have, and your spouse's or partner's details. Your spouse or partner applies separately.",
     "l": "c",
     "s": [
      [
       "Canadian Dental Care Plan: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/apply.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online, through My Service Canada Account, or by phone at 1-833-537-4342 (TTY 1-833-677-6262). It's free to apply or renew; Service Canada warns about scams asking for payment.",
     "l": "c",
     "s": [
      [
       "Canadian Dental Care Plan: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/apply.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Canadian Dental Care Plan (canada.ca)",
     "l": "c",
     "s": [
      [
       "Canadian Dental Care Plan (canada.ca)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan.html"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "healthy-smiles",
     "note": "Children 17 and under in low-income families may also get Healthy Smiles Ontario; the CDCP pays first.",
     "need": "family net income at or below Healthy Smiles' limit, and an application"
    },
    {
     "id": "osdcp",
     "note": "65 or older with low income? Compare the Ontario Seniors Dental Care Program; you use one or the other for each service.",
     "need": "income at or below the seniors' program limit"
    },
    {
     "id": "toronto-dental",
     "note": "Not sure which program fits? Toronto Public Health can check for you.",
     "need": "a call to 416-338-7600"
    }
   ],
   "id": "cdcp",
   "sources": [
    [
     "Canadian Dental Care Plan (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/dental/dental-care-plan.html"
    ],
    [
     "Canadian Dental Care Plan: coverage and co-payments (Canada.ca, modified August 27, 2026)",
     "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/coverage.html"
    ],
    [
     "Canadian Dental Care Plan: do you qualify (Canada.ca, modified November 18, 2026)",
     "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/qualify.html"
    ],
    [
     "CDCP renewal season opens April 15 (Government of Canada, April 2026)",
     "https://www.canada.ca/en/employment-social-development/news/2026/04/canadian-dental-care-plan-renewal-season-opens-april-15.html"
    ],
    [
     "How the CDCP works with Ontario dental programs: fact sheet (Canada.ca, May 2026)",
     "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/providers/fact-sheet-on.html"
    ],
    [
     "Canadian Dental Care Plan: apply (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/apply.html"
    ],
    [
     "Canadian Dental Care Plan (canada.ca)",
     "https://www.canada.ca/en/services/benefits/dental/dental-care-plan.html"
    ]
   ]
  },
  {
   "name": "Healthy Smiles Ontario",
   "short": "Healthy Smiles Ontario (HSO)",
   "level": "provincial",
   "type": "C",
   "sit": [
    "dental",
    "children",
    "lowpay"
   ],
   "callouts": [
    [
     "Urgent or life-threatening?",
     "Life-threatening (for example, trouble breathing, or you think someone could die): call 911 or go to the nearest emergency department. Urgent dental problems, like tooth pain, infection or a broken tooth: contact a dental clinic the same day. In Toronto, Toronto Public Health dental clinics treat dental pain and infection: call 416-338-7600."
    ]
   ],
   "lead": "Free dental care for children and youth 17 and under from low-income families: check-ups, cleaning, fillings and emergency care.",
   "max": "Covered services are free",
   "period": "Income limits as of July 1, 2026; benefit year August 1 to July 31",
   "apply": "Online or by mail. Children on Ontario Works, ODSP, ACSD or Temporary Care Assistance are enrolled automatically",
   "verified": "2026-11-30",
   "link": [
    "Healthy Smiles Ontario (ontario.ca)",
    "https://www.ontario.ca/page/get-dental-care"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A government-funded program that gives free preventive, routine and emergency dental care to children and youth 17 and under from low-income households: check-ups, cleaning, fillings, x-rays, scaling, extractions, and urgent care such as treatment for a toothache. Cosmetic work, whitening and braces aren't covered.",
     "l": "c",
     "s": [
      [
       "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
       "https://www.ontario.ca/page/get-dental-care"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Children are enrolled automatically if they get Temporary Care Assistance or Assistance for Children with Severe Disabilities, or their family gets Ontario Works or ODSP (Ontario Works families in First Nations communities apply by mail). Other families can apply if the child is 17 or under, lives in Ontario, and the family's net income is at or below the limit. Applying isn't the same as being enrolled: you get a Healthy Smiles card once enrolment is confirmed.",
     "l": "c",
     "s": [
      [
       "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
       "https://www.ontario.ca/page/get-dental-care"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Family net income, as of July 1, 2026: 1 child $29,065; 2 children $31,265; 3 children $33,465; 4 children $35,665; 5 children $37,865; 6 children $40,065; 7 children $42,265; 8 children $44,465; 9 children $46,665; 10 or more children $48,865, plus $2,200 for each additional child. No asset limit is mentioned.",
     "l": "c",
     "s": [
      [
       "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
       "https://www.ontario.ca/page/get-dental-care"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "17 or under and living in Ontario. Coverage ends on the 18th birthday.",
     "l": "c",
     "s": [
      [
       "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
       "https://www.ontario.ca/page/get-dental-care"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Covered services are free. Show the Healthy Smiles card at each visit.",
     "l": "c",
     "s": [
      [
       "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
       "https://www.ontario.ca/page/get-dental-care"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Coverage lasts for the benefit year (August 1 to July 31) or until the 18th birthday. Emergency and essential care lasts 6 months; then you reapply. Each child can use emergency and essential care up to 3 times in their life.",
     "l": "c",
     "s": [
      [
       "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
       "https://www.ontario.ca/page/get-dental-care"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The official page doesn't say.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "A child with private dental insurance may still qualify; the dentist may ask for your insurance details. With the CDCP, the CDCP pays first and Healthy Smiles pays second.",
     "l": "c",
     "s": [
      [
       "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
       "https://www.ontario.ca/page/get-dental-care"
      ],
      [
       "How the CDCP works with Ontario dental programs: fact sheet (Canada.ca, May 2026)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/providers/fact-sheet-on.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "To apply online: the child's date of birth, an Ontario address, your SIN or Temporary Taxation Number, and a tax return filed last year. No SIN or no tax return? Apply by mail each year with the guarantor form, signed by a professional from Ontario's list (for example a doctor, nurse, teacher, social worker or pharmacist).",
     "l": "c",
     "s": [
      [
       "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
       "https://www.ontario.ca/page/get-dental-care"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online (a spouse or partner must be there to sign, with a different email address) or by mail; paper forms are also at public health units and ServiceOntario. For emergency care, contact your dentist or the public health unit; in Toronto, call Toronto Public Health at 416-338-7600. Questions: ServiceOntario INFOline 1-844-296-6306 (TTY 1-800-387-5559). Healthy Smiles contacts families by phone or mail and never sends invoices.",
     "l": "c",
     "s": [
      [
       "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
       "https://www.ontario.ca/page/get-dental-care"
      ],
      [
       "Dental and oral health services (City of Toronto, modified November 16, 2026)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Healthy Smiles Ontario (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Healthy Smiles Ontario (ontario.ca)",
       "https://www.ontario.ca/page/get-dental-care"
      ]
     ]
    }
   ],
   "notes": [
    "Emergency and essential care: a child with a dental need whose family would face financial hardship paying for treatment can be covered even if the family's income is above the limit. Ask a dentist or Toronto Public Health."
   ],
   "noteSrc": [
    [
     "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
     "https://www.ontario.ca/page/get-dental-care"
    ]
   ],
   "works": [
    {
     "id": "cdcp",
     "note": "Children can also be covered by the Canadian Dental Care Plan, which pays first.",
     "need": "no private dental insurance, family income under $90,000, and a CDCP application"
    },
    {
     "id": "toronto-dental",
     "note": "Toronto Public Health runs dental clinics that accept Healthy Smiles.",
     "need": "an in-person assessment at a clinic"
    }
   ],
   "id": "healthy-smiles",
   "sources": [
    [
     "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
     "https://www.ontario.ca/page/get-dental-care"
    ],
    [
     "How the CDCP works with Ontario dental programs: fact sheet (Canada.ca, May 2026)",
     "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/providers/fact-sheet-on.html"
    ],
    [
     "Dental and oral health services (City of Toronto, modified November 16, 2026)",
     "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
    ],
    [
     "Healthy Smiles Ontario (ontario.ca)",
     "https://www.ontario.ca/page/get-dental-care"
    ]
   ]
  },
  {
   "name": "Ontario Seniors Dental Care Program",
   "short": "Ontario Seniors Dental Care Program (OSDCP)",
   "level": "provincial",
   "type": "C",
   "sit": [
    "dental",
    "senior",
    "lowpay"
   ],
   "guide": "seniors-dental",
   "guides": [
    "seniors-dental"
   ],
   "callouts": [
    [
     "Urgent or life-threatening?",
     "Life-threatening (for example, trouble breathing, or you think someone could die): call 911 or go to the nearest emergency department. Urgent dental problems, like tooth pain, infection or a broken tooth: contact a dental clinic the same day. In Toronto, Toronto Public Health dental clinics treat dental pain and infection: call 416-338-7600."
    ]
   ],
   "lead": "Free routine dental care for people 65 and older with low income and no other dental benefits, through public health units and participating community health centres.",
   "max": "Covered services are free",
   "period": "Income limits from August 1, 2026",
   "apply": "Online or by mail; each person applies separately",
   "verified": "2026-11-30",
   "link": [
    "Dental care for seniors (ontario.ca)",
    "https://www.ontario.ca/page/dental-care-low-income-seniors"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Free routine dental care for low-income seniors, given at public health units and participating community health centres.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Dental Care Program (Ontario)",
       "https://www.ontario.ca/page/dental-care-low-income-seniors"
      ],
      [
       "Ontario Seniors Dental Care Program flyer (Ontario, July 29, 2026)",
       "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "65 or older, living in Ontario, with income at or below the limit, and no other dental benefits (no private insurance, and no Ontario Works, ODSP or Non-Insured Health Benefits dental coverage). The Canadian Dental Care Plan is the one exception. You must apply and be approved.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Dental Care Program flyer (Ontario, July 29, 2026)",
       "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Annual net income of $25,480 or less (single) or $42,290 or less combined (couple), from August 1, 2026.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Dental Care Program flyer (Ontario, July 29, 2026)",
       "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf"
      ],
      [
       "Ontario Seniors Dental Care Program (Ontario)",
       "https://www.ontario.ca/page/dental-care-low-income-seniors"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "65 or older and an Ontario resident.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Dental Care Program flyer (Ontario, July 29, 2026)",
       "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Covered services are free.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Dental Care Program flyer (Ontario, July 29, 2026)",
       "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Coverage ends on July 31 each year; you'll get a letter about renewing.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Dental Care Program (Ontario)",
       "https://www.ontario.ca/page/dental-care-low-income-seniors"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The official pages don't say.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "Not coordinated with the CDCP: if you have both, you choose which one to use for each service, and with the CDCP your dentist may charge extra. Seniors found not eligible may still qualify for Toronto's own municipal dental programs: call 416-338-7600.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Dental Care Program flyer (Ontario, July 29, 2026)",
       "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf"
      ],
      [
       "How the CDCP works with Ontario dental programs: fact sheet (Canada.ca, May 2026)",
       "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/providers/fact-sheet-on.html"
      ],
      [
       "Dental and oral health services (City of Toronto, modified November 16, 2026)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Your SIN, used to check your income from your tax return. No SIN or no tax return? Use the guarantor application form.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Dental Care Program (Ontario)",
       "https://www.ontario.ca/page/dental-care-low-income-seniors"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online at ontario.ca/SeniorsDental (then sign and mail the consent form) or by mail; forms are also at public health units. A couple sends two applications. Questions: 416-916-0204 or 1-833-207-4435 (TTY 1-800-855-0511).",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Dental Care Program (Ontario)",
       "https://www.ontario.ca/page/dental-care-low-income-seniors"
      ],
      [
       "Ontario Seniors Dental Care Program flyer (Ontario, July 29, 2026)",
       "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf"
      ],
      [
       "Dental and oral health services (City of Toronto, modified November 16, 2026)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Dental care for seniors (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Dental care for seniors (ontario.ca)",
       "https://www.ontario.ca/page/dental-care-low-income-seniors"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "cdcp",
     "note": "Don't qualify, or need a service the seniors' program doesn't cover? The CDCP may help; you use one program for each service.",
     "need": "no private dental insurance, family income under $90,000, and a CDCP application"
    },
    {
     "id": "drug-costs",
     "note": "Low-income seniors can also pay less for prescriptions through the Seniors Co-Payment Program.",
     "need": "an application and income at or below the same limits"
    }
   ],
   "id": "osdcp",
   "sources": [
    [
     "Ontario Seniors Dental Care Program (Ontario)",
     "https://www.ontario.ca/page/dental-care-low-income-seniors"
    ],
    [
     "Ontario Seniors Dental Care Program flyer (Ontario, July 29, 2026)",
     "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf"
    ],
    [
     "How the CDCP works with Ontario dental programs: fact sheet (Canada.ca, May 2026)",
     "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/providers/fact-sheet-on.html"
    ],
    [
     "Dental and oral health services (City of Toronto, modified November 16, 2026)",
     "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
    ],
    [
     "Dental care for seniors (ontario.ca)",
     "https://www.ontario.ca/page/dental-care-low-income-seniors"
    ]
   ]
  },
  {
   "name": "Free and low-cost dental care in Toronto",
   "short": "Free and low-cost dental care in Toronto",
   "level": "city",
   "levelNote": "City of Toronto (Toronto Public Health), with teaching and community clinics",
   "type": "C",
   "sit": [
    "dental",
    "nocoverage",
    "lowpay",
    "newcomer",
    "nohome"
   ],
   "callouts": [
    [
     "Urgent or life-threatening?",
     "Life-threatening (for example, trouble breathing, or you think someone could die): call 911 or go to the nearest emergency department. Urgent dental problems, like tooth pain, infection or a broken tooth: contact a dental clinic the same day. In Toronto, Toronto Public Health dental clinics treat dental pain and infection: call 416-338-7600."
    ]
   ],
   "lead": "Toronto Public Health runs free dental clinics for people who qualify for a government program, and can tell you which program fits. If you don't qualify, teaching and community clinics offer lower fees.",
   "max": "Free through a government dental program if you qualify; reduced fees at teaching and community clinics",
   "period": "City pages modified October and November 2026; clinic details checked November 30, 2026",
   "apply": "Call Toronto Public Health: 416-338-7600",
   "verified": "2026-11-30",
   "link": [
    "Dental and oral health services (toronto.ca)",
    "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
   ],
   "sections": [
    {
     "h": "Start here: Toronto Public Health",
     "q": [
      {
       "q": "Who to call",
       "a": "Toronto Public Health's dental line, 416-338-7600, explains your options, checks which government program you may qualify for, helps you enrol, and connects you to the right clinic. Staff speak many languages, and interpretation is available.",
       "l": "c",
       "s": [
        [
         "Dental and oral health services (City of Toronto, modified November 16, 2026)",
         "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
        ]
       ]
      },
      {
       "q": "What the clinics do",
       "a": "25 dental clinics and 2 wheelchair-accessible mobile clinics: exams and x-rays, fillings, cleaning, some root canals, extractions, emergency and urgent care for pain or cavities, and dentures (lab fees may apply, depending on your program).",
       "l": "c",
       "s": [
        [
         "Dental and oral health services (City of Toronto, modified November 16, 2026)",
         "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
        ]
       ]
      },
      {
       "q": "Who they serve",
       "a": "Toronto residents who don't have private dental insurance and can't pay for dental care. Exact rules depend on the program: the Ontario Seniors Dental Care Program, Healthy Smiles Ontario, Ontario Works, the Canadian Dental Care Plan, ODSP, Non-Insured Health Benefits (First Nations and Inuit) and the Interim Federal Health Program (refugee claimants). Seniors found not eligible for the seniors' program may still qualify for the City's own dental programs. Staff decide if you qualify; it isn't automatic.",
       "l": "c",
       "s": [
        [
         "Dental and oral health services (City of Toronto, modified November 16, 2026)",
         "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
        ]
       ]
      },
      {
       "q": "What to bring",
       "a": "Your Ontario health card, photo ID, proof of address, a list of your medications, and any card or letter from a dental program. You have to be assessed in person at a clinic.",
       "l": "c",
       "s": [
        [
         "Dental and oral health services (City of Toronto, modified November 16, 2026)",
         "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
        ]
       ]
      },
      {
       "q": "No health card or ID?",
       "a": "The City's page asks you to bring a health card and photo ID, but doesn't say whether you can be seen without them. Call 416-338-7600 and ask before you go.",
       "l": "n",
       "s": [
        [
         "Dental and oral health services (City of Toronto, modified November 16, 2026)",
         "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
        ]
       ]
      }
     ]
    },
    {
     "h": "Urgent dental care",
     "q": [
      {
       "q": "Dental pain, infection or a broken tooth",
       "a": "Toronto Public Health clinics treat dental emergencies: pain relief, prescriptions, temporary or permanent fillings, draining an infection, extractions, or a referral. Call 416-338-7600 or a clinic near you.",
       "l": "c",
       "s": [
        [
         "Dental and oral health services (City of Toronto, modified November 16, 2026)",
         "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
        ]
       ]
      },
      {
       "q": "Children",
       "a": "Healthy Smiles Ontario has an emergency and essential care stream for children whose families would face hardship paying. Ask a dentist or Toronto Public Health.",
       "l": "c",
       "s": [
        [
         "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
         "https://www.ontario.ca/page/get-dental-care"
        ]
       ]
      },
      {
       "q": "University of Toronto emergency clinic",
       "a": "The Faculty of Dentistry has an emergency clinic for urgent pain or swelling, with reduced fees. See its patient page for how to book.",
       "l": "c",
       "s": [
        [
         "Patient clinics, Faculty of Dentistry, University of Toronto",
         "https://patients.dentistry.utoronto.ca/patient-info"
        ]
       ]
      },
      {
       "q": "Life-threatening",
       "a": "If you think someone's life is in danger, for example trouble breathing, call 911 or go to the nearest emergency department.",
       "l": "g",
       "s": []
      }
     ]
    },
    {
     "h": "Low-cost clinics if you don't qualify",
     "q": [
      {
       "q": "University of Toronto Faculty of Dentistry",
       "a": "Students treat patients under supervision, for reduced fees (less than most private clinics for most services). Accepting new patients and all insurance, including the CDCP. Main clinics at 124 Edward St. (the 101 Elm St. entrance is closed for renovations) and a satellite clinic at 777 Bay St.",
       "l": "c",
       "s": [
        [
         "Patient clinics, Faculty of Dentistry, University of Toronto",
         "https://patients.dentistry.utoronto.ca/patient-info"
        ]
       ]
      },
      {
       "q": "Filling the Gap Dental Outreach (Rexdale and Scarborough)",
       "a": "Affordable urgent dental care for people with no public or private dental coverage and adjusted family net income under $70,000. People with CDCP coverage can't be seen. Email the clinic to be screened first; everyone must be approved before booking.",
       "l": "c",
       "s": [
        [
         "Filling the Gap Dental Outreach",
         "https://www.fillingthegap.ca/"
        ],
        [
         "Low cost dental facilities (City of Toronto; list marked last updated January 2024)",
         "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/low-cost-dental-facilities/"
        ]
       ]
      },
      {
       "q": "George Brown Polytechnic WAVE Dental Clinic",
       "a": "Students offer low-cost cleanings, fillings, x-rays and denture services at 51 Dockside Dr. New patients register first, online, by email or by phone.",
       "l": "c",
       "s": [
        [
         "WAVE Dental Clinic (George Brown Polytechnic)",
         "https://www.georgebrown.ca/WAVE"
        ]
       ]
      },
      {
       "q": "Other clinics on the City's list",
       "a": "Parkdale Queen West Community Health Centre, Regent Park Community Centre and the West End Oral Health Centre (for low-income adults) are on the City's low-cost list, which says it was last updated in January 2024. Between hasn't been able to confirm their current services or hours: check the City's list and call before you go.",
       "l": "u",
       "s": [
        [
         "Low cost dental facilities (City of Toronto; list marked last updated January 2024)",
         "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/low-cost-dental-facilities/"
        ]
       ]
      },
      {
       "q": "Official link",
       "a": "Dental and oral health services (toronto.ca)",
       "l": "c",
       "s": [
        [
         "Dental and oral health services (toronto.ca)",
         "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
        ]
       ]
      }
     ]
    }
   ],
   "works": [
    {
     "id": "cdcp",
     "note": "No dental insurance and family income under $90,000? Apply for the CDCP.",
     "need": "a CDCP application and approval"
    },
    {
     "id": "healthy-smiles",
     "note": "Children 17 and under: Healthy Smiles Ontario.",
     "need": "family net income at or below the limit, or an Ontario Works, ODSP, ACSD or Temporary Care Assistance enrolment"
    },
    {
     "id": "osdcp",
     "note": "65 or older: the Ontario Seniors Dental Care Program.",
     "need": "income at or below the limit and no other dental benefits"
    }
   ],
   "id": "toronto-dental",
   "q": [
    {
     "q": "Who to call",
     "a": "Toronto Public Health's dental line, 416-338-7600, explains your options, checks which government program you may qualify for, helps you enrol, and connects you to the right clinic. Staff speak many languages, and interpretation is available.",
     "l": "c",
     "s": [
      [
       "Dental and oral health services (City of Toronto, modified November 16, 2026)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
      ]
     ]
    },
    {
     "q": "What the clinics do",
     "a": "25 dental clinics and 2 wheelchair-accessible mobile clinics: exams and x-rays, fillings, cleaning, some root canals, extractions, emergency and urgent care for pain or cavities, and dentures (lab fees may apply, depending on your program).",
     "l": "c",
     "s": [
      [
       "Dental and oral health services (City of Toronto, modified November 16, 2026)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
      ]
     ]
    },
    {
     "q": "Who they serve",
     "a": "Toronto residents who don't have private dental insurance and can't pay for dental care. Exact rules depend on the program: the Ontario Seniors Dental Care Program, Healthy Smiles Ontario, Ontario Works, the Canadian Dental Care Plan, ODSP, Non-Insured Health Benefits (First Nations and Inuit) and the Interim Federal Health Program (refugee claimants). Seniors found not eligible for the seniors' program may still qualify for the City's own dental programs. Staff decide if you qualify; it isn't automatic.",
     "l": "c",
     "s": [
      [
       "Dental and oral health services (City of Toronto, modified November 16, 2026)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
      ]
     ]
    },
    {
     "q": "What to bring",
     "a": "Your Ontario health card, photo ID, proof of address, a list of your medications, and any card or letter from a dental program. You have to be assessed in person at a clinic.",
     "l": "c",
     "s": [
      [
       "Dental and oral health services (City of Toronto, modified November 16, 2026)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
      ]
     ]
    },
    {
     "q": "No health card or ID?",
     "a": "The City's page asks you to bring a health card and photo ID, but doesn't say whether you can be seen without them. Call 416-338-7600 and ask before you go.",
     "l": "n",
     "s": [
      [
       "Dental and oral health services (City of Toronto, modified November 16, 2026)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
      ]
     ]
    },
    {
     "q": "Dental pain, infection or a broken tooth",
     "a": "Toronto Public Health clinics treat dental emergencies: pain relief, prescriptions, temporary or permanent fillings, draining an infection, extractions, or a referral. Call 416-338-7600 or a clinic near you.",
     "l": "c",
     "s": [
      [
       "Dental and oral health services (City of Toronto, modified November 16, 2026)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
      ]
     ]
    },
    {
     "q": "Children",
     "a": "Healthy Smiles Ontario has an emergency and essential care stream for children whose families would face hardship paying. Ask a dentist or Toronto Public Health.",
     "l": "c",
     "s": [
      [
       "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
       "https://www.ontario.ca/page/get-dental-care"
      ]
     ]
    },
    {
     "q": "University of Toronto emergency clinic",
     "a": "The Faculty of Dentistry has an emergency clinic for urgent pain or swelling, with reduced fees. See its patient page for how to book.",
     "l": "c",
     "s": [
      [
       "Patient clinics, Faculty of Dentistry, University of Toronto",
       "https://patients.dentistry.utoronto.ca/patient-info"
      ]
     ]
    },
    {
     "q": "Life-threatening",
     "a": "If you think someone's life is in danger, for example trouble breathing, call 911 or go to the nearest emergency department.",
     "l": "g",
     "s": []
    },
    {
     "q": "University of Toronto Faculty of Dentistry",
     "a": "Students treat patients under supervision, for reduced fees (less than most private clinics for most services). Accepting new patients and all insurance, including the CDCP. Main clinics at 124 Edward St. (the 101 Elm St. entrance is closed for renovations) and a satellite clinic at 777 Bay St.",
     "l": "c",
     "s": [
      [
       "Patient clinics, Faculty of Dentistry, University of Toronto",
       "https://patients.dentistry.utoronto.ca/patient-info"
      ]
     ]
    },
    {
     "q": "Filling the Gap Dental Outreach (Rexdale and Scarborough)",
     "a": "Affordable urgent dental care for people with no public or private dental coverage and adjusted family net income under $70,000. People with CDCP coverage can't be seen. Email the clinic to be screened first; everyone must be approved before booking.",
     "l": "c",
     "s": [
      [
       "Filling the Gap Dental Outreach",
       "https://www.fillingthegap.ca/"
      ],
      [
       "Low cost dental facilities (City of Toronto; list marked last updated January 2024)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/low-cost-dental-facilities/"
      ]
     ]
    },
    {
     "q": "George Brown Polytechnic WAVE Dental Clinic",
     "a": "Students offer low-cost cleanings, fillings, x-rays and denture services at 51 Dockside Dr. New patients register first, online, by email or by phone.",
     "l": "c",
     "s": [
      [
       "WAVE Dental Clinic (George Brown Polytechnic)",
       "https://www.georgebrown.ca/WAVE"
      ]
     ]
    },
    {
     "q": "Other clinics on the City's list",
     "a": "Parkdale Queen West Community Health Centre, Regent Park Community Centre and the West End Oral Health Centre (for low-income adults) are on the City's low-cost list, which says it was last updated in January 2024. Between hasn't been able to confirm their current services or hours: check the City's list and call before you go.",
     "l": "u",
     "s": [
      [
       "Low cost dental facilities (City of Toronto; list marked last updated January 2024)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/low-cost-dental-facilities/"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Dental and oral health services (toronto.ca)",
     "l": "c",
     "s": [
      [
       "Dental and oral health services (toronto.ca)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
      ]
     ]
    }
   ],
   "sources": [
    [
     "Dental and oral health services (City of Toronto, modified November 16, 2026)",
     "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
    ],
    [
     "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
     "https://www.ontario.ca/page/get-dental-care"
    ],
    [
     "Patient clinics, Faculty of Dentistry, University of Toronto",
     "https://patients.dentistry.utoronto.ca/patient-info"
    ],
    [
     "Filling the Gap Dental Outreach",
     "https://www.fillingthegap.ca/"
    ],
    [
     "Low cost dental facilities (City of Toronto; list marked last updated January 2024)",
     "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/low-cost-dental-facilities/"
    ],
    [
     "WAVE Dental Clinic (George Brown Polytechnic)",
     "https://www.georgebrown.ca/WAVE"
    ],
    [
     "Dental and oral health services (toronto.ca)",
     "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
    ]
   ]
  },
  {
   "name": "Prescription drug costs",
   "short": "Prescription drug costs: Ontario Drug Benefit, Seniors Co-Payment, OHIP+ and Exceptional Access",
   "level": "provincial",
   "type": "C",
   "sit": [
    "medical",
    "senior",
    "children",
    "student"
   ],
   "guide": "prescriptions",
   "guides": [
    "prescriptions"
   ],
   "lead": "Ontario pays for most prescriptions on its drug list for people 65 and older, people 24 and under without a private plan, people on Ontario Works or ODSP, and some others. Low-income seniors can pay less, and drugs that aren't on the list can sometimes be covered.",
   "max": "Free for most people 24 and under without a private plan. Low-income seniors: no deductible and up to $2 per prescription",
   "period": "Program year August 1, 2026 to July 31, 2027",
   "apply": "Show your health card at an Ontario pharmacy. The Seniors Co-Payment Program needs an application; the Exceptional Access Program is requested by your prescriber",
   "verified": "2026-11-30",
   "link": [
    "Get coverage for prescription drugs (ontario.ca)",
    "https://www.ontario.ca/page/get-coverage-prescription-drugs"
   ],
   "unconfirmed": [
    "The co-payment amount seniors pay per prescription for August 1, 2026 to July 31, 2027 hasn't been confirmed on an up-to-date official page, so Between doesn't show it. A co-payment may apply after the deductible; your pharmacist can tell you the current amount."
   ],
   "sections": [
    {
     "h": "Ontario Drug Benefit",
     "q": [
      {
       "q": "Who's covered",
       "a": "Ontario residents with a valid health card who are 65 or older, 24 or under without a private plan (OHIP+), on Ontario Works or ODSP, living in long-term care or a home for special care, getting professional home care services, or enrolled in the Trillium Drug Program. Prescriptions must be filled at an Ontario pharmacy.",
       "l": "c",
       "s": [
        [
         "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
         "https://www.ontario.ca/page/get-coverage-prescription-drugs"
        ]
       ]
      },
      {
       "q": "Seniors: deductible",
       "a": "Seniors with income above the Seniors Co-Payment Program limits pay a $100 deductible each program year (August 1 to July 31). In your first year, the deductible is lower, depending on your birth month.",
       "l": "c",
       "s": [
        [
         "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
         "https://www.ontario.ca/page/get-coverage-prescription-drugs"
        ],
        [
         "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
         "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
        ]
       ]
      },
      {
       "q": "Seniors: co-payment",
       "a": "After the deductible, seniors pay a co-payment for each prescription. The amount for 2026-27 isn't confirmed, so Between doesn't show it. Ask your pharmacist.",
       "l": "u",
       "s": [
        [
         "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
         "https://www.ontario.ca/page/get-coverage-prescription-drugs"
        ]
       ]
      },
      {
       "q": "Ontario Works, ODSP, home care and homes for special care",
       "a": "Up to $2 per prescription, with no deductible. Long-term care residents pay nothing. People 24 and under in these groups don't pay the $2.",
       "l": "c",
       "s": [
        [
         "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
         "https://www.ontario.ca/page/get-coverage-prescription-drugs"
        ]
       ]
      },
      {
       "q": "What's covered",
       "a": "Most drugs on the Ontario Drug Benefit list, including some allergy shots, epinephrine auto-injectors, diabetes test strips and help to quit smoking. Generic versions are covered first. Prescriptions filled outside Ontario aren't covered. Use Ontario's online coverage checker to look up a drug.",
       "l": "c",
       "s": [
        [
         "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
         "https://www.ontario.ca/page/get-coverage-prescription-drugs"
        ]
       ]
      },
      {
       "q": "How to use it",
       "a": "Show your health card at any Ontario pharmacy. At 65, coverage starts on the first day of the month after your birthday; a letter comes about 3 months before. Others are covered through the program they qualify for.",
       "l": "c",
       "s": [
        [
         "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
         "https://www.ontario.ca/page/get-coverage-prescription-drugs"
        ]
       ]
      }
     ]
    },
    {
     "h": "Seniors Co-Payment Program",
     "q": [
      {
       "q": "What it is",
       "a": "For low-income seniors: no $100 deductible, and up to $2 per prescription.",
       "l": "c",
       "s": [
        [
         "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
         "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
        ]
       ]
      },
      {
       "q": "Who qualifies",
       "a": "65 or older with an Ontario health card, and annual net income of $25,480 or less (single, or your spouse lives in long-term care or you live apart) or $42,290 or less combined (couple), for August 1, 2026 to July 31, 2027. Limits are reviewed each year.",
       "l": "c",
       "s": [
        [
         "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
         "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
        ]
       ]
      },
      {
       "q": "Is it automatic?",
       "a": "No. You have to apply. You can apply up to 3 months before you turn 65.",
       "l": "c",
       "s": [
        [
         "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
         "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
        ]
       ]
      },
      {
       "q": "How to apply",
       "a": "Use the online form, or ask for a paper form by phone (416-503-4586, toll-free 1-888-405-0405) or email (seniors@ontariodrugbenefit.ca). A spouse must sign too, and both of you consent to the CRA confirming your income. If you don't file taxes, send other proof of income; bank statements aren't accepted.",
       "l": "c",
       "s": [
        [
         "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
         "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
        ]
       ]
      },
      {
       "q": "Renewing",
       "a": "No need to reapply each year if the CRA confirmed your income. If you used other proof of income, send updated proof every year.",
       "l": "c",
       "s": [
        [
         "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
         "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
        ]
       ]
      },
      {
       "q": "Getting money back",
       "a": "Apply by September 30 to be paid back for eligible drugs from the previous program year. Send official pharmacy receipts (not cash register or credit card receipts) by October 31.",
       "l": "c",
       "s": [
        [
         "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
         "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
        ]
       ]
      }
     ]
    },
    {
     "h": "OHIP+ (24 and under)",
     "q": [
      {
       "q": "What it is",
       "a": "Free prescriptions on the Ontario Drug Benefit list for anyone 24 or under who has OHIP and isn't covered by a private plan.",
       "l": "c",
       "s": [
        [
         "Learn about OHIP+ (Ontario, updated February 11, 2026)",
         "https://www.ontario.ca/page/learn-about-ohip-plus"
        ]
       ]
      },
      {
       "q": "How to use it",
       "a": "No sign-up: take the health card or health card number to any Ontario pharmacy. The pharmacist may ask about private coverage.",
       "l": "c",
       "s": [
        [
         "Learn about OHIP+ (Ontario, updated February 11, 2026)",
         "https://www.ontario.ca/page/learn-about-ohip-plus"
        ]
       ]
      },
      {
       "q": "When it ends",
       "a": "On your 25th birthday, or when you get a private plan. Young people on Ontario Works, ODSP, long-term care or home care stay covered even with a private plan. If you have a private plan but high costs, look at the Trillium Drug Program.",
       "l": "c",
       "s": [
        [
         "Learn about OHIP+ (Ontario, updated February 11, 2026)",
         "https://www.ontario.ca/page/learn-about-ohip-plus"
        ]
       ]
      }
     ]
    },
    {
     "h": "Exceptional Access Program",
     "q": [
      {
       "q": "What it is",
       "a": "Case-by-case coverage for a drug that isn't on the Ontario Drug Benefit list.",
       "l": "c",
       "s": [
        [
         "Applying to the Exceptional Access Program (Ontario, updated October 20, 2025)",
         "https://www.ontario.ca/page/applying-exceptional-access-program"
        ]
       ]
      },
      {
       "q": "Who can use it",
       "a": "Only people already covered by an Ontario Drug Benefit program (by age, income through Trillium, where they live, or social assistance), with an Ontario prescriber and an Ontario Drug Benefit pharmacy.",
       "l": "c",
       "s": [
        [
         "Applying to the Exceptional Access Program (Ontario, updated October 20, 2025)",
         "https://www.ontario.ca/page/applying-exceptional-access-program"
        ]
       ]
      },
      {
       "q": "How to apply",
       "a": "Only your doctor or nurse practitioner can apply for you, online or by fax.",
       "l": "c",
       "s": [
        [
         "Applying to the Exceptional Access Program (Ontario, updated October 20, 2025)",
         "https://www.ontario.ca/page/applying-exceptional-access-program"
        ]
       ]
      },
      {
       "q": "How long it takes",
       "a": "3 days to 6 weeks. If you fill the prescription before approval and the request is refused, you won't be paid back. If it's approved, the drug may be covered for up to 30 working days before the request was received.",
       "l": "c",
       "s": [
        [
         "Applying to the Exceptional Access Program (Ontario, updated October 20, 2025)",
         "https://www.ontario.ca/page/applying-exceptional-access-program"
        ]
       ]
      },
      {
       "q": "Rare conditions",
       "a": "Drugs on neither list may be considered through the Compassionate Review Policy; your prescriber applies.",
       "l": "c",
       "s": [
        [
         "Applying to the Exceptional Access Program (Ontario, updated October 20, 2025)",
         "https://www.ontario.ca/page/applying-exceptional-access-program"
        ]
       ]
      },
      {
       "q": "Official link",
       "a": "Get coverage for prescription drugs (ontario.ca)",
       "l": "c",
       "s": [
        [
         "Get coverage for prescription drugs (ontario.ca)",
         "https://www.ontario.ca/page/get-coverage-prescription-drugs"
        ]
       ]
      }
     ]
    }
   ],
   "works": [
    {
     "id": "trillium-drug",
     "note": "Ages 25 to 64 with high drug costs, or a private plan that doesn't cover enough? See the Trillium Drug Program.",
     "need": "an application; household drug costs high compared with income"
    },
    {
     "id": "medical-tax-credits",
     "note": "Prescription costs you pay yourself may count toward the medical expense tax credit.",
     "need": "receipts and a tax return"
    }
   ],
   "id": "drug-costs",
   "q": [
    {
     "q": "Who's covered",
     "a": "Ontario residents with a valid health card who are 65 or older, 24 or under without a private plan (OHIP+), on Ontario Works or ODSP, living in long-term care or a home for special care, getting professional home care services, or enrolled in the Trillium Drug Program. Prescriptions must be filled at an Ontario pharmacy.",
     "l": "c",
     "s": [
      [
       "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
       "https://www.ontario.ca/page/get-coverage-prescription-drugs"
      ]
     ]
    },
    {
     "q": "Seniors: deductible",
     "a": "Seniors with income above the Seniors Co-Payment Program limits pay a $100 deductible each program year (August 1 to July 31). In your first year, the deductible is lower, depending on your birth month.",
     "l": "c",
     "s": [
      [
       "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
       "https://www.ontario.ca/page/get-coverage-prescription-drugs"
      ],
      [
       "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
      ]
     ]
    },
    {
     "q": "Seniors: co-payment",
     "a": "After the deductible, seniors pay a co-payment for each prescription. The amount for 2026-27 isn't confirmed, so Between doesn't show it. Ask your pharmacist.",
     "l": "u",
     "s": [
      [
       "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
       "https://www.ontario.ca/page/get-coverage-prescription-drugs"
      ]
     ]
    },
    {
     "q": "Ontario Works, ODSP, home care and homes for special care",
     "a": "Up to $2 per prescription, with no deductible. Long-term care residents pay nothing. People 24 and under in these groups don't pay the $2.",
     "l": "c",
     "s": [
      [
       "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
       "https://www.ontario.ca/page/get-coverage-prescription-drugs"
      ]
     ]
    },
    {
     "q": "What's covered",
     "a": "Most drugs on the Ontario Drug Benefit list, including some allergy shots, epinephrine auto-injectors, diabetes test strips and help to quit smoking. Generic versions are covered first. Prescriptions filled outside Ontario aren't covered. Use Ontario's online coverage checker to look up a drug.",
     "l": "c",
     "s": [
      [
       "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
       "https://www.ontario.ca/page/get-coverage-prescription-drugs"
      ]
     ]
    },
    {
     "q": "How to use it",
     "a": "Show your health card at any Ontario pharmacy. At 65, coverage starts on the first day of the month after your birthday; a letter comes about 3 months before. Others are covered through the program they qualify for.",
     "l": "c",
     "s": [
      [
       "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
       "https://www.ontario.ca/page/get-coverage-prescription-drugs"
      ]
     ]
    },
    {
     "q": "What it is",
     "a": "For low-income seniors: no $100 deductible, and up to $2 per prescription.",
     "l": "c",
     "s": [
      [
       "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
      ]
     ]
    },
    {
     "q": "Who qualifies",
     "a": "65 or older with an Ontario health card, and annual net income of $25,480 or less (single, or your spouse lives in long-term care or you live apart) or $42,290 or less combined (couple), for August 1, 2026 to July 31, 2027. Limits are reviewed each year.",
     "l": "c",
     "s": [
      [
       "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
      ]
     ]
    },
    {
     "q": "Is it automatic?",
     "a": "No. You have to apply. You can apply up to 3 months before you turn 65.",
     "l": "c",
     "s": [
      [
       "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Use the online form, or ask for a paper form by phone (416-503-4586, toll-free 1-888-405-0405) or email (seniors@ontariodrugbenefit.ca). A spouse must sign too, and both of you consent to the CRA confirming your income. If you don't file taxes, send other proof of income; bank statements aren't accepted.",
     "l": "c",
     "s": [
      [
       "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
      ]
     ]
    },
    {
     "q": "Renewing",
     "a": "No need to reapply each year if the CRA confirmed your income. If you used other proof of income, send updated proof every year.",
     "l": "c",
     "s": [
      [
       "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
      ]
     ]
    },
    {
     "q": "Getting money back",
     "a": "Apply by September 30 to be paid back for eligible drugs from the previous program year. Send official pharmacy receipts (not cash register or credit card receipts) by October 31.",
     "l": "c",
     "s": [
      [
       "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
      ]
     ]
    },
    {
     "q": "What it is",
     "a": "Free prescriptions on the Ontario Drug Benefit list for anyone 24 or under who has OHIP and isn't covered by a private plan.",
     "l": "c",
     "s": [
      [
       "Learn about OHIP+ (Ontario, updated February 11, 2026)",
       "https://www.ontario.ca/page/learn-about-ohip-plus"
      ]
     ]
    },
    {
     "q": "How to use it",
     "a": "No sign-up: take the health card or health card number to any Ontario pharmacy. The pharmacist may ask about private coverage.",
     "l": "c",
     "s": [
      [
       "Learn about OHIP+ (Ontario, updated February 11, 2026)",
       "https://www.ontario.ca/page/learn-about-ohip-plus"
      ]
     ]
    },
    {
     "q": "When it ends",
     "a": "On your 25th birthday, or when you get a private plan. Young people on Ontario Works, ODSP, long-term care or home care stay covered even with a private plan. If you have a private plan but high costs, look at the Trillium Drug Program.",
     "l": "c",
     "s": [
      [
       "Learn about OHIP+ (Ontario, updated February 11, 2026)",
       "https://www.ontario.ca/page/learn-about-ohip-plus"
      ]
     ]
    },
    {
     "q": "What it is",
     "a": "Case-by-case coverage for a drug that isn't on the Ontario Drug Benefit list.",
     "l": "c",
     "s": [
      [
       "Applying to the Exceptional Access Program (Ontario, updated October 20, 2025)",
       "https://www.ontario.ca/page/applying-exceptional-access-program"
      ]
     ]
    },
    {
     "q": "Who can use it",
     "a": "Only people already covered by an Ontario Drug Benefit program (by age, income through Trillium, where they live, or social assistance), with an Ontario prescriber and an Ontario Drug Benefit pharmacy.",
     "l": "c",
     "s": [
      [
       "Applying to the Exceptional Access Program (Ontario, updated October 20, 2025)",
       "https://www.ontario.ca/page/applying-exceptional-access-program"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Only your doctor or nurse practitioner can apply for you, online or by fax.",
     "l": "c",
     "s": [
      [
       "Applying to the Exceptional Access Program (Ontario, updated October 20, 2025)",
       "https://www.ontario.ca/page/applying-exceptional-access-program"
      ]
     ]
    },
    {
     "q": "How long it takes",
     "a": "3 days to 6 weeks. If you fill the prescription before approval and the request is refused, you won't be paid back. If it's approved, the drug may be covered for up to 30 working days before the request was received.",
     "l": "c",
     "s": [
      [
       "Applying to the Exceptional Access Program (Ontario, updated October 20, 2025)",
       "https://www.ontario.ca/page/applying-exceptional-access-program"
      ]
     ]
    },
    {
     "q": "Rare conditions",
     "a": "Drugs on neither list may be considered through the Compassionate Review Policy; your prescriber applies.",
     "l": "c",
     "s": [
      [
       "Applying to the Exceptional Access Program (Ontario, updated October 20, 2025)",
       "https://www.ontario.ca/page/applying-exceptional-access-program"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Get coverage for prescription drugs (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Get coverage for prescription drugs (ontario.ca)",
       "https://www.ontario.ca/page/get-coverage-prescription-drugs"
      ]
     ]
    }
   ],
   "sources": [
    [
     "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
     "https://www.ontario.ca/page/get-coverage-prescription-drugs"
    ],
    [
     "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
     "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment"
    ],
    [
     "Learn about OHIP+ (Ontario, updated February 11, 2026)",
     "https://www.ontario.ca/page/learn-about-ohip-plus"
    ],
    [
     "Applying to the Exceptional Access Program (Ontario, updated October 20, 2025)",
     "https://www.ontario.ca/page/applying-exceptional-access-program"
    ],
    [
     "Get coverage for prescription drugs (ontario.ca)",
     "https://www.ontario.ca/page/get-coverage-prescription-drugs"
    ]
   ]
  },
  {
   "name": "What OHIP covers",
   "short": "What OHIP covers",
   "level": "provincial",
   "type": "C",
   "sit": [
    "medical",
    "nocoverage",
    "newcomer",
    "nohome"
   ],
   "guide": "ohip",
   "guides": [
    "ohip",
    "health-no-ohip"
   ],
   "brief": true,
   "lead": "OHIP pays for medically necessary doctor and hospital care. It doesn't pay for most dental care, prescriptions outside hospital, glasses, or care from most non-doctors outside hospital.",
   "max": "Medically necessary doctor and hospital care at no cost to you",
   "period": "Ontario page updated November 9, 2026",
   "apply": "Apply for OHIP in person at ServiceOntario; there's no waiting period",
   "verified": "2026-11-30",
   "link": [
    "What OHIP covers (ontario.ca)",
    "https://www.ontario.ca/page/what-ohip-covers"
   ],
   "q": [
    {
     "q": "Doctors",
     "a": "The full cost of medically necessary visits, in person or by video or phone, including walk-in clinics.",
     "l": "c",
     "s": [
      [
       "What OHIP covers (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    },
    {
     "q": "Hospital",
     "a": "Doctors, nurses, tests, meals and a standard room, and drugs while you're an in-patient. A private or semi-private room costs extra. Drugs after you go home aren't covered by OHIP.",
     "l": "c",
     "s": [
      [
       "What OHIP covers (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    },
    {
     "q": "Lab tests",
     "a": "Medically necessary tests in a hospital, or in a community lab with an order. Some tests, like PSA or vitamin D, are covered only in certain situations; otherwise you pay.",
     "l": "c",
     "s": [
      [
       "What OHIP covers (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    },
    {
     "q": "Eye exams",
     "a": "19 and under: 1 major exam every 12 months. 20 to 64: only with certain medical conditions, such as diabetes or glaucoma. 65 and older: 1 major exam every 18 months. Glasses aren't covered. See the eye exams and glasses page.",
     "l": "c",
     "s": [
      [
       "What OHIP covers (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    },
    {
     "q": "Ambulance",
     "a": "A $45 co-payment for a medically necessary ambulance trip within Ontario, if you have a valid Ontario health card. No co-payment for people on Ontario Works or ODSP, people getting professional home care services, residents of long-term care or homes for special care, and hospital-to-hospital transfers. An ambulance trip that isn't medically necessary isn't covered.",
     "l": "c",
     "s": [
      [
       "Ambulance fees (City of Toronto)",
       "https://www.toronto.ca/community-people/public-safety-alerts/understanding-emergency-services/bills-related-to-ambulance-transport/"
      ],
      [
       "Ontario Regulation 552 under the Health Insurance Act, section 15 (ambulance co-payment exemptions)",
       "https://www.ontario.ca/laws/regulation/900552"
      ]
     ]
    },
    {
     "q": "Podiatry (foot care)",
     "a": "OHIP pays $7 to $16 of each visit to a registered podiatrist, up to $135 a year, plus $30 for x-rays. You pay the rest.",
     "l": "c",
     "s": [
      [
       "What OHIP covers (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    },
    {
     "q": "Dental surgery in hospital",
     "a": "Only some complex surgery, such as fracture repair or tumour removal. Dental care in a dentist's office isn't covered: see the dental programs.",
     "l": "c",
     "s": [
      [
       "What OHIP covers (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    },
    {
     "q": "Not covered",
     "a": "Prescriptions outside hospital, dental care at a dentist's office, glasses and contact lenses, cosmetic surgery, and most care outside hospital from providers who aren't doctors (for example private physiotherapy or counselling). Government-funded physiotherapy and help with prescriptions are available for some groups.",
     "l": "c",
     "s": [
      [
       "What OHIP covers (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    },
    {
     "q": "Charged for a covered service?",
     "a": "Clinics can't charge you for an OHIP-covered service, or for faster access to one. Report it to the Ministry of Health at 1-888-662-6613; if you paid for an insured service, the ministry makes sure the money is returned.",
     "l": "c",
     "s": [
      [
       "What OHIP covers (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    },
    {
     "q": "No waiting period",
     "a": "If you're eligible for OHIP, coverage starts once you're approved; there's no longer a waiting period. Apply in person at ServiceOntario.",
     "l": "c",
     "s": [
      [
       "Apply for OHIP and get a health card (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/apply-ohip-and-get-health-card"
      ]
     ]
    },
    {
     "q": "No OHIP yet?",
     "a": "Health811 gives free nurse advice without a health card. In an emergency, go to a hospital, but without any health coverage you'll be billed. See Between's guide to getting care without OHIP.",
     "l": "c",
     "s": [
      [
       "Apply for OHIP and get a health card (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/apply-ohip-and-get-health-card"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "What OHIP covers (ontario.ca)",
     "l": "c",
     "s": [
      [
       "What OHIP covers (ontario.ca)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    }
   ],
   "related": [
    {
     "label": "Get an Ontario health card",
     "href": "#/guide/ohip",
     "note": "How to apply, and the documents you need."
    },
    {
     "label": "Replace your health card",
     "href": "#/guide/ohip-replace",
     "note": "If your card is lost, stolen or expired."
    },
    {
     "label": "Get health care without OHIP",
     "href": "#/guide/health-no-ohip",
     "note": "Care you can use now."
    },
    {
     "label": "Health coverage for refugee claimants (IFHP)",
     "href": "#/guide/ifhp",
     "note": "Temporary federal coverage."
    }
   ],
   "works": [
    {
     "id": "drug-costs",
     "note": "Prescriptions outside hospital aren't covered by OHIP. See who Ontario helps with drug costs.",
     "need": "being in one of the eligible groups"
    },
    {
     "id": "physio",
     "note": "Physiotherapy is free at government-funded clinics for some groups.",
     "need": "being 65+, 19 or under, recently in hospital, or on Ontario Works or ODSP"
    },
    {
     "id": "eye-care",
     "note": "Eye exams and glasses: what's covered by age and program.",
     "need": ""
    }
   ],
   "id": "ohip-coverage",
   "sources": [
    [
     "What OHIP covers (Ontario, updated November 9, 2026)",
     "https://www.ontario.ca/page/what-ohip-covers"
    ],
    [
     "Ambulance fees (City of Toronto)",
     "https://www.toronto.ca/community-people/public-safety-alerts/understanding-emergency-services/bills-related-to-ambulance-transport/"
    ],
    [
     "Ontario Regulation 552 under the Health Insurance Act, section 15 (ambulance co-payment exemptions)",
     "https://www.ontario.ca/laws/regulation/900552"
    ],
    [
     "Apply for OHIP and get a health card (Ontario, updated November 9, 2026)",
     "https://www.ontario.ca/page/apply-ohip-and-get-health-card"
    ],
    [
     "What OHIP covers (ontario.ca)",
     "https://www.ontario.ca/page/what-ohip-covers"
    ]
   ]
  },
  {
   "name": "Eye exams and glasses",
   "short": "Eye exams and glasses",
   "level": "provincial",
   "type": "C",
   "sit": [
    "medical",
    "senior",
    "children"
   ],
   "brief": true,
   "lead": "OHIP pays for eye exams for children, seniors and people with certain medical conditions. OHIP doesn't pay for glasses, but Ontario Works, ODSP and the Assistive Devices Program help some people.",
   "max": "Free eye exams for people 19 and under and 65 and older (one major exam a year, or every 18 months at 65+)",
   "period": "Ontario page updated November 9, 2026",
   "apply": "Book with an optometrist and show your health card",
   "verified": "2026-11-30",
   "link": [
    "What OHIP covers: optometry (ontario.ca)",
    "https://www.ontario.ca/page/what-ohip-covers"
   ],
   "q": [
    {
     "q": "19 and under",
     "a": "OHIP covers 1 major eye exam every 12 months, plus any minor assessments needed.",
     "l": "c",
     "s": [
      [
       "What OHIP covers (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    },
    {
     "q": "20 to 64",
     "a": "OHIP covers eye exams only if you have an eligible medical condition, such as diabetes, glaucoma, cataracts or certain retinal diseases: 1 major exam every 12 months and 2 follow-ups.",
     "l": "c",
     "s": [
      [
       "What OHIP covers (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    },
    {
     "q": "65 and older",
     "a": "OHIP covers 1 major eye exam every 18 months and 2 follow-ups, even without a medical condition.",
     "l": "c",
     "s": [
      [
       "What OHIP covers (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    },
    {
     "q": "Glasses and contact lenses",
     "a": "Not covered by OHIP.",
     "l": "c",
     "s": [
      [
       "What OHIP covers (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    },
    {
     "q": "Ontario Works: eye exams",
     "a": "Routine eye exams every 24 months if OHIP doesn't cover them.",
     "l": "c",
     "s": [
      [
       "Ontario Works health-related benefits (Ontario)",
       "https://www.ontario.ca/page/ontario-works-health-related-benefits"
      ]
     ]
    },
    {
     "q": "Ontario Works: glasses",
     "a": "Glasses aren't listed on the Ontario Works health benefits page we checked. Ask your caseworker.",
     "l": "n",
     "s": [
      [
       "Ontario Works health-related benefits (Ontario)",
       "https://www.ontario.ca/page/ontario-works-health-related-benefits"
      ]
     ]
    },
    {
     "q": "ODSP",
     "a": "Eye exams every 2 years and glasses every 3 years, if OHIP doesn't cover them.",
     "l": "c",
     "s": [
      [
       "ODSP health and disability benefits (Ontario)",
       "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
      ]
     ]
    },
    {
     "q": "Children with severe disabilities",
     "a": "Families on Assistance for Children with Severe Disabilities can get help with vision care for the child.",
     "l": "c",
     "s": [
      [
       "Assistance for Children with Severe Disabilities (Ontario)",
       "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
      ]
     ]
    },
    {
     "q": "Low vision",
     "a": "The Assistive Devices Program helps pay for visual aids for people with long-term vision loss. Regular glasses aren't an ADP device.",
     "l": "c",
     "s": [
      [
       "Assistive Devices Program (Ontario)",
       "https://www.ontario.ca/page/assistive-devices-program"
      ]
     ]
    },
    {
     "q": "Other help with glasses",
     "a": "Between didn't find a general government program that pays for glasses for adults outside the groups above. Other help, such as community programs, may exist; Between hasn't verified any yet.",
     "l": "n",
     "s": []
    },
    {
     "q": "Official link",
     "a": "What OHIP covers: optometry (ontario.ca)",
     "l": "c",
     "s": [
      [
       "What OHIP covers: optometry (ontario.ca)",
       "https://www.ontario.ca/page/what-ohip-covers"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "ontario-works",
     "note": "Ontario Works health benefits include eye exams.",
     "need": "Ontario Works eligibility"
    },
    {
     "id": "odsp",
     "note": "ODSP health benefits include eye exams and glasses.",
     "need": "ODSP eligibility"
    },
    {
     "id": "adp",
     "note": "The Assistive Devices Program helps pay for visual aids.",
     "need": "long-term vision loss and an ADP-registered assessor"
    }
   ],
   "id": "eye-care",
   "sources": [
    [
     "What OHIP covers (Ontario, updated November 9, 2026)",
     "https://www.ontario.ca/page/what-ohip-covers"
    ],
    [
     "Ontario Works health-related benefits (Ontario)",
     "https://www.ontario.ca/page/ontario-works-health-related-benefits"
    ],
    [
     "ODSP health and disability benefits (Ontario)",
     "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits"
    ],
    [
     "Assistance for Children with Severe Disabilities (Ontario)",
     "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"
    ],
    [
     "Assistive Devices Program (Ontario)",
     "https://www.ontario.ca/page/assistive-devices-program"
    ],
    [
     "What OHIP covers: optometry (ontario.ca)",
     "https://www.ontario.ca/page/what-ohip-covers"
    ]
   ]
  },
  {
   "name": "Government-funded physiotherapy",
   "short": "Government-funded physiotherapy",
   "level": "provincial",
   "type": "C",
   "sit": [
    "medical",
    "senior",
    "disability",
    "children"
   ],
   "brief": true,
   "lead": "Free physiotherapy at government-funded clinics for people 65 and older, 19 and under, people recently in hospital, and people on Ontario Works or ODSP.",
   "max": "No fee if you're eligible",
   "period": "Ontario pages updated February and November 2026",
   "apply": "Contact a government-funded clinic; it assesses you",
   "verified": "2026-11-30",
   "link": [
    "Get physiotherapy (ontario.ca)",
    "https://www.ontario.ca/page/get-physiotherapy"
   ],
   "q": [
    {
     "q": "Who qualifies",
     "a": "With a valid Ontario health card: people 65 or older; people 19 or under; people of any age after an overnight hospital stay or day surgery in the last 12 months, for that condition; long-term care residents 18 or older. People on Ontario Works or ODSP qualify at any age, without a health card. If none of these apply, the government won't pay for your physiotherapy.",
     "l": "c",
     "s": [
      [
       "Get physiotherapy (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/get-physiotherapy"
      ],
      [
       "Physiotherapy clinics, government-funded (Ontario, updated February 3, 2026)",
       "https://www.ontario.ca/page/physiotherapy-clinics-government-funded"
      ]
     ]
    },
    {
     "q": "Cost",
     "a": "There's no fee if you're eligible. Some clinics also sell other services, like massage therapy, that you'd pay for.",
     "l": "c",
     "s": [
      [
       "Physiotherapy clinics, government-funded (Ontario, updated February 3, 2026)",
       "https://www.ontario.ca/page/physiotherapy-clinics-government-funded"
      ]
     ]
    },
    {
     "q": "How many visits",
     "a": "Ontario's pages don't say how many visits are covered.",
     "l": "n",
     "s": [
      [
       "Physiotherapy clinics, government-funded (Ontario, updated February 3, 2026)",
       "https://www.ontario.ca/page/physiotherapy-clinics-government-funded"
      ]
     ]
    },
    {
     "q": "Where to go",
     "a": "Choose a clinic from Ontario's list of government-funded physiotherapy clinics and call to book. The clinic assesses whether you qualify. Bring your health card if you have one.",
     "l": "c",
     "s": [
      [
       "Physiotherapy clinics, government-funded (Ontario, updated February 3, 2026)",
       "https://www.ontario.ca/page/physiotherapy-clinics-government-funded"
      ],
      [
       "Publicly-funded physiotherapy clinic locations (Ontario)",
       "https://www.ontario.ca/page/publicly-funded-physiotherapy-clinic-locations"
      ]
     ]
    },
    {
     "q": "Physiotherapy at home",
     "a": "65 or older and need physiotherapy at home (including a retirement home)? Contact Ontario Health atHome: 1-833-515-1234.",
     "l": "c",
     "s": [
      [
       "Get physiotherapy (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/get-physiotherapy"
      ]
     ]
    },
    {
     "q": "In long-term care",
     "a": "Ask the home's doctor or nurse practitioner; they refer you to a physiotherapist as part of your care plan.",
     "l": "c",
     "s": [
      [
       "Get physiotherapy (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/get-physiotherapy"
      ]
     ]
    },
    {
     "q": "Exercise and falls prevention",
     "a": "Free classes in the community: find them through Health811 or INFOline at 1-888-910-1999.",
     "l": "c",
     "s": [
      [
       "Get physiotherapy (Ontario, updated November 9, 2026)",
       "https://www.ontario.ca/page/get-physiotherapy"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Get physiotherapy (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Get physiotherapy (ontario.ca)",
       "https://www.ontario.ca/page/get-physiotherapy"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "home-care",
     "note": "Need care at home after an illness or surgery? Ontario Health atHome assesses home care needs.",
     "need": "an assessment by a care coordinator"
    },
    {
     "id": "adp",
     "note": "Need a walker or wheelchair? The Assistive Devices Program can help pay.",
     "need": "an assessment by an ADP-registered professional"
    }
   ],
   "id": "physio",
   "sources": [
    [
     "Get physiotherapy (Ontario, updated November 9, 2026)",
     "https://www.ontario.ca/page/get-physiotherapy"
    ],
    [
     "Physiotherapy clinics, government-funded (Ontario, updated February 3, 2026)",
     "https://www.ontario.ca/page/physiotherapy-clinics-government-funded"
    ],
    [
     "Publicly-funded physiotherapy clinic locations (Ontario)",
     "https://www.ontario.ca/page/publicly-funded-physiotherapy-clinic-locations"
    ],
    [
     "Get physiotherapy (ontario.ca)",
     "https://www.ontario.ca/page/get-physiotherapy"
    ]
   ]
  },
  {
   "name": "Home and community care",
   "short": "Home care (Ontario Health atHome)",
   "level": "provincial",
   "type": "C",
   "sit": [
    "medical",
    "senior",
    "disability",
    "caregiver"
   ],
   "guide": "ltc",
   "guides": [
    "ltc"
   ],
   "brief": true,
   "svc": "svc-ohah",
   "lead": "Ontario pays for care at home for people of any age who need it, after an assessment: nursing, therapy, personal support and some homemaking. Ontario Health atHome arranges it.",
   "max": "Home care from Ontario Health atHome is paid by the government. Community support services may have a fee",
   "period": "Ontario page updated May 5, 2026",
   "apply": "Call Ontario Health atHome: 1-833-515-1234",
   "verified": "2026-11-30",
   "link": [
    "Home and community care (ontario.ca)",
    "https://www.ontario.ca/page/home-community-care"
   ],
   "q": [
    {
     "q": "What it is",
     "a": "Care at home, at school or in the community for people who need support, including people with chronic conditions, people recovering after hospital, people needing palliative care, and people with disabilities who need long-term help to stay safe at home.",
     "l": "c",
     "s": [
      [
       "Home and community care (Ontario, updated May 5, 2026)",
       "https://www.ontario.ca/page/home-community-care"
      ]
     ]
    },
    {
     "q": "What you can get",
     "a": "Nursing, physiotherapy, occupational therapy, speech therapy, social work, help with healthy eating, personal support (bathing, dressing, eating, toileting), and homemaking if you also get personal support or need constant supervision.",
     "l": "c",
     "s": [
      [
       "Home and community care (Ontario, updated May 5, 2026)",
       "https://www.ontario.ca/page/home-community-care"
      ]
     ]
    },
    {
     "q": "Who qualifies",
     "a": "A care coordinator decides after assessing your needs, based on what's available in your area. Ontario's page doesn't mention an income test.",
     "l": "c",
     "s": [
      [
       "Home and community care (Ontario, updated May 5, 2026)",
       "https://www.ontario.ca/page/home-community-care"
      ]
     ]
    },
    {
     "q": "Cost",
     "a": "If you qualify, the Ontario government pays for home care. Community support services, like meals, rides, adult day programs and respite, may have a fee or co-payment; amounts aren't listed.",
     "l": "c",
     "s": [
      [
       "Home and community care (Ontario, updated May 5, 2026)",
       "https://www.ontario.ca/page/home-community-care"
      ]
     ]
    },
    {
     "q": "How to start",
     "a": "Call Ontario Health atHome at 1-833-515-1234. A care coordinator assesses your needs, may visit your home, and makes a care plan with you and anyone you choose, like a family member.",
     "l": "c",
     "s": [
      [
       "Home and community care (Ontario, updated May 5, 2026)",
       "https://www.ontario.ca/page/home-community-care"
      ],
      [
       "Ontario Health atHome",
       "https://ontariohealthathome.ca/"
      ]
     ]
    },
    {
     "q": "Choosing your own provider",
     "a": "Some people, such as children with complex medical needs or adults with an acquired brain injury, may get funding to hire their own provider (family-managed or self-directed care).",
     "l": "c",
     "s": [
      [
       "Home and community care (Ontario, updated May 5, 2026)",
       "https://www.ontario.ca/page/home-community-care"
      ]
     ]
    },
    {
     "q": "If you're refused",
     "a": "Make a complaint to Ontario Health atHome. You can also appeal a decision about your eligibility, your care plan or the amount of care to the Health Services Appeal and Review Board: 416-327-8512 or 1-866-282-2179.",
     "l": "c",
     "s": [
      [
       "Home and community care (Ontario, updated May 5, 2026)",
       "https://www.ontario.ca/page/home-community-care"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Home and community care (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Home and community care (ontario.ca)",
       "https://www.ontario.ca/page/home-community-care"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "enhanced-respite",
     "note": "Caring at home for a medically fragile child? See Enhanced Respite.",
     "need": "a request through your regional office"
    },
    {
     "id": "caregiver-credits",
     "note": "Caring for a relative? You may be able to claim caregiver amounts on your tax return.",
     "need": "a relative who depends on you because of an impairment"
    },
    {
     "id": "physio",
     "note": "Physiotherapy at home for people 65 and older is arranged through Ontario Health atHome.",
     "need": "an assessment"
    }
   ],
   "id": "home-care",
   "sources": [
    [
     "Home and community care (Ontario, updated May 5, 2026)",
     "https://www.ontario.ca/page/home-community-care"
    ],
    [
     "Ontario Health atHome",
     "https://ontariohealthathome.ca/"
    ],
    [
     "Home and community care (ontario.ca)",
     "https://www.ontario.ca/page/home-community-care"
    ]
   ]
  },
  {
   "name": "Old Age Security pension",
   "short": "Old Age Security (OAS)",
   "level": "federal",
   "type": "E",
   "sit": [
    "senior"
   ],
   "guide": "oas-gis",
   "guides": [
    "oas-gis"
   ],
   "lead": "A monthly pension from the Government of Canada starting at 65. You don't need to have worked. Most people are enrolled automatically.",
   "max": "Up to $762.50 a month (65 to 74) or $838.75 (75 and older), with a full pension",
   "period": "October to December 2026; amounts rise with the cost of living each January, April, July and October",
   "apply": "Usually automatic: watch for a letter around your 64th birthday. Otherwise apply online or by paper form",
   "verified": "2026-11-30",
   "link": [
    "Old Age Security (canada.ca)",
    "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A monthly pension for people 65 and older. It's taxable income. You can get it even if you've never worked or are still working.",
     "l": "c",
     "s": [
      [
       "Old Age Security: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html"
      ],
      [
       "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "65 or older. Living in Canada: a Canadian citizen or legal resident when your pension is approved, and at least 10 years living in Canada since age 18. Living outside Canada: at least 20 years in Canada after 18.",
     "l": "c",
     "s": [
      [
       "Old Age Security: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Annual net world income (2025) under $152,062 at 65 to 74, or under $157,923 at 75 and older. If your net income is over $93,454 (2025), you may have to pay back part or all of the pension (the recovery tax). You must file a tax return every year.",
     "l": "c",
     "s": [
      [
       "Old Age Security: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html"
      ],
      [
       "Old Age Security: how much you could receive (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/benefit-amount.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "65 or older. A full pension needs 40 years in Canada after 18; with 10 to 39 years you get a partial pension (years in Canada divided by 40).",
     "l": "c",
     "s": [
      [
       "Old Age Security: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html"
      ],
      [
       "Old Age Security: how much you could receive (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/benefit-amount.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Full pension, October to December 2026: up to $762.50 a month at 65 to 74, and up to $838.75 at 75 and older (a permanent 10% increase from the month after your 75th birthday). If you delay starting after 65, payments go up 0.6% a month, up to 36% at 70.",
     "l": "c",
     "s": [
      [
       "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
      ],
      [
       "Old Age Security: when to start (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html"
      ],
      [
       "Old Age Security: how much you could receive (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/benefit-amount.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly, for life. Amounts are reviewed every January, April, July and October and don't go down if the cost of living falls.",
     "l": "c",
     "s": [
      [
       "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
      ],
      [
       "Old Age Security: how much you could receive (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/benefit-amount.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "If you're already over 65 when you apply, you may get up to 11 months of back payments.",
     "l": "c",
     "s": [
      [
       "Old Age Security: when to start (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "Low income? You may also get the Guaranteed Income Supplement (GIS), and in Ontario, GAINS. Delaying OAS doesn't increase the GIS or the Allowance. OAS is separate from the CPP; you can get both.",
     "l": "c",
     "s": [
      [
       "Old Age Security: when to start (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html"
      ],
      [
       "Guaranteed Income Supplement: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/eligibility.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "If you need to apply: your SIN, your spouse's or partner's SIN and date of birth, where you've lived since 18, your preferred start date, banking information, and income details if you haven't filed taxes.",
     "l": "c",
     "s": [
      [
       "Old Age Security: apply, delay or change your start date (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/apply.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "If Service Canada has your information, you get an enrolment letter around your 64th birthday and don't need to apply. No letter a month after your 64th birthday? Contact Service Canada: 1-800-277-9914 (TTY 1-800-255-4786), Monday to Friday, 8:30 a.m. to 4:30 p.m. You can apply online through My Service Canada Account or with a paper form.",
     "l": "c",
     "s": [
      [
       "Old Age Security: apply, delay or change your start date (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/apply.html"
      ],
      [
       "Contact Old Age Security (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/corporate/contact/oas.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Old Age Security (canada.ca)",
     "l": "c",
     "s": [
      [
       "Old Age Security (canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security.html"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "gis-allowance",
     "note": "Low income? The Guaranteed Income Supplement is added to OAS.",
     "need": "income under the GIS limit"
    },
    {
     "id": "gains",
     "note": "In Ontario, low-income seniors on OAS and GIS also get GAINS automatically.",
     "need": "OAS and GIS, and a tax return every year"
    },
    {
     "id": "cpp-retirement",
     "note": "If you worked in Canada, you can also get a CPP retirement pension; you have to apply for it.",
     "need": "at least one valid CPP contribution"
    }
   ],
   "id": "oas",
   "sources": [
    [
     "Old Age Security: do you qualify (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html"
    ],
    [
     "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
    ],
    [
     "Old Age Security: how much you could receive (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/benefit-amount.html"
    ],
    [
     "Old Age Security: when to start (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html"
    ],
    [
     "Guaranteed Income Supplement: do you qualify (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/eligibility.html"
    ],
    [
     "Old Age Security: apply, delay or change your start date (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/apply.html"
    ],
    [
     "Contact Old Age Security (Canada.ca)",
     "https://www.canada.ca/en/employment-social-development/corporate/contact/oas.html"
    ],
    [
     "Old Age Security (canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security.html"
    ]
   ]
  },
  {
   "name": "Guaranteed Income Supplement and the Allowances",
   "short": "Guaranteed Income Supplement (GIS), Allowance and Allowance for the Survivor",
   "level": "federal",
   "type": "E",
   "sit": [
    "senior",
    "death",
    "lowpay"
   ],
   "guide": "oas-gis",
   "guides": [
    "oas-gis"
   ],
   "lead": "Tax-free monthly payments for people with low income: the GIS for people 65 and older on OAS, and two Allowances for people 60 to 64 whose spouse gets the GIS or has died.",
   "max": "GIS up to $1,138.90 a month; Allowance up to $1,448.06; Allowance for the Survivor up to $1,726.18",
   "period": "October to December 2026; recalculated each July from last year's income",
   "apply": "The GIS is often started automatically; the Allowances need an application",
   "verified": "2026-11-30",
   "link": [
    "Guaranteed Income Supplement (canada.ca)",
    "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement.html"
   ],
   "sections": [
    {
     "h": "Guaranteed Income Supplement (65 and older)",
     "q": [
      {
       "q": "Who qualifies",
       "a": "65 or older, receiving the OAS pension, living in Canada, not under a sponsorship agreement, and with income below the limit.",
       "l": "c",
       "s": [
        [
         "Guaranteed Income Supplement: do you qualify (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/eligibility.html"
        ]
       ]
      },
      {
       "q": "Income limits and amounts",
       "a": "Single, widowed or divorced: income under $23,112, up to $1,138.90 a month. Spouse gets the full OAS: combined income under $30,528, up to $685.56. Spouse gets the Allowance: combined under $42,768, up to $685.56. Spouse gets neither: combined under $55,392, up to $1,138.90. OAS, GIS and Allowance payments don't count as income.",
       "l": "c",
       "s": [
        [
         "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
        ],
        [
         "Guaranteed Income Supplement: do you qualify (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/eligibility.html"
        ]
       ]
      },
      {
       "q": "Sponsored immigrants",
       "a": "You can't get the GIS for the whole length of a sponsorship agreement, unless your sponsor has died, is in prison for more than 6 months, was convicted of an offence against you, or declared bankruptcy. Since October 1, 2025, parent and grandparent sponsorships last 20 years.",
       "l": "c",
       "s": [
        [
         "Guaranteed Income Supplement: do you qualify (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/eligibility.html"
        ]
       ]
      },
      {
       "q": "Is it automatic?",
       "a": "Often. If Service Canada has enough information, your OAS letter around your 64th birthday says it will try to enrol you for the GIS automatically. If not, you get a letter inviting you to apply. Back-payment rules for the GIS aren't stated on these pages.",
       "l": "c",
       "s": [
        [
         "Guaranteed Income Supplement: apply (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/apply.html"
        ]
       ]
      },
      {
       "q": "Keeping it",
       "a": "File a tax return every year. Payments are recalculated each July based on your income the year before, and can go up, down or stop.",
       "l": "c",
       "s": [
        [
         "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
        ]
       ]
      },
      {
       "q": "How to apply",
       "a": "Online through My Service Canada Account, or with the paper application for OAS and GIS. Service Canada: 1-800-277-9914.",
       "l": "c",
       "s": [
        [
         "Guaranteed Income Supplement: apply (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/apply.html"
        ],
        [
         "Contact Old Age Security (Canada.ca)",
         "https://www.canada.ca/en/employment-social-development/corporate/contact/oas.html"
        ]
       ]
      }
     ]
    },
    {
     "h": "Allowance (60 to 64, spouse on GIS)",
     "q": [
      {
       "q": "Who qualifies",
       "a": "60 to 64, your spouse or common-law partner gets OAS and is eligible for the GIS, you're a Canadian citizen or legal resident with at least 10 years in Canada since 18, neither of you is under a sponsorship agreement, and your combined income is under $42,768.",
       "l": "c",
       "s": [
        [
         "The Allowance: do you qualify (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/eligibility.html"
        ],
        [
         "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
        ]
       ]
      },
      {
       "q": "How much",
       "a": "Up to $1,448.06 a month, tax-free.",
       "l": "c",
       "s": [
        [
         "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
        ],
        [
         "The Allowance (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance.html"
        ]
       ]
      },
      {
       "q": "When to apply",
       "a": "6 to 11 months before you turn 60, or as soon as possible if you're already 60 to 64. If your spouse dies while you get the Allowance, it switches to the Allowance for the Survivor automatically.",
       "l": "c",
       "s": [
        [
         "The Allowance (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance.html"
        ]
       ]
      }
     ]
    },
    {
     "h": "Allowance for the Survivor (60 to 64, spouse has died)",
     "q": [
      {
       "q": "Who qualifies",
       "a": "60 to 64, your spouse or common-law partner has died and you haven't remarried or started a new common-law relationship, at least 10 years in Canada since 18, not under a sponsorship agreement, and income under $31,152.",
       "l": "c",
       "s": [
        [
         "Allowance for the Survivor: do you qualify (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor/eligibility.html"
        ],
        [
         "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
        ]
       ]
      },
      {
       "q": "How much",
       "a": "Up to $1,726.18 a month, tax-free.",
       "l": "c",
       "s": [
        [
         "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
        ],
        [
         "Allowance for the Survivor (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor.html"
        ]
       ]
      },
      {
       "q": "When to apply",
       "a": "You have to apply. You can apply up to 11 months before your 60th birthday.",
       "l": "c",
       "s": [
        [
         "Allowance for the Survivor (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor.html"
        ]
       ]
      },
      {
       "q": "Official link",
       "a": "Guaranteed Income Supplement (canada.ca)",
       "l": "c",
       "s": [
        [
         "Guaranteed Income Supplement (canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement.html"
        ]
       ]
      }
     ]
    }
   ],
   "works": [
    {
     "id": "gains",
     "note": "Ontario adds GAINS for low-income seniors on OAS and GIS.",
     "need": "OAS and GIS, and a tax return every year"
    },
    {
     "id": "osdcp",
     "note": "Low income at 65 or older? Free dental care through the seniors' program.",
     "need": "income at or below the program's limit"
    },
    {
     "id": "drug-costs",
     "note": "Low-income seniors can pay less for prescriptions through the Seniors Co-Payment Program.",
     "need": "an application"
    },
    {
     "id": "cpp-survivor",
     "note": "Lost a spouse? You may also get a CPP survivor's pension.",
     "need": "your spouse's CPP contributions and an application"
    }
   ],
   "id": "gis-allowance",
   "q": [
    {
     "q": "Who qualifies",
     "a": "65 or older, receiving the OAS pension, living in Canada, not under a sponsorship agreement, and with income below the limit.",
     "l": "c",
     "s": [
      [
       "Guaranteed Income Supplement: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/eligibility.html"
      ]
     ]
    },
    {
     "q": "Income limits and amounts",
     "a": "Single, widowed or divorced: income under $23,112, up to $1,138.90 a month. Spouse gets the full OAS: combined income under $30,528, up to $685.56. Spouse gets the Allowance: combined under $42,768, up to $685.56. Spouse gets neither: combined under $55,392, up to $1,138.90. OAS, GIS and Allowance payments don't count as income.",
     "l": "c",
     "s": [
      [
       "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
      ],
      [
       "Guaranteed Income Supplement: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/eligibility.html"
      ]
     ]
    },
    {
     "q": "Sponsored immigrants",
     "a": "You can't get the GIS for the whole length of a sponsorship agreement, unless your sponsor has died, is in prison for more than 6 months, was convicted of an offence against you, or declared bankruptcy. Since October 1, 2025, parent and grandparent sponsorships last 20 years.",
     "l": "c",
     "s": [
      [
       "Guaranteed Income Supplement: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/eligibility.html"
      ]
     ]
    },
    {
     "q": "Is it automatic?",
     "a": "Often. If Service Canada has enough information, your OAS letter around your 64th birthday says it will try to enrol you for the GIS automatically. If not, you get a letter inviting you to apply. Back-payment rules for the GIS aren't stated on these pages.",
     "l": "c",
     "s": [
      [
       "Guaranteed Income Supplement: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/apply.html"
      ]
     ]
    },
    {
     "q": "Keeping it",
     "a": "File a tax return every year. Payments are recalculated each July based on your income the year before, and can go up, down or stop.",
     "l": "c",
     "s": [
      [
       "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Online through My Service Canada Account, or with the paper application for OAS and GIS. Service Canada: 1-800-277-9914.",
     "l": "c",
     "s": [
      [
       "Guaranteed Income Supplement: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/apply.html"
      ],
      [
       "Contact Old Age Security (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/corporate/contact/oas.html"
      ]
     ]
    },
    {
     "q": "Who qualifies",
     "a": "60 to 64, your spouse or common-law partner gets OAS and is eligible for the GIS, you're a Canadian citizen or legal resident with at least 10 years in Canada since 18, neither of you is under a sponsorship agreement, and your combined income is under $42,768.",
     "l": "c",
     "s": [
      [
       "The Allowance: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/eligibility.html"
      ],
      [
       "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
      ]
     ]
    },
    {
     "q": "How much",
     "a": "Up to $1,448.06 a month, tax-free.",
     "l": "c",
     "s": [
      [
       "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
      ],
      [
       "The Allowance (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance.html"
      ]
     ]
    },
    {
     "q": "When to apply",
     "a": "6 to 11 months before you turn 60, or as soon as possible if you're already 60 to 64. If your spouse dies while you get the Allowance, it switches to the Allowance for the Survivor automatically.",
     "l": "c",
     "s": [
      [
       "The Allowance (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance.html"
      ]
     ]
    },
    {
     "q": "Who qualifies",
     "a": "60 to 64, your spouse or common-law partner has died and you haven't remarried or started a new common-law relationship, at least 10 years in Canada since 18, not under a sponsorship agreement, and income under $31,152.",
     "l": "c",
     "s": [
      [
       "Allowance for the Survivor: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor/eligibility.html"
      ],
      [
       "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
      ]
     ]
    },
    {
     "q": "How much",
     "a": "Up to $1,726.18 a month, tax-free.",
     "l": "c",
     "s": [
      [
       "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
      ],
      [
       "Allowance for the Survivor (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor.html"
      ]
     ]
    },
    {
     "q": "When to apply",
     "a": "You have to apply. You can apply up to 11 months before your 60th birthday.",
     "l": "c",
     "s": [
      [
       "Allowance for the Survivor (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Guaranteed Income Supplement (canada.ca)",
     "l": "c",
     "s": [
      [
       "Guaranteed Income Supplement (canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement.html"
      ]
     ]
    }
   ],
   "sources": [
    [
     "Guaranteed Income Supplement: do you qualify (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/eligibility.html"
    ],
    [
     "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
    ],
    [
     "Guaranteed Income Supplement: apply (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/apply.html"
    ],
    [
     "Contact Old Age Security (Canada.ca)",
     "https://www.canada.ca/en/employment-social-development/corporate/contact/oas.html"
    ],
    [
     "The Allowance: do you qualify (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/eligibility.html"
    ],
    [
     "The Allowance (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance.html"
    ],
    [
     "Allowance for the Survivor: do you qualify (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor/eligibility.html"
    ],
    [
     "Allowance for the Survivor (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor.html"
    ],
    [
     "Guaranteed Income Supplement (canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement.html"
    ]
   ]
  },
  {
   "name": "Canada Pension Plan retirement pension",
   "short": "CPP retirement pension",
   "level": "federal",
   "type": "E",
   "sit": [
    "senior"
   ],
   "lead": "A monthly pension based on how much you paid into the Canada Pension Plan while working. You can start it between 60 and 70, and you have to apply.",
   "max": "Up to $1,507.65 a month at 65 (2026 maximum); the average new pension at 65 was $858.34 (July 2026)",
   "period": "2026",
   "apply": "Apply online through My Service Canada Account, up to 12 months before you want it to start",
   "verified": "2026-11-30",
   "link": [
    "CPP retirement pension (canada.ca)",
    "https://www.canada.ca/en/services/benefits/publicpensions/cpp.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A taxable monthly pension that replaces part of your work earnings, based on your CPP contributions.",
     "l": "c",
     "s": [
      [
       "CPP retirement pension: how much you could receive (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "At least 60 years old, with at least one valid CPP contribution (from work in Canada, or credits from a former spouse or partner after a divorce or separation).",
     "l": "c",
     "s": [
      [
       "CPP retirement pension: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/eligibility.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No income or asset test.",
     "l": "c",
     "s": [
      [
       "CPP retirement pension: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/eligibility.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "You can start as early as 60 or as late as 70. People who worked in Quebec may deal with the Quebec Pension Plan instead.",
     "l": "c",
     "s": [
      [
       "CPP retirement pension: when to start (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/when-start.html"
      ],
      [
       "CPP retirement pension: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/eligibility.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Depends on your contributions and when you start. 2026 maximum at 65: $1,507.65 a month; the average new pension at 65 (July 2026) was $858.34. Starting before 65 lowers payments by 0.6% a month (up to 36% at 60); starting after 65 raises them by 0.7% a month (up to 42% at 70).",
     "l": "c",
     "s": [
      [
       "CPP retirement pension: how much you could receive (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html"
      ],
      [
       "CPP retirement pension: when to start (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/when-start.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly, for life.",
     "l": "c",
     "s": [
      [
       "CPP retirement pension: how much you could receive (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "If you apply after 65, up to 12 months of back payments (11 months plus the month you apply), but not before the month after your 65th birthday. No back payments for a pension started before 65.",
     "l": "c",
     "s": [
      [
       "CPP pensions and benefits monthly amounts (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "You can get CPP and OAS at the same time. A CPP disability benefit changes to a retirement pension at 65 automatically. If you work while getting CPP before 70, you keep contributing and earn a post-retirement benefit. CPP counts as income for the GIS and GAINS.",
     "l": "c",
     "s": [
      [
       "CPP retirement pension: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/eligibility.html"
      ],
      [
       "CPP retirement pension: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/apply.html"
      ],
      [
       "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Your SIN, banking information for direct deposit, and information about periods you were raising children under 7 if you're applying for the child-rearing provision.",
     "l": "c",
     "s": [
      [
       "CPP retirement pension: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/apply.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "You must apply; it isn't automatic. Apply online through My Service Canada Account or by paper form, up to 12 months before your chosen start date. Questions: 1-800-277-9914 (TTY 1-800-255-4786).",
     "l": "c",
     "s": [
      [
       "CPP retirement pension: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/apply.html"
      ],
      [
       "Contact the Canada Pension Plan (Canada.ca)",
       "https://www.canada.ca/en/employment-social-development/corporate/contact/cpp.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "CPP retirement pension (canada.ca)",
     "l": "c",
     "s": [
      [
       "CPP retirement pension (canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp.html"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "oas",
     "note": "OAS is a separate pension from 65; most people are enrolled automatically.",
     "need": "10 years in Canada after 18"
    },
    {
     "id": "cpp-disability",
     "note": "Can't work because of a disability before 65? See CPP Disability.",
     "need": "enough recent contributions and Service Canada's disability rules"
    }
   ],
   "id": "cpp-retirement",
   "sources": [
    [
     "CPP retirement pension: how much you could receive (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html"
    ],
    [
     "CPP retirement pension: do you qualify (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/eligibility.html"
    ],
    [
     "CPP retirement pension: when to start (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/when-start.html"
    ],
    [
     "CPP pensions and benefits monthly amounts (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
    ],
    [
     "CPP retirement pension: apply (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/apply.html"
    ],
    [
     "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
     "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
    ],
    [
     "Contact the Canada Pension Plan (Canada.ca)",
     "https://www.canada.ca/en/employment-social-development/corporate/contact/cpp.html"
    ],
    [
     "CPP retirement pension (canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp.html"
    ]
   ]
  },
  {
   "name": "CPP survivor, children's and death benefits",
   "short": "CPP survivor's pension, children's benefit and death benefit",
   "level": "federal",
   "type": "E",
   "sit": [
    "death",
    "senior",
    "children"
   ],
   "lead": "When someone who paid into the Canada Pension Plan dies, their spouse or partner, children and estate may be able to get CPP benefits. Each one needs an application.",
   "max": "Death benefit up to $5,000 (one time). Survivor's pension up to $803.54 a month (under 65) or $904.59 (65 and older). Children's benefit up to $307.81 a month per child",
   "period": "2026",
   "apply": "Apply online through My Service Canada Account or by paper form, as soon as possible after the death",
   "verified": "2026-11-30",
   "link": [
    "CPP survivor's pension (canada.ca)",
    "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html"
   ],
   "sections": [
    {
     "h": "Survivor's pension",
     "q": [
      {
       "q": "Who qualifies",
       "a": "The legal spouse or common-law partner (lived together at least 1 year) of the person who died. A separated legal spouse may qualify if there was no common-law partner, unless a CPP credit split was approved in January 2025 or later (with an exception if you lived together again for 12 months before the death). The pension continues if you remarry.",
       "l": "c",
       "s": [
        [
         "CPP survivor's pension (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html"
        ]
       ]
      },
      {
       "q": "How much",
       "a": "65 and older: 60% of the deceased's CPP retirement pension. Under 65: a flat amount plus 37.5%. 2026 maximums: $803.54 a month under 65 and $904.59 at 65 and older. Combined with your own CPP pension, the total is capped.",
       "l": "c",
       "s": [
        [
         "CPP survivor's pension (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html"
        ],
        [
         "CPP pensions and benefits monthly amounts (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
        ]
       ]
      },
      {
       "q": "Back payments",
       "a": "Up to 12 months (11 months plus the month you apply). Apply as soon as possible.",
       "l": "c",
       "s": [
        [
         "CPP survivor's pension (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html"
        ]
       ]
      }
     ]
    },
    {
     "h": "Children's benefit",
     "q": [
      {
       "q": "Who qualifies",
       "a": "Dependent children of a CPP contributor who died (or who gets CPP disability): under 18, or 18 to 25 and in school full-time or part-time.",
       "l": "c",
       "s": [
        [
         "CPP benefits for children under 25 (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html"
        ]
       ]
      },
      {
       "q": "How much",
       "a": "2026: up to $307.81 a month (under 18, or 18 to 25 in school full-time), or $153.91 (18 to 25 part-time). A child can get up to 2 children's benefits.",
       "l": "c",
       "s": [
        [
         "CPP benefits for children under 25 (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html"
        ]
       ]
      },
      {
       "q": "Back payments",
       "a": "Up to 12 months. Apply when a parent or guardian dies.",
       "l": "c",
       "s": [
        [
         "CPP benefits for children under 25 (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html"
        ]
       ]
      }
     ]
    },
    {
     "h": "Death benefit",
     "q": [
      {
       "q": "What it is",
       "a": "A one-time payment to the estate or other eligible people. For deaths since January 1, 2025: a basic $2,500, plus a $2,500 top-up if the person never received CPP or QPP retirement or disability benefits and left no spouse or partner eligible for a survivor's pension. Most: $5,000.",
       "l": "c",
       "s": [
        [
         "CPP death benefit (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html"
        ]
       ]
      },
      {
       "q": "Who applies",
       "a": "The executor or court-appointed administrator, ideally within 60 days of the death. If there's no estate, or the executor doesn't apply, other people can apply in an order of priority set by the CPP.",
       "l": "c",
       "s": [
        [
         "CPP death benefit (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html"
        ]
       ]
      },
      {
       "q": "Contributions needed",
       "a": "The person must have contributed for at least one-third of the years in their contributory period (at least 3 years), or for 10 years.",
       "l": "c",
       "s": [
        [
         "CPP death benefit (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html"
        ]
       ]
      },
      {
       "q": "Official link",
       "a": "CPP survivor's pension (canada.ca)",
       "l": "c",
       "s": [
        [
         "CPP survivor's pension (canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html"
        ]
       ]
      }
     ]
    }
   ],
   "notes": [
    "Service Canada: 1-800-277-9914 (TTY 1-800-255-4786). Report the death and ask which benefits apply; the death benefit is taxable to whoever receives it."
   ],
   "noteSrc": [
    [
     "Contact the Canada Pension Plan (Canada.ca)",
     "https://www.canada.ca/en/employment-social-development/corporate/contact/cpp.html"
    ],
    [
     "CPP death benefit (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html"
    ]
   ],
   "works": [
    {
     "id": "gis-allowance",
     "note": "60 to 64 with low income after your spouse died? Look at the Allowance for the Survivor.",
     "need": "income under $31,152 and an application"
    },
    {
     "id": "cpp-retirement",
     "note": "Already getting your own CPP pension? It's combined with the survivor's pension, up to a limit.",
     "need": ""
    }
   ],
   "id": "cpp-survivor",
   "q": [
    {
     "q": "Who qualifies",
     "a": "The legal spouse or common-law partner (lived together at least 1 year) of the person who died. A separated legal spouse may qualify if there was no common-law partner, unless a CPP credit split was approved in January 2025 or later (with an exception if you lived together again for 12 months before the death). The pension continues if you remarry.",
     "l": "c",
     "s": [
      [
       "CPP survivor's pension (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html"
      ]
     ]
    },
    {
     "q": "How much",
     "a": "65 and older: 60% of the deceased's CPP retirement pension. Under 65: a flat amount plus 37.5%. 2026 maximums: $803.54 a month under 65 and $904.59 at 65 and older. Combined with your own CPP pension, the total is capped.",
     "l": "c",
     "s": [
      [
       "CPP survivor's pension (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html"
      ],
      [
       "CPP pensions and benefits monthly amounts (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
      ]
     ]
    },
    {
     "q": "Back payments",
     "a": "Up to 12 months (11 months plus the month you apply). Apply as soon as possible.",
     "l": "c",
     "s": [
      [
       "CPP survivor's pension (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html"
      ]
     ]
    },
    {
     "q": "Who qualifies",
     "a": "Dependent children of a CPP contributor who died (or who gets CPP disability): under 18, or 18 to 25 and in school full-time or part-time.",
     "l": "c",
     "s": [
      [
       "CPP benefits for children under 25 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html"
      ]
     ]
    },
    {
     "q": "How much",
     "a": "2026: up to $307.81 a month (under 18, or 18 to 25 in school full-time), or $153.91 (18 to 25 part-time). A child can get up to 2 children's benefits.",
     "l": "c",
     "s": [
      [
       "CPP benefits for children under 25 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html"
      ]
     ]
    },
    {
     "q": "Back payments",
     "a": "Up to 12 months. Apply when a parent or guardian dies.",
     "l": "c",
     "s": [
      [
       "CPP benefits for children under 25 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html"
      ]
     ]
    },
    {
     "q": "What it is",
     "a": "A one-time payment to the estate or other eligible people. For deaths since January 1, 2025: a basic $2,500, plus a $2,500 top-up if the person never received CPP or QPP retirement or disability benefits and left no spouse or partner eligible for a survivor's pension. Most: $5,000.",
     "l": "c",
     "s": [
      [
       "CPP death benefit (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html"
      ]
     ]
    },
    {
     "q": "Who applies",
     "a": "The executor or court-appointed administrator, ideally within 60 days of the death. If there's no estate, or the executor doesn't apply, other people can apply in an order of priority set by the CPP.",
     "l": "c",
     "s": [
      [
       "CPP death benefit (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html"
      ]
     ]
    },
    {
     "q": "Contributions needed",
     "a": "The person must have contributed for at least one-third of the years in their contributory period (at least 3 years), or for 10 years.",
     "l": "c",
     "s": [
      [
       "CPP death benefit (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "CPP survivor's pension (canada.ca)",
     "l": "c",
     "s": [
      [
       "CPP survivor's pension (canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html"
      ]
     ]
    }
   ],
   "sources": [
    [
     "CPP survivor's pension (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html"
    ],
    [
     "CPP pensions and benefits monthly amounts (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
    ],
    [
     "CPP benefits for children under 25 (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html"
    ],
    [
     "CPP death benefit (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html"
    ],
    [
     "CPP survivor's pension (canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html"
    ],
    [
     "Contact the Canada Pension Plan (Canada.ca)",
     "https://www.canada.ca/en/employment-social-development/corporate/contact/cpp.html"
    ]
   ]
  },
  {
   "name": "Ontario Guaranteed Annual Income System",
   "short": "Ontario Guaranteed Annual Income System (GAINS)",
   "level": "provincial",
   "type": "E",
   "sit": [
    "senior",
    "lowpay"
   ],
   "lead": "A monthly, tax-free Ontario payment for seniors with low income, added on top of the federal OAS and GIS. If you get OAS and GIS, you don't need to apply.",
   "max": "Up to $92 a month",
   "period": "Benefit year July 1, 2026 to June 30, 2027",
   "apply": "No application if you get OAS and GIS; file your tax return every year",
   "verified": "2026-11-30",
   "link": [
    "GAINS (ontario.ca)",
    "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A monthly, non-taxable Ontario payment for seniors with low income, paid on top of the federal OAS pension and GIS.",
     "l": "c",
     "s": [
      [
       "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "65 or older, a Canadian resident for at least 10 years, living in Ontario for the past 12 months (or 20 years in total since 18), and getting OAS and the GIS.",
     "l": "c",
     "s": [
      [
       "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Annual private income up to $4,416 (single) or $8,832 (couple). Different limits apply if your spouse is under 65 or not on OAS. Private income includes workplace pensions, CPP and bank interest.",
     "l": "c",
     "s": [
      [
       "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "65 or older; Ontario residency as above.",
     "l": "c",
     "s": [
      [
       "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Up to $92 a month for the 2026 benefit year; the maximum if you had no private income in 2025. Ontario's tables show the amount by age, marital status and income.",
     "l": "c",
     "s": [
      [
       "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly, on or about the 25th, July to June. The amount can change during the year if your income or marital status changes.",
     "l": "c",
     "s": [
      [
       "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The official page doesn't say.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "Only for people getting OAS and GIS. CPP and other private income reduce it.",
     "l": "c",
     "s": [
      [
       "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "None if you get OAS and GIS; Ontario uses information from Service Canada and your tax return.",
     "l": "c",
     "s": [
      [
       "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "No application if you get OAS and GIS. To keep getting it, file your tax return every year by April 30, even with no income to report.",
     "l": "c",
     "s": [
      [
       "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
       "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "GAINS (ontario.ca)",
     "l": "c",
     "s": [
      [
       "GAINS (ontario.ca)",
       "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "gis-allowance",
     "note": "GAINS depends on getting the GIS.",
     "need": "income under the GIS limit"
    },
    {
     "id": "seniors-tax-credits",
     "note": "Ontario seniors may also get a property tax grant and tax credits.",
     "need": "a tax return every year"
    }
   ],
   "id": "gains",
   "sources": [
    [
     "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
     "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
    ],
    [
     "GAINS (ontario.ca)",
     "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"
    ]
   ]
  },
  {
   "name": "Seniors' tax credits and grants",
   "short": "Seniors' tax credits and grants (Ontario and federal)",
   "level": "provincial",
   "levelNote": "Government of Ontario and Government of Canada, through your tax return",
   "type": "E",
   "sit": [
    "senior",
    "medical"
   ],
   "lead": "Tax-time help for older adults: Ontario's property tax grant for senior homeowners, two refundable Ontario credits for care at home and public transit, and federal amounts that lower the tax you owe.",
   "max": "Property tax grant up to $500; Seniors Care at Home Tax Credit up to $1,500; Public Transit Tax Credit up to $450",
   "period": "Claimed on your 2025 tax return (filed in 2026)",
   "apply": "Claim on your tax return: Form ON-BEN for the property tax grant and Form ON479 for the Ontario credits",
   "verified": "2026-11-30",
   "link": [
    "Senior Homeowners' Property Tax Grant (ontario.ca)",
    "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
   ],
   "sections": [
    {
     "h": "Senior Homeowners' Property Tax Grant (Ontario)",
     "q": [
      {
       "q": "Who qualifies",
       "a": "As of December 31 of the previous year: you (or your spouse) were 64 or older, lived in Ontario, owned and lived in your home, and paid Ontario property tax for the year. Income: less than $50,000 (single) or less than $60,000 combined (couple).",
       "l": "c",
       "s": [
        [
         "Senior Homeowners' Property Tax Grant (Ontario, updated November 10, 2026)",
         "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
        ]
       ]
      },
      {
       "q": "How much",
       "a": "Up to $500 a year. Single: the full $500 if adjusted family net income was $35,000 or less, reduced by 3.33% of income over $35,000. Couple: the full $500 at $45,000 or less, reduced by 3.33% of income over $45,000. Only one person per couple can get it.",
       "l": "c",
       "s": [
        [
         "Senior Homeowners' Property Tax Grant (Ontario, updated November 10, 2026)",
         "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
        ]
       ]
      },
      {
       "q": "How to apply",
       "a": "File your tax return every year, even with no income, and complete Form ON-BEN, reporting the property tax you paid on line 61120. It's paid 4 to 8 weeks after your notice of assessment. This is a grant paid to you, not a deduction.",
       "l": "c",
       "s": [
        [
         "Senior Homeowners' Property Tax Grant (Ontario, updated November 10, 2026)",
         "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
        ]
       ]
      }
     ]
    },
    {
     "h": "Ontario Seniors Care at Home Tax Credit",
     "q": [
      {
       "q": "What it is",
       "a": "A refundable credit (you can get it even if you owe no tax) for medical expenses, including things that help you live at home, like hearing aids, walkers, hospital beds and attendant care.",
       "l": "c",
       "s": [
        [
         "Ontario Seniors Care at Home Tax Credit (Ontario, updated June 26, 2025)",
         "https://www.ontario.ca/page/ontario-seniors-care-home-tax-credit"
        ]
       ]
      },
      {
       "q": "Who qualifies",
       "a": "You or your spouse turned 70 or older in the year, and you lived in Ontario at the end of the year, in any type of home.",
       "l": "c",
       "s": [
        [
         "Ontario Seniors Care at Home Tax Credit (Ontario, updated June 26, 2025)",
         "https://www.ontario.ca/page/ontario-seniors-care-home-tax-credit"
        ]
       ]
      },
      {
       "q": "How much",
       "a": "25% of claimable medical expenses up to $6,000, so up to $1,500. Reduced by 5% of family net income over $35,000, and fully phased out by $65,000 at most. Claimable expenses are eligible medical expenses over 3% of net income.",
       "l": "c",
       "s": [
        [
         "Ontario Seniors Care at Home Tax Credit (Ontario, updated June 26, 2025)",
         "https://www.ontario.ca/page/ontario-seniors-care-home-tax-credit"
        ]
       ]
      },
      {
       "q": "How to claim",
       "a": "On Form ON479 with your tax return, after the medical expense lines. It can be claimed on top of the medical expense tax credits for the same expenses. Keep receipts.",
       "l": "c",
       "s": [
        [
         "Ontario Seniors Care at Home Tax Credit (Ontario, updated June 26, 2025)",
         "https://www.ontario.ca/page/ontario-seniors-care-home-tax-credit"
        ]
       ]
      }
     ]
    },
    {
     "h": "Ontario Seniors' Public Transit Tax Credit",
     "q": [
      {
       "q": "What it is",
       "a": "A refundable credit for public transit fares, including specialized transit like Wheel-Trans.",
       "l": "c",
       "s": [
        [
         "Ontario Seniors' Public Transit Tax Credit (Ontario, updated March 17, 2026)",
         "https://www.ontario.ca/page/ontario-seniors-public-transit-tax-credit"
        ]
       ]
      },
      {
       "q": "Who qualifies",
       "a": "65 or older on the last day of the previous tax year, and living in Ontario at the end of the tax year. For a 2025 return: 65 by December 31, 2024.",
       "l": "c",
       "s": [
        [
         "Ontario Seniors' Public Transit Tax Credit (Ontario, updated March 17, 2026)",
         "https://www.ontario.ca/page/ontario-seniors-public-transit-tax-credit"
        ]
       ]
      },
      {
       "q": "How much",
       "a": "Up to $450 a year, on up to $3,000 of eligible transit costs.",
       "l": "c",
       "s": [
        [
         "Ontario Seniors' Public Transit Tax Credit (Ontario, updated March 17, 2026)",
         "https://www.ontario.ca/page/ontario-seniors-public-transit-tax-credit"
        ]
       ]
      }
     ]
    },
    {
     "h": "Federal amounts that lower your tax",
     "q": [
      {
       "q": "Age amount",
       "a": "A non-refundable amount for people 65 or older: up to $9,028 for 2025 and $9,208 for 2026, reduced when net income is over $45,522 (2025) or $46,432 (2026). It lowers the tax you owe; it isn't paid as cash.",
       "l": "c",
       "s": [
        [
         "Adjustment of personal income tax and benefit amounts, 2025 and 2026 (CRA)",
         "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"
        ]
       ]
      },
      {
       "q": "Pension income amount",
       "a": "Up to $2,000 (2025) if you reported eligible pension or annuity income. Some pension income only counts at 65 or older. Not paid as cash.",
       "l": "c",
       "s": [
        [
         "Line 31400: pension income amount (CRA)",
         "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31400-pension-income-amount.html"
        ]
       ]
      },
      {
       "q": "Official link",
       "a": "Senior Homeowners' Property Tax Grant (ontario.ca)",
       "l": "c",
       "s": [
        [
         "Senior Homeowners' Property Tax Grant (ontario.ca)",
         "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
        ]
       ]
      }
     ]
    }
   ],
   "works": [
    {
     "id": "trillium",
     "note": "Low to moderate income? The Ontario Trillium Benefit is applied for on the same Form ON-BEN.",
     "need": "a tax return every year"
    },
    {
     "id": "medical-tax-credits",
     "note": "Medical expenses and home accessibility renovations may also be claimed through federal credits.",
     "need": "receipts and a tax return"
    },
    {
     "id": "toronto-tax-water-relief",
     "note": "Toronto homeowners with low income can also apply to cancel or defer property tax increases.",
     "need": "an application by October 31"
    }
   ],
   "id": "seniors-tax-credits",
   "q": [
    {
     "q": "Who qualifies",
     "a": "As of December 31 of the previous year: you (or your spouse) were 64 or older, lived in Ontario, owned and lived in your home, and paid Ontario property tax for the year. Income: less than $50,000 (single) or less than $60,000 combined (couple).",
     "l": "c",
     "s": [
      [
       "Senior Homeowners' Property Tax Grant (Ontario, updated November 10, 2026)",
       "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
      ]
     ]
    },
    {
     "q": "How much",
     "a": "Up to $500 a year. Single: the full $500 if adjusted family net income was $35,000 or less, reduced by 3.33% of income over $35,000. Couple: the full $500 at $45,000 or less, reduced by 3.33% of income over $45,000. Only one person per couple can get it.",
     "l": "c",
     "s": [
      [
       "Senior Homeowners' Property Tax Grant (Ontario, updated November 10, 2026)",
       "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "File your tax return every year, even with no income, and complete Form ON-BEN, reporting the property tax you paid on line 61120. It's paid 4 to 8 weeks after your notice of assessment. This is a grant paid to you, not a deduction.",
     "l": "c",
     "s": [
      [
       "Senior Homeowners' Property Tax Grant (Ontario, updated November 10, 2026)",
       "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
      ]
     ]
    },
    {
     "q": "What it is",
     "a": "A refundable credit (you can get it even if you owe no tax) for medical expenses, including things that help you live at home, like hearing aids, walkers, hospital beds and attendant care.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Care at Home Tax Credit (Ontario, updated June 26, 2025)",
       "https://www.ontario.ca/page/ontario-seniors-care-home-tax-credit"
      ]
     ]
    },
    {
     "q": "Who qualifies",
     "a": "You or your spouse turned 70 or older in the year, and you lived in Ontario at the end of the year, in any type of home.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Care at Home Tax Credit (Ontario, updated June 26, 2025)",
       "https://www.ontario.ca/page/ontario-seniors-care-home-tax-credit"
      ]
     ]
    },
    {
     "q": "How much",
     "a": "25% of claimable medical expenses up to $6,000, so up to $1,500. Reduced by 5% of family net income over $35,000, and fully phased out by $65,000 at most. Claimable expenses are eligible medical expenses over 3% of net income.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Care at Home Tax Credit (Ontario, updated June 26, 2025)",
       "https://www.ontario.ca/page/ontario-seniors-care-home-tax-credit"
      ]
     ]
    },
    {
     "q": "How to claim",
     "a": "On Form ON479 with your tax return, after the medical expense lines. It can be claimed on top of the medical expense tax credits for the same expenses. Keep receipts.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Care at Home Tax Credit (Ontario, updated June 26, 2025)",
       "https://www.ontario.ca/page/ontario-seniors-care-home-tax-credit"
      ]
     ]
    },
    {
     "q": "What it is",
     "a": "A refundable credit for public transit fares, including specialized transit like Wheel-Trans.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors' Public Transit Tax Credit (Ontario, updated March 17, 2026)",
       "https://www.ontario.ca/page/ontario-seniors-public-transit-tax-credit"
      ]
     ]
    },
    {
     "q": "Who qualifies",
     "a": "65 or older on the last day of the previous tax year, and living in Ontario at the end of the tax year. For a 2025 return: 65 by December 31, 2024.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors' Public Transit Tax Credit (Ontario, updated March 17, 2026)",
       "https://www.ontario.ca/page/ontario-seniors-public-transit-tax-credit"
      ]
     ]
    },
    {
     "q": "How much",
     "a": "Up to $450 a year, on up to $3,000 of eligible transit costs.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors' Public Transit Tax Credit (Ontario, updated March 17, 2026)",
       "https://www.ontario.ca/page/ontario-seniors-public-transit-tax-credit"
      ]
     ]
    },
    {
     "q": "Age amount",
     "a": "A non-refundable amount for people 65 or older: up to $9,028 for 2025 and $9,208 for 2026, reduced when net income is over $45,522 (2025) or $46,432 (2026). It lowers the tax you owe; it isn't paid as cash.",
     "l": "c",
     "s": [
      [
       "Adjustment of personal income tax and benefit amounts, 2025 and 2026 (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"
      ]
     ]
    },
    {
     "q": "Pension income amount",
     "a": "Up to $2,000 (2025) if you reported eligible pension or annuity income. Some pension income only counts at 65 or older. Not paid as cash.",
     "l": "c",
     "s": [
      [
       "Line 31400: pension income amount (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31400-pension-income-amount.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Senior Homeowners' Property Tax Grant (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Senior Homeowners' Property Tax Grant (ontario.ca)",
       "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
      ]
     ]
    }
   ],
   "sources": [
    [
     "Senior Homeowners' Property Tax Grant (Ontario, updated November 10, 2026)",
     "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
    ],
    [
     "Ontario Seniors Care at Home Tax Credit (Ontario, updated June 26, 2025)",
     "https://www.ontario.ca/page/ontario-seniors-care-home-tax-credit"
    ],
    [
     "Ontario Seniors' Public Transit Tax Credit (Ontario, updated March 17, 2026)",
     "https://www.ontario.ca/page/ontario-seniors-public-transit-tax-credit"
    ],
    [
     "Adjustment of personal income tax and benefit amounts, 2025 and 2026 (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"
    ],
    [
     "Line 31400: pension income amount (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31400-pension-income-amount.html"
    ],
    [
     "Senior Homeowners' Property Tax Grant (ontario.ca)",
     "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
    ]
   ]
  },
  {
   "name": "Toronto property tax, water and garbage bill relief",
   "short": "Toronto property tax, water and solid waste relief (low-income seniors and people with disabilities)",
   "level": "city",
   "type": "B",
   "sit": [
    "senior",
    "disability",
    "behind"
   ],
   "lead": "Toronto homeowners who are low-income seniors or people with disabilities can apply to cancel or defer property tax increases and get rebates on water and garbage bills. You must reapply every year.",
   "max": "Cancellation or deferral of the year's property tax increase, plus water and solid waste rebates (amounts depend on your bill)",
   "period": "2026 program year: apply by October 31, 2026",
   "apply": "Apply online or by paper form each year, with your Notice of Assessment",
   "verified": "2026-11-30",
   "link": [
    "Property tax, water and solid waste relief (toronto.ca)",
    "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Four City of Toronto programs: the Property Tax Increase Cancellation Program, the Property Tax Increase Deferral Program, the Water Rebate Program and the Solid Waste Rebate Program. Approved relief is applied to your property tax or utility account.",
     "l": "c",
     "s": [
      [
       "Property tax, water and solid waste relief (City of Toronto)",
       "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Homeowners who have owned and lived in the home as their main residence for at least a year before October 31, 2026, with no taxes owing from earlier years and the utility account paid in full, who are: 65 or older; or 60 to 64 and getting the GIS (or the Allowance if widowed); or getting disability benefits. Deferral and rebates also accept people over 50 getting a registered pension.",
     "l": "c",
     "s": [
      [
       "Property tax, water and solid waste relief (City of Toronto)",
       "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Combined household income (all owners living at the home, and spouses) of $62,000 or less. For tax cancellation, the home's assessment must be under $975,000.",
     "l": "c",
     "s": [
      [
       "Property tax, water and solid waste relief (City of Toronto)",
       "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
      ],
      [
       "2026 property tax, water and solid waste relief application (City of Toronto)",
       "https://www.toronto.ca/wp-content/uploads/2026/05/9047-2026PropertyTaxWater-ReliefApplication.pdf"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Toronto homeowners; age must be reached by December 31 of the tax year.",
     "l": "c",
     "s": [
      [
       "Property tax, water and solid waste relief (City of Toronto)",
       "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Cancellation: the year's property tax increase is cancelled. Deferral: the increase is deferred. Water rebate: for metered homes using less than 400 cubic metres a year. Solid waste rebate: for small, medium or large bins or bag-only service. The City's page doesn't list dollar amounts.",
     "l": "c",
     "s": [
      [
       "Property tax, water and solid waste relief (City of Toronto)",
       "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Yearly: you must reapply every year with supporting documents by the deadline.",
     "l": "c",
     "s": [
      [
       "Property tax, water and solid waste relief (City of Toronto)",
       "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "The deadline was moved to October 31; the City can accept some late applications. Applying for earlier years isn't described.",
     "l": "n",
     "s": [
      [
       "Property tax, water and solid waste relief (City of Toronto)",
       "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "You can apply for more than one program on the same application. Separate from Ontario's Senior Homeowners' Property Tax Grant, which you claim on your tax return.",
     "l": "c",
     "s": [
      [
       "Property tax, water and solid waste relief (City of Toronto)",
       "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
      ],
      [
       "Senior Homeowners' Property Tax Grant (Ontario, updated November 10, 2026)",
       "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "An unaltered Notice of Assessment from the CRA for each owner living at the home; T4A slips for OAS, GIS or the Allowance if you have them; proof of age the first time (birth certificate or driver's licence); or proof of disability benefits (ODSP, CPP Disability, WSIB, EI sickness or private disability insurance).",
     "l": "c",
     "s": [
      [
       "Property tax, water and solid waste relief (City of Toronto)",
       "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online or with the paper application each year by October 31. Check your application's status in the City's Property Tax Lookup. Questions: call 311.",
     "l": "c",
     "s": [
      [
       "Property tax, water and solid waste relief (City of Toronto)",
       "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
      ],
      [
       "2026 property tax, water and solid waste relief application (City of Toronto)",
       "https://www.toronto.ca/wp-content/uploads/2026/05/9047-2026PropertyTaxWater-ReliefApplication.pdf"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Property tax, water and solid waste relief (toronto.ca)",
     "l": "c",
     "s": [
      [
       "Property tax, water and solid waste relief (toronto.ca)",
       "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
      ]
     ]
    }
   ],
   "notes": [
    "How deferred taxes are repaid (for example, when the home is sold) isn't explained on the City's page; ask the City before choosing deferral."
   ],
   "works": [
    {
     "id": "seniors-tax-credits",
     "note": "Ontario's Senior Homeowners' Property Tax Grant gives up to $500 back through your tax return.",
     "need": "age 64+ and a tax return"
    },
    {
     "id": "trillium",
     "note": "The Ontario Energy and Property Tax Credit, part of the Ontario Trillium Benefit, also helps with property tax.",
     "need": "a tax return with Form ON-BEN"
    }
   ],
   "id": "toronto-tax-water-relief",
   "sources": [
    [
     "Property tax, water and solid waste relief (City of Toronto)",
     "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
    ],
    [
     "2026 property tax, water and solid waste relief application (City of Toronto)",
     "https://www.toronto.ca/wp-content/uploads/2026/05/9047-2026PropertyTaxWater-ReliefApplication.pdf"
    ],
    [
     "Senior Homeowners' Property Tax Grant (Ontario, updated November 10, 2026)",
     "https://www.ontario.ca/page/senior-homeowners-property-tax-grant"
    ],
    [
     "Property tax, water and solid waste relief (toronto.ca)",
     "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/"
    ]
   ]
  },
  {
   "name": "Employment Insurance: regular and sickness benefits",
   "short": "Employment Insurance (EI): regular and sickness benefits",
   "level": "federal",
   "type": "F",
   "sit": [
    "now",
    "lowpay",
    "medical"
   ],
   "guide": "ei",
   "guides": [
    "ei",
    "ei-sickness",
    "job-loss"
   ],
   "lead": "Temporary income while you look for work after losing your job through no fault of your own, or while you can't work for medical reasons. It's insurance you earned through your insured work hours.",
   "max": "55% of your earnings, up to $729 a week (2026)",
   "period": "Regular: 14 to 45 weeks. Sickness: up to 26 weeks",
   "apply": "Online with Service Canada as soon as you stop working; don't wait more than 4 weeks",
   "verified": "2026-11-30",
   "link": [
    "Employment Insurance (canada.ca)",
    "https://www.canada.ca/en/services/benefits/ei.html"
   ],
   "sections": [
    {
     "h": "Regular benefits (job loss)",
     "q": [
      {
       "q": "Who qualifies",
       "a": "You lost your job through no fault of your own (for example, a layoff or shortage of work), have been without work and pay for at least 7 days in a row in the last 52 weeks, worked enough insured hours, and are ready and able to work and actively looking, keeping a record of employers you contact. You must complete EI reports every 2 weeks.",
       "l": "c",
       "s": [
        [
         "EI regular benefits: eligibility (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/eligibility.html"
        ]
       ]
      },
      {
       "q": "Hours needed",
       "a": "Between 420 and 700 insured hours in the last 52 weeks (or since your last claim), depending on the unemployment rate where you live.",
       "l": "c",
       "s": [
        [
         "EI regular benefits: eligibility (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/eligibility.html"
        ]
       ]
      },
      {
       "q": "How much",
       "a": "Usually 55% of your average insurable weekly earnings, up to $729 a week (maximum insurable earnings $68,900 in 2026). Low-income families with children who get the Canada Child Benefit (net family income $25,921 or less) may get the family supplement, up to 80%.",
       "l": "c",
       "s": [
        [
         "EI regular benefits: how much you could receive (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/benefit-amount.html"
        ]
       ]
      },
      {
       "q": "How long",
       "a": "From 14 to 45 weeks, depending on your hours and the local unemployment rate. There's a 1-week waiting period with no pay. Decisions usually come within 28 days.",
       "l": "c",
       "s": [
        [
         "EI regular benefits: how much you could receive (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/benefit-amount.html"
        ],
        [
         "EI regular benefits: after you apply (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/after-applying.html"
        ]
       ]
      }
     ]
    },
    {
     "h": "Sickness benefits",
     "q": [
      {
       "q": "Who qualifies",
       "a": "You can't work for medical reasons (illness, injury or quarantine), your weekly earnings dropped by more than 40% for at least a week, and you have 600 insured hours in the last 52 weeks. You need a medical certificate.",
       "l": "c",
       "s": [
        [
         "EI sickness benefits (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/ei/ei-sickness.html"
        ],
        [
         "EI sickness benefits: do you qualify (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/ei/ei-sickness/qualify.html"
        ]
       ]
      },
      {
       "q": "How much",
       "a": "55% of earnings, up to $729 a week, for up to 26 weeks.",
       "l": "c",
       "s": [
        [
         "EI sickness benefits (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/ei/ei-sickness.html"
        ]
       ]
      }
     ]
    },
    {
     "h": "Applying",
     "q": [
      {
       "q": "When",
       "a": "As soon as you stop working. Applying more than 4 weeks after your last day may cost you benefits. You can send documents after you apply.",
       "l": "c",
       "s": [
        [
         "EI regular benefits: apply (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html"
        ]
       ]
      },
      {
       "q": "What you need",
       "a": "Your SIN (if it starts with 9, proof of immigration status and work permit), banking details for direct deposit, and details of all jobs in the past 52 weeks. Employers send Records of Employment.",
       "l": "c",
       "s": [
        [
         "EI regular benefits: apply (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html"
        ]
       ]
      },
      {
       "q": "Help",
       "a": "Service Canada: 1-800-622-6232 (1-800-O-Canada). Ontario Works may help if you don't qualify or while you wait.",
       "l": "c",
       "s": [
        [
         "EI regular benefits: apply (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html"
        ],
        [
         "Education savings: estimating amounts, 2026 (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
        ]
       ]
      },
      {
       "q": "Official link",
       "a": "Employment Insurance (canada.ca)",
       "l": "c",
       "s": [
        [
         "Employment Insurance (canada.ca)",
         "https://www.canada.ca/en/services/benefits/ei.html"
        ]
       ]
      }
     ]
    }
   ],
   "works": [
    {
     "id": "ontario-works",
     "note": "Not eligible for EI, or waiting for your first payment? Ontario Works may help.",
     "need": "financial need"
    },
    {
     "id": "better-jobs-ontario",
     "note": "Laid off? Better Jobs Ontario can pay for training while you're on EI.",
     "need": "an Employment Ontario service provider's help applying"
    }
   ],
   "id": "ei-regular",
   "q": [
    {
     "q": "Who qualifies",
     "a": "You lost your job through no fault of your own (for example, a layoff or shortage of work), have been without work and pay for at least 7 days in a row in the last 52 weeks, worked enough insured hours, and are ready and able to work and actively looking, keeping a record of employers you contact. You must complete EI reports every 2 weeks.",
     "l": "c",
     "s": [
      [
       "EI regular benefits: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/eligibility.html"
      ]
     ]
    },
    {
     "q": "Hours needed",
     "a": "Between 420 and 700 insured hours in the last 52 weeks (or since your last claim), depending on the unemployment rate where you live.",
     "l": "c",
     "s": [
      [
       "EI regular benefits: eligibility (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/eligibility.html"
      ]
     ]
    },
    {
     "q": "How much",
     "a": "Usually 55% of your average insurable weekly earnings, up to $729 a week (maximum insurable earnings $68,900 in 2026). Low-income families with children who get the Canada Child Benefit (net family income $25,921 or less) may get the family supplement, up to 80%.",
     "l": "c",
     "s": [
      [
       "EI regular benefits: how much you could receive (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/benefit-amount.html"
      ]
     ]
    },
    {
     "q": "How long",
     "a": "From 14 to 45 weeks, depending on your hours and the local unemployment rate. There's a 1-week waiting period with no pay. Decisions usually come within 28 days.",
     "l": "c",
     "s": [
      [
       "EI regular benefits: how much you could receive (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/benefit-amount.html"
      ],
      [
       "EI regular benefits: after you apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/after-applying.html"
      ]
     ]
    },
    {
     "q": "Who qualifies",
     "a": "You can't work for medical reasons (illness, injury or quarantine), your weekly earnings dropped by more than 40% for at least a week, and you have 600 insured hours in the last 52 weeks. You need a medical certificate.",
     "l": "c",
     "s": [
      [
       "EI sickness benefits (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-sickness.html"
      ],
      [
       "EI sickness benefits: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-sickness/qualify.html"
      ]
     ]
    },
    {
     "q": "How much",
     "a": "55% of earnings, up to $729 a week, for up to 26 weeks.",
     "l": "c",
     "s": [
      [
       "EI sickness benefits (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-sickness.html"
      ]
     ]
    },
    {
     "q": "When",
     "a": "As soon as you stop working. Applying more than 4 weeks after your last day may cost you benefits. You can send documents after you apply.",
     "l": "c",
     "s": [
      [
       "EI regular benefits: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html"
      ]
     ]
    },
    {
     "q": "What you need",
     "a": "Your SIN (if it starts with 9, proof of immigration status and work permit), banking details for direct deposit, and details of all jobs in the past 52 weeks. Employers send Records of Employment.",
     "l": "c",
     "s": [
      [
       "EI regular benefits: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html"
      ]
     ]
    },
    {
     "q": "Help",
     "a": "Service Canada: 1-800-622-6232 (1-800-O-Canada). Ontario Works may help if you don't qualify or while you wait.",
     "l": "c",
     "s": [
      [
       "EI regular benefits: apply (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html"
      ],
      [
       "Education savings: estimating amounts, 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Employment Insurance (canada.ca)",
     "l": "c",
     "s": [
      [
       "Employment Insurance (canada.ca)",
       "https://www.canada.ca/en/services/benefits/ei.html"
      ]
     ]
    }
   ],
   "sources": [
    [
     "EI regular benefits: eligibility (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/eligibility.html"
    ],
    [
     "EI regular benefits: how much you could receive (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/benefit-amount.html"
    ],
    [
     "EI regular benefits: after you apply (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/after-applying.html"
    ],
    [
     "EI sickness benefits (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/ei-sickness.html"
    ],
    [
     "EI sickness benefits: do you qualify (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/ei-sickness/qualify.html"
    ],
    [
     "EI regular benefits: apply (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html"
    ],
    [
     "Education savings: estimating amounts, 2026 (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
    ],
    [
     "Employment Insurance (canada.ca)",
     "https://www.canada.ca/en/services/benefits/ei.html"
    ]
   ]
  },
  {
   "name": "Better Jobs Ontario",
   "short": "Better Jobs Ontario",
   "level": "provincial",
   "type": "F",
   "sit": [
    "now",
    "lowpay"
   ],
   "guide": "better-jobs",
   "guides": [
    "better-jobs",
    "retraining"
   ],
   "lead": "Ontario pays for skills training for an in-demand job, plus money to live on while you train, for people who were laid off or have been unemployed for a while with low income. It's a grant, not a loan.",
   "max": "Up to $28,000 for training of 1 year or less, or $35,000 for 1 to 2 years, including up to $500 a week to live on",
   "period": "Ontario page updated September 25, 2026",
   "apply": "Through an Employment Ontario service provider",
   "verified": "2026-11-30",
   "link": [
    "Better Jobs Ontario (ontario.ca)",
    "https://www.ontario.ca/page/better-jobs-ontario"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Funding for short-term training (52 weeks or less, including micro-credentials) or longer programs (up to 2 years), to help you get back to work quickly.",
     "l": "c",
     "s": [
      [
       "Better Jobs Ontario (Ontario, updated September 25, 2026)",
       "https://www.ontario.ca/page/better-jobs-ontario"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "People who were laid off and haven't been working, or who were laid off and are working a temporary job just to cover costs, or who weren't laid off but have been unemployed for 12 weeks or more and are in a low-income household.",
     "l": "c",
     "s": [
      [
       "Better Jobs Ontario (Ontario, updated September 25, 2026)",
       "https://www.ontario.ca/page/better-jobs-ontario"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "A financial needs assessment uses your gross household income and training costs. Ontario doesn't publish an income cut-off. The amount depends on your needs and available funding.",
     "l": "c",
     "s": [
      [
       "Better Jobs Ontario (Ontario, updated September 25, 2026)",
       "https://www.ontario.ca/page/better-jobs-ontario"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Not stated beyond living in Ontario.",
     "l": "n",
     "s": [
      [
       "Better Jobs Ontario (Ontario, updated September 25, 2026)",
       "https://www.ontario.ca/page/better-jobs-ontario"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Up to $28,000 for training of 1 year or less, or $35,000 for programs over 1 year and up to 2 years. It can cover tuition, books, fees, supplies and devices, transportation, and a basic living allowance of up to $500 a week. Extra funding may be available for child care, disability supports, living away from home, literacy and language training.",
     "l": "c",
     "s": [
      [
       "Better Jobs Ontario (Ontario, updated September 25, 2026)",
       "https://www.ontario.ca/page/better-jobs-ontario"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "For the length of your approved training.",
     "l": "c",
     "s": [
      [
       "Better Jobs Ontario (Ontario, updated September 25, 2026)",
       "https://www.ontario.ca/page/better-jobs-ontario"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Not stated.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "You can apply while getting EI, Ontario Works or ODSP. Better Jobs Ontario supports the most cost-effective option; for longer programs, OSAP may also be an option.",
     "l": "c",
     "s": [
      [
       "Better Jobs Ontario (Ontario, updated September 25, 2026)",
       "https://www.ontario.ca/page/better-jobs-ontario"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Proof of how long you've been unemployed and looking for work, your education and past jobs, the skills you want and where to get them, training costs, and your household income. You must research at least 3 training providers, including a public college and a career college (only 1 if you pay your own tuition).",
     "l": "c",
     "s": [
      [
       "Better Jobs Ontario (Ontario, updated September 25, 2026)",
       "https://www.ontario.ca/page/better-jobs-ontario"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Make an appointment with an Employment Ontario service provider, who checks if the program fits and helps you apply. Ontario also offers live chat on weekdays, 8:30 a.m. to 5 p.m.",
     "l": "c",
     "s": [
      [
       "Better Jobs Ontario (Ontario, updated September 25, 2026)",
       "https://www.ontario.ca/page/better-jobs-ontario"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Better Jobs Ontario (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Better Jobs Ontario (ontario.ca)",
       "https://www.ontario.ca/page/better-jobs-ontario"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "ei-regular",
     "note": "On EI? You can still apply.",
     "need": "a layoff and EI eligibility"
    },
    {
     "id": "osap",
     "note": "Going back to school for longer? OSAP gives grants and loans.",
     "need": "OSAP eligibility"
    }
   ],
   "id": "better-jobs-ontario",
   "sources": [
    [
     "Better Jobs Ontario (Ontario, updated September 25, 2026)",
     "https://www.ontario.ca/page/better-jobs-ontario"
    ],
    [
     "Better Jobs Ontario (ontario.ca)",
     "https://www.ontario.ca/page/better-jobs-ontario"
    ]
   ]
  },
  {
   "name": "OSAP and Canada Student Grants",
   "short": "OSAP and Canada Student Grants (college, university and training)",
   "level": "provincial",
   "levelNote": "Government of Ontario and Government of Canada, through one OSAP application",
   "type": "F",
   "sit": [
    "student",
    "lowpay",
    "newcomer"
   ],
   "guide": "osap",
   "guides": [
    "osap",
    "college-university"
   ],
   "lead": "One OSAP application gives you Ontario and federal grants (not repaid) and student loans (repaid) for college, university and some training programs, based on financial need.",
   "max": "Canada Student Grant for full-time students: up to $4,200 a year (2026-27), plus Ontario grants and loans based on need",
   "period": "2026-27 school year",
   "apply": "Online at ontario.ca/osap; apply again every school year",
   "verified": "2026-11-30",
   "link": [
    "OSAP (ontario.ca)",
    "https://www.ontario.ca/page/learn-about-osap"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Financial aid for postsecondary studies: grants, which you don't pay back, and a student loan, which you repay after you finish. You're considered for both automatically; you can decline the loan once approved.",
     "l": "c",
     "s": [
      [
       "OSAP (Ontario, updated November 6, 2026)",
       "https://www.ontario.ca/page/learn-about-osap"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Ontario residents of any age who are Canadian citizens, permanent residents or protected persons, at an OSAP-approved school. You may not qualify if you don't meet academic progress rules, defaulted on a student loan, have grant overpayments, filed for bankruptcy, or reached the lifetime funding limit. International students aren't eligible.",
     "l": "c",
     "s": [
      [
       "OSAP (Ontario, updated November 6, 2026)",
       "https://www.ontario.ca/page/learn-about-osap"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Based on your costs, course load and your (and your family's) income and family size. The federal full-time grant gives the maximum below a gross family income that depends on family size (for example $38,474 for 1 person, $76,952 for 4) and stops at a cut-off ($69,987 for 1 person, $129,769 for 4).",
     "l": "c",
     "s": [
      [
       "OSAP (Ontario, updated November 6, 2026)",
       "https://www.ontario.ca/page/learn-about-osap"
      ],
      [
       "Canada Student Grant for Full-Time Students (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/full-time.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Ontario residents; no age limit.",
     "l": "c",
     "s": [
      [
       "OSAP (Ontario, updated November 6, 2026)",
       "https://www.ontario.ca/page/learn-about-osap"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Depends on need. The Canada Student Grant for full-time students is up to $4,200 a year ($525 a month of study) until the end of 2026-27. For programs starting on or after August 1, 2026, more of the Ontario portion comes as loans, and career college students get all Ontario funding as loans. Extra funding may be available for Indigenous students, students with disabilities, and youth in or from care.",
     "l": "c",
     "s": [
      [
       "OSAP (Ontario, updated November 6, 2026)",
       "https://www.ontario.ca/page/learn-about-osap"
      ],
      [
       "Canada Student Grant for Full-Time Students (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/full-time.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Each school year (August 1 to July 31); apply again every year.",
     "l": "c",
     "s": [
      [
       "OSAP (Ontario, updated November 6, 2026)",
       "https://www.ontario.ca/page/learn-about-osap"
      ],
      [
       "Canada Student Grant for Full-Time Students (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/full-time.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Not stated.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "RESP money doesn't reduce OSAP. On social assistance? Report it on your application and tell your caseworker how much OSAP you get.",
     "l": "c",
     "s": [
      [
       "OSAP (Ontario, updated November 6, 2026)",
       "https://www.ontario.ca/page/learn-about-osap"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Your SIN, income information for you (and parents or spouse, if they count), and school and program details.",
     "l": "c",
     "s": [
      [
       "OSAP (Ontario, updated November 6, 2026)",
       "https://www.ontario.ca/page/learn-about-osap"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online at ontario.ca/osap; use the aid estimator first. OSAP for private postsecondary institutions is paused for 2025-26 and 2026-27 while Ontario audits the system, so check your school is OSAP-approved.",
     "l": "c",
     "s": [
      [
       "OSAP (Ontario, updated November 6, 2026)",
       "https://www.ontario.ca/page/learn-about-osap"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "OSAP (ontario.ca)",
     "l": "c",
     "s": [
      [
       "OSAP (ontario.ca)",
       "https://www.ontario.ca/page/learn-about-osap"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "education-savings-grants",
     "note": "Saving for a child's education? Government grants can be added to an RESP.",
     "need": "an RESP"
    },
    {
     "id": "better-jobs-ontario",
     "note": "Laid off and want short training instead? See Better Jobs Ontario.",
     "need": "a layoff or 12 weeks unemployed with low income"
    }
   ],
   "id": "osap",
   "sources": [
    [
     "OSAP (Ontario, updated November 6, 2026)",
     "https://www.ontario.ca/page/learn-about-osap"
    ],
    [
     "Canada Student Grant for Full-Time Students (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/full-time.html"
    ],
    [
     "OSAP (ontario.ca)",
     "https://www.ontario.ca/page/learn-about-osap"
    ]
   ]
  },
  {
   "name": "Apprenticeship loans and supports",
   "short": "Apprenticeship loans and supports",
   "level": "federal",
   "type": "F",
   "sit": [
    "student",
    "lowpay"
   ],
   "guide": "apprenticeship",
   "guides": [
    "apprenticeship"
   ],
   "lead": "Federal interest-free loans for apprentices in Red Seal trades, plus EI during in-school technical training. The federal apprenticeship grants have closed.",
   "max": "Canada Apprentice Loan: up to $4,000 per period of technical training, interest-free (up to $20,000 in total)",
   "period": "Federal programs as of November 2026",
   "apply": "Canada Apprentice Loan: online through the program's online service or My Service Canada Account",
   "verified": "2026-11-30",
   "link": [
    "Canada Apprentice Loan (canada.ca)",
    "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "The Canada Apprentice Loan helps registered apprentices in designated Red Seal trades pay for technical training. The Government of Canada also supports apprentices through EI benefits during in-school technical training and tax credits.",
     "l": "c",
     "s": [
      [
       "Canada Apprentice Loan (Canada.ca)",
       "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html"
      ],
      [
       "New call for proposals to invest in skilled trades apprenticeships (Government of Canada, March 2025)",
       "https://www.canada.ca/en/employment-social-development/news/2025/03/new-call-for-proposals-to-invest-in-skilled-trades-apprenticeships.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Apprentices registered in a designated Red Seal trade. Available everywhere except Quebec, which has its own support.",
     "l": "c",
     "s": [
      [
       "Canada Apprentice Loan (Canada.ca)",
       "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "No income test is described on the loan page.",
     "l": "n",
     "s": [
      [
       "Canada Apprentice Loan (Canada.ca)",
       "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Not stated beyond being registered in a Red Seal trade outside Quebec.",
     "l": "n",
     "s": [
      [
       "Canada Apprentice Loan (Canada.ca)",
       "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Up to $4,000 per period of technical training. The lifetime maximum is $20,000 (or 5 periods of training), as described in the Government of Canada's program evaluation. The money can pay for tuition, tools, equipment, living costs, lost wages or family support.",
     "l": "c",
     "s": [
      [
       "Canada Apprentice Loan (Canada.ca)",
       "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html"
      ],
      [
       "Evaluation of the Canada Apprentice Loan, Phase 2 (Government of Canada)",
       "https://www.canada.ca/en/employment-social-development/corporate/reports/evaluations/canada-apprentice-loan-phase2.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Per period of technical training. No payments and no interest until you finish or leave your apprenticeship training.",
     "l": "c",
     "s": [
      [
       "Canada Apprentice Loan (Canada.ca)",
       "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Not stated.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "Closed: the federal Apprenticeship Grants have ended; the last day to apply was March 31, 2025. Between doesn't list them as available.",
     "l": "c",
     "s": [
      [
       "Question Period Note: apprenticeship and the skilled trades (Government of Canada, December 2024)",
       "https://search.open.canada.ca/qpnotes/record/esdc-edsc,EWDOL_Dec2024_001"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "The loan page doesn't list documents; the online service asks for them.",
     "l": "n",
     "s": [
      [
       "Canada Apprentice Loan (Canada.ca)",
       "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online through the Canada Apprentice Loan Online Service. For starting an apprenticeship in Ontario, see Between's apprenticeship guide (Skilled Trades Ontario).",
     "l": "c",
     "s": [
      [
       "Canada Apprentice Loan (Canada.ca)",
       "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Canada Apprentice Loan (canada.ca)",
     "l": "c",
     "s": [
      [
       "Canada Apprentice Loan (canada.ca)",
       "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "ei-regular",
     "note": "EI benefits can support apprentices during in-school technical training.",
     "need": "enough insured hours"
    },
    {
     "id": "better-jobs-ontario",
     "note": "Laid off and want to train for a trade? Better Jobs Ontario may help.",
     "need": "a layoff or 12 weeks unemployed with low income"
    }
   ],
   "id": "apprentice-supports",
   "sources": [
    [
     "Canada Apprentice Loan (Canada.ca)",
     "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html"
    ],
    [
     "New call for proposals to invest in skilled trades apprenticeships (Government of Canada, March 2025)",
     "https://www.canada.ca/en/employment-social-development/news/2025/03/new-call-for-proposals-to-invest-in-skilled-trades-apprenticeships.html"
    ],
    [
     "Evaluation of the Canada Apprentice Loan, Phase 2 (Government of Canada)",
     "https://www.canada.ca/en/employment-social-development/corporate/reports/evaluations/canada-apprentice-loan-phase2.html"
    ],
    [
     "Question Period Note: apprenticeship and the skilled trades (Government of Canada, December 2024)",
     "https://search.open.canada.ca/qpnotes/record/esdc-edsc,EWDOL_Dec2024_001"
    ],
    [
     "Canada Apprentice Loan (canada.ca)",
     "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html"
    ]
   ]
  },
  {
   "name": "Education savings grants (RESP)",
   "short": "Education savings grants: Canada Learning Bond and Canada Education Savings Grant",
   "level": "federal",
   "type": "F",
   "sit": [
    "children",
    "lowpay",
    "student"
   ],
   "guide": "education-savings",
   "guides": [
    "education-savings"
   ],
   "lead": "Government money added to a Registered Education Savings Plan (RESP) for a child's education after high school. Low-income families can get the Canada Learning Bond without putting in any money.",
   "max": "Canada Learning Bond up to $2,000; Canada Education Savings Grant up to $600 a year and $7,200 in total",
   "period": "Income limits for 2026 (CLB: July 1, 2026 to June 30, 2027)",
   "apply": "Open an RESP at a bank or other promoter and ask it to apply for the CLB and CESG",
   "verified": "2026-11-30",
   "link": [
    "Education savings (canada.ca)",
    "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Two federal grants paid into an RESP: the Canada Learning Bond (CLB) for children from low-income families, and the Canada Education Savings Grant (CESG), which matches part of what you contribute. The money can pay for trade school, college, university or apprenticeship costs, including rent, tuition, books, tools and transportation.",
     "l": "c",
     "s": [
      [
       "Education savings: estimating amounts, 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
      ],
      [
       "Registered Education Savings Plan (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/resp.html"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "CLB: the child's primary caregiver has low adjusted family income and has filed tax returns for each year. CESG: available on contributions until the end of the year the child turns 17; the extra amount depends on income.",
     "l": "c",
     "s": [
      [
       "Education savings: estimating amounts, 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "CLB (July 2026 to June 2027): adjusted family income $58,523 or less (1 to 3 children), under $66,036 (4 children), under $73,577 (5 children). CESG extra (2026): 20% on the first $500 under $58,523; 10% between $58,523 and $117,045; none above.",
     "l": "c",
     "s": [
      [
       "Education savings: estimating amounts, 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "CLB: up to and including age 15. CESG: until the end of the year the child turns 17.",
     "l": "c",
     "s": [
      [
       "Education savings: estimating amounts, 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "CLB: $500 the first year, then $100 each eligible year, up to $2,000. No contributions needed. CESG: 20% of the first $2,500 you contribute each year ($500), plus $100 or $50 for low and middle incomes; up to $600 a year and $7,200 in total. Unused CESG room can be caught up in later years.",
     "l": "c",
     "s": [
      [
       "Education savings: estimating amounts, 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "CLB: each eligible year. CESG: each year you contribute.",
     "l": "c",
     "s": [
      [
       "Education savings: estimating amounts, 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Unused CESG amounts carry forward, so you can catch up with later contributions. CLB rules for past years: see Between's education savings guide.",
     "l": "c",
     "s": [
      [
       "Education savings: estimating amounts, 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
      ]
     ]
    },
    {
     "q": "Combining with other benefits",
     "a": "You can get both in the same RESP. RESP money doesn't reduce OSAP.",
     "l": "c",
     "s": [
      [
       "Registered Education Savings Plan (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/resp.html"
      ],
      [
       "OSAP (Ontario, updated November 6, 2026)",
       "https://www.ontario.ca/page/learn-about-osap"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "The pages we checked don't list documents; the RESP provider tells you what it needs.",
     "l": "n",
     "s": [
      [
       "Registered Education Savings Plan (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/resp.html"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Open an RESP with a financial institution (the promoter) and ask it to apply for the CLB and CESG. Families with more than 5 children: call 1-800-622-6232 to check CLB eligibility.",
     "l": "c",
     "s": [
      [
       "Registered Education Savings Plan (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/resp.html"
      ],
      [
       "Education savings: estimating amounts, 2026 (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Education savings (canada.ca)",
     "l": "c",
     "s": [
      [
       "Education savings (canada.ca)",
       "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "ccb-ocb",
     "note": "Families who qualify for the Canada Child Benefit often qualify for the Canada Learning Bond too.",
     "need": "a tax return every year"
    },
    {
     "id": "osap",
     "note": "When it's time for school, OSAP gives grants and loans; RESP money doesn't reduce it.",
     "need": ""
    }
   ],
   "id": "education-savings-grants",
   "sources": [
    [
     "Education savings: estimating amounts, 2026 (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
    ],
    [
     "Registered Education Savings Plan (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/education/education-savings/resp.html"
    ],
    [
     "OSAP (Ontario, updated November 6, 2026)",
     "https://www.ontario.ca/page/learn-about-osap"
    ],
    [
     "Education savings (canada.ca)",
     "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
    ]
   ]
  },
  {
   "name": "Rent-geared-to-income housing",
   "short": "Rent-geared-to-income (RGI) housing",
   "level": "city",
   "levelNote": "City of Toronto, under Ontario's Housing Services Act",
   "type": "B",
   "sit": [
    "behind",
    "lowpay",
    "senior",
    "disability",
    "newcomer",
    "nohome"
   ],
   "guide": "rgi",
   "guides": [
    "rgi"
   ],
   "svc": "svc-rgi",
   "lead": "Subsidized housing where rent is set at about 30% of household income. Eligible households join a long waiting list, so it's a long-term plan, not help for an emergency.",
   "max": "Rent of about 30% of household income, on average",
   "period": "Income limits on the City's page (modified April 1, 2026)",
   "apply": "Online through MyAccesstoHousingTO, or call the Application Support Centre: 416-338-8888",
   "verified": "2026-11-30",
   "link": [
    "Rent-Geared-to-Income housing (toronto.ca)",
    "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "Housing assistance where low-income renters pay on average 30% of their income on rent. Applicants join the Centralized Waiting List; wait times are long because there are far more applicants than units.",
     "l": "c",
     "s": [
      [
       "Rent-Geared-to-Income housing (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "At least one person is 16 or older and able to live independently (with or without supports); household income and assets are under the limits; everyone has valid status in Canada (citizen, permanent resident, applied for permanent residence, refugee claimant or Convention refugee); no one 16 or older owes money to a social housing provider or has an RGI-related conviction; and everyone 16 or older (except full-time students) gives a Notice of Assessment.",
     "l": "c",
     "s": [
      [
       "Eligibility for Rent-Geared-to-Income housing (City of Toronto, modified April 1, 2026)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/eligibility-for-rent-geared-to-income/"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Household income limits by unit size: studio $60,000; 1 bedroom $70,000; 2 bedrooms $79,000; 3 bedrooms $84,000; 4 to 5 bedrooms $83,000. Household assets under $150,000.",
     "l": "c",
     "s": [
      [
       "Eligibility for Rent-Geared-to-Income housing (City of Toronto, modified April 1, 2026)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/eligibility-for-rent-geared-to-income/"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "At least one household member 16 or older; Toronto applications through the City.",
     "l": "c",
     "s": [
      [
       "Eligibility for Rent-Geared-to-Income housing (City of Toronto, modified April 1, 2026)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/eligibility-for-rent-geared-to-income/"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Rent of about 30% of household income, on average. Once you're housed, there's an annual review.",
     "l": "c",
     "s": [
      [
       "Rent-Geared-to-Income housing (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/"
      ],
      [
       "Receiving a housing offer (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/receiving-a-housing-offer/"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Ongoing while you live in RGI housing, with an annual review.",
     "l": "c",
     "s": [
      [
       "Receiving a housing offer (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/receiving-a-housing-offer/"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Not applicable.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "Priority groups are served first, starting with survivors of domestic abuse or human trafficking (Special Priority Program). Accepting the Canada-Ontario Housing Benefit means leaving the waiting list.",
     "l": "c",
     "s": [
      [
       "RGI priority access (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/rent-geared-to-income-priority-access/"
      ],
      [
       "Canada-Ontario Housing Benefit (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Status in Canada documents for everyone; the most recent Notice of Assessment for everyone 16 or older (a waiver can be requested); an asset declaration; a consent form signed by everyone. Students need proof of enrolment. Medical documents if you need an accessible unit or an extra bedroom.",
     "l": "c",
     "s": [
      [
       "Applying for Rent-Geared-to-Income housing (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/applying-for-rent-geared-to-income-housing/"
      ],
      [
       "Eligibility for Rent-Geared-to-Income housing (City of Toronto, modified April 1, 2026)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/eligibility-for-rent-geared-to-income/"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Create a MyAccesstoHousingTO account and apply. While waiting: keep your information and Notice of Assessment up to date and complete the 24-month review, or you may lose your place. Offers come through choice-based cycles every two weeks; under the Single-Offer Rule, refusing a suitable offer removes you from the list. You have 2 business days to respond to an offer. Help: 416-338-8888 (TTY 711).",
     "l": "c",
     "s": [
      [
       "Applying for Rent-Geared-to-Income housing (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/applying-for-rent-geared-to-income-housing/"
      ],
      [
       "Maintaining your RGI application (City of Toronto, modified November 17, 2026)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/maintaining-rgi-application/"
      ],
      [
       "Choice-based housing offer process (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/choice-based-housing-offer/"
      ],
      [
       "Receiving a housing offer (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/receiving-a-housing-offer/"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Rent-Geared-to-Income housing (toronto.ca)",
     "l": "c",
     "s": [
      [
       "Rent-Geared-to-Income housing (toronto.ca)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/"
      ]
     ]
    }
   ],
   "notes": [
    "Need a place to stay tonight? Call Central Intake, 24/7: 416-338-4766 or 1-877-338-3398."
   ],
   "noteSrc": [
    [
     "Rent-Geared-to-Income housing (City of Toronto)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/"
    ]
   ],
   "works": [
    {
     "id": "cohb",
     "note": "Some households on the waiting list are referred for the Canada-Ontario Housing Benefit instead.",
     "need": "a referral from a partner agency"
    },
    {
     "id": "rent-bank",
     "note": "Behind on rent where you live now? See the Toronto Rent Bank.",
     "need": "Toronto Rent Bank criteria"
    }
   ],
   "id": "rgi-housing",
   "sources": [
    [
     "Rent-Geared-to-Income housing (City of Toronto)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/"
    ],
    [
     "Eligibility for Rent-Geared-to-Income housing (City of Toronto, modified April 1, 2026)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/eligibility-for-rent-geared-to-income/"
    ],
    [
     "Receiving a housing offer (City of Toronto)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/receiving-a-housing-offer/"
    ],
    [
     "RGI priority access (City of Toronto)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/rent-geared-to-income-priority-access/"
    ],
    [
     "Canada-Ontario Housing Benefit (City of Toronto)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
    ],
    [
     "Applying for Rent-Geared-to-Income housing (City of Toronto)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/applying-for-rent-geared-to-income-housing/"
    ],
    [
     "Maintaining your RGI application (City of Toronto, modified November 17, 2026)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/maintaining-rgi-application/"
    ],
    [
     "Choice-based housing offer process (City of Toronto)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/choice-based-housing-offer/"
    ],
    [
     "Rent-Geared-to-Income housing (toronto.ca)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/"
    ]
   ]
  },
  {
   "name": "Canada-Ontario Housing Benefit",
   "short": "Canada-Ontario Housing Benefit (COHB)",
   "level": "provincial",
   "levelNote": "Governments of Canada and Ontario, with referrals through the City of Toronto",
   "type": "B",
   "sit": [
    "behind",
    "lowpay",
    "nohome"
   ],
   "guide": "rgi",
   "guides": [
    "rgi"
   ],
   "lead": "A monthly benefit that helps pay rent in the private market and moves with you. In Toronto you can't apply directly: you're referred by a partner homelessness agency when the City is taking referrals.",
   "max": "Not published by the City; the amount is reassessed every year",
   "period": "2026-27 program year open for referrals",
   "apply": "Referral only, through an approved community partner agency",
   "verified": "2026-11-30",
   "link": [
    "Canada-Ontario Housing Benefit (toronto.ca)",
    "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A rent supplement funded by Canada and Ontario, paid to the household and portable, to help with rent in private rental housing.",
     "l": "c",
     "s": [
      [
       "Canada-Ontario Housing Benefit (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Households on (or eligible for) the Centralized Waiting List for social housing, who are working with an approved referral agency while the City is accepting referrals. Ontario lets Toronto enrol a limited number of households each year.",
     "l": "c",
     "s": [
      [
       "Canada-Ontario Housing Benefit (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "You must qualify for the social housing waiting list (see RGI housing for income and asset limits).",
     "l": "c",
     "s": [
      [
       "Canada-Ontario Housing Benefit (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
      ],
      [
       "Eligibility for Rent-Geared-to-Income housing (City of Toronto, modified April 1, 2026)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/eligibility-for-rent-geared-to-income/"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Toronto residents eligible for the waiting list.",
     "l": "c",
     "s": [
      [
       "Canada-Ontario Housing Benefit (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "The City's page doesn't state the amount; it's reassessed every year based on your household information.",
     "l": "n",
     "s": [
      [
       "Canada-Ontario Housing Benefit (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly, with a mandatory renewal every year: Ontario's Ministry of Finance mails or emails renewal forms in May.",
     "l": "c",
     "s": [
      [
       "Canada-Ontario Housing Benefit (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Not stated.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "If you accept COHB, you must agree to be removed from the Centralized Waiting List.",
     "l": "c",
     "s": [
      [
       "Canada-Ontario Housing Benefit (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "The referral agency helps with the application; documents aren't listed on the City's page.",
     "l": "n",
     "s": [
      [
       "Canada-Ontario Housing Benefit (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "You can't apply on your own in Toronto: work with a shelter, drop-in or housing help agency that makes COHB referrals. Questions: the provincial benefit office, 1-888-544-5101 (TTY 1-800-263-7776), or the City's Application Support Centre, 416-338-8888. Need shelter now? Call Central Intake: 416-338-4766.",
     "l": "c",
     "s": [
      [
       "Canada-Ontario Housing Benefit (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Canada-Ontario Housing Benefit (toronto.ca)",
     "l": "c",
     "s": [
      [
       "Canada-Ontario Housing Benefit (toronto.ca)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "rgi-housing",
     "note": "COHB households must qualify for the RGI waiting list.",
     "need": "RGI eligibility"
    },
    {
     "id": "hsf",
     "note": "On Ontario Works or ODSP and need first and last month's rent? Ask about the Housing Stabilization Fund.",
     "need": "an emergency housing need"
    }
   ],
   "id": "cohb",
   "sources": [
    [
     "Canada-Ontario Housing Benefit (City of Toronto)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
    ],
    [
     "Eligibility for Rent-Geared-to-Income housing (City of Toronto, modified April 1, 2026)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/eligibility-for-rent-geared-to-income/"
    ],
    [
     "Canada-Ontario Housing Benefit (toronto.ca)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/"
    ]
   ]
  },
  {
   "name": "Fair Pass Transit Discount",
   "short": "Fair Pass Transit Discount (TTC)",
   "level": "city",
   "type": "B",
   "sit": [
    "lowpay",
    "now",
    "disability"
   ],
   "guide": "fair-pass",
   "guides": [
    "fair-pass"
   ],
   "lead": "A City of Toronto discount on TTC and Wheel-Trans fares for adults 20 to 64 with low income, loaded onto your PRESTO card for a year.",
   "max": "36% off adult single fares: $2.10 instead of $3.30; monthly cap of $98.70 after 47 paid trips",
   "period": "Fares and income limits on the City's page (modified November 26, 2026; income limits updated October 2026)",
   "apply": "Apply online, or call 416-338-8888",
   "verified": "2026-11-30",
   "link": [
    "Fair Pass (toronto.ca)",
    "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A 36% discount on TTC adult single fares and Wheel-Trans trips, applied to your PRESTO card for 12 months.",
     "l": "c",
     "s": [
      [
       "Fair Pass Transit Discount Program (City of Toronto, modified November 26, 2026)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Toronto residents 20 to 64 with a PRESTO card number and family income below 75% of Statistics Canada's Low-Income Measure (after tax). People on Ontario Works, Emergency Assistance or ODSP meet the income rule. People 13 to 19 and 65 and older already have reduced TTC fares.",
     "l": "c",
     "s": [
      [
       "Fair Pass Transit Discount Program (City of Toronto, modified November 26, 2026)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Net annual family income below: $23,488 (1 person), $33,217 (2), $40,682 (3), $46,976 (4), $52,520 (5), $57,533 (6), $62,143 (7), $66,434 (8), $70,463 (9), $74,275 (10). Only family members 20 to 64 are counted. Updated October 2026.",
     "l": "c",
     "s": [
      [
       "Fair Pass Transit Discount Program (City of Toronto, modified November 26, 2026)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "20 to 64 and living in Toronto.",
     "l": "c",
     "s": [
      [
       "Fair Pass Transit Discount Program (City of Toronto, modified November 26, 2026)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "$2.10 per ride instead of $3.30, saving $1.20. With TTC fare capping, you pay no more than $98.70 a month after 47 paid trips. Amounts can change with TTC fares.",
     "l": "c",
     "s": [
      [
       "Fair Pass Transit Discount Program (City of Toronto, modified November 26, 2026)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "12 months. Since August 1, 2026, the City reviews eligibility every year; people on Ontario Works, ODSP or a child care fee subsidy are reviewed through City records.",
     "l": "c",
     "s": [
      [
       "Fair Pass Transit Discount Program (City of Toronto, modified November 26, 2026)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Not applicable.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "The program is funded each year by City Council. It's separate from the Ontario Seniors' Public Transit Tax Credit for people 65 and older.",
     "l": "c",
     "s": [
      [
       "Fair Pass Transit Discount Program (City of Toronto, modified November 26, 2026)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
      ],
      [
       "Ontario Seniors' Public Transit Tax Credit (Ontario, updated March 17, 2026)",
       "https://www.ontario.ca/page/ontario-seniors-public-transit-tax-credit"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "A PRESTO card number. No income documents if you get Ontario Works, ODSP or the Toronto child care fee subsidy (give your program number). Otherwise, income proof for everyone in your family 18 or older, such as a Notice of Assessment, EI, CPP or OAS statements.",
     "l": "c",
     "s": [
      [
       "Fair Pass Transit Discount Program (City of Toronto, modified November 26, 2026)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Apply online, or by phone at 416-338-8888. Existing clients don't need to reapply unless asked.",
     "l": "c",
     "s": [
      [
       "Fair Pass Transit Discount Program (City of Toronto, modified November 26, 2026)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Fair Pass (toronto.ca)",
     "l": "c",
     "s": [
      [
       "Fair Pass (toronto.ca)",
       "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "medical-travel",
     "note": "Need rides to medical appointments? See Getting to Medical Appointments.",
     "need": "the program's rules"
    }
   ],
   "id": "fair-pass",
   "sources": [
    [
     "Fair Pass Transit Discount Program (City of Toronto, modified November 26, 2026)",
     "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
    ],
    [
     "Ontario Seniors' Public Transit Tax Credit (Ontario, updated March 17, 2026)",
     "https://www.ontario.ca/page/ontario-seniors-public-transit-tax-credit"
    ],
    [
     "Fair Pass (toronto.ca)",
     "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/"
    ]
   ]
  },
  {
   "name": "Connecting Families: low-cost internet",
   "short": "Connecting Families: low-cost home internet",
   "level": "federal",
   "type": "B",
   "sit": [
    "lowpay",
    "children",
    "senior"
   ],
   "lead": "Discounted home internet for families getting the maximum Canada Child Benefit and seniors getting most of the Guaranteed Income Supplement. You can only join if you get an invitation letter.",
   "max": "Internet for $10 or $20 a month (plus tax)",
   "period": "Plans on the Government of Canada's page (modified July 20, 2026)",
   "apply": "Wait for the invitation letter, then sign up in the Connecting Families registration portal",
   "verified": "2026-11-30",
   "link": [
    "Connecting Families Initiative (ised-isde.canada.ca)",
    "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A Government of Canada program offering discounted home internet through participating providers (including Bell, Rogers, TELUS, Beanfield and others). People who qualify can also ask for a low-cost device, while supplies last.",
     "l": "c",
     "s": [
      [
       "Connecting Families Initiative (Government of Canada)",
       "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "Families who get the maximum Canada Child Benefit, and seniors who get at least 80% of the maximum Guaranteed Income Supplement. Eligibility is confirmed every year, and only people who get an invitation letter can take part.",
     "l": "c",
     "s": [
      [
       "Connecting Families Initiative: eligibility (Government of Canada, modified January 9, 2026)",
       "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative/eligibility"
      ],
      [
       "Connecting Families Initiative (Government of Canada)",
       "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Based on getting the maximum CCB or at least 80% of the maximum GIS; no separate income test.",
     "l": "c",
     "s": [
      [
       "Connecting Families Initiative: eligibility (Government of Canada, modified January 9, 2026)",
       "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative/eligibility"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Not stated beyond the CCB and GIS rules.",
     "l": "n",
     "s": [
      [
       "Connecting Families Initiative: eligibility (Government of Canada, modified January 9, 2026)",
       "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative/eligibility"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "Plan 1: $10 a month plus tax (up to 10 Mbps download, 100 GB). Plan 2: $20 a month plus tax (up to 50 Mbps download, 200 GB).",
     "l": "c",
     "s": [
      [
       "Connecting Families Initiative: low-cost plans (Government of Canada, modified July 20, 2026)",
       "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative/low-cost-plans"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Monthly, while you stay eligible.",
     "l": "c",
     "s": [
      [
       "Connecting Families Initiative: eligibility (Government of Canada, modified January 9, 2026)",
       "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative/eligibility"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "Not applicable.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "You must stay with the provider you choose unless you move somewhere it doesn't serve.",
     "l": "c",
     "s": [
      [
       "Connecting Families Initiative: low-cost plans (Government of Canada, modified July 20, 2026)",
       "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative/low-cost-plans"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "Your invitation letter.",
     "l": "c",
     "s": [
      [
       "Connecting Families Initiative (Government of Canada)",
       "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Sign up in the Connecting Families registration portal with the information in your letter.",
     "l": "c",
     "s": [
      [
       "Connecting Families Initiative (Government of Canada)",
       "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Connecting Families Initiative (ised-isde.canada.ca)",
     "l": "c",
     "s": [
      [
       "Connecting Families Initiative (ised-isde.canada.ca)",
       "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "ccb-ocb",
     "note": "Families need the maximum Canada Child Benefit, which needs a tax return every year.",
     "need": "a tax return every year"
    },
    {
     "id": "gis-allowance",
     "note": "Seniors need at least 80% of the maximum GIS.",
     "need": "low income and a tax return every year"
    }
   ],
   "id": "connecting-families",
   "sources": [
    [
     "Connecting Families Initiative (Government of Canada)",
     "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative"
    ],
    [
     "Connecting Families Initiative: eligibility (Government of Canada, modified January 9, 2026)",
     "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative/eligibility"
    ],
    [
     "Connecting Families Initiative: low-cost plans (Government of Canada, modified July 20, 2026)",
     "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative/low-cost-plans"
    ],
    [
     "Connecting Families Initiative (ised-isde.canada.ca)",
     "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative"
    ]
   ]
  },
  {
   "name": "Ontario Low-Income Workers Tax Credit",
   "short": "Ontario Low-Income Workers Tax Credit (LIFT)",
   "level": "provincial",
   "type": "A",
   "sit": [
    "lowpay"
   ],
   "guide": "benefits-taxes",
   "guides": [
    "benefits-taxes"
   ],
   "lead": "An Ontario tax credit that lowers or wipes out the Ontario income tax owed by people who work and have low income. It isn't paid as cash: it only reduces tax you owe.",
   "max": "Up to $875 off your Ontario income tax (or 5.05% of employment income, if less)",
   "period": "2022 tax year onward",
   "apply": "Claim it on your tax return (Low-income Individuals and Families Tax Credit)",
   "verified": "2026-11-30",
   "link": [
    "Low-Income Workers Tax Credit (ontario.ca)",
    "https://www.ontario.ca/page/low-income-workers-tax-credit"
   ],
   "q": [
    {
     "q": "What is it?",
     "a": "A non-refundable Ontario tax credit, also called the Low-income Individuals and Families (LIFT) Tax Credit. It reduces or eliminates Ontario personal income tax (not the Ontario Health Premium). If you owe no Ontario tax, it doesn't pay you anything.",
     "l": "c",
     "s": [
      [
       "Low-Income Workers Tax Credit (LIFT) (Ontario, updated July 15, 2026)",
       "https://www.ontario.ca/page/low-income-workers-tax-credit"
      ]
     ]
    },
    {
     "q": "Who qualifies?",
     "a": "You had employment income, owe Ontario income tax, lived in Canada at the start of the year and Ontario at the end, and didn't spend more than six months in prison during the year.",
     "l": "c",
     "s": [
      [
       "Low-Income Workers Tax Credit (LIFT) (Ontario, updated July 15, 2026)",
       "https://www.ontario.ca/page/low-income-workers-tax-credit"
      ]
     ]
    },
    {
     "q": "Income and asset limits",
     "a": "Individual adjusted net income below $50,000 and adjusted family net income below $82,500.",
     "l": "c",
     "s": [
      [
       "Low-Income Workers Tax Credit (LIFT) (Ontario, updated July 15, 2026)",
       "https://www.ontario.ca/page/low-income-workers-tax-credit"
      ]
     ]
    },
    {
     "q": "Age or residency",
     "a": "Ontario resident at the end of the tax year.",
     "l": "c",
     "s": [
      [
       "Low-Income Workers Tax Credit (LIFT) (Ontario, updated July 15, 2026)",
       "https://www.ontario.ca/page/low-income-workers-tax-credit"
      ]
     ]
    },
    {
     "q": "How much?",
     "a": "The lower of $875 or 5.05% of your employment income, reduced by 5% of the greater of individual net income over $32,500 or family net income over $65,000.",
     "l": "c",
     "s": [
      [
       "Low-Income Workers Tax Credit (LIFT) (Ontario, updated July 15, 2026)",
       "https://www.ontario.ca/page/low-income-workers-tax-credit"
      ]
     ]
    },
    {
     "q": "Recurring or one-time?",
     "a": "Yearly, on each tax return.",
     "l": "c",
     "s": [
      [
       "Low-Income Workers Tax Credit (LIFT) (Ontario, updated July 15, 2026)",
       "https://www.ontario.ca/page/low-income-workers-tax-credit"
      ]
     ]
    },
    {
     "q": "Back pay?",
     "a": "You can ask the CRA to change an earlier return to claim a missed credit; the Ontario page doesn't set a time limit.",
     "l": "n",
     "s": []
    },
    {
     "q": "Combining with other benefits",
     "a": "Separate from the refundable Canada Workers Benefit, which can pay you money; you can claim both.",
     "l": "c",
     "s": [
      [
       "Low-Income Workers Tax Credit (LIFT) (Ontario, updated July 15, 2026)",
       "https://www.ontario.ca/page/low-income-workers-tax-credit"
      ],
      [
       "Canada workers benefit (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-workers-benefit.html"
      ]
     ]
    },
    {
     "q": "Documents",
     "a": "No documents are sent; it's worked out from your return.",
     "l": "c",
     "s": [
      [
       "Low-Income Workers Tax Credit (LIFT) (Ontario, updated July 15, 2026)",
       "https://www.ontario.ca/page/low-income-workers-tax-credit"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "File your tax return; the credit is on the Ontario part of the return. Free tax clinics can help.",
     "l": "c",
     "s": [
      [
       "Low-Income Workers Tax Credit (LIFT) (Ontario, updated July 15, 2026)",
       "https://www.ontario.ca/page/low-income-workers-tax-credit"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Low-Income Workers Tax Credit (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Low-Income Workers Tax Credit (ontario.ca)",
       "https://www.ontario.ca/page/low-income-workers-tax-credit"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "cwb",
     "note": "Working with low income? The Canada Workers Benefit is refundable, so it can be paid to you.",
     "need": "working income and a tax return"
    },
    {
     "id": "trillium",
     "note": "The Ontario Trillium Benefit is paid to people with low to moderate income who file a return.",
     "need": "a tax return with Form ON-BEN"
    }
   ],
   "id": "lift-credit",
   "sources": [
    [
     "Low-Income Workers Tax Credit (LIFT) (Ontario, updated July 15, 2026)",
     "https://www.ontario.ca/page/low-income-workers-tax-credit"
    ],
    [
     "Canada workers benefit (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-workers-benefit.html"
    ],
    [
     "Low-Income Workers Tax Credit (ontario.ca)",
     "https://www.ontario.ca/page/low-income-workers-tax-credit"
    ]
   ]
  },
  {
   "name": "Unclaimed money and missed benefits",
   "short": "Unclaimed money: uncashed CRA cheques, unclaimed bank balances and missed benefits",
   "level": "federal",
   "type": "A",
   "sit": [
    "now",
    "lowpay",
    "nohome"
   ],
   "lead": "Money that already belongs to you may be waiting: uncashed government cheques, forgotten bank balances, and benefits you missed because you didn't file a tax return.",
   "max": "Whatever is owed to you; amounts vary",
   "period": "CRA figures as of October 2026",
   "apply": "CRA My Account for uncashed cheques; the Bank of Canada's search tool for bank balances",
   "verified": "2026-11-30",
   "link": [
    "Uncashed cheques (canada.ca)",
    "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html"
   ],
   "sections": [
    {
     "h": "Uncashed CRA cheques",
     "q": [
      {
       "q": "What it is",
       "a": "Benefit, credit and refund cheques from the CRA that were never cashed. Government of Canada cheques never expire: you can cash an old one at any Canadian financial institution for free.",
       "l": "c",
       "s": [
        [
         "Cheques from the CRA: uncashed cheques (CRA)",
         "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html"
        ]
       ]
      },
      {
       "q": "How common",
       "a": "As of October 2026, the CRA says it holds about 11 million uncashed cheques worth about $1.88 billion.",
       "l": "c",
       "s": [
        [
         "Cheques from the CRA: uncashed cheques (CRA)",
         "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html"
        ]
       ]
      },
      {
       "q": "How to get it",
       "a": "Sign in to CRA My Account, go to Uncashed cheques, select the payments you want reissued and submit. You can also call the CRA to have a pre-filled form mailed to you.",
       "l": "c",
       "s": [
        [
         "Cheques from the CRA: uncashed cheques (CRA)",
         "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html"
        ]
       ]
      }
     ]
    },
    {
     "h": "Unclaimed bank balances (Bank of Canada)",
     "q": [
      {
       "q": "What it is",
       "a": "The Bank of Canada's Unclaimed Properties Office holds unclaimed bank balances, Canada Savings Bonds and Government of Canada bonds, and Bank of Canada cheques, and helps owners get them back.",
       "l": "c",
       "s": [
        [
         "Unclaimed Properties Office (Bank of Canada)",
         "https://www.unclaimedproperties.bankofcanada.ca/"
        ]
       ]
      },
      {
       "q": "How to search",
       "a": "Search by name and city, or an account number, on the Bank of Canada's unclaimed properties site, then follow its claim steps and upload documents.",
       "l": "c",
       "s": [
        [
         "Unclaimed Properties Office (Bank of Canada)",
         "https://www.unclaimedproperties.bankofcanada.ca/"
        ]
       ]
      },
      {
       "q": "Cost",
       "a": "The site doesn't state a fee for searching or claiming.",
       "l": "n",
       "s": [
        [
         "Unclaimed Properties Office (Bank of Canada)",
         "https://www.unclaimedproperties.bankofcanada.ca/"
        ]
       ]
      }
     ]
    },
    {
     "h": "Benefits you missed",
     "q": [
      {
       "q": "File your tax returns",
       "a": "Many benefits, like the Canada Child Benefit, the Ontario Trillium Benefit and Old Age Security, depend on filing a tax return every year, even with no income. Free tax clinics can help you file.",
       "l": "c",
       "s": [
        [
         "Canada child benefit: keep getting your payments (CRA)",
         "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/get-payments.html"
        ],
        [
         "Old Age Security: do you qualify (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html"
        ],
        [
         "Ontario Trillium Benefit (Ontario)",
         "https://www.ontario.ca/trilliumbenefit"
        ]
       ]
      },
      {
       "q": "Back payments",
       "a": "Rules differ by program. For example, CPP can pay back up to 12 months and OAS up to 11 months; for the Canada Child Benefit, applying for a period more than 11 months ago needs extra documents.",
       "l": "c",
       "s": [
        [
         "CPP pensions and benefits monthly amounts (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
        ],
        [
         "Old Age Security: when to start (Canada.ca)",
         "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html"
        ],
        [
         "Canada child benefit: how to apply (CRA)",
         "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-apply.html"
        ]
       ]
      },
      {
       "q": "No fixed address?",
       "a": "You can still file and get benefits while staying in a shelter; the CRA explains how to keep getting payments.",
       "l": "c",
       "s": [
        [
         "Women in shelters factsheet (CRA)",
         "https://www.canada.ca/content/dam/cra-arc/camp-promo/factsheet/fctsht_wmn_shltrs-en.pdf"
        ]
       ]
      },
      {
       "q": "Official link",
       "a": "Uncashed cheques (canada.ca)",
       "l": "c",
       "s": [
        [
         "Uncashed cheques (canada.ca)",
         "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html"
        ]
       ]
      }
     ]
    }
   ],
   "works": [
    {
     "id": "ccb-ocb",
     "note": "Families: file every year to get the Canada Child Benefit.",
     "need": "a tax return every year"
    },
    {
     "id": "cgeb",
     "note": "The Canada Groceries and Essentials Benefit is paid automatically when you file.",
     "need": "a tax return"
    }
   ],
   "id": "unclaimed-money",
   "q": [
    {
     "q": "What it is",
     "a": "Benefit, credit and refund cheques from the CRA that were never cashed. Government of Canada cheques never expire: you can cash an old one at any Canadian financial institution for free.",
     "l": "c",
     "s": [
      [
       "Cheques from the CRA: uncashed cheques (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html"
      ]
     ]
    },
    {
     "q": "How common",
     "a": "As of October 2026, the CRA says it holds about 11 million uncashed cheques worth about $1.88 billion.",
     "l": "c",
     "s": [
      [
       "Cheques from the CRA: uncashed cheques (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html"
      ]
     ]
    },
    {
     "q": "How to get it",
     "a": "Sign in to CRA My Account, go to Uncashed cheques, select the payments you want reissued and submit. You can also call the CRA to have a pre-filled form mailed to you.",
     "l": "c",
     "s": [
      [
       "Cheques from the CRA: uncashed cheques (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html"
      ]
     ]
    },
    {
     "q": "What it is",
     "a": "The Bank of Canada's Unclaimed Properties Office holds unclaimed bank balances, Canada Savings Bonds and Government of Canada bonds, and Bank of Canada cheques, and helps owners get them back.",
     "l": "c",
     "s": [
      [
       "Unclaimed Properties Office (Bank of Canada)",
       "https://www.unclaimedproperties.bankofcanada.ca/"
      ]
     ]
    },
    {
     "q": "How to search",
     "a": "Search by name and city, or an account number, on the Bank of Canada's unclaimed properties site, then follow its claim steps and upload documents.",
     "l": "c",
     "s": [
      [
       "Unclaimed Properties Office (Bank of Canada)",
       "https://www.unclaimedproperties.bankofcanada.ca/"
      ]
     ]
    },
    {
     "q": "Cost",
     "a": "The site doesn't state a fee for searching or claiming.",
     "l": "n",
     "s": [
      [
       "Unclaimed Properties Office (Bank of Canada)",
       "https://www.unclaimedproperties.bankofcanada.ca/"
      ]
     ]
    },
    {
     "q": "File your tax returns",
     "a": "Many benefits, like the Canada Child Benefit, the Ontario Trillium Benefit and Old Age Security, depend on filing a tax return every year, even with no income. Free tax clinics can help you file.",
     "l": "c",
     "s": [
      [
       "Canada child benefit: keep getting your payments (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/get-payments.html"
      ],
      [
       "Old Age Security: do you qualify (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html"
      ],
      [
       "Ontario Trillium Benefit (Ontario)",
       "https://www.ontario.ca/trilliumbenefit"
      ]
     ]
    },
    {
     "q": "Back payments",
     "a": "Rules differ by program. For example, CPP can pay back up to 12 months and OAS up to 11 months; for the Canada Child Benefit, applying for a period more than 11 months ago needs extra documents.",
     "l": "c",
     "s": [
      [
       "CPP pensions and benefits monthly amounts (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
      ],
      [
       "Old Age Security: when to start (Canada.ca)",
       "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html"
      ],
      [
       "Canada child benefit: how to apply (CRA)",
       "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-apply.html"
      ]
     ]
    },
    {
     "q": "No fixed address?",
     "a": "You can still file and get benefits while staying in a shelter; the CRA explains how to keep getting payments.",
     "l": "c",
     "s": [
      [
       "Women in shelters factsheet (CRA)",
       "https://www.canada.ca/content/dam/cra-arc/camp-promo/factsheet/fctsht_wmn_shltrs-en.pdf"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Uncashed cheques (canada.ca)",
     "l": "c",
     "s": [
      [
       "Uncashed cheques (canada.ca)",
       "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html"
      ]
     ]
    }
   ],
   "sources": [
    [
     "Cheques from the CRA: uncashed cheques (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html"
    ],
    [
     "Unclaimed Properties Office (Bank of Canada)",
     "https://www.unclaimedproperties.bankofcanada.ca/"
    ],
    [
     "Canada child benefit: keep getting your payments (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/get-payments.html"
    ],
    [
     "Old Age Security: do you qualify (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html"
    ],
    [
     "Ontario Trillium Benefit (Ontario)",
     "https://www.ontario.ca/trilliumbenefit"
    ],
    [
     "CPP pensions and benefits monthly amounts (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
    ],
    [
     "Old Age Security: when to start (Canada.ca)",
     "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html"
    ],
    [
     "Canada child benefit: how to apply (CRA)",
     "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-apply.html"
    ],
    [
     "Women in shelters factsheet (CRA)",
     "https://www.canada.ca/content/dam/cra-arc/camp-promo/factsheet/fctsht_wmn_shltrs-en.pdf"
    ],
    [
     "Uncashed cheques (canada.ca)",
     "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html"
    ]
   ]
  },
  {
   "name": "Help for veterans and their families",
   "short": "Veterans Affairs Canada: emergency fund and supports",
   "level": "federal",
   "type": "H",
   "sit": [
    "now",
    "disability"
   ],
   "svc": "svc-vac",
   "lead": "Veterans Affairs Canada has emergency money for veterans and their families in a financial crisis, plus disability and rehabilitation benefits for service-related health problems.",
   "max": "Veterans Emergency Fund: up to $2,500 per veteran's household each fiscal year (April to March)",
   "period": "Fact sheet dated March 2026",
   "apply": "My VAC Account, by mail, or call 1-866-522-2122",
   "verified": "2026-11-30",
   "link": [
    "Veterans Emergency Fund (veterans.gc.ca)",
    "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
   ],
   "sections": [
    {
     "h": "Veterans Emergency Fund",
     "q": [
      {
       "q": "What it is",
       "a": "Quick, non-taxable money for an emergency that threatens health and well-being: food, clothing, uninsured medical costs, or costs needed to keep your housing. Each case is assessed individually.",
       "l": "c",
       "s": [
        [
         "Veterans Emergency Fund (Veterans Affairs Canada)",
         "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
        ]
       ]
      },
      {
       "q": "Who qualifies",
       "a": "Canadian residents (183 days in Canada in the previous April-to-March year) in a financial emergency who are: a Canadian Armed Forces veteran; a current spouse or partner of a veteran; the survivor of a deceased veteran or CAF member; or an orphan of one (or their guardian, if under 18).",
       "l": "c",
       "s": [
        [
         "Veterans Emergency Fund (Veterans Affairs Canada)",
         "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
        ]
       ]
      },
      {
       "q": "How much",
       "a": "Up to $2,500 per veteran's household each fiscal year (April 1 to March 31).",
       "l": "c",
       "s": [
        [
         "Veterans Emergency Fund fact sheet (Veterans Affairs Canada, March 2026)",
         "https://public.cdn.cloud.veterans.gc.ca/pdf/financial-support/emergency-funds/veterans-emergency-fund/25043-vef-factsheet-8.5x11-26mar26.pdf"
        ]
       ]
      },
      {
       "q": "How fast",
       "a": "A decision within 2 business days of a complete application, and payment within 2 business days after that. First-time applicants need proof of identity.",
       "l": "c",
       "s": [
        [
         "Veterans Emergency Fund (Veterans Affairs Canada)",
         "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
        ]
       ]
      },
      {
       "q": "How to apply",
       "a": "Online through My VAC Account, by mail, or with staff help: 1-866-522-2122 (Monday to Friday, 8:30 a.m. to 4:30 p.m.). People on the War Veterans Allowance use the Assistance Fund instead (up to $1,000 a year).",
       "l": "c",
       "s": [
        [
         "Veterans Emergency Fund (Veterans Affairs Canada)",
         "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
        ],
        [
         "Assistance Fund (Veterans Affairs Canada)",
         "https://veterans.gc.ca/en/financial-programs-and-services/emergency-funds/assistance-fund"
        ]
       ]
      }
     ]
    },
    {
     "h": "Disability and rehabilitation",
     "q": [
      {
       "q": "Disability benefits",
       "a": "For Canadian Armed Forces members and veterans, current and former RCMP members, Second World War and Korean War veterans, and some civilians, for injuries or illnesses related to service.",
       "l": "c",
       "s": [
        [
         "Disability benefits (Veterans Affairs Canada)",
         "https://veterans.gc.ca/en/mental-and-physical-health/physical-health-and-wellness/compensation-illness-or-injury/disability-benefits"
        ]
       ]
      },
      {
       "q": "Rehabilitation",
       "a": "For people who served in the Canadian Armed Forces and have a service-related health problem that affects work, home or community life. Call 1-866-522-2122 or visit a VAC office or CAF Transition Centre (by appointment).",
       "l": "c",
       "s": [
        [
         "Rehabilitation services (Veterans Affairs Canada)",
         "https://veterans.gc.ca/en/mental-and-physical-health/physical-health-and-wellness/rehabilitation-services"
        ]
       ]
      },
      {
       "q": "Official link",
       "a": "Veterans Emergency Fund (veterans.gc.ca)",
       "l": "c",
       "s": [
        [
         "Veterans Emergency Fund (veterans.gc.ca)",
         "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
        ]
       ]
      }
     ]
    }
   ],
   "works": [
    {
     "id": "ontario-works",
     "note": "Still short of money for food or housing? Ontario Works may help.",
     "need": "financial need"
    },
    {
     "id": "cpp-disability",
     "note": "Can't work because of a disability? CPP Disability may also apply.",
     "need": "enough CPP contributions"
    }
   ],
   "id": "veterans",
   "q": [
    {
     "q": "What it is",
     "a": "Quick, non-taxable money for an emergency that threatens health and well-being: food, clothing, uninsured medical costs, or costs needed to keep your housing. Each case is assessed individually.",
     "l": "c",
     "s": [
      [
       "Veterans Emergency Fund (Veterans Affairs Canada)",
       "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
      ]
     ]
    },
    {
     "q": "Who qualifies",
     "a": "Canadian residents (183 days in Canada in the previous April-to-March year) in a financial emergency who are: a Canadian Armed Forces veteran; a current spouse or partner of a veteran; the survivor of a deceased veteran or CAF member; or an orphan of one (or their guardian, if under 18).",
     "l": "c",
     "s": [
      [
       "Veterans Emergency Fund (Veterans Affairs Canada)",
       "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
      ]
     ]
    },
    {
     "q": "How much",
     "a": "Up to $2,500 per veteran's household each fiscal year (April 1 to March 31).",
     "l": "c",
     "s": [
      [
       "Veterans Emergency Fund fact sheet (Veterans Affairs Canada, March 2026)",
       "https://public.cdn.cloud.veterans.gc.ca/pdf/financial-support/emergency-funds/veterans-emergency-fund/25043-vef-factsheet-8.5x11-26mar26.pdf"
      ]
     ]
    },
    {
     "q": "How fast",
     "a": "A decision within 2 business days of a complete application, and payment within 2 business days after that. First-time applicants need proof of identity.",
     "l": "c",
     "s": [
      [
       "Veterans Emergency Fund (Veterans Affairs Canada)",
       "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Online through My VAC Account, by mail, or with staff help: 1-866-522-2122 (Monday to Friday, 8:30 a.m. to 4:30 p.m.). People on the War Veterans Allowance use the Assistance Fund instead (up to $1,000 a year).",
     "l": "c",
     "s": [
      [
       "Veterans Emergency Fund (Veterans Affairs Canada)",
       "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
      ],
      [
       "Assistance Fund (Veterans Affairs Canada)",
       "https://veterans.gc.ca/en/financial-programs-and-services/emergency-funds/assistance-fund"
      ]
     ]
    },
    {
     "q": "Disability benefits",
     "a": "For Canadian Armed Forces members and veterans, current and former RCMP members, Second World War and Korean War veterans, and some civilians, for injuries or illnesses related to service.",
     "l": "c",
     "s": [
      [
       "Disability benefits (Veterans Affairs Canada)",
       "https://veterans.gc.ca/en/mental-and-physical-health/physical-health-and-wellness/compensation-illness-or-injury/disability-benefits"
      ]
     ]
    },
    {
     "q": "Rehabilitation",
     "a": "For people who served in the Canadian Armed Forces and have a service-related health problem that affects work, home or community life. Call 1-866-522-2122 or visit a VAC office or CAF Transition Centre (by appointment).",
     "l": "c",
     "s": [
      [
       "Rehabilitation services (Veterans Affairs Canada)",
       "https://veterans.gc.ca/en/mental-and-physical-health/physical-health-and-wellness/rehabilitation-services"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Veterans Emergency Fund (veterans.gc.ca)",
     "l": "c",
     "s": [
      [
       "Veterans Emergency Fund (veterans.gc.ca)",
       "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
      ]
     ]
    }
   ],
   "sources": [
    [
     "Veterans Emergency Fund (Veterans Affairs Canada)",
     "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
    ],
    [
     "Veterans Emergency Fund fact sheet (Veterans Affairs Canada, March 2026)",
     "https://public.cdn.cloud.veterans.gc.ca/pdf/financial-support/emergency-funds/veterans-emergency-fund/25043-vef-factsheet-8.5x11-26mar26.pdf"
    ],
    [
     "Assistance Fund (Veterans Affairs Canada)",
     "https://veterans.gc.ca/en/financial-programs-and-services/emergency-funds/assistance-fund"
    ],
    [
     "Disability benefits (Veterans Affairs Canada)",
     "https://veterans.gc.ca/en/mental-and-physical-health/physical-health-and-wellness/compensation-illness-or-injury/disability-benefits"
    ],
    [
     "Rehabilitation services (Veterans Affairs Canada)",
     "https://veterans.gc.ca/en/mental-and-physical-health/physical-health-and-wellness/rehabilitation-services"
    ],
    [
     "Veterans Emergency Fund (veterans.gc.ca)",
     "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund"
    ]
   ]
  },
  {
   "name": "Help after violence or abuse",
   "short": "Help after violence or abuse: emergency money, housing priority and paid leave",
   "level": "provincial",
   "levelNote": "Government of Ontario and City of Toronto",
   "type": "H",
   "sit": [
    "violence",
    "now",
    "behind"
   ],
   "svc": "svc-victim-support",
   "lead": "If you've experienced domestic, sexual or other violent crime, there's help with urgent costs, priority for subsidized housing, and job-protected leave, as well as free 24/7 helplines.",
   "max": "Emergency costs through VQRP+ (amounts set by program standards); up to 10 days and 15 weeks of job-protected leave a year, 5 days paid",
   "period": "Ontario pages updated February to November 2026",
   "apply": "Call the Victim Support line (1-888-579-2888) or the Assaulted Women's Helpline (1-866-863-0511) for help applying",
   "verified": "2026-11-30",
   "link": [
    "Supports for survivors of violence (ontario.ca)",
    "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
   ],
   "callouts": [
    [
     "In danger right now?",
     "Call 911. The Assaulted Women's Helpline is free and open 24/7, in over 200 languages: 416-863-0511 or 1-866-863-0511 (TTY 1-866-863-7868), or #SAFE (#7233) on mobile."
    ]
   ],
   "sections": [
    {
     "h": "Free helplines (24/7)",
     "q": [
      {
       "q": "Assaulted Women's Helpline",
       "a": "Crisis counselling, safety planning and referrals to shelters and legal help for women and their dependants: 416-863-0511, toll-free 1-866-863-0511, TTY 1-866-863-7868, or #SAFE (#7233) on Fido, Rogers, Bell and Telus.",
       "l": "c",
       "s": [
        [
         "Connect with supports for survivors of violence (Ontario, updated November 26, 2026)",
         "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
        ]
       ]
      },
      {
       "q": "Victim Support Directory",
       "a": "Information and referrals for victims of crime and their families, including financial help, in most languages: 1-888-579-2888 (GTA 416-314-2447).",
       "l": "c",
       "s": [
        [
         "Connect with supports for survivors of violence (Ontario, updated November 26, 2026)",
         "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
        ]
       ]
      },
      {
       "q": "Other lines",
       "a": "Fem'aide (French) 1-877-336-2433; Talk4Healing (Indigenous women) 1-855-554-4325; male survivors of sexual abuse 1-866-887-0015; 211 for local services.",
       "l": "c",
       "s": [
        [
         "Connect with supports for survivors of violence (Ontario, updated November 26, 2026)",
         "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
        ]
       ]
      }
     ]
    },
    {
     "h": "Victim Quick Response Program+ (VQRP+)",
     "q": [
      {
       "q": "What it is",
       "a": "Short-term help with essential costs right after a violent crime, for victims, their immediate family and witnesses: safety costs, practical needs, travel, crime scene clean-up, counselling (including traditional Indigenous healing), support for human trafficking survivors, and help for people with serious injuries and families of homicide victims.",
       "l": "c",
       "s": [
        [
         "2025-26 service objectives: Victim Crisis Assistance Ontario and VQRP+ (Ontario, updated April 15, 2026)",
         "https://www.ontario.ca/document/2025-2026-mccss-service-objectives-community-services/2025-2026-services-delivered-victim"
        ]
       ]
      },
      {
       "q": "Who qualifies",
       "a": "Victims, immediate family members and witnesses of eligible violent crimes. It's a last resort: for people without their own money or other public or private help for that cost.",
       "l": "c",
       "s": [
        [
         "2025-26 service objectives: Victim Crisis Assistance Ontario and VQRP+ (Ontario, updated April 15, 2026)",
         "https://www.ontario.ca/document/2025-2026-mccss-service-objectives-community-services/2025-2026-services-delivered-victim"
        ]
       ]
      },
      {
       "q": "How to apply",
       "a": "Through a Victim Crisis Assistance Ontario agency, which checks eligibility, helps collect documents and submits the application for you. Call the Victim Support line to be connected.",
       "l": "c",
       "s": [
        [
         "2025-26 service objectives: Victim Crisis Assistance Ontario and VQRP+ (Ontario, updated April 15, 2026)",
         "https://www.ontario.ca/document/2025-2026-mccss-service-objectives-community-services/2025-2026-services-delivered-victim"
        ],
        [
         "Connect with supports for survivors of violence (Ontario, updated November 26, 2026)",
         "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
        ]
       ]
      }
     ]
    },
    {
     "h": "Priority for subsidized housing",
     "q": [
      {
       "q": "Special Priority Program",
       "a": "Survivors of domestic abuse or human trafficking who meet RGI rules get top priority on Toronto's RGI waiting list. Apply with a Special Priority Application (free) and a verification letter from a professional such as a social worker, doctor, nurse, lawyer, teacher, clergy or Indigenous Elder. It can still take time to get housing.",
       "l": "c",
       "s": [
        [
         "RGI priority access (City of Toronto)",
         "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/rent-geared-to-income-priority-access/"
        ]
       ]
      }
     ]
    },
    {
     "h": "Domestic or sexual violence leave (work)",
     "q": [
      {
       "q": "What it is",
       "a": "Job-protected leave of up to 10 days and 15 weeks each calendar year, if you or your child experienced or were threatened with domestic or sexual violence. The first 5 days are paid.",
       "l": "c",
       "s": [
        [
         "Domestic or sexual violence leave: Your guide to the Employment Standards Act (Ontario, updated February 5, 2026)",
         "https://www.ontario.ca/document/your-guide-employment-standards-act-0/domestic-or-sexual-violence-leave"
        ]
       ]
      },
      {
       "q": "Who qualifies",
       "a": "Employees under Ontario's Employment Standards Act who have worked for their employer for at least 13 weeks in a row. It can be used for medical care, victim services, counselling, moving, or legal and police matters. Not available to the person who committed the violence.",
       "l": "c",
       "s": [
        [
         "Domestic or sexual violence leave: Your guide to the Employment Standards Act (Ontario, updated February 5, 2026)",
         "https://www.ontario.ca/document/your-guide-employment-standards-act-0/domestic-or-sexual-violence-leave"
        ]
       ]
      },
      {
       "q": "Official link",
       "a": "Supports for survivors of violence (ontario.ca)",
       "l": "c",
       "s": [
        [
         "Supports for survivors of violence (ontario.ca)",
         "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
        ]
       ]
      }
     ]
    }
   ],
   "works": [
    {
     "id": "rgi-housing",
     "note": "The Special Priority Program puts survivors at the top of the RGI waiting list.",
     "need": "RGI eligibility and a Special Priority Application"
    },
    {
     "id": "ontario-works",
     "note": "Need money for food and housing after leaving? Apply for Ontario Works.",
     "need": "financial need"
    },
    {
     "id": "indigenous-health",
     "note": "First Nations children and caregivers fleeing domestic violence can make an urgent Jordan's Principle request.",
     "need": "First Nations eligibility"
    }
   ],
   "id": "violence-support",
   "q": [
    {
     "q": "Assaulted Women's Helpline",
     "a": "Crisis counselling, safety planning and referrals to shelters and legal help for women and their dependants: 416-863-0511, toll-free 1-866-863-0511, TTY 1-866-863-7868, or #SAFE (#7233) on Fido, Rogers, Bell and Telus.",
     "l": "c",
     "s": [
      [
       "Connect with supports for survivors of violence (Ontario, updated November 26, 2026)",
       "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
      ]
     ]
    },
    {
     "q": "Victim Support Directory",
     "a": "Information and referrals for victims of crime and their families, including financial help, in most languages: 1-888-579-2888 (GTA 416-314-2447).",
     "l": "c",
     "s": [
      [
       "Connect with supports for survivors of violence (Ontario, updated November 26, 2026)",
       "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
      ]
     ]
    },
    {
     "q": "Other lines",
     "a": "Fem'aide (French) 1-877-336-2433; Talk4Healing (Indigenous women) 1-855-554-4325; male survivors of sexual abuse 1-866-887-0015; 211 for local services.",
     "l": "c",
     "s": [
      [
       "Connect with supports for survivors of violence (Ontario, updated November 26, 2026)",
       "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
      ]
     ]
    },
    {
     "q": "What it is",
     "a": "Short-term help with essential costs right after a violent crime, for victims, their immediate family and witnesses: safety costs, practical needs, travel, crime scene clean-up, counselling (including traditional Indigenous healing), support for human trafficking survivors, and help for people with serious injuries and families of homicide victims.",
     "l": "c",
     "s": [
      [
       "2025-26 service objectives: Victim Crisis Assistance Ontario and VQRP+ (Ontario, updated April 15, 2026)",
       "https://www.ontario.ca/document/2025-2026-mccss-service-objectives-community-services/2025-2026-services-delivered-victim"
      ]
     ]
    },
    {
     "q": "Who qualifies",
     "a": "Victims, immediate family members and witnesses of eligible violent crimes. It's a last resort: for people without their own money or other public or private help for that cost.",
     "l": "c",
     "s": [
      [
       "2025-26 service objectives: Victim Crisis Assistance Ontario and VQRP+ (Ontario, updated April 15, 2026)",
       "https://www.ontario.ca/document/2025-2026-mccss-service-objectives-community-services/2025-2026-services-delivered-victim"
      ]
     ]
    },
    {
     "q": "How to apply",
     "a": "Through a Victim Crisis Assistance Ontario agency, which checks eligibility, helps collect documents and submits the application for you. Call the Victim Support line to be connected.",
     "l": "c",
     "s": [
      [
       "2025-26 service objectives: Victim Crisis Assistance Ontario and VQRP+ (Ontario, updated April 15, 2026)",
       "https://www.ontario.ca/document/2025-2026-mccss-service-objectives-community-services/2025-2026-services-delivered-victim"
      ],
      [
       "Connect with supports for survivors of violence (Ontario, updated November 26, 2026)",
       "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
      ]
     ]
    },
    {
     "q": "Special Priority Program",
     "a": "Survivors of domestic abuse or human trafficking who meet RGI rules get top priority on Toronto's RGI waiting list. Apply with a Special Priority Application (free) and a verification letter from a professional such as a social worker, doctor, nurse, lawyer, teacher, clergy or Indigenous Elder. It can still take time to get housing.",
     "l": "c",
     "s": [
      [
       "RGI priority access (City of Toronto)",
       "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/rent-geared-to-income-priority-access/"
      ]
     ]
    },
    {
     "q": "What it is",
     "a": "Job-protected leave of up to 10 days and 15 weeks each calendar year, if you or your child experienced or were threatened with domestic or sexual violence. The first 5 days are paid.",
     "l": "c",
     "s": [
      [
       "Domestic or sexual violence leave: Your guide to the Employment Standards Act (Ontario, updated February 5, 2026)",
       "https://www.ontario.ca/document/your-guide-employment-standards-act-0/domestic-or-sexual-violence-leave"
      ]
     ]
    },
    {
     "q": "Who qualifies",
     "a": "Employees under Ontario's Employment Standards Act who have worked for their employer for at least 13 weeks in a row. It can be used for medical care, victim services, counselling, moving, or legal and police matters. Not available to the person who committed the violence.",
     "l": "c",
     "s": [
      [
       "Domestic or sexual violence leave: Your guide to the Employment Standards Act (Ontario, updated February 5, 2026)",
       "https://www.ontario.ca/document/your-guide-employment-standards-act-0/domestic-or-sexual-violence-leave"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Supports for survivors of violence (ontario.ca)",
     "l": "c",
     "s": [
      [
       "Supports for survivors of violence (ontario.ca)",
       "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
      ]
     ]
    }
   ],
   "sources": [
    [
     "Connect with supports for survivors of violence (Ontario, updated November 26, 2026)",
     "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
    ],
    [
     "2025-26 service objectives: Victim Crisis Assistance Ontario and VQRP+ (Ontario, updated April 15, 2026)",
     "https://www.ontario.ca/document/2025-2026-mccss-service-objectives-community-services/2025-2026-services-delivered-victim"
    ],
    [
     "RGI priority access (City of Toronto)",
     "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/rent-geared-to-income-priority-access/"
    ],
    [
     "Domestic or sexual violence leave: Your guide to the Employment Standards Act (Ontario, updated February 5, 2026)",
     "https://www.ontario.ca/document/your-guide-employment-standards-act-0/domestic-or-sexual-violence-leave"
    ],
    [
     "Supports for survivors of violence (ontario.ca)",
     "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence"
    ]
   ]
  },
  {
   "name": "Health coverage for First Nations and Inuit",
   "short": "Non-Insured Health Benefits and Jordan's Principle (First Nations and Inuit)",
   "level": "federal",
   "type": "H",
   "sit": [
    "medical",
    "dental",
    "children"
   ],
   "lead": "Federal health coverage that fills gaps for First Nations and Inuit people (drugs, dental, vision, medical supplies, counselling and medical travel), and Jordan's Principle, which helps First Nations children get the products and services they need.",
   "max": "Coverage of eligible health goods and services; Jordan's Principle requests are free and assessed case by case",
   "period": "Indigenous Services Canada pages, 2025-2026",
   "apply": "NIHB: show your status or Inuit recognition to providers; Jordan's Principle: 1-855-572-4453 (24/7)",
   "verified": "2026-11-30",
   "link": [
    "Non-Insured Health Benefits (sac-isc.gc.ca)",
    "https://www.sac-isc.gc.ca/eng/1572537161086/1572537234517"
   ],
   "sections": [
    {
     "h": "Non-Insured Health Benefits (NIHB)",
     "q": [
      {
       "q": "What it covers",
       "a": "Drugs, dental and vision care, medical supplies and equipment, mental health counselling and medical transportation that provincial health insurance and other plans don't cover. Only for goods and services in Canada.",
       "l": "c",
       "s": [
        [
         "Non-Insured Health Benefits for First Nations and Inuit (Indigenous Services Canada)",
         "https://www.sac-isc.gc.ca/eng/1572537161086/1572537234517"
        ],
        [
         "Who is eligible for NIHB (Indigenous Services Canada)",
         "https://www.sac-isc.gc.ca/eng/1574187596083/1576511384063"
        ]
       ]
      },
      {
       "q": "Who qualifies",
       "a": "Residents of Canada who are First Nations people registered under the Indian Act, Inuit recognized by an Inuit land claim organization, or children under 2 whose parent is eligible (apply for the child's status or recognition as soon as possible). Some communities, like Akwesasne, run NIHB benefits for their members.",
       "l": "c",
       "s": [
        [
         "Who is eligible for NIHB (Indigenous Services Canada)",
         "https://www.sac-isc.gc.ca/eng/1574187596083/1576511384063"
        ]
       ]
      },
      {
       "q": "How it works with other programs",
       "a": "Ontario's seniors' dental program doesn't cover people with NIHB dental benefits; Toronto Public Health clinics accept NIHB.",
       "l": "c",
       "s": [
        [
         "Ontario Seniors Dental Care Program flyer (Ontario, July 29, 2026)",
         "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf"
        ],
        [
         "Dental and oral health services (City of Toronto, modified November 16, 2026)",
         "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
        ]
       ]
      },
      {
       "q": "Contacts (Ontario region)",
       "a": "Client information line 1-800-640-0642. Pharmacy questions: Drug Exception Centre 1-800-580-0950. Dental predetermination: 1-855-618-6291.",
       "l": "c",
       "s": [
        [
         "Contact the NIHB program (Indigenous Services Canada, modified October 31, 2025)",
         "https://www.sac-isc.gc.ca/eng/1579274812116/1579708265237"
        ]
       ]
      }
     ]
    },
    {
     "h": "Jordan's Principle",
     "q": [
      {
       "q": "What it is",
       "a": "A legal rule that makes sure First Nations children can get the products, services and supports they need, when they need them. It's free to access, and service coordinators help you make a request.",
       "l": "c",
       "s": [
        [
         "Jordan's Principle (Indigenous Services Canada)",
         "https://www.sac-isc.gc.ca/eng/1568396042341/1568396159824"
        ]
       ]
      },
      {
       "q": "Who is covered",
       "a": "Indigenous Services Canada's 'Who is covered' page sets the rules; Between hasn't summarized them yet.",
       "l": "n",
       "s": [
        [
         "Jordan's Principle (Indigenous Services Canada)",
         "https://www.sac-isc.gc.ca/eng/1568396042341/1568396159824"
        ]
       ]
      },
      {
       "q": "Urgent requests",
       "a": "Call 1-855-JP-CHILD (1-855-572-4453), TTY 1-866-553-0554, 24/7, for urgent needs such as risk to life or safety, palliative care, suicide risk, no food or basic necessities, risk of entering child welfare, or fleeing domestic violence. It isn't a crisis line: in an emergency call 911.",
       "l": "c",
       "s": [
        [
         "Jordan's Principle (Indigenous Services Canada)",
         "https://www.sac-isc.gc.ca/eng/1568396042341/1568396159824"
        ],
        [
         "Submit a request under Jordan's Principle (Indigenous Services Canada)",
         "https://www.sac-isc.gc.ca/eng/1568396296543/1582657596387"
        ]
       ]
      },
      {
       "q": "Mental health crisis",
       "a": "Hope for Wellness Helpline for all Indigenous people: 1-855-242-3310 (24/7), or call or text 988.",
       "l": "c",
       "s": [
        [
         "Jordan's Principle (Indigenous Services Canada)",
         "https://www.sac-isc.gc.ca/eng/1568396042341/1568396159824"
        ]
       ]
      },
      {
       "q": "Official link",
       "a": "Non-Insured Health Benefits (sac-isc.gc.ca)",
       "l": "c",
       "s": [
        [
         "Non-Insured Health Benefits (sac-isc.gc.ca)",
         "https://www.sac-isc.gc.ca/eng/1572537161086/1572537234517"
        ]
       ]
      }
     ]
    }
   ],
   "works": [
    {
     "id": "toronto-dental",
     "note": "Toronto Public Health dental clinics accept NIHB.",
     "need": ""
    }
   ],
   "id": "indigenous-health",
   "q": [
    {
     "q": "What it covers",
     "a": "Drugs, dental and vision care, medical supplies and equipment, mental health counselling and medical transportation that provincial health insurance and other plans don't cover. Only for goods and services in Canada.",
     "l": "c",
     "s": [
      [
       "Non-Insured Health Benefits for First Nations and Inuit (Indigenous Services Canada)",
       "https://www.sac-isc.gc.ca/eng/1572537161086/1572537234517"
      ],
      [
       "Who is eligible for NIHB (Indigenous Services Canada)",
       "https://www.sac-isc.gc.ca/eng/1574187596083/1576511384063"
      ]
     ]
    },
    {
     "q": "Who qualifies",
     "a": "Residents of Canada who are First Nations people registered under the Indian Act, Inuit recognized by an Inuit land claim organization, or children under 2 whose parent is eligible (apply for the child's status or recognition as soon as possible). Some communities, like Akwesasne, run NIHB benefits for their members.",
     "l": "c",
     "s": [
      [
       "Who is eligible for NIHB (Indigenous Services Canada)",
       "https://www.sac-isc.gc.ca/eng/1574187596083/1576511384063"
      ]
     ]
    },
    {
     "q": "How it works with other programs",
     "a": "Ontario's seniors' dental program doesn't cover people with NIHB dental benefits; Toronto Public Health clinics accept NIHB.",
     "l": "c",
     "s": [
      [
       "Ontario Seniors Dental Care Program flyer (Ontario, July 29, 2026)",
       "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf"
      ],
      [
       "Dental and oral health services (City of Toronto, modified November 16, 2026)",
       "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
      ]
     ]
    },
    {
     "q": "Contacts (Ontario region)",
     "a": "Client information line 1-800-640-0642. Pharmacy questions: Drug Exception Centre 1-800-580-0950. Dental predetermination: 1-855-618-6291.",
     "l": "c",
     "s": [
      [
       "Contact the NIHB program (Indigenous Services Canada, modified October 31, 2025)",
       "https://www.sac-isc.gc.ca/eng/1579274812116/1579708265237"
      ]
     ]
    },
    {
     "q": "What it is",
     "a": "A legal rule that makes sure First Nations children can get the products, services and supports they need, when they need them. It's free to access, and service coordinators help you make a request.",
     "l": "c",
     "s": [
      [
       "Jordan's Principle (Indigenous Services Canada)",
       "https://www.sac-isc.gc.ca/eng/1568396042341/1568396159824"
      ]
     ]
    },
    {
     "q": "Who is covered",
     "a": "Indigenous Services Canada's 'Who is covered' page sets the rules; Between hasn't summarized them yet.",
     "l": "n",
     "s": [
      [
       "Jordan's Principle (Indigenous Services Canada)",
       "https://www.sac-isc.gc.ca/eng/1568396042341/1568396159824"
      ]
     ]
    },
    {
     "q": "Urgent requests",
     "a": "Call 1-855-JP-CHILD (1-855-572-4453), TTY 1-866-553-0554, 24/7, for urgent needs such as risk to life or safety, palliative care, suicide risk, no food or basic necessities, risk of entering child welfare, or fleeing domestic violence. It isn't a crisis line: in an emergency call 911.",
     "l": "c",
     "s": [
      [
       "Jordan's Principle (Indigenous Services Canada)",
       "https://www.sac-isc.gc.ca/eng/1568396042341/1568396159824"
      ],
      [
       "Submit a request under Jordan's Principle (Indigenous Services Canada)",
       "https://www.sac-isc.gc.ca/eng/1568396296543/1582657596387"
      ]
     ]
    },
    {
     "q": "Mental health crisis",
     "a": "Hope for Wellness Helpline for all Indigenous people: 1-855-242-3310 (24/7), or call or text 988.",
     "l": "c",
     "s": [
      [
       "Jordan's Principle (Indigenous Services Canada)",
       "https://www.sac-isc.gc.ca/eng/1568396042341/1568396159824"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Non-Insured Health Benefits (sac-isc.gc.ca)",
     "l": "c",
     "s": [
      [
       "Non-Insured Health Benefits (sac-isc.gc.ca)",
       "https://www.sac-isc.gc.ca/eng/1572537161086/1572537234517"
      ]
     ]
    }
   ],
   "sources": [
    [
     "Non-Insured Health Benefits for First Nations and Inuit (Indigenous Services Canada)",
     "https://www.sac-isc.gc.ca/eng/1572537161086/1572537234517"
    ],
    [
     "Who is eligible for NIHB (Indigenous Services Canada)",
     "https://www.sac-isc.gc.ca/eng/1574187596083/1576511384063"
    ],
    [
     "Ontario Seniors Dental Care Program flyer (Ontario, July 29, 2026)",
     "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf"
    ],
    [
     "Dental and oral health services (City of Toronto, modified November 16, 2026)",
     "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/"
    ],
    [
     "Contact the NIHB program (Indigenous Services Canada, modified October 31, 2025)",
     "https://www.sac-isc.gc.ca/eng/1579274812116/1579708265237"
    ],
    [
     "Jordan's Principle (Indigenous Services Canada)",
     "https://www.sac-isc.gc.ca/eng/1568396042341/1568396159824"
    ],
    [
     "Submit a request under Jordan's Principle (Indigenous Services Canada)",
     "https://www.sac-isc.gc.ca/eng/1568396296543/1582657596387"
    ],
    [
     "Non-Insured Health Benefits (sac-isc.gc.ca)",
     "https://www.sac-isc.gc.ca/eng/1572537161086/1572537234517"
    ]
   ]
  },
  {
   "name": "Resettlement Assistance Program",
   "short": "Resettlement Assistance Program (government-assisted refugees)",
   "level": "federal",
   "type": "H",
   "sit": [
    "newcomer",
    "now"
   ],
   "guide": "settlement",
   "guides": [
    "settlement",
    "ifhp"
   ],
   "brief": true,
   "lead": "Income support and essential services for government-assisted refugees in their first year in Canada, delivered by settlement agencies.",
   "max": "A one-time start-up allowance and monthly income support, usually for up to a year (amounts not published on the page we checked)",
   "period": "IRCC handbook (latest version online)",
   "apply": "Arranged for government-assisted refugees on arrival; ask your Resettlement Assistance Program agency",
   "verified": "2026-11-30",
   "link": [
    "Resettlement Assistance Program handbook (canada.ca)",
    "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/resettlement-assistance-program-handbook.html"
   ],
   "q": [
    {
     "q": "What it is",
     "a": "Federal support for resettled refugees: a one-time start-up allowance and monthly income support, typically for up to one year or until you can support yourself, whichever comes first.",
     "l": "c",
     "s": [
      [
       "Resettlement Assistance Program service provider handbook (IRCC)",
       "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/resettlement-assistance-program-handbook.html"
      ]
     ]
    },
    {
     "q": "Services",
     "a": "Agencies across Canada (except Quebec) deliver immediate and essential services, generally in the first 4 to 6 weeks after arrival.",
     "l": "c",
     "s": [
      [
       "Resettlement Assistance Program service provider handbook (IRCC)",
       "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/resettlement-assistance-program-handbook.html"
      ]
     ]
    },
    {
     "q": "Who it's for",
     "a": "Resettled refugees, such as government-assisted refugees.",
     "l": "c",
     "s": [
      [
       "Resettlement Assistance Program service provider handbook (IRCC)",
       "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/resettlement-assistance-program-handbook.html"
      ]
     ]
    },
    {
     "q": "Amounts",
     "a": "Monthly rates aren't published on the page we checked; your agency explains them.",
     "l": "n",
     "s": [
      [
       "Resettlement Assistance Program service provider handbook (IRCC)",
       "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/resettlement-assistance-program-handbook.html"
      ]
     ]
    },
    {
     "q": "Health coverage",
     "a": "The Interim Federal Health Program gives temporary coverage to resettled refugees until they qualify for provincial coverage like OHIP; see Between's IFHP guide.",
     "l": "c",
     "s": [
      [
       "Interim Federal Health Program: services covered (IRCC)",
       "https://www.canada.ca/en/immigration-refugees-citizenship/services/refugees/help-within-canada/health-care/interim-federal-health-program/services.html"
      ]
     ]
    },
    {
     "q": "Official link",
     "a": "Resettlement Assistance Program handbook (canada.ca)",
     "l": "c",
     "s": [
      [
       "Resettlement Assistance Program handbook (canada.ca)",
       "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/resettlement-assistance-program-handbook.html"
      ]
     ]
    }
   ],
   "works": [
    {
     "id": "ccb-ocb",
     "note": "Families: apply for the Canada Child Benefit as soon as possible after arriving.",
     "need": "a CCB application"
    },
    {
     "id": "ohip-coverage",
     "note": "Apply for OHIP as soon as you're eligible; there's no waiting period.",
     "need": "OHIP eligibility"
    }
   ],
   "id": "rap",
   "sources": [
    [
     "Resettlement Assistance Program service provider handbook (IRCC)",
     "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/resettlement-assistance-program-handbook.html"
    ],
    [
     "Interim Federal Health Program: services covered (IRCC)",
     "https://www.canada.ca/en/immigration-refugees-citizenship/services/refugees/help-within-canada/health-care/interim-federal-health-program/services.html"
    ],
    [
     "Resettlement Assistance Program handbook (canada.ca)",
     "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/resettlement-assistance-program-handbook.html"
    ]
   ]
  }
 ],
 "BEN_TYPES": [
  {
   "id": "A",
   "title": "Government benefits and tax credits",
   "sub": "Payments and credits through your tax return.",
   "has": true
  },
  {
   "id": "B",
   "title": "Housing and household help",
   "sub": "Rent, deposits and energy bills.",
   "has": true
  },
  {
   "id": "C",
   "title": "Disability and medical",
   "sub": "Disability supports, health care, dental care and prescription drugs.",
   "has": true
  },
  {
   "id": "D",
   "title": "Family and caregiver",
   "sub": "Help with the cost of raising children.",
   "has": true
  },
  {
   "id": "E",
   "title": "Seniors and retirement",
   "sub": "Pensions, income supplements and tax relief for older adults.",
   "has": true
  },
  {
   "id": "F",
   "title": "Education and employment funding",
   "sub": "Employment Insurance, training, student aid and education savings.",
   "has": true
  },
  {
   "id": "G",
   "title": "Emergency and crisis",
   "sub": "Money when you can't pay for food or housing right now.",
   "has": true
  },
  {
   "id": "H",
   "title": "Special circumstances",
   "sub": "Help for survivors of violence, veterans, First Nations and Inuit, and unclaimed money.",
   "has": true
  }
 ],
 "BEN_SITUATIONS": [
  {
   "id": "now",
   "icon": "alert",
   "title": "I need money right now"
  },
  {
   "id": "pregnant",
   "icon": "bottle",
   "title": "I'm pregnant or have a new baby"
  },
  {
   "id": "behind",
   "icon": "home",
   "title": "I'm behind on rent or bills"
  },
  {
   "id": "disability",
   "icon": "health",
   "title": "I have a disability"
  },
  {
   "id": "dental",
   "icon": "tooth",
   "title": "I need dental care",
   "intro": "Each program has its own rules, and you have to apply and be approved. Not sure where to start? Toronto Public Health can check which program fits: 416-338-7600.",
   "links": [
    [
     "Get help paying for dental care (CDCP)",
     "#/guide/dental",
     "Step-by-step guide to applying."
    ],
    [
     "Free dental care for seniors",
     "#/guide/seniors-dental",
     "Step-by-step guide to applying."
    ]
   ]
  },
  {
   "id": "nocoverage",
   "icon": "id",
   "title": "I don't have health coverage",
   "intro": "You can still get care. In a life-threatening emergency, call 911 or go to a hospital; without health coverage you may be billed later. Health811 (call 811) gives free nurse advice without a health card.",
   "links": [
    [
     "Get health care without OHIP",
     "#/guide/health-no-ohip",
     "Clinics that see people without OHIP, and what to do next."
    ],
    [
     "I need health care but don't have OHIP",
     "#/navigator/no-ohip",
     "Answer a few questions to find care you can use now."
    ],
    [
     "Health coverage for refugee claimants (IFHP)",
     "#/guide/ifhp",
     "Temporary federal coverage until you qualify for OHIP."
    ],
    [
     "Get an Ontario health card",
     "#/guide/ohip",
     "There's no waiting period: apply as soon as you're eligible."
    ],
    [
     "Replace your health card",
     "#/guide/ohip-replace",
     "If your card is lost, stolen or expired."
    ],
    [
     "Inner City Health Associates",
     "#/service/svc-icha",
     "Doctors and nurses in Toronto shelters and drop-ins."
    ],
    [
     "CLASP ID Clinic",
     "#/service/svc-clasp-id",
     "Help getting identification documents."
    ]
   ]
  },
  {
   "id": "medical",
   "icon": "plus",
   "title": "I have medical or equipment costs"
  },
  {
   "id": "caregiver",
   "icon": "hand",
   "title": "I'm caring for a family member"
  },
  {
   "id": "children",
   "icon": "family",
   "title": "I have children"
  },
  {
   "id": "lowpay",
   "icon": "work",
   "title": "I'm working but earning little"
  },
  {
   "id": "senior",
   "icon": "seniors",
   "title": "I'm 65 or older"
  },
  {
   "id": "student",
   "icon": "book",
   "title": "I'm a student"
  },
  {
   "id": "newcomer",
   "icon": "globe",
   "title": "I'm new to Canada"
  },
  {
   "id": "death",
   "icon": "leaf",
   "title": "Someone close to me has died",
   "intro": "Benefits don't start on their own after a death: each one needs an application, and some can only be paid back 12 months. Service Canada (1-800-277-9914) can tell you which ones apply."
  },
  {
   "id": "violence",
   "icon": "shield",
   "title": "I'm leaving or have experienced violence",
   "intro": "In danger right now? Call 911. The Assaulted Women's Helpline is free, confidential and open 24/7: 416-863-0511 or 1-866-863-0511.",
   "links": [
    [
     "Mental health and crisis support",
     "#/guide/mental-health",
     "Which line to call, any time."
    ],
    [
     "Emergency shelter",
     "#/guide/shelter",
     "How to find a safe place to stay tonight."
    ]
   ]
  },
  {
   "id": "nohome",
   "icon": "home",
   "title": "I don't have a stable place to live",
   "intro": "You can still get benefits without a permanent address, for example using a shelter's address. Need a place to stay tonight? Call Central Intake, 24/7: 416-338-4766.",
   "links": [
    [
     "Emergency shelter",
     "#/guide/shelter",
     "Central Intake and what to expect."
    ],
    [
     "Get health care without OHIP",
     "#/guide/health-no-ohip",
     "Care in shelters and drop-ins, and what to do without a health card."
    ],
    [
     "Inner City Health Associates",
     "#/service/svc-icha",
     "Doctors and nurses in Toronto shelters and drop-ins."
    ],
    [
     "CLASP ID Clinic",
     "#/service/svc-clasp-id",
     "Help replacing identification."
    ]
   ]
  }
 ]
});
/* BENEFITS:END */
