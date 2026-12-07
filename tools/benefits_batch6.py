"""Benefits & Grants, Batch 6: Employment & Education (consolidated cycle, Nov 30, 2026).
Loaded by tools/benefits_data.py after benefits_batch5.py.
Distinguishes grants (not repaid), loans (repaid) and insurance benefits (earned through work).
"""

S.update(
    {
        "ei_reg_el": (
            "EI regular benefits: eligibility (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/eligibility.html",
        ),
        "ei_reg_amt": (
            "EI regular benefits: how much you could receive (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/benefit-amount.html",
        ),
        "ei_reg_apply": (
            "EI regular benefits: apply (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html",
        ),
        "ei_reg_after": (
            "EI regular benefits: after you apply (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/after-applying.html",
        ),
        "ei_sick": (
            "EI sickness benefits (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/ei-sickness.html",
        ),
        "ei_sick_q": (
            "EI sickness benefits: do you qualify (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/ei-sickness/qualify.html",
        ),
        "bjo": (
            "Better Jobs Ontario (Ontario, updated September 25, 2026)",
            "https://www.ontario.ca/page/better-jobs-ontario",
        ),
        "osap": ("OSAP (Ontario, updated November 6, 2026)", "https://www.ontario.ca/page/learn-about-osap"),
        "csg_ft": (
            "Canada Student Grant for Full-Time Students (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/full-time.html",
        ),
        "cal": (
            "Canada Apprentice Loan (Canada.ca)",
            "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html",
        ),
        "cal_eval": (
            "Evaluation of the Canada Apprentice Loan, Phase 2 (Government of Canada)",
            "https://www.canada.ca/en/employment-social-development/corporate/reports/evaluations/canada-apprentice-loan-phase2.html",
        ),
        "cal_news": (
            "New call for proposals to invest in skilled trades apprenticeships (Government of Canada, March 2025)",
            "https://www.canada.ca/en/employment-social-development/news/2025/03/new-call-for-proposals-to-invest-in-skilled-trades-apprenticeships.html",
        ),
        "aig": (
            "Question Period Note: apprenticeship and the skilled trades (Government of Canada, December 2024)",
            "https://search.open.canada.ca/qpnotes/record/esdc-edsc,EWDOL_Dec2024_001",
        ),
        "esp_amt": (
            "Education savings: estimating amounts, 2026 (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html",
        ),
        "esp_resp": (
            "Registered Education Savings Plan (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/education/education-savings/resp.html",
        ),
    }
)
TYPES[5]["sub"] = "Employment Insurance, training, student aid and education savings."

