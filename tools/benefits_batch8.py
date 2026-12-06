"""Benefits & Grants, Batch 8: Additional & Overlooked (consolidated cycle, Nov 30, 2026).
Gap analysis: Indigenous-specific coverage, veterans, survivors of violence, low-income workers'
tax credit, unclaimed money, newcomers (resettled refugees) and people without stable housing.
Loaded by tools/benefits_data.py after benefits_batch7.py.
"""

S.update(
    {
        "lift": (
            "Low-Income Workers Tax Credit (LIFT) (Ontario, updated July 15, 2026)",
            "https://www.ontario.ca/page/low-income-workers-tax-credit",
        ),
        "vef": (
            "Veterans Emergency Fund (Veterans Affairs Canada)",
            "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund",
        ),
        "vef_fact": (
            "Veterans Emergency Fund fact sheet (Veterans Affairs Canada, March 2026)",
            "https://public.cdn.cloud.veterans.gc.ca/pdf/financial-support/emergency-funds/veterans-emergency-fund/25043-vef-factsheet-8.5x11-26mar26.pdf",
        ),
        "vac_af": (
            "Assistance Fund (Veterans Affairs Canada)",
            "https://veterans.gc.ca/en/financial-programs-and-services/emergency-funds/assistance-fund",
        ),
        "vac_dis": (
            "Disability benefits (Veterans Affairs Canada)",
            "https://veterans.gc.ca/en/mental-and-physical-health/physical-health-and-wellness/compensation-illness-or-injury/disability-benefits",
        ),
        "vac_rehab": (
            "Rehabilitation services (Veterans Affairs Canada)",
            "https://veterans.gc.ca/en/mental-and-physical-health/physical-health-and-wellness/rehabilitation-services",
        ),
        "on_violence": (
            "Connect with supports for survivors of violence (Ontario, updated November 26, 2026)",
            "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence",
        ),
        "vqrp": (
            "2025-26 service objectives: Victim Crisis Assistance Ontario and VQRP+ (Ontario, updated April 15, 2026)",
            "https://www.ontario.ca/document/2025-2026-mccss-service-objectives-community-services/2025-2026-services-delivered-victim",
        ),
        "esa_dv": (
            "Domestic or sexual violence leave: Your guide to the Employment Standards Act (Ontario, updated February 5, 2026)",
            "https://www.ontario.ca/document/your-guide-employment-standards-act-0/domestic-or-sexual-violence-leave",
        ),
        "nihb": (
            "Non-Insured Health Benefits for First Nations and Inuit (Indigenous Services Canada)",
            "https://www.sac-isc.gc.ca/eng/1572537161086/1572537234517",
        ),
        "nihb_el": (
            "Who is eligible for NIHB (Indigenous Services Canada)",
            "https://www.sac-isc.gc.ca/eng/1574187596083/1576511384063",
        ),
        "nihb_ct": (
            "Contact the NIHB program (Indigenous Services Canada, modified October 31, 2025)",
            "https://www.sac-isc.gc.ca/eng/1579274812116/1579708265237",
        ),
        "jp": (
            "Jordan's Principle (Indigenous Services Canada)",
            "https://www.sac-isc.gc.ca/eng/1568396042341/1568396159824",
        ),
        "jp_req": (
            "Submit a request under Jordan's Principle (Indigenous Services Canada)",
            "https://www.sac-isc.gc.ca/eng/1568396296543/1582657596387",
        ),
        "cra_cheq": (
            "Cheques from the CRA: uncashed cheques (CRA)",
            "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html",
        ),
        "boc_upo": ("Unclaimed Properties Office (Bank of Canada)", "https://www.unclaimedproperties.bankofcanada.ca/"),
        "ccb_apply11": (
            "Canada child benefit: how to apply (CRA)",
            "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-apply.html",
        ),
        "ifhp_irc": (
            "Interim Federal Health Program: services covered (IRCC)",
            "https://www.canada.ca/en/immigration-refugees-citizenship/services/refugees/help-within-canada/health-care/interim-federal-health-program/services.html",
        ),
        "rap_hb": (
            "Resettlement Assistance Program service provider handbook (IRCC)",
            "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/resettlement-assistance-program-handbook.html",
        ),
    }
)
TYPES[7]["sub"] = "Help for survivors of violence, veterans, First Nations and Inuit, and unclaimed money."

