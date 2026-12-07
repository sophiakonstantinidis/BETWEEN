"""Benefits & Grants, Batch 4: Health & Dental. From the approved review
(Between - Benefits & Grants: Batch 4 review (Health & Dental), decisions of Nov 30, 2026).
Loaded by tools/benefits_data.py after benefits_batch3.py (uses S, b, qa, qx, BENEFITS, SITUATIONS, TYPES, _edit).
Labels: c confirmed, g good to know, n not stated, m partly confirmed, u unclear/unconfirmed.
Decisions: the senior ODB co-payment amount is left out until it is confirmed for 2026-27;
official phone numbers are included with their sources; clinic phone numbers from the City's
2024 low-cost list are left out.
"""

S.update(
    {
        "cdcp": (
            "Canadian Dental Care Plan (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/dental/dental-care-plan.html",
        ),
        "cdcp_q": (
            "Canadian Dental Care Plan: do you qualify (Canada.ca, modified November 18, 2026)",
            "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/qualify.html",
        ),
        "cdcp_cov": (
            "Canadian Dental Care Plan: coverage and co-payments (Canada.ca, modified August 27, 2026)",
            "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/coverage.html",
        ),
        "cdcp_apply": (
            "Canadian Dental Care Plan: apply (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/apply.html",
        ),
        "cdcp_renew": (
            "CDCP renewal season opens April 15 (Government of Canada, April 2026)",
            "https://www.canada.ca/en/employment-social-development/news/2026/04/canadian-dental-care-plan-renewal-season-opens-april-15.html",
        ),
        "cdcp_on": (
            "How the CDCP works with Ontario dental programs: fact sheet (Canada.ca, May 2026)",
            "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/providers/fact-sheet-on.html",
        ),
        "hso": (
            "Healthy Smiles Ontario (Ontario, updated November 30, 2026)",
            "https://www.ontario.ca/page/get-dental-care",
        ),
        "osdcp": (
            "Ontario Seniors Dental Care Program (Ontario)",
            "https://www.ontario.ca/page/dental-care-low-income-seniors",
        ),
        "osdcp_flyer": (
            "Ontario Seniors Dental Care Program flyer (Ontario, July 29, 2026)",
            "https://www.ontario.ca/files/2026-07/moh-seniors-dental-en-2026-07-29.pdf",
        ),
        "tph_dental": (
            "Dental and oral health services (City of Toronto, modified November 16, 2026)",
            "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/",
        ),
        "to_lowcost": (
            "Low cost dental facilities (City of Toronto; list marked last updated January 2024)",
            "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/low-cost-dental-facilities/",
        ),
        "uoft_dent": (
            "Patient clinics, Faculty of Dentistry, University of Toronto",
            "https://patients.dentistry.utoronto.ca/patient-info",
        ),
        "gbc_wave": ("WAVE Dental Clinic (George Brown Polytechnic)", "https://www.georgebrown.ca/WAVE"),
        "ftg": ("Filling the Gap Dental Outreach", "https://www.fillingthegap.ca/"),
        "odb": (
            "Get coverage for prescription drugs: Ontario Drug Benefit (Ontario)",
            "https://www.ontario.ca/page/get-coverage-prescription-drugs",
        ),
        "scp": (
            "Seniors Co-Payment Program (Ontario, updated July 2, 2026)",
            "https://www.ontario.ca/page/seniors-ontario-drug-benefit-deductible-and-prescription-co-payment",
        ),
        "ohipplus": (
            "Learn about OHIP+ (Ontario, updated February 11, 2026)",
            "https://www.ontario.ca/page/learn-about-ohip-plus",
        ),
        "eap": (
            "Applying to the Exceptional Access Program (Ontario, updated October 20, 2025)",
            "https://www.ontario.ca/page/applying-exceptional-access-program",
        ),
        "ohip_cov": (
            "What OHIP covers (Ontario, updated November 9, 2026)",
            "https://www.ontario.ca/page/what-ohip-covers",
        ),
        "ohip_apply": (
            "Apply for OHIP and get a health card (Ontario, updated November 9, 2026)",
            "https://www.ontario.ca/page/apply-ohip-and-get-health-card",
        ),
        "to_amb": (
            "Ambulance fees (City of Toronto)",
            "https://www.toronto.ca/community-people/public-safety-alerts/understanding-emergency-services/bills-related-to-ambulance-transport/",
        ),
        "reg552": (
            "Ontario Regulation 552 under the Health Insurance Act, section 15 (ambulance co-payment exemptions)",
            "https://www.ontario.ca/laws/regulation/900552",
        ),
        "physio": (
            "Get physiotherapy (Ontario, updated November 9, 2026)",
            "https://www.ontario.ca/page/get-physiotherapy",
        ),
        "physio_clin": (
            "Physiotherapy clinics, government-funded (Ontario, updated February 3, 2026)",
            "https://www.ontario.ca/page/physiotherapy-clinics-government-funded",
        ),
        "physio_list": (
            "Publicly-funded physiotherapy clinic locations (Ontario)",
            "https://www.ontario.ca/page/publicly-funded-physiotherapy-clinic-locations",
        ),
        "homecare": (
            "Home and community care (Ontario, updated May 5, 2026)",
            "https://www.ontario.ca/page/home-community-care",
        ),
        "ohah": ("Ontario Health atHome", "https://ontariohealthathome.ca/"),
        "mh_on": (
            "Find mental health and addiction services: Ontario Structured Psychotherapy Program (Ontario, updated November 9, 2026)",
            "https://www.ontario.ca/page/mental-health-services",
        ),
    }
)

TYPES[2]["sub"] = "Disability supports, health care, dental care and prescription drugs."