BENEFITS += [
    b(
        "ei-regular",
        name="Employment Insurance: regular and sickness benefits",
        short="Employment Insurance (EI): regular and sickness benefits",
        level="federal",
        type="F",
        sit=["now", "lowpay", "medical"],
        guide="ei",
        guides=["ei", "ei-sickness", "job-loss"],
        lead="Temporary income while you look for work after losing your job through no fault of your own, or while you can't work for medical reasons. It's insurance you earned through your insured work hours.",
        max="55% of your earnings, up to $729 a week (2026)",
        period="Regular: 14 to 45 weeks. Sickness: up to 26 weeks",
        apply="Online with Service Canada as soon as you stop working; don't wait more than 4 weeks",
        verified="2026-11-30",
        link=("Employment Insurance (canada.ca)", "https://www.canada.ca/en/services/benefits/ei.html"),
        sections=[
            (
                "Regular benefits (job loss)",
                [
                    (
                        "Who qualifies",
                        "You lost your job through no fault of your own (for example, a layoff or shortage of work), have been without work and pay for at least 7 days in a row in the last 52 weeks, worked enough insured hours, and are ready and able to work and actively looking, keeping a record of employers you contact. You must complete EI reports every 2 weeks.",
                        "c",
                        ["ei_reg_el"],
                    ),
                    (
                        "Hours needed",
                        "Between 420 and 700 insured hours in the last 52 weeks (or since your last claim), depending on the unemployment rate where you live.",
                        "c",
                        ["ei_reg_el"],
                    ),
                    (
                        "How much",
                        "Usually 55% of your average insurable weekly earnings, up to $729 a week (maximum insurable earnings $68,900 in 2026). Low-income families with children who get the Canada Child Benefit (net family income $25,921 or less) may get the family supplement, up to 80%.",
                        "c",
                        ["ei_reg_amt"],
                    ),
                    (
                        "How long",
                        "From 14 to 45 weeks, depending on your hours and the local unemployment rate. There's a 1-week waiting period with no pay. Decisions usually come within 28 days.",
                        "c",
                        ["ei_reg_amt", "ei_reg_after"],
                    ),
                ],
            ),
            (
                "Sickness benefits",
                [
                    (
                        "Who qualifies",
                        "You can't work for medical reasons (illness, injury or quarantine), your weekly earnings dropped by more than 40% for at least a week, and you have 600 insured hours in the last 52 weeks. You need a medical certificate.",
                        "c",
                        ["ei_sick", "ei_sick_q"],
                    ),
                    ("How much", "55% of earnings, up to $729 a week, for up to 26 weeks.", "c", ["ei_sick"]),
                ],
            ),
            (
                "Applying",
                [
                    (
                        "When",
                        "As soon as you stop working. Applying more than 4 weeks after your last day may cost you benefits. You can send documents after you apply.",
                        "c",
                        ["ei_reg_apply"],
                    ),
                    (
                        "What you need",
                        "Your SIN (if it starts with 9, proof of immigration status and work permit), banking details for direct deposit, and details of all jobs in the past 52 weeks. Employers send Records of Employment.",
                        "c",
                        ["ei_reg_apply"],
                    ),
                    (
                        "Help",
                        "Service Canada: 1-800-622-6232 (1-800-O-Canada). Ontario Works may help if you don't qualify or while you wait.",
                        "c",
                        ["ei_reg_apply", "esp_amt"],
                    ),
                ],
            ),
        ],
        works=[
            (
                "ontario-works",
                "Not eligible for EI, or waiting for your first payment? Ontario Works may help.",
                "financial need",
            ),
            (
                "better-jobs-ontario",
                "Laid off? Better Jobs Ontario can pay for training while you're on EI.",
                "an Employment Ontario service provider's help applying",
            ),
        ],
    ),
    b(
        "better-jobs-ontario",
        name="Better Jobs Ontario",
        short="Better Jobs Ontario",
        level="provincial",
        type="F",
        sit=["now", "lowpay"],
        guide="better-jobs",
        guides=["better-jobs", "retraining"],
        lead="Ontario pays for skills training for an in-demand job, plus money to live on while you train, for people who were laid off or have been unemployed for a while with low income. It's a grant, not a loan.",
        max="Up to $28,000 for training of 1 year or less, or $35,000 for 1 to 2 years, including up to $500 a week to live on",
        period="Ontario page updated September 25, 2026",
        apply="Through an Employment Ontario service provider",
        verified="2026-11-30",
        link=("Better Jobs Ontario (ontario.ca)", "https://www.ontario.ca/page/better-jobs-ontario"),
        q=qa(
            (
                "Funding for short-term training (52 weeks or less, including micro-credentials) or longer programs (up to 2 years), to help you get back to work quickly.",
                "c",
                ["bjo"],
            ),
            (
                "People who were laid off and haven't been working, or who were laid off and are working a temporary job just to cover costs, or who weren't laid off but have been unemployed for 12 weeks or more and are in a low-income household.",
                "c",
                ["bjo"],
            ),
            (
                "A financial needs assessment uses your gross household income and training costs. Ontario doesn't publish an income cut-off. The amount depends on your needs and available funding.",
                "c",
                ["bjo"],
            ),
            ("Not stated beyond living in Ontario.", "n", ["bjo"]),
            (
                "Up to $28,000 for training of 1 year or less, or $35,000 for programs over 1 year and up to 2 years. It can cover tuition, books, fees, supplies and devices, transportation, and a basic living allowance of up to $500 a week. Extra funding may be available for child care, disability supports, living away from home, literacy and language training.",
                "c",
                ["bjo"],
            ),
            ("For the length of your approved training.", "c", ["bjo"]),
            ("Not stated.", "n", []),
            (
                "You can apply while getting EI, Ontario Works or ODSP. Better Jobs Ontario supports the most cost-effective option; for longer programs, OSAP may also be an option.",
                "c",
                ["bjo"],
            ),
            (
                "Proof of how long you've been unemployed and looking for work, your education and past jobs, the skills you want and where to get them, training costs, and your household income. You must research at least 3 training providers, including a public college and a career college (only 1 if you pay your own tuition).",
                "c",
                ["bjo"],
            ),
            (
                "Make an appointment with an Employment Ontario service provider, who checks if the program fits and helps you apply. Ontario also offers live chat on weekdays, 8:30 a.m. to 5 p.m.",
                "c",
                ["bjo"],
            ),
        ),
        works=[
            ("ei-regular", "On EI? You can still apply.", "a layoff and EI eligibility"),
            ("osap", "Going back to school for longer? OSAP gives grants and loans.", "OSAP eligibility"),
        ],
    ),
    b(
        "osap",
        name="OSAP and Canada Student Grants",
        short="OSAP and Canada Student Grants (college, university and training)",
        level="provincial",
        levelNote="Government of Ontario and Government of Canada, through one OSAP application",
        type="F",
        sit=["student", "lowpay", "newcomer"],
        guide="osap",
        guides=["osap", "college-university"],
        lead="One OSAP application gives you Ontario and federal grants (not repaid) and student loans (repaid) for college, university and some training programs, based on financial need.",
        max="Canada Student Grant for full-time students: up to $4,200 a year (2026-27), plus Ontario grants and loans based on need",
        period="2026-27 school year",
        apply="Online at ontario.ca/osap; apply again every school year",
        verified="2026-11-30",
        link=("OSAP (ontario.ca)", "https://www.ontario.ca/page/learn-about-osap"),
        q=qa(
            (
                "Financial aid for postsecondary studies: grants, which you don't pay back, and a student loan, which you repay after you finish. You're considered for both automatically; you can decline the loan once approved.",
                "c",
                ["osap"],
            ),
            (
                "Ontario residents of any age who are Canadian citizens, permanent residents or protected persons, at an OSAP-approved school. You may not qualify if you don't meet academic progress rules, defaulted on a student loan, have grant overpayments, filed for bankruptcy, or reached the lifetime funding limit. International students aren't eligible.",
                "c",
                ["osap"],
            ),
            (
                "Based on your costs, course load and your (and your family's) income and family size. The federal full-time grant gives the maximum below a gross family income that depends on family size (for example $38,474 for 1 person, $76,952 for 4) and stops at a cut-off ($69,987 for 1 person, $129,769 for 4).",
                "c",
                ["osap", "csg_ft"],
            ),
            ("Ontario residents; no age limit.", "c", ["osap"]),
            (
                "Depends on need. The Canada Student Grant for full-time students is up to $4,200 a year ($525 a month of study) until the end of 2026-27. For programs starting on or after August 1, 2026, more of the Ontario portion comes as loans, and career college students get all Ontario funding as loans. Extra funding may be available for Indigenous students, students with disabilities, and youth in or from care.",
                "c",
                ["osap", "csg_ft"],
            ),
            ("Each school year (August 1 to July 31); apply again every year.", "c", ["osap", "csg_ft"]),
            ("Not stated.", "n", []),
            (
                "RESP money doesn't reduce OSAP. On social assistance? Report it on your application and tell your caseworker how much OSAP you get.",
                "c",
                ["osap"],
            ),
            (
                "Your SIN, income information for you (and parents or spouse, if they count), and school and program details.",
                "c",
                ["osap"],
            ),
            (
                "Apply online at ontario.ca/osap; use the aid estimator first. OSAP for private postsecondary institutions is paused for 2025-26 and 2026-27 while Ontario audits the system, so check your school is OSAP-approved.",
                "c",
                ["osap"],
            ),
        ),
        works=[
            (
                "education-savings-grants",
                "Saving for a child's education? Government grants can be added to an RESP.",
                "an RESP",
            ),
            (
                "better-jobs-ontario",
                "Laid off and want short training instead? See Better Jobs Ontario.",
                "a layoff or 12 weeks unemployed with low income",
            ),
        ],
    ),
    b(
        "apprentice-supports",
        name="Apprenticeship loans and supports",
        short="Apprenticeship loans and supports",
        level="federal",
        type="F",
        sit=["student", "lowpay"],
        guide="apprenticeship",
        guides=["apprenticeship"],
        lead="Federal interest-free loans for apprentices in Red Seal trades, plus EI during in-school technical training. The federal apprenticeship grants have closed.",
        max="Canada Apprentice Loan: up to $4,000 per period of technical training, interest-free (up to $20,000 in total)",
        period="Federal programs as of November 2026",
        apply="Canada Apprentice Loan: online through the program's online service or My Service Canada Account",
        verified="2026-11-30",
        link=(
            "Canada Apprentice Loan (canada.ca)",
            "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html",
        ),
        q=qa(
            (
                "The Canada Apprentice Loan helps registered apprentices in designated Red Seal trades pay for technical training. The Government of Canada also supports apprentices through EI benefits during in-school technical training and tax credits.",
                "c",
                ["cal", "cal_news"],
            ),
            (
                "Apprentices registered in a designated Red Seal trade. Available everywhere except Quebec, which has its own support.",
                "c",
                ["cal"],
            ),
            ("No income test is described on the loan page.", "n", ["cal"]),
            ("Not stated beyond being registered in a Red Seal trade outside Quebec.", "n", ["cal"]),
            (
                "Up to $4,000 per period of technical training. The lifetime maximum is $20,000 (or 5 periods of training), as described in the Government of Canada's program evaluation. The money can pay for tuition, tools, equipment, living costs, lost wages or family support.",
                "c",
                ["cal", "cal_eval"],
            ),
            (
                "Per period of technical training. No payments and no interest until you finish or leave your apprenticeship training.",
                "c",
                ["cal"],
            ),
            ("Not stated.", "n", []),
            (
                "Closed: the federal Apprenticeship Grants have ended; the last day to apply was March 31, 2025. Between doesn't list them as available.",
                "c",
                ["aig"],
            ),
            ("The loan page doesn't list documents; the online service asks for them.", "n", ["cal"]),
            (
                "Apply online through the Canada Apprentice Loan Online Service. For starting an apprenticeship in Ontario, see Between's apprenticeship guide (Skilled Trades Ontario).",
                "c",
                ["cal"],
            ),
        ),
        works=[
            (
                "ei-regular",
                "EI benefits can support apprentices during in-school technical training.",
                "enough insured hours",
            ),
            (
                "better-jobs-ontario",
                "Laid off and want to train for a trade? Better Jobs Ontario may help.",
                "a layoff or 12 weeks unemployed with low income",
            ),
        ],
    ),
    b(
        "education-savings-grants",
        name="Education savings grants (RESP)",
        short="Education savings grants: Canada Learning Bond and Canada Education Savings Grant",
        level="federal",
        type="F",
        sit=["children", "lowpay", "student"],
        guide="education-savings",
        guides=["education-savings"],
        lead="Government money added to a Registered Education Savings Plan (RESP) for a child's education after high school. Low-income families can get the Canada Learning Bond without putting in any money.",
        max="Canada Learning Bond up to $2,000; Canada Education Savings Grant up to $600 a year and $7,200 in total",
        period="Income limits for 2026 (CLB: July 1, 2026 to June 30, 2027)",
        apply="Open an RESP at a bank or other promoter and ask it to apply for the CLB and CESG",
        verified="2026-11-30",
        link=(
            "Education savings (canada.ca)",
            "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html",
        ),
        q=qa(
            (
                "Two federal grants paid into an RESP: the Canada Learning Bond (CLB) for children from low-income families, and the Canada Education Savings Grant (CESG), which matches part of what you contribute. The money can pay for trade school, college, university or apprenticeship costs, including rent, tuition, books, tools and transportation.",
                "c",
                ["esp_amt", "esp_resp"],
            ),
            (
                "CLB: the child's primary caregiver has low adjusted family income and has filed tax returns for each year. CESG: available on contributions until the end of the year the child turns 17; the extra amount depends on income.",
                "c",
                ["esp_amt"],
            ),
            (
                "CLB (July 2026 to June 2027): adjusted family income $58,523 or less (1 to 3 children), under $66,036 (4 children), under $73,577 (5 children). CESG extra (2026): 20% on the first $500 under $58,523; 10% between $58,523 and $117,045; none above.",
                "c",
                ["esp_amt"],
            ),
            ("CLB: up to and including age 15. CESG: until the end of the year the child turns 17.", "c", ["esp_amt"]),
            (
                "CLB: $500 the first year, then $100 each eligible year, up to $2,000. No contributions needed. CESG: 20% of the first $2,500 you contribute each year ($500), plus $100 or $50 for low and middle incomes; up to $600 a year and $7,200 in total. Unused CESG room can be caught up in later years.",
                "c",
                ["esp_amt"],
            ),
            ("CLB: each eligible year. CESG: each year you contribute.", "c", ["esp_amt"]),
            (
                "Unused CESG amounts carry forward, so you can catch up with later contributions. CLB rules for past years: see Between's education savings guide.",
                "c",
                ["esp_amt"],
            ),
            ("You can get both in the same RESP. RESP money doesn't reduce OSAP.", "c", ["esp_resp", "osap"]),
            (
                "The pages we checked don't list documents; the RESP provider tells you what it needs.",
                "n",
                ["esp_resp"],
            ),
            (
                "Open an RESP with a financial institution (the promoter) and ask it to apply for the CLB and CESG. Families with more than 5 children: call 1-800-622-6232 to check CLB eligibility.",
                "c",
                ["esp_resp", "esp_amt"],
            ),
        ),
        works=[
            (
                "ccb-ocb",
                "Families who qualify for the Canada Child Benefit often qualify for the Canada Learning Bond too.",
                "a tax return every year",
            ),
            ("osap", "When it's time for school, OSAP gives grants and loans; RESP money doesn't reduce it.", ""),
        ],
    ),
]