BENEFITS += [
    b(
        "lift-credit",
        name="Ontario Low-Income Workers Tax Credit",
        short="Ontario Low-Income Workers Tax Credit (LIFT)",
        level="provincial",
        type="A",
        sit=["lowpay"],
        guide="benefits-taxes",
        guides=["benefits-taxes"],
        lead="An Ontario tax credit that lowers or wipes out the Ontario income tax owed by people who work and have low income. It isn't paid as cash: it only reduces tax you owe.",
        max="Up to $875 off your Ontario income tax (or 5.05% of employment income, if less)",
        period="2022 tax year onward",
        apply="Claim it on your tax return (Low-income Individuals and Families Tax Credit)",
        verified="2026-11-30",
        link=(
            "Low-Income Workers Tax Credit (ontario.ca)",
            "https://www.ontario.ca/page/low-income-workers-tax-credit",
        ),
        q=qa(
            (
                "A non-refundable Ontario tax credit, also called the Low-income Individuals and Families (LIFT) Tax Credit. It reduces or eliminates Ontario personal income tax (not the Ontario Health Premium). If you owe no Ontario tax, it doesn't pay you anything.",
                "c",
                ["lift"],
            ),
            (
                "You had employment income, owe Ontario income tax, lived in Canada at the start of the year and Ontario at the end, and didn't spend more than six months in prison during the year.",
                "c",
                ["lift"],
            ),
            (
                "Individual adjusted net income below $50,000 and adjusted family net income below $82,500.",
                "c",
                ["lift"],
            ),
            ("Ontario resident at the end of the tax year.", "c", ["lift"]),
            (
                "The lower of $875 or 5.05% of your employment income, reduced by 5% of the greater of individual net income over $32,500 or family net income over $65,000.",
                "c",
                ["lift"],
            ),
            ("Yearly, on each tax return.", "c", ["lift"]),
            (
                "You can ask the CRA to change an earlier return to claim a missed credit; the Ontario page doesn't set a time limit.",
                "n",
                [],
            ),
            (
                "Separate from the refundable Canada Workers Benefit, which can pay you money; you can claim both.",
                "c",
                ["lift", "cwb"],
            ),
            ("No documents are sent; it's worked out from your return.", "c", ["lift"]),
            (
                "File your tax return; the credit is on the Ontario part of the return. Free tax clinics can help.",
                "c",
                ["lift"],
            ),
        ),
        works=[
            (
                "cwb",
                "Working with low income? The Canada Workers Benefit is refundable, so it can be paid to you.",
                "working income and a tax return",
            ),
            (
                "trillium",
                "The Ontario Trillium Benefit is paid to people with low to moderate income who file a return.",
                "a tax return with Form ON-BEN",
            ),
        ],
    ),
    b(
        "unclaimed-money",
        name="Unclaimed money and missed benefits",
        short="Unclaimed money: uncashed CRA cheques, unclaimed bank balances and missed benefits",
        level="federal",
        type="A",
        sit=["now", "lowpay", "nohome"],
        lead="Money that already belongs to you may be waiting: uncashed government cheques, forgotten bank balances, and benefits you missed because you didn't file a tax return.",
        max="Whatever is owed to you; amounts vary",
        period="CRA figures as of October 2026",
        apply="CRA My Account for uncashed cheques; the Bank of Canada's search tool for bank balances",
        verified="2026-11-30",
        link=("Uncashed cheques (canada.ca)", "https://www.canada.ca/en/revenue-agency/services/uncashed-cheque.html"),
        sections=[
            (
                "Uncashed CRA cheques",
                [
                    (
                        "What it is",
                        "Benefit, credit and refund cheques from the CRA that were never cashed. Government of Canada cheques never expire: you can cash an old one at any Canadian financial institution for free.",
                        "c",
                        ["cra_cheq"],
                    ),
                    (
                        "How common",
                        "As of October 2026, the CRA says it holds about 11 million uncashed cheques worth about $1.88 billion.",
                        "c",
                        ["cra_cheq"],
                    ),
                    (
                        "How to get it",
                        "Sign in to CRA My Account, go to Uncashed cheques, select the payments you want reissued and submit. You can also call the CRA to have a pre-filled form mailed to you.",
                        "c",
                        ["cra_cheq"],
                    ),
                ],
            ),
            (
                "Unclaimed bank balances (Bank of Canada)",
                [
                    (
                        "What it is",
                        "The Bank of Canada's Unclaimed Properties Office holds unclaimed bank balances, Canada Savings Bonds and Government of Canada bonds, and Bank of Canada cheques, and helps owners get them back.",
                        "c",
                        ["boc_upo"],
                    ),
                    (
                        "How to search",
                        "Search by name and city, or an account number, on the Bank of Canada's unclaimed properties site, then follow its claim steps and upload documents.",
                        "c",
                        ["boc_upo"],
                    ),
                    ("Cost", "The site doesn't state a fee for searching or claiming.", "n", ["boc_upo"]),
                ],
            ),
            (
                "Benefits you missed",
                [
                    (
                        "File your tax returns",
                        "Many benefits, like the Canada Child Benefit, the Ontario Trillium Benefit and Old Age Security, depend on filing a tax return every year, even with no income. Free tax clinics can help you file.",
                        "c",
                        ["ccb_get", "oas_el", "on_otb"],
                    ),
                    (
                        "Back payments",
                        "Rules differ by program. For example, CPP can pay back up to 12 months and OAS up to 11 months; for the Canada Child Benefit, applying for a period more than 11 months ago needs extra documents.",
                        "c",
                        ["cpp_amts", "oas_when", "ccb_apply11"],
                    ),
                    (
                        "No fixed address?",
                        "You can still file and get benefits while staying in a shelter; the CRA explains how to keep getting payments.",
                        "c",
                        ["shelter_fact"],
                    ),
                ],
            ),
        ],
        works=[
            ("ccb-ocb", "Families: file every year to get the Canada Child Benefit.", "a tax return every year"),
            (
                "cgeb",
                "The Canada Groceries and Essentials Benefit is paid automatically when you file.",
                "a tax return",
            ),
        ],
    ),
    b(
        "veterans",
        name="Help for veterans and their families",
        short="Veterans Affairs Canada: emergency fund and supports",
        level="federal",
        type="H",
        sit=["now", "disability"],
        svc="svc-vac",
        lead="Veterans Affairs Canada has emergency money for veterans and their families in a financial crisis, plus disability and rehabilitation benefits for service-related health problems.",
        max="Veterans Emergency Fund: up to $2,500 per veteran's household each fiscal year (April to March)",
        period="Fact sheet dated March 2026",
        apply="My VAC Account, by mail, or call 1-866-522-2122",
        verified="2026-11-30",
        link=(
            "Veterans Emergency Fund (veterans.gc.ca)",
            "https://www.veterans.gc.ca/en/financial-programs-and-services/emergency-funds/veterans-emergency-fund",
        ),
        sections=[
            (
                "Veterans Emergency Fund",
                [
                    (
                        "What it is",
                        "Quick, non-taxable money for an emergency that threatens health and well-being: food, clothing, uninsured medical costs, or costs needed to keep your housing. Each case is assessed individually.",
                        "c",
                        ["vef"],
                    ),
                    (
                        "Who qualifies",
                        "Canadian residents (183 days in Canada in the previous April-to-March year) in a financial emergency who are: a Canadian Armed Forces veteran; a current spouse or partner of a veteran; the survivor of a deceased veteran or CAF member; or an orphan of one (or their guardian, if under 18).",
                        "c",
                        ["vef"],
                    ),
                    (
                        "How much",
                        "Up to $2,500 per veteran's household each fiscal year (April 1 to March 31).",
                        "c",
                        ["vef_fact"],
                    ),
                    (
                        "How fast",
                        "A decision within 2 business days of a complete application, and payment within 2 business days after that. First-time applicants need proof of identity.",
                        "c",
                        ["vef"],
                    ),
                    (
                        "How to apply",
                        "Online through My VAC Account, by mail, or with staff help: 1-866-522-2122 (Monday to Friday, 8:30 a.m. to 4:30 p.m.). People on the War Veterans Allowance use the Assistance Fund instead (up to $1,000 a year).",
                        "c",
                        ["vef", "vac_af"],
                    ),
                ],
            ),
            (
                "Disability and rehabilitation",
                [
                    (
                        "Disability benefits",
                        "For Canadian Armed Forces members and veterans, current and former RCMP members, Second World War and Korean War veterans, and some civilians, for injuries or illnesses related to service.",
                        "c",
                        ["vac_dis"],
                    ),
                    (
                        "Rehabilitation",
                        "For people who served in the Canadian Armed Forces and have a service-related health problem that affects work, home or community life. Call 1-866-522-2122 or visit a VAC office or CAF Transition Centre (by appointment).",
                        "c",
                        ["vac_rehab"],
                    ),
                ],
            ),
        ],
        works=[
            ("ontario-works", "Still short of money for food or housing? Ontario Works may help.", "financial need"),
            (
                "cpp-disability",
                "Can't work because of a disability? CPP Disability may also apply.",
                "enough CPP contributions",
            ),
        ],
    ),
    b(
        "violence-support",
        name="Help after violence or abuse",
        short="Help after violence or abuse: emergency money, housing priority and paid leave",
        level="provincial",
        levelNote="Government of Ontario and City of Toronto",
        type="H",
        sit=["violence", "now", "behind"],
        svc="svc-victim-support",
        lead="If you've experienced domestic, sexual or other violent crime, there's help with urgent costs, priority for subsidized housing, and job-protected leave, as well as free 24/7 helplines.",
        max="Emergency costs through VQRP+ (amounts set by program standards); up to 10 days and 15 weeks of job-protected leave a year, 5 days paid",
        period="Ontario pages updated February to November 2026",
        apply="Call the Victim Support line (1-888-579-2888) or the Assaulted Women's Helpline (1-866-863-0511) for help applying",
        verified="2026-11-30",
        link=(
            "Supports for survivors of violence (ontario.ca)",
            "https://www.ontario.ca/page/get-help-if-you-are-experiencing-violence",
        ),
        callouts=[
            (
                "In danger right now?",
                "Call 911. The Assaulted Women's Helpline is free and open 24/7, in over 200 languages: 416-863-0511 or 1-866-863-0511 (TTY 1-866-863-7868), or #SAFE (#7233) on mobile.",
            )
        ],
        sections=[
            (
                "Free helplines (24/7)",
                [
                    (
                        "Assaulted Women's Helpline",
                        "Crisis counselling, safety planning and referrals to shelters and legal help for women and their dependants: 416-863-0511, toll-free 1-866-863-0511, TTY 1-866-863-7868, or #SAFE (#7233) on Fido, Rogers, Bell and Telus.",
                        "c",
                        ["on_violence"],
                    ),
                    (
                        "Victim Support Directory",
                        "Information and referrals for victims of crime and their families, including financial help, in most languages: 1-888-579-2888 (GTA 416-314-2447).",
                        "c",
                        ["on_violence"],
                    ),
                    (
                        "Other lines",
                        "Fem'aide (French) 1-877-336-2433; Talk4Healing (Indigenous women) 1-855-554-4325; male survivors of sexual abuse 1-866-887-0015; 211 for local services.",
                        "c",
                        ["on_violence"],
                    ),
                ],
            ),
            (
                "Victim Quick Response Program+ (VQRP+)",
                [
                    (
                        "What it is",
                        "Short-term help with essential costs right after a violent crime, for victims, their immediate family and witnesses: safety costs, practical needs, travel, crime scene clean-up, counselling (including traditional Indigenous healing), support for human trafficking survivors, and help for people with serious injuries and families of homicide victims.",
                        "c",
                        ["vqrp"],
                    ),
                    (
                        "Who qualifies",
                        "Victims, immediate family members and witnesses of eligible violent crimes. It's a last resort: for people without their own money or other public or private help for that cost.",
                        "c",
                        ["vqrp"],
                    ),
                    (
                        "How to apply",
                        "Through a Victim Crisis Assistance Ontario agency, which checks eligibility, helps collect documents and submits the application for you. Call the Victim Support line to be connected.",
                        "c",
                        ["vqrp", "on_violence"],
                    ),
                ],
            ),
            (
                "Priority for subsidized housing",
                [
                    (
                        "Special Priority Program",
                        "Survivors of domestic abuse or human trafficking who meet RGI rules get top priority on Toronto's RGI waiting list. Apply with a Special Priority Application (free) and a verification letter from a professional such as a social worker, doctor, nurse, lawyer, teacher, clergy or Indigenous Elder. It can still take time to get housing.",
                        "c",
                        ["rgi_prio"],
                    ),
                ],
            ),
            (
                "Domestic or sexual violence leave (work)",
                [
                    (
                        "What it is",
                        "Job-protected leave of up to 10 days and 15 weeks each calendar year, if you or your child experienced or were threatened with domestic or sexual violence. The first 5 days are paid.",
                        "c",
                        ["esa_dv"],
                    ),
                    (
                        "Who qualifies",
                        "Employees under Ontario's Employment Standards Act who have worked for their employer for at least 13 weeks in a row. It can be used for medical care, victim services, counselling, moving, or legal and police matters. Not available to the person who committed the violence.",
                        "c",
                        ["esa_dv"],
                    ),
                ],
            ),
        ],
        works=[
            (
                "rgi-housing",
                "The Special Priority Program puts survivors at the top of the RGI waiting list.",
                "RGI eligibility and a Special Priority Application",
            ),
            (
                "ontario-works",
                "Need money for food and housing after leaving? Apply for Ontario Works.",
                "financial need",
            ),
            (
                "indigenous-health",
                "First Nations children and caregivers fleeing domestic violence can make an urgent Jordan's Principle request.",
                "First Nations eligibility",
            ),
        ],
    ),
    b(
        "indigenous-health",
        name="Health coverage for First Nations and Inuit",
        short="Non-Insured Health Benefits and Jordan's Principle (First Nations and Inuit)",
        level="federal",
        type="H",
        sit=["medical", "dental", "children"],
        lead="Federal health coverage that fills gaps for First Nations and Inuit people (drugs, dental, vision, medical supplies, counselling and medical travel), and Jordan's Principle, which helps First Nations children get the products and services they need.",
        max="Coverage of eligible health goods and services; Jordan's Principle requests are free and assessed case by case",
        period="Indigenous Services Canada pages, 2025-2026",
        apply="NIHB: show your status or Inuit recognition to providers; Jordan's Principle: 1-855-572-4453 (24/7)",
        verified="2026-11-30",
        link=(
            "Non-Insured Health Benefits (sac-isc.gc.ca)",
            "https://www.sac-isc.gc.ca/eng/1572537161086/1572537234517",
        ),
        sections=[
            (
                "Non-Insured Health Benefits (NIHB)",
                [
                    (
                        "What it covers",
                        "Drugs, dental and vision care, medical supplies and equipment, mental health counselling and medical transportation that provincial health insurance and other plans don't cover. Only for goods and services in Canada.",
                        "c",
                        ["nihb", "nihb_el"],
                    ),
                    (
                        "Who qualifies",
                        "Residents of Canada who are First Nations people registered under the Indian Act, Inuit recognized by an Inuit land claim organization, or children under 2 whose parent is eligible (apply for the child's status or recognition as soon as possible). Some communities, like Akwesasne, run NIHB benefits for their members.",
                        "c",
                        ["nihb_el"],
                    ),
                    (
                        "How it works with other programs",
                        "Ontario's seniors' dental program doesn't cover people with NIHB dental benefits; Toronto Public Health clinics accept NIHB.",
                        "c",
                        ["osdcp_flyer", "tph_dental"],
                    ),
                    (
                        "Contacts (Ontario region)",
                        "Client information line 1-800-640-0642. Pharmacy questions: Drug Exception Centre 1-800-580-0950. Dental predetermination: 1-855-618-6291.",
                        "c",
                        ["nihb_ct"],
                    ),
                ],
            ),
            (
                "Jordan's Principle",
                [
                    (
                        "What it is",
                        "A legal rule that makes sure First Nations children can get the products, services and supports they need, when they need them. It's free to access, and service coordinators help you make a request.",
                        "c",
                        ["jp"],
                    ),
                    (
                        "Who is covered",
                        "Indigenous Services Canada's 'Who is covered' page sets the rules; Between hasn't summarized them yet.",
                        "n",
                        ["jp"],
                    ),
                    (
                        "Urgent requests",
                        "Call 1-855-JP-CHILD (1-855-572-4453), TTY 1-866-553-0554, 24/7, for urgent needs such as risk to life or safety, palliative care, suicide risk, no food or basic necessities, risk of entering child welfare, or fleeing domestic violence. It isn't a crisis line: in an emergency call 911.",
                        "c",
                        ["jp", "jp_req"],
                    ),
                    (
                        "Mental health crisis",
                        "Hope for Wellness Helpline for all Indigenous people: 1-855-242-3310 (24/7), or call or text 988.",
                        "c",
                        ["jp"],
                    ),
                ],
            ),
        ],
        works=[("toronto-dental", "Toronto Public Health dental clinics accept NIHB.", "")],
    ),
    b(
        "rap",
        name="Resettlement Assistance Program",
        short="Resettlement Assistance Program (government-assisted refugees)",
        level="federal",
        type="H",
        sit=["newcomer", "now"],
        guide="settlement",
        guides=["settlement", "ifhp"],
        brief=True,
        lead="Income support and essential services for government-assisted refugees in their first year in Canada, delivered by settlement agencies.",
        max="A one-time start-up allowance and monthly income support, usually for up to a year (amounts not published on the page we checked)",
        period="IRCC handbook (latest version online)",
        apply="Arranged for government-assisted refugees on arrival; ask your Resettlement Assistance Program agency",
        verified="2026-11-30",
        link=(
            "Resettlement Assistance Program handbook (canada.ca)",
            "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/resettlement-assistance-program-handbook.html",
        ),
        q=qx(
            (
                "What it is",
                "Federal support for resettled refugees: a one-time start-up allowance and monthly income support, typically for up to one year or until you can support yourself, whichever comes first.",
                "c",
                ["rap_hb"],
            ),
            (
                "Services",
                "Agencies across Canada (except Quebec) deliver immediate and essential services, generally in the first 4 to 6 weeks after arrival.",
                "c",
                ["rap_hb"],
            ),
            ("Who it's for", "Resettled refugees, such as government-assisted refugees.", "c", ["rap_hb"]),
            (
                "Amounts",
                "Monthly rates aren't published on the page we checked; your agency explains them.",
                "n",
                ["rap_hb"],
            ),
            (
                "Health coverage",
                "The Interim Federal Health Program gives temporary coverage to resettled refugees until they qualify for provincial coverage like OHIP; see Between's IFHP guide.",
                "c",
                ["ifhp_irc"],
            ),
        ),
        works=[
            (
                "ccb-ocb",
                "Families: apply for the Canada Child Benefit as soon as possible after arriving.",
                "a CCB application",
            ),
            (
                "ohip-coverage",
                "Apply for OHIP as soon as you're eligible; there's no waiting period.",
                "OHIP eligibility",
            ),
        ],
    ),
]