URGENT_DENTAL = (
    "Urgent or life-threatening?",
    "Life-threatening (for example, trouble breathing, or you think someone could die): call 911 or go to the nearest emergency department. "
    "Urgent dental problems, like tooth pain, infection or a broken tooth: contact a dental clinic the same day. "
    "In Toronto, Toronto Public Health dental clinics treat dental pain and infection: call 416-338-7600.",
)

BENEFITS += [
    b(
        "cdcp",
        name="Canadian Dental Care Plan",
        short="Canadian Dental Care Plan (CDCP)",
        level="federal",
        type="C",
        sit=["dental", "lowpay", "children", "senior"],
        guide="dental",
        guides=["dental"],
        callouts=[URGENT_DENTAL],
        lead="Federal dental coverage for people who don't have dental insurance and have family income under $90,000. You must apply and be approved. The plan pays its own set fees, so a visit isn't always free.",
        max="The plan pays 100%, 60% or 40% of its own set fees, depending on income. Your dentist may still charge you extra",
        period="2026-27 benefit year; renew every year",
        apply="Online, through My Service Canada Account, or 1-833-537-4342",
        verified="2026-11-30",
        link=(
            "Canadian Dental Care Plan (canada.ca)",
            "https://www.canada.ca/en/services/benefits/dental/dental-care-plan.html",
        ),
        q=qa(
            (
                "Federal coverage for dental care for Canadian residents who don't have dental insurance. For covered services, the plan pays your dental provider directly, up to the plan's own set fees.",
                "c",
                ["cdcp", "cdcp_cov"],
            ),
            (
                "You may qualify if you don't have access to dental insurance (through a job, a pension, a student plan, a plan you bought, or a health spending account, even if you don't use it), your adjusted family net income is under $90,000, you and your spouse or partner filed taxes last year, and you're a Canadian resident for tax purposes. Getting dental care through a government social program, like Healthy Smiles Ontario or ODSP, doesn't rule you out. Meeting these rules doesn't enrol you: you must apply and be approved.",
                "c",
                ["cdcp_q"],
            ),
            (
                "Adjusted family net income under $90,000, from the previous year's tax returns. No asset limit is mentioned.",
                "c",
                ["cdcp_q"],
            ),
            (
                "You must be a Canadian resident for tax purposes. The official pages don't list an age limit.",
                "n",
                ["cdcp_q"],
            ),
            (
                "The plan pays its own set fee for each covered service: 100% if your adjusted family net income is under $70,000; 60% if it's $70,000 to $79,999 (you pay 40%); 40% if it's $80,000 to $89,999 (you pay 60%). 100% means 100% of the plan's fee, not necessarily your whole bill: your dentist can charge more if their fee is higher than the plan's, or for services the plan doesn't cover. Ask about costs before treatment. Covered: exams, x-rays, cleaning, fillings, root canals, gum treatment, some crowns, standard dentures, extractions and oral surgery. Some services need approval first. Braces aren't covered.",
                "c",
                ["cdcp_cov"],
            ),
            (
                "Yearly. You renew every year; in 2026, renewal ran April 15 to June 1. If you don't renew, you could have a gap in coverage.",
                "c",
                ["cdcp_renew", "cdcp_q"],
            ),
            ("The official pages don't say.", "n", []),
            (
                "With Healthy Smiles Ontario, ODSP or Ontario Works dental benefits: the CDCP pays first, then the Ontario program may pay some or all of what's left. With the Ontario Seniors Dental Care Program: the two aren't coordinated, so you choose one program for each service. You can't have private dental insurance.",
                "c",
                ["cdcp_on", "cdcp_q"],
            ),
            (
                "Your SIN, date of birth, full name, mailing and home addresses, any government dental coverage you have, and your spouse's or partner's details. Your spouse or partner applies separately.",
                "c",
                ["cdcp_apply"],
            ),
            (
                "Apply online, through My Service Canada Account, or by phone at 1-833-537-4342 (TTY 1-833-677-6262). It's free to apply or renew; Service Canada warns about scams asking for payment.",
                "c",
                ["cdcp_apply"],
            ),
        ),
        works=[
            (
                "healthy-smiles",
                "Children 17 and under in low-income families may also get Healthy Smiles Ontario; the CDCP pays first.",
                "family net income at or below Healthy Smiles' limit, and an application",
            ),
            (
                "osdcp",
                "65 or older with low income? Compare the Ontario Seniors Dental Care Program; you use one or the other for each service.",
                "income at or below the seniors' program limit",
            ),
            (
                "toronto-dental",
                "Not sure which program fits? Toronto Public Health can check for you.",
                "a call to 416-338-7600",
            ),
        ],
    ),
    b(
        "healthy-smiles",
        name="Healthy Smiles Ontario",
        short="Healthy Smiles Ontario (HSO)",
        level="provincial",
        type="C",
        sit=["dental", "children", "lowpay"],
        callouts=[URGENT_DENTAL],
        lead="Free dental care for children and youth 17 and under from low-income families: check-ups, cleaning, fillings and emergency care.",
        max="Covered services are free",
        period="Income limits as of July 1, 2026; benefit year August 1 to July 31",
        apply="Online or by mail. Children on Ontario Works, ODSP, ACSD or Temporary Care Assistance are enrolled automatically",
        verified="2026-11-30",
        link=("Healthy Smiles Ontario (ontario.ca)", "https://www.ontario.ca/page/get-dental-care"),
        q=qa(
            (
                "A government-funded program that gives free preventive, routine and emergency dental care to children and youth 17 and under from low-income households: check-ups, cleaning, fillings, x-rays, scaling, extractions, and urgent care such as treatment for a toothache. Cosmetic work, whitening and braces aren't covered.",
                "c",
                ["hso"],
            ),
            (
                "Children are enrolled automatically if they get Temporary Care Assistance or Assistance for Children with Severe Disabilities, or their family gets Ontario Works or ODSP (Ontario Works families in First Nations communities apply by mail). Other families can apply if the child is 17 or under, lives in Ontario, and the family's net income is at or below the limit. Applying isn't the same as being enrolled: you get a Healthy Smiles card once enrolment is confirmed.",
                "c",
                ["hso"],
            ),
            (
                "Family net income, as of July 1, 2026: 1 child $29,065; 2 children $31,265; 3 children $33,465; 4 children $35,665; 5 children $37,865; 6 children $40,065; 7 children $42,265; 8 children $44,465; 9 children $46,665; 10 or more children $48,865, plus $2,200 for each additional child. No asset limit is mentioned.",
                "c",
                ["hso"],
            ),
            ("17 or under and living in Ontario. Coverage ends on the 18th birthday.", "c", ["hso"]),
            ("Covered services are free. Show the Healthy Smiles card at each visit.", "c", ["hso"]),
            (
                "Coverage lasts for the benefit year (August 1 to July 31) or until the 18th birthday. Emergency and essential care lasts 6 months; then you reapply. Each child can use emergency and essential care up to 3 times in their life.",
                "c",
                ["hso"],
            ),
            ("The official page doesn't say.", "n", []),
            (
                "A child with private dental insurance may still qualify; the dentist may ask for your insurance details. With the CDCP, the CDCP pays first and Healthy Smiles pays second.",
                "c",
                ["hso", "cdcp_on"],
            ),
            (
                "To apply online: the child's date of birth, an Ontario address, your SIN or Temporary Taxation Number, and a tax return filed last year. No SIN or no tax return? Apply by mail each year with the guarantor form, signed by a professional from Ontario's list (for example a doctor, nurse, teacher, social worker or pharmacist).",
                "c",
                ["hso"],
            ),
            (
                "Apply online (a spouse or partner must be there to sign, with a different email address) or by mail; paper forms are also at public health units and ServiceOntario. For emergency care, contact your dentist or the public health unit; in Toronto, call Toronto Public Health at 416-338-7600. Questions: ServiceOntario INFOline 1-844-296-6306 (TTY 1-800-387-5559). Healthy Smiles contacts families by phone or mail and never sends invoices.",
                "c",
                ["hso", "tph_dental"],
            ),
        ),
        notes=[
            "Emergency and essential care: a child with a dental need whose family would face financial hardship paying for treatment can be covered even if the family's income is above the limit. Ask a dentist or Toronto Public Health."
        ],
        noteSrc=["hso"],
        works=[
            (
                "cdcp",
                "Children can also be covered by the Canadian Dental Care Plan, which pays first.",
                "no private dental insurance, family income under $90,000, and a CDCP application",
            ),
            (
                "toronto-dental",
                "Toronto Public Health runs dental clinics that accept Healthy Smiles.",
                "an in-person assessment at a clinic",
            ),
        ],
    ),
    b(
        "osdcp",
        name="Ontario Seniors Dental Care Program",
        short="Ontario Seniors Dental Care Program (OSDCP)",
        level="provincial",
        type="C",
        sit=["dental", "senior", "lowpay"],
        guide="seniors-dental",
        guides=["seniors-dental"],
        callouts=[URGENT_DENTAL],
        lead="Free routine dental care for people 65 and older with low income and no other dental benefits, through public health units and participating community health centres.",
        max="Covered services are free",
        period="Income limits from August 1, 2026",
        apply="Online or by mail; each person applies separately",
        verified="2026-11-30",
        link=("Dental care for seniors (ontario.ca)", "https://www.ontario.ca/page/dental-care-low-income-seniors"),
        q=qa(
            (
                "Free routine dental care for low-income seniors, given at public health units and participating community health centres.",
                "c",
                ["osdcp", "osdcp_flyer"],
            ),
            (
                "65 or older, living in Ontario, with income at or below the limit, and no other dental benefits (no private insurance, and no Ontario Works, ODSP or Non-Insured Health Benefits dental coverage). The Canadian Dental Care Plan is the one exception. You must apply and be approved.",
                "c",
                ["osdcp_flyer"],
            ),
            (
                "Annual net income of $25,480 or less (single) or $42,290 or less combined (couple), from August 1, 2026.",
                "c",
                ["osdcp_flyer", "osdcp"],
            ),
            ("65 or older and an Ontario resident.", "c", ["osdcp_flyer"]),
            ("Covered services are free.", "c", ["osdcp_flyer"]),
            ("Coverage ends on July 31 each year; you'll get a letter about renewing.", "c", ["osdcp"]),
            ("The official pages don't say.", "n", []),
            (
                "Not coordinated with the CDCP: if you have both, you choose which one to use for each service, and with the CDCP your dentist may charge extra. Seniors found not eligible may still qualify for Toronto's own municipal dental programs: call 416-338-7600.",
                "c",
                ["osdcp_flyer", "cdcp_on", "tph_dental"],
            ),
            (
                "Your SIN, used to check your income from your tax return. No SIN or no tax return? Use the guarantor application form.",
                "c",
                ["osdcp"],
            ),
            (
                "Apply online at ontario.ca/SeniorsDental (then sign and mail the consent form) or by mail; forms are also at public health units. A couple sends two applications. Questions: 416-916-0204 or 1-833-207-4435 (TTY 1-800-855-0511).",
                "c",
                ["osdcp", "osdcp_flyer", "tph_dental"],
            ),
        ),
        works=[
            (
                "cdcp",
                "Don't qualify, or need a service the seniors' program doesn't cover? The CDCP may help; you use one program for each service.",
                "no private dental insurance, family income under $90,000, and a CDCP application",
            ),
            (
                "drug-costs",
                "Low-income seniors can also pay less for prescriptions through the Seniors Co-Payment Program.",
                "an application and income at or below the same limits",
            ),
        ],
    ),
    b(
        "toronto-dental",
        name="Free and low-cost dental care in Toronto",
        short="Free and low-cost dental care in Toronto",
        level="city",
        levelNote="City of Toronto (Toronto Public Health), with teaching and community clinics",
        type="C",
        sit=["dental", "nocoverage", "lowpay", "newcomer"],
        callouts=[URGENT_DENTAL],
        lead="Toronto Public Health runs free dental clinics for people who qualify for a government program, and can tell you which program fits. If you don't qualify, teaching and community clinics offer lower fees.",
        max="Free through a government dental program if you qualify; reduced fees at teaching and community clinics",
        period="City pages modified October and November 2026; clinic details checked November 30, 2026",
        apply="Call Toronto Public Health: 416-338-7600",
        verified="2026-11-30",
        link=(
            "Dental and oral health services (toronto.ca)",
            "https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/dental-and-oral-health-services/",
        ),
        sections=[
            (
                "Start here: Toronto Public Health",
                [
                    (
                        "Who to call",
                        "Toronto Public Health's dental line, 416-338-7600, explains your options, checks which government program you may qualify for, helps you enrol, and connects you to the right clinic. Staff speak many languages, and interpretation is available.",
                        "c",
                        ["tph_dental"],
                    ),
                    (
                        "What the clinics do",
                        "25 dental clinics and 2 wheelchair-accessible mobile clinics: exams and x-rays, fillings, cleaning, some root canals, extractions, emergency and urgent care for pain or cavities, and dentures (lab fees may apply, depending on your program).",
                        "c",
                        ["tph_dental"],
                    ),
                    (
                        "Who they serve",
                        "Toronto residents who don't have private dental insurance and can't pay for dental care. Exact rules depend on the program: the Ontario Seniors Dental Care Program, Healthy Smiles Ontario, Ontario Works, the Canadian Dental Care Plan, ODSP, Non-Insured Health Benefits (First Nations and Inuit) and the Interim Federal Health Program (refugee claimants). Seniors found not eligible for the seniors' program may still qualify for the City's own dental programs. Staff decide if you qualify; it isn't automatic.",
                        "c",
                        ["tph_dental"],
                    ),
                    (
                        "What to bring",
                        "Your Ontario health card, photo ID, proof of address, a list of your medications, and any card or letter from a dental program. You have to be assessed in person at a clinic.",
                        "c",
                        ["tph_dental"],
                    ),
                    (
                        "No health card or ID?",
                        "The City's page asks you to bring a health card and photo ID, but doesn't say whether you can be seen without them. Call 416-338-7600 and ask before you go.",
                        "n",
                        ["tph_dental"],
                    ),
                ],
            ),
            (
                "Urgent dental care",
                [
                    (
                        "Dental pain, infection or a broken tooth",
                        "Toronto Public Health clinics treat dental emergencies: pain relief, prescriptions, temporary or permanent fillings, draining an infection, extractions, or a referral. Call 416-338-7600 or a clinic near you.",
                        "c",
                        ["tph_dental"],
                    ),
                    (
                        "Children",
                        "Healthy Smiles Ontario has an emergency and essential care stream for children whose families would face hardship paying. Ask a dentist or Toronto Public Health.",
                        "c",
                        ["hso"],
                    ),
                    (
                        "University of Toronto emergency clinic",
                        "The Faculty of Dentistry has an emergency clinic for urgent pain or swelling, with reduced fees. See its patient page for how to book.",
                        "c",
                        ["uoft_dent"],
                    ),
                    (
                        "Life-threatening",
                        "If you think someone's life is in danger, for example trouble breathing, call 911 or go to the nearest emergency department.",
                        "g",
                        [],
                    ),
                ],
            ),
            (
                "Low-cost clinics if you don't qualify",
                [
                    (
                        "University of Toronto Faculty of Dentistry",
                        "Students treat patients under supervision, for reduced fees (less than most private clinics for most services). Accepting new patients and all insurance, including the CDCP. Main clinics at 124 Edward St. (the 101 Elm St. entrance is closed for renovations) and a satellite clinic at 777 Bay St.",
                        "c",
                        ["uoft_dent"],
                    ),
                    (
                        "Filling the Gap Dental Outreach (Rexdale and Scarborough)",
                        "Affordable urgent dental care for people with no public or private dental coverage and adjusted family net income under $70,000. People with CDCP coverage can't be seen. Email the clinic to be screened first; everyone must be approved before booking.",
                        "c",
                        ["ftg", "to_lowcost"],
                    ),
                    (
                        "George Brown Polytechnic WAVE Dental Clinic",
                        "Students offer low-cost cleanings, fillings, x-rays and denture services at 51 Dockside Dr. New patients register first, online, by email or by phone.",
                        "c",
                        ["gbc_wave"],
                    ),
                    (
                        "Other clinics on the City's list",
                        "Parkdale Queen West Community Health Centre, Regent Park Community Centre and the West End Oral Health Centre (for low-income adults) are on the City's low-cost list, which says it was last updated in January 2024. Between hasn't been able to confirm their current services or hours: check the City's list and call before you go.",
                        "u",
                        ["to_lowcost"],
                    ),
                ],
            ),
        ],
        works=[
            (
                "cdcp",
                "No dental insurance and family income under $90,000? Apply for the CDCP.",
                "a CDCP application and approval",
            ),
            (
                "healthy-smiles",
                "Children 17 and under: Healthy Smiles Ontario.",
                "family net income at or below the limit, or an Ontario Works, ODSP, ACSD or Temporary Care Assistance enrolment",
            ),
            (
                "osdcp",
                "65 or older: the Ontario Seniors Dental Care Program.",
                "income at or below the limit and no other dental benefits",
            ),
        ],
    ),
    b(
        "drug-costs",
        name="Prescription drug costs",
        short="Prescription drug costs: Ontario Drug Benefit, Seniors Co-Payment, OHIP+ and Exceptional Access",
        level="provincial",
        type="C",
        sit=["medical", "senior", "children", "student"],
        guide="prescriptions",
        guides=["prescriptions"],
        lead="Ontario pays for most prescriptions on its drug list for people 65 and older, people 24 and under without a private plan, people on Ontario Works or ODSP, and some others. Low-income seniors can pay less, and drugs that aren't on the list can sometimes be covered.",
        max="Free for most people 24 and under without a private plan. Low-income seniors: no deductible and up to $2 per prescription",
        period="Program year August 1, 2026 to July 31, 2027",
        apply="Show your health card at an Ontario pharmacy. The Seniors Co-Payment Program needs an application; the Exceptional Access Program is requested by your prescriber",
        verified="2026-11-30",
        link=(
            "Get coverage for prescription drugs (ontario.ca)",
            "https://www.ontario.ca/page/get-coverage-prescription-drugs",
        ),
        unconfirmed=[
            "The co-payment amount seniors pay per prescription for August 1, 2026 to July 31, 2027 hasn't been confirmed on an up-to-date official page, so Between doesn't show it. A co-payment may apply after the deductible; your pharmacist can tell you the current amount."
        ],
        sections=[
            (
                "Ontario Drug Benefit",
                [
                    (
                        "Who's covered",
                        "Ontario residents with a valid health card who are 65 or older, 24 or under without a private plan (OHIP+), on Ontario Works or ODSP, living in long-term care or a home for special care, getting professional home care services, or enrolled in the Trillium Drug Program. Prescriptions must be filled at an Ontario pharmacy.",
                        "c",
                        ["odb"],
                    ),
                    (
                        "Seniors: deductible",
                        "Seniors with income above the Seniors Co-Payment Program limits pay a $100 deductible each program year (August 1 to July 31). In your first year, the deductible is lower, depending on your birth month.",
                        "c",
                        ["odb", "scp"],
                    ),
                    (
                        "Seniors: co-payment",
                        "After the deductible, seniors pay a co-payment for each prescription. The amount for 2026-27 isn't confirmed, so Between doesn't show it. Ask your pharmacist.",
                        "u",
                        ["odb"],
                    ),
                    (
                        "Ontario Works, ODSP, home care and homes for special care",
                        "Up to $2 per prescription, with no deductible. Long-term care residents pay nothing. People 24 and under in these groups don't pay the $2.",
                        "c",
                        ["odb"],
                    ),
                    (
                        "What's covered",
                        "Most drugs on the Ontario Drug Benefit list, including some allergy shots, epinephrine auto-injectors, diabetes test strips and help to quit smoking. Generic versions are covered first. Prescriptions filled outside Ontario aren't covered. Use Ontario's online coverage checker to look up a drug.",
                        "c",
                        ["odb"],
                    ),
                    (
                        "How to use it",
                        "Show your health card at any Ontario pharmacy. At 65, coverage starts on the first day of the month after your birthday; a letter comes about 3 months before. Others are covered through the program they qualify for.",
                        "c",
                        ["odb"],
                    ),
                ],
            ),
            (
                "Seniors Co-Payment Program",
                [
                    (
                        "What it is",
                        "For low-income seniors: no $100 deductible, and up to $2 per prescription.",
                        "c",
                        ["scp"],
                    ),
                    (
                        "Who qualifies",
                        "65 or older with an Ontario health card, and annual net income of $25,480 or less (single, or your spouse lives in long-term care or you live apart) or $42,290 or less combined (couple), for August 1, 2026 to July 31, 2027. Limits are reviewed each year.",
                        "c",
                        ["scp"],
                    ),
                    (
                        "Is it automatic?",
                        "No. You have to apply. You can apply up to 3 months before you turn 65.",
                        "c",
                        ["scp"],
                    ),
                    (
                        "How to apply",
                        "Use the online form, or ask for a paper form by phone (416-503-4586, toll-free 1-888-405-0405) or email (seniors@ontariodrugbenefit.ca). A spouse must sign too, and both of you consent to the CRA confirming your income. If you don't file taxes, send other proof of income; bank statements aren't accepted.",
                        "c",
                        ["scp"],
                    ),
                    (
                        "Renewing",
                        "No need to reapply each year if the CRA confirmed your income. If you used other proof of income, send updated proof every year.",
                        "c",
                        ["scp"],
                    ),
                    (
                        "Getting money back",
                        "Apply by September 30 to be paid back for eligible drugs from the previous program year. Send official pharmacy receipts (not cash register or credit card receipts) by October 31.",
                        "c",
                        ["scp"],
                    ),
                ],
            ),
            (
                "OHIP+ (24 and under)",
                [
                    (
                        "What it is",
                        "Free prescriptions on the Ontario Drug Benefit list for anyone 24 or under who has OHIP and isn't covered by a private plan.",
                        "c",
                        ["ohipplus"],
                    ),
                    (
                        "How to use it",
                        "No sign-up: take the health card or health card number to any Ontario pharmacy. The pharmacist may ask about private coverage.",
                        "c",
                        ["ohipplus"],
                    ),
                    (
                        "When it ends",
                        "On your 25th birthday, or when you get a private plan. Young people on Ontario Works, ODSP, long-term care or home care stay covered even with a private plan. If you have a private plan but high costs, look at the Trillium Drug Program.",
                        "c",
                        ["ohipplus"],
                    ),
                ],
            ),
            (
                "Exceptional Access Program",
                [
                    (
                        "What it is",
                        "Case-by-case coverage for a drug that isn't on the Ontario Drug Benefit list.",
                        "c",
                        ["eap"],
                    ),
                    (
                        "Who can use it",
                        "Only people already covered by an Ontario Drug Benefit program (by age, income through Trillium, where they live, or social assistance), with an Ontario prescriber and an Ontario Drug Benefit pharmacy.",
                        "c",
                        ["eap"],
                    ),
                    (
                        "How to apply",
                        "Only your doctor or nurse practitioner can apply for you, online or by fax.",
                        "c",
                        ["eap"],
                    ),
                    (
                        "How long it takes",
                        "3 days to 6 weeks. If you fill the prescription before approval and the request is refused, you won't be paid back. If it's approved, the drug may be covered for up to 30 working days before the request was received.",
                        "c",
                        ["eap"],
                    ),
                    (
                        "Rare conditions",
                        "Drugs on neither list may be considered through the Compassionate Review Policy; your prescriber applies.",
                        "c",
                        ["eap"],
                    ),
                ],
            ),
        ],
        works=[
            (
                "trillium-drug",
                "Ages 25 to 64 with high drug costs, or a private plan that doesn't cover enough? See the Trillium Drug Program.",
                "an application; household drug costs high compared with income",
            ),
            (
                "medical-tax-credits",
                "Prescription costs you pay yourself may count toward the medical expense tax credit.",
                "receipts and a tax return",
            ),
        ],
    ),
    b(
        "ohip-coverage",
        name="What OHIP covers",
        short="What OHIP covers",
        level="provincial",
        type="C",
        sit=["medical", "nocoverage", "newcomer"],
        guide="ohip",
        guides=["ohip", "health-no-ohip"],
        brief=True,
        lead="OHIP pays for medically necessary doctor and hospital care. It doesn't pay for most dental care, prescriptions outside hospital, glasses, or care from most non-doctors outside hospital.",
        max="Medically necessary doctor and hospital care at no cost to you",
        period="Ontario page updated November 9, 2026",
        apply="Apply for OHIP in person at ServiceOntario; there's no waiting period",
        verified="2026-11-30",
        link=("What OHIP covers (ontario.ca)", "https://www.ontario.ca/page/what-ohip-covers"),
        q=qx(
            (
                "Doctors",
                "The full cost of medically necessary visits, in person or by video or phone, including walk-in clinics.",
                "c",
                ["ohip_cov"],
            ),
            (
                "Hospital",
                "Doctors, nurses, tests, meals and a standard room, and drugs while you're an in-patient. A private or semi-private room costs extra. Drugs after you go home aren't covered by OHIP.",
                "c",
                ["ohip_cov"],
            ),
            (
                "Lab tests",
                "Medically necessary tests in a hospital, or in a community lab with an order. Some tests, like PSA or vitamin D, are covered only in certain situations; otherwise you pay.",
                "c",
                ["ohip_cov"],
            ),
            (
                "Eye exams",
                "19 and under: 1 major exam every 12 months. 20 to 64: only with certain medical conditions, such as diabetes or glaucoma. 65 and older: 1 major exam every 18 months. Glasses aren't covered. See the eye exams and glasses page.",
                "c",
                ["ohip_cov"],
            ),
            (
                "Ambulance",
                "A $45 co-payment for a medically necessary ambulance trip within Ontario, if you have a valid Ontario health card. No co-payment for people on Ontario Works or ODSP, people getting professional home care services, residents of long-term care or homes for special care, and hospital-to-hospital transfers. An ambulance trip that isn't medically necessary isn't covered.",
                "c",
                ["to_amb", "reg552"],
            ),
            (
                "Podiatry (foot care)",
                "OHIP pays $7 to $16 of each visit to a registered podiatrist, up to $135 a year, plus $30 for x-rays. You pay the rest.",
                "c",
                ["ohip_cov"],
            ),
            (
                "Dental surgery in hospital",
                "Only some complex surgery, such as fracture repair or tumour removal. Dental care in a dentist's office isn't covered: see the dental programs.",
                "c",
                ["ohip_cov"],
            ),
            (
                "Not covered",
                "Prescriptions outside hospital, dental care at a dentist's office, glasses and contact lenses, cosmetic surgery, and most care outside hospital from providers who aren't doctors (for example private physiotherapy or counselling). Government-funded physiotherapy and help with prescriptions are available for some groups.",
                "c",
                ["ohip_cov"],
            ),
            (
                "Charged for a covered service?",
                "Clinics can't charge you for an OHIP-covered service, or for faster access to one. Report it to the Ministry of Health at 1-888-662-6613; if you paid for an insured service, the ministry makes sure the money is returned.",
                "c",
                ["ohip_cov"],
            ),
            (
                "No waiting period",
                "If you're eligible for OHIP, coverage starts once you're approved; there's no longer a waiting period. Apply in person at ServiceOntario.",
                "c",
                ["ohip_apply"],
            ),
            (
                "No OHIP yet?",
                "Health811 gives free nurse advice without a health card. In an emergency, go to a hospital, but without any health coverage you'll be billed. See Between's guide to getting care without OHIP.",
                "c",
                ["ohip_apply"],
            ),
        ),
        related=[
            ("Get an Ontario health card", "#/guide/ohip", "How to apply, and the documents you need."),
            ("Replace your health card", "#/guide/ohip-replace", "If your card is lost, stolen or expired."),
            ("Get health care without OHIP", "#/guide/health-no-ohip", "Care you can use now."),
            ("Health coverage for refugee claimants (IFHP)", "#/guide/ifhp", "Temporary federal coverage."),
        ],
        works=[
            (
                "drug-costs",
                "Prescriptions outside hospital aren't covered by OHIP. See who Ontario helps with drug costs.",
                "being in one of the eligible groups",
            ),
            (
                "physio",
                "Physiotherapy is free at government-funded clinics for some groups.",
                "being 65+, 19 or under, recently in hospital, or on Ontario Works or ODSP",
            ),
            ("eye-care", "Eye exams and glasses: what's covered by age and program.", ""),
        ],
    ),
    b(
        "eye-care",
        name="Eye exams and glasses",
        short="Eye exams and glasses",
        level="provincial",
        type="C",
        sit=["medical", "senior", "children"],
        brief=True,
        lead="OHIP pays for eye exams for children, seniors and people with certain medical conditions. OHIP doesn't pay for glasses, but Ontario Works, ODSP and the Assistive Devices Program help some people.",
        max="Free eye exams for people 19 and under and 65 and older (one major exam a year, or every 18 months at 65+)",
        period="Ontario page updated November 9, 2026",
        apply="Book with an optometrist and show your health card",
        verified="2026-11-30",
        link=("What OHIP covers: optometry (ontario.ca)", "https://www.ontario.ca/page/what-ohip-covers"),
        q=qx(
            (
                "19 and under",
                "OHIP covers 1 major eye exam every 12 months, plus any minor assessments needed.",
                "c",
                ["ohip_cov"],
            ),
            (
                "20 to 64",
                "OHIP covers eye exams only if you have an eligible medical condition, such as diabetes, glaucoma, cataracts or certain retinal diseases: 1 major exam every 12 months and 2 follow-ups.",
                "c",
                ["ohip_cov"],
            ),
            (
                "65 and older",
                "OHIP covers 1 major eye exam every 18 months and 2 follow-ups, even without a medical condition.",
                "c",
                ["ohip_cov"],
            ),
            ("Glasses and contact lenses", "Not covered by OHIP.", "c", ["ohip_cov"]),
            (
                "Ontario Works: eye exams",
                "Routine eye exams every 24 months if OHIP doesn't cover them.",
                "c",
                ["ow_health"],
            ),
            (
                "Ontario Works: glasses",
                "Glasses aren't listed on the Ontario Works health benefits page we checked. Ask your caseworker.",
                "n",
                ["ow_health"],
            ),
            (
                "ODSP",
                "Eye exams every 2 years and glasses every 3 years, if OHIP doesn't cover them.",
                "c",
                ["odsp_health"],
            ),
            (
                "Children with severe disabilities",
                "Families on Assistance for Children with Severe Disabilities can get help with vision care for the child.",
                "c",
                ["acsd"],
            ),
            (
                "Low vision",
                "The Assistive Devices Program helps pay for visual aids for people with long-term vision loss. Regular glasses aren't an ADP device.",
                "c",
                ["adp"],
            ),
            (
                "Other help with glasses",
                "Between didn't find a general government program that pays for glasses for adults outside the groups above. Other help, such as community programs, may exist; Between hasn't verified any yet.",
                "n",
                [],
            ),
        ),
        works=[
            ("ontario-works", "Ontario Works health benefits include eye exams.", "Ontario Works eligibility"),
            ("odsp", "ODSP health benefits include eye exams and glasses.", "ODSP eligibility"),
            (
                "adp",
                "The Assistive Devices Program helps pay for visual aids.",
                "long-term vision loss and an ADP-registered assessor",
            ),
        ],
    ),
    b(
        "physio",
        name="Government-funded physiotherapy",
        short="Government-funded physiotherapy",
        level="provincial",
        type="C",
        sit=["medical", "senior", "disability", "children"],
        brief=True,
        lead="Free physiotherapy at government-funded clinics for people 65 and older, 19 and under, people recently in hospital, and people on Ontario Works or ODSP.",
        max="No fee if you're eligible",
        period="Ontario pages updated February and November 2026",
        apply="Contact a government-funded clinic; it assesses you",
        verified="2026-11-30",
        link=("Get physiotherapy (ontario.ca)", "https://www.ontario.ca/page/get-physiotherapy"),
        q=qx(
            (
                "Who qualifies",
                "With a valid Ontario health card: people 65 or older; people 19 or under; people of any age after an overnight hospital stay or day surgery in the last 12 months, for that condition; long-term care residents 18 or older. People on Ontario Works or ODSP qualify at any age, without a health card. If none of these apply, the government won't pay for your physiotherapy.",
                "c",
                ["physio", "physio_clin"],
            ),
            (
                "Cost",
                "There's no fee if you're eligible. Some clinics also sell other services, like massage therapy, that you'd pay for.",
                "c",
                ["physio_clin"],
            ),
            ("How many visits", "Ontario's pages don't say how many visits are covered.", "n", ["physio_clin"]),
            (
                "Where to go",
                "Choose a clinic from Ontario's list of government-funded physiotherapy clinics and call to book. The clinic assesses whether you qualify. Bring your health card if you have one.",
                "c",
                ["physio_clin", "physio_list"],
            ),
            (
                "Physiotherapy at home",
                "65 or older and need physiotherapy at home (including a retirement home)? Contact Ontario Health atHome: 1-833-515-1234.",
                "c",
                ["physio"],
            ),
            (
                "In long-term care",
                "Ask the home's doctor or nurse practitioner; they refer you to a physiotherapist as part of your care plan.",
                "c",
                ["physio"],
            ),
            (
                "Exercise and falls prevention",
                "Free classes in the community: find them through Health811 or INFOline at 1-888-910-1999.",
                "c",
                ["physio"],
            ),
        ),
        works=[
            (
                "home-care",
                "Need care at home after an illness or surgery? Ontario Health atHome assesses home care needs.",
                "an assessment by a care coordinator",
            ),
            (
                "adp",
                "Need a walker or wheelchair? The Assistive Devices Program can help pay.",
                "an assessment by an ADP-registered professional",
            ),
        ],
    ),
    b(
        "home-care",
        name="Home and community care",
        short="Home care (Ontario Health atHome)",
        level="provincial",
        type="C",
        sit=["medical", "senior", "disability", "caregiver"],
        guide="ltc",
        guides=["ltc"],
        brief=True,
        svc="svc-ohah",
        lead="Ontario pays for care at home for people of any age who need it, after an assessment: nursing, therapy, personal support and some homemaking. Ontario Health atHome arranges it.",
        max="Home care from Ontario Health atHome is paid by the government. Community support services may have a fee",
        period="Ontario page updated May 5, 2026",
        apply="Call Ontario Health atHome: 1-833-515-1234",
        verified="2026-11-30",
        link=("Home and community care (ontario.ca)", "https://www.ontario.ca/page/home-community-care"),
        q=qx(
            (
                "What it is",
                "Care at home, at school or in the community for people who need support, including people with chronic conditions, people recovering after hospital, people needing palliative care, and people with disabilities who need long-term help to stay safe at home.",
                "c",
                ["homecare"],
            ),
            (
                "What you can get",
                "Nursing, physiotherapy, occupational therapy, speech therapy, social work, help with healthy eating, personal support (bathing, dressing, eating, toileting), and homemaking if you also get personal support or need constant supervision.",
                "c",
                ["homecare"],
            ),
            (
                "Who qualifies",
                "A care coordinator decides after assessing your needs, based on what's available in your area. Ontario's page doesn't mention an income test.",
                "c",
                ["homecare"],
            ),
            (
                "Cost",
                "If you qualify, the Ontario government pays for home care. Community support services, like meals, rides, adult day programs and respite, may have a fee or co-payment; amounts aren't listed.",
                "c",
                ["homecare"],
            ),
            (
                "How to start",
                "Call Ontario Health atHome at 1-833-515-1234. A care coordinator assesses your needs, may visit your home, and makes a care plan with you and anyone you choose, like a family member.",
                "c",
                ["homecare", "ohah"],
            ),
            (
                "Choosing your own provider",
                "Some people, such as children with complex medical needs or adults with an acquired brain injury, may get funding to hire their own provider (family-managed or self-directed care).",
                "c",
                ["homecare"],
            ),
            (
                "If you're refused",
                "Make a complaint to Ontario Health atHome. You can also appeal a decision about your eligibility, your care plan or the amount of care to the Health Services Appeal and Review Board: 416-327-8512 or 1-866-282-2179.",
                "c",
                ["homecare"],
            ),
        ),
        works=[
            (
                "enhanced-respite",
                "Caring at home for a medically fragile child? See Enhanced Respite.",
                "a request through your regional office",
            ),
            (
                "caregiver-credits",
                "Caring for a relative? You may be able to claim caregiver amounts on your tax return.",
                "a relative who depends on you because of an impairment",
            ),
            (
                "physio",
                "Physiotherapy at home for people 65 and older is arranged through Ontario Health atHome.",
                "an assessment",
            ),
        ],
    ),
]