_edit("ontario-works", lambda x: x["sit"].append("nohome"))
_edit("hsf", lambda x: x["sit"].append("nohome"))
for _id in ("cohb", "rgi-housing", "ohip-coverage", "toronto-dental"):
    _edit(_id, lambda x: x["sit"].append("nohome"))
_edit(
    "cwb",
    lambda x: x["works"].append(
        (
            "lift-credit",
            "Ontario's Low-Income Workers Tax Credit can also lower the Ontario tax you owe.",
            "employment income and Ontario tax owing",
        )
    ),
)

SITUATIONS.append(
    {
        "id": "violence",
        "icon": "shield",
        "title": "I'm leaving or have experienced violence",
        "intro": "In danger right now? Call 911. The Assaulted Women's Helpline is free, confidential and open 24/7: 416-863-0511 or 1-866-863-0511.",
        "links": [
            ("Mental health and crisis support", "#/guide/mental-health", "Which line to call, any time."),
            ("Emergency shelter", "#/guide/shelter", "How to find a safe place to stay tonight."),
        ],
    }
)
SITUATIONS.append(
    {
        "id": "nohome",
        "icon": "home",
        "title": "I don't have a stable place to live",
        "intro": "You can still get benefits without a permanent address, for example using a shelter's address. Need a place to stay tonight? Call Central Intake, 24/7: 416-338-4766.",
        "links": [
            ("Emergency shelter", "#/guide/shelter", "Central Intake and what to expect."),
            (
                "Get health care without OHIP",
                "#/guide/health-no-ohip",
                "Care in shelters and drop-ins, and what to do without a health card.",
            ),
            (
                "Inner City Health Associates",
                "#/service/svc-icha",
                "Doctors and nurses in Toronto shelters and drop-ins.",
            ),
            ("CLASP ID Clinic", "#/service/svc-clasp-id", "Help replacing identification."),
        ],
    }
)