# ---- Approved overlap plan (Nov 30, 2026)
for _id in ("ontario-works", "odsp"):
    _edit(_id, lambda x: x["sit"].append("dental"))
_edit(
    "ontario-works",
    lambda x: x["works"].append(
        (
            "cdcp",
            "Adult dental care on Ontario Works is discretionary. The CDCP may help; it pays first, and Ontario Works may pay some of what's left.",
            "a CDCP application and approval",
        )
    ),
)
_edit(
    "odsp",
    lambda x: x["works"].append(
        (
            "cdcp",
            "If you also have the CDCP, it pays first and ODSP may pay some or all of what's left.",
            "a CDCP application and approval",
        )
    ),
)
_edit(
    "trillium-drug",
    lambda x: x["works"].append(
        (
            "drug-costs",
            "Ontario Drug Benefit, Seniors Co-Payment, OHIP+ and the Exceptional Access Program.",
            "being in one of the eligible groups",
        )
    ),
)
_edit("adp", lambda x: x["works"].append(("eye-care", "Eye exams and glasses: what's covered by age and program.", "")))

SITUATIONS.insert(
    4,
    {
        "id": "dental",
        "icon": "tooth",
        "title": "I need dental care",
        "intro": "Each program has its own rules, and you have to apply and be approved. Not sure where to start? Toronto Public Health can check which program fits: 416-338-7600.",
        "links": [
            ("Get help paying for dental care (CDCP)", "#/guide/dental", "Step-by-step guide to applying."),
            ("Free dental care for seniors", "#/guide/seniors-dental", "Step-by-step guide to applying."),
        ],
    },
)
SITUATIONS.insert(
    5,
    {
        "id": "nocoverage",
        "icon": "id",
        "title": "I don't have health coverage",
        "intro": "You can still get care. In a life-threatening emergency, call 911 or go to a hospital; without health coverage you may be billed later. Health811 (call 811) gives free nurse advice without a health card.",
        "links": [
            (
                "Get health care without OHIP",
                "#/guide/health-no-ohip",
                "Clinics that see people without OHIP, and what to do next.",
            ),
            (
                "I need health care but don't have OHIP",
                "#/navigator/no-ohip",
                "Answer a few questions to find care you can use now.",
            ),
            (
                "Health coverage for refugee claimants (IFHP)",
                "#/guide/ifhp",
                "Temporary federal coverage until you qualify for OHIP.",
            ),
            (
                "Get an Ontario health card",
                "#/guide/ohip",
                "There's no waiting period: apply as soon as you're eligible.",
            ),
            ("Replace your health card", "#/guide/ohip-replace", "If your card is lost, stolen or expired."),
            (
                "Inner City Health Associates",
                "#/service/svc-icha",
                "Doctors and nurses in Toronto shelters and drop-ins.",
            ),
            ("CLASP ID Clinic", "#/service/svc-clasp-id", "Help getting identification documents."),
        ],
    },
)
