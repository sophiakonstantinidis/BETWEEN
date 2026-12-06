"""Benefits & Grants, Batch 3: Family & Caregiver. From the approved review
(Between - Benefits & Grants: Batch 3 review, decisions of Nov 30, 2026).
Loaded by tools/benefits_data.py after benefits_batch2.py (uses S, b, qa, qx, BENEFITS, SITUATIONS).
Labels: c confirmed, g good to know, n not stated, m partly confirmed, u unclear/unconfirmed.
Tax credits are described as amounts claimed on a tax return, never as cash payments.
"""

S.update(
    {
        "ei_mp": (
            "EI maternity and parental benefits (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html",
        ),
        "ei_mp_el": (
            "EI maternity and parental benefits: eligibility (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/eligibility.html",
        ),
        "ei_mp_apply": (
            "EI maternity and parental benefits: apply (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/apply.html",
        ),
        "ei_cg": (
            "EI caregiving benefits (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/caregiving.html",
        ),
        "ei_cg_el": (
            "EI caregiving benefits: eligibility (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/caregiving/eligibility.html",
        ),
        "ei_cg_amt": (
            "EI caregiving benefits: how much you could get (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/caregiving/benefits-amounts.html",
        ),
        "ei_cg_apply": (
            "EI caregiving benefits: apply (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/caregiving/apply.html",
        ),
        "ccc": (
            "Canada caregiver credit (CRA)",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html",
        ),
        "cra_index": (
            "Adjustment of personal income tax and benefit amounts, 2025 and 2026 (CRA)",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html",
        ),
        "cra_on25": (
            "Ontario tax information for 2025 (CRA)",
            "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html",
        ),
        "cwelcc": (
            "Canada-Ontario early learning and child care agreement (Ontario)",
            "https://www.ontario.ca/page/quality-child-care-more-families",
        ),
        "to_cwelcc": (
            "Canada-wide Early Learning and Child Care (City of Toronto)",
            "https://www.toronto.ca/community-people/community-partners/early-learning-child-care-partners/canada-wide-early-learning-child-care-agreement-cwelcc",
        ),
        "care_on": ("Ontario Child Care Tax Credit (Ontario)", "https://www.ontario.ca/childcarecredit"),
        "care_form": (
            "Schedule ON479-A, 2025: Ontario CARE Tax Credit (CRA form 5006-TCA, PDF)",
            "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/5006-tca/5006-tca-25e.pdf",
        ),
        "to_subsidy": (
            "Child Care Fee Subsidy (City of Toronto)",
            "https://www.toronto.ca/community-people/employment-social-support/child-family-support/child-care-support/paying-your-fees-to-the-child-care-program",
        ),
        "oap": ("Ontario Autism Program (Ontario)", "https://www.ontario.ca/page/ontario-autism-program"),
        "oap_core": (
            "Ontario Autism Program: core clinical services (Ontario)",
            "https://www.ontario.ca/page/ontario-autism-program-core-clinical-services",
        ),
        "oap_interim": (
            "Ontario Autism Program: interim one-time funding (Ontario)",
            "https://www.ontario.ca/page/ontario-autism-program-interim-one-time-funding",
        ),
        "oap_eys": (
            "Ontario Autism Program: entry to school program (Ontario)",
            "https://www.ontario.ca/page/ontario-autism-program-entry-school-program",
        ),
        "oap_cmey": (
            "2026-27 service objectives: caregiver-mediated early years programs (Ontario)",
            "https://www.ontario.ca/document/2026-2027-mccss-service-objectives-children-community-supports/67",
        ),
        "oap_contact": (
            "Contact information for autism services (Ontario)",
            "https://www.ontario.ca/page/contact-information-autism-services",
        ),
        "accessoap": (
            "AccessOAP contact page (the program's independent intake organization)",
            "https://www.accessoap.ca/contact-us/",
        ),
        "respite": (
            "Family support and respite for children and youth with special needs (Ontario)",
            "https://www.ontario.ca/page/family-support-and-respite-children-and-youth-special-needs",
        ),
        "respite_2627": (
            "2026-27 service objectives: Enhanced Respite (Ontario)",
            "https://www.ontario.ca/document/2026-2027-mccss-service-objectives-children-community-supports/80",
        ),
        "ssah_g": (
            "Special Services at Home program guidelines (Ontario)",
            "https://www.ontario.ca/document/special-services-home-program-guidelines",
        ),
        "ow_d310": (
            "Ontario Works directive 3.10: temporary care assistance (April 2026)",
            "https://ontario.ca/document/ontario-works-policy-directives/310-temporary-care-assistance",
        ),
        "to_ow_child": (
            "Ontario Works child-related benefits (City of Toronto)",
            "https://www.toronto.ca/community-people/employment-social-support/child-family-support/ontario-works-child-related-benefits/",
        ),
        "welcome": (
            "Welcome Policy recreation fee subsidy (City of Toronto)",
            "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/",
        ),
    }
)

BENEFITS += [
    b(
        "ei-maternity-parental",
        name="EI maternity and parental benefits",
        short="EI maternity and parental benefits",
        level="federal",
        type="D",
        sit=["pregnant", "children"],
        guide="ei",
        guides=["ei", "newborn"],
        lead="Employment Insurance pays part of your earnings while you're off work to give birth, or to care for a new baby or a newly adopted child.",
        max="55% of earnings, up to $729 a week (extended parental: 33%, up to $437 a week)",
        period="2026 weekly maximum",
        apply="Online with Service Canada, as soon as you stop working",
        verified="2026-11-30",
        link=(
            "EI maternity and parental benefits (canada.ca)",
            "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html",
        ),
        q=qa(
            (
                "EI maternity benefits are for people away from work because they're pregnant or recently gave birth. EI parental benefits are for parents caring for a newborn or newly adopted child.",
                "c",
                ["ei_mp"],
            ),
            (
                "You need 600 insured hours of work in the 52 weeks before your claim starts (or since your last claim, if that's shorter), and your regular weekly earnings must drop by more than 40% for at least one week. Maternity benefits are available whatever your gender identity. People who aren't citizens may qualify with a valid SIN.",
                "c",
                ["ei_mp_el"],
            ),
            ("No income or asset test; it's based on your insured work.", "c", ["ei_mp_el"]),
            (
                "No age rule is stated. People living in Quebec use the Quebec Parental Insurance Plan instead.",
                "c",
                ["ei_mp"],
            ),
            (
                "Maternity and standard parental: 55% of your earnings, up to $729 a week in 2026. Extended parental: 33% of your earnings, up to $437 a week.",
                "c",
                ["ei_mp", "ei_cg_amt"],
            ),
            (
                "Weekly. Maternity: up to 15 weeks, only for the person who gave birth. Standard parental: up to 40 weeks shared between parents (no more than 35 for one parent), used within 52 weeks of the birth or placement. Extended parental: up to 69 weeks shared (no more than 61 for one parent), within 78 weeks. You choose standard or extended once and can't switch after payments start.",
                "c",
                ["ei_mp"],
            ),
            (
                "Apply as soon as you stop working: if you apply more than 4 weeks after your last day of work, you may lose benefits. Rules for backdating a late claim aren't on these pages.",
                "n",
                ["ei_mp_apply"],
            ),
            (
                "Pregnancy complications may qualify you for EI sickness benefits or earlier maternity benefits, and a recent EI claim may reduce your weeks. How EI maternity or parental benefits affect Ontario Works or the Canada Child Benefit isn't stated on these pages.",
                "n",
                ["ei_mp_el"],
            ),
            (
                "Your SIN (and the other parent's, if sharing); employers and dates for the past 52 weeks; banking details for direct deposit; the child's expected or actual birth date, or the adoption placement date and agency. Records of Employment: electronic ones go to Service Canada; ask for copies of paper ones.",
                "c",
                ["ei_mp_apply"],
            ),
            (
                "Apply online (about an hour); don't wait for your documents. Maternity benefits can start up to 12 weeks before your due date. A benefit statement with an access code comes by mail; check your claim in My Service Canada Account.",
                "c",
                ["ei_mp_apply"],
            ),
        ),
        notes=[
            "Job-protected leave from your employer is a separate right under Ontario's employment standards, not part of EI."
        ],
        works=[
            (
                "ccb-ocb",
                "Register the birth and sign up for the Canada Child Benefit at the same time.",
                "the birth registered and a tax return filed every year",
            ),
            (
                "child-care-costs",
                "Planning child care? See reduced fees and the Ontario Child Care Tax Credit.",
                "a licensed program or eligible child care costs",
            ),
        ],
    ),
    b(
        "ei-caregiving",
        name="EI caregiving benefits",
        short="EI caregiving benefits",
        level="federal",
        type="D",
        sit=["caregiver", "disability"],
        guide="ei",
        guides=["ei"],
        lead="Employment Insurance pays part of your earnings while you're off work to care for a critically ill or injured family member, or someone at the end of life.",
        max="55% of earnings, up to $729 a week; up to 35, 15 or 26 weeks depending on the benefit",
        period="2026 weekly maximum",
        apply="Online with Service Canada, with a medical certificate",
        verified="2026-11-30",
        link=("EI caregiving benefits (canada.ca)", "https://www.canada.ca/en/services/benefits/ei/caregiving.html"),
        q=qa(
            (
                "Three benefits: the family caregiver benefit for children (up to 35 weeks, for a critically ill or injured child under 18); the family caregiver benefit for adults (up to 15 weeks, for a critically ill or injured person 18 or older); and compassionate care benefits (up to 26 weeks, for someone who needs end-of-life care).",
                "c",
                ["ei_cg"],
            ),
            (
                'Employees: 600 insured hours in the 52 weeks before your claim, and weekly earnings down by more than 40% for at least a week because of caregiving. A medical doctor or nurse practitioner must certify the person\'s condition, and you must be family or considered "like family".',
                "c",
                ["ei_cg", "ei_cg_el"],
            ),
            (
                "No income or asset test. Self-employed people need an EI agreement for at least 12 months and at least $9,254 in net self-employed earnings in 2025 (for benefits in 2026).",
                "c",
                ["ei_cg_el"],
            ),
            (
                "No age rule for the caregiver. The person you care for: under 18 for the children's benefit, 18 or older for the adults' benefit.",
                "c",
                ["ei_cg"],
            ),
            ("55% of your earnings, up to $729 a week in 2026.", "c", ["ei_cg_amt"]),
            (
                "Weekly. Caregivers can share the weeks, at the same time or one after another. Compassionate care can be paid in the 52 weeks after the person is certified as needing end-of-life care. A waiting period may apply.",
                "c",
                ["ei_cg", "ei_cg_apply"],
            ),
            (
                "Apply as soon as you stop working or your earnings drop, or you may lose benefits. Backdating rules aren't on these pages.",
                "n",
                ["ei_cg_apply"],
            ),
            (
                "You may switch to a different caregiving benefit if the person's health changes, if you meet its rules. How these benefits affect Ontario Works or ODSP isn't stated on these pages.",
                "n",
                ["ei_cg"],
            ),
            (
                "A medical certificate (INS5242B for family caregiver benefits, INS5216B for compassionate care), an Authorization to Release Medical Information (INS5257), and, if you're not related, a Family Member Attestation (INS5223) signed by the person you care for.",
                "c",
                ["ei_cg_apply", "ei_cg_el"],
            ),
            (
                "Apply online; saved applications are kept for 72 hours. Then upload documents in My Service Canada Account, mail them, or drop them off at Service Canada.",
                "c",
                ["ei_cg_apply"],
            ),
        ),
        works=[
            (
                "caregiver-credits",
                "You might also be able to claim caregiver amounts on your tax return.",
                "a relative who depends on you because of an impairment",
            ),
            (
                "passport",
                "Caring for an adult with a developmental disability? Passport includes caregiver respite.",
                "eligibility through Developmental Services Ontario",
            ),
        ],
    ),
    b(
        "caregiver-credits",
        name="Caregiver tax credits",
        short="Caregiver tax credits (Canada and Ontario)",
        level="federal",
        levelNote="Government of Canada and Government of Ontario, claimed through your tax return",
        type="A",
        sit=["caregiver", "disability"],
        lead="Amounts you claim on your tax return when someone depends on you because of a physical or mental impairment. They lower the income tax you owe; they aren't paid to you as cash.",
        max="Canada caregiver amount: $2,687 per child under 18, or up to $8,601 for an adult dependant (2025 tax year; $2,740 and $8,773 for 2026). These are amounts claimed on the return, not cash",
        period="2025 tax year (filed in 2026); 2026 amounts confirmed for next year's return",
        apply="Claim on your tax return (Schedule 5, and Form ON428 line 58185 for Ontario)",
        verified="2026-11-30",
        link=(
            "Canada caregiver credit (canada.ca)",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html",
        ),
        q=qa(
            (
                "Two non-refundable tax credits: the federal Canada caregiver amount and the Ontario caregiver amount. You claim them on your tax return; they lower the tax you owe, and they're not paid to you if you owe no tax.",
                "c",
                ["ccc", "cra_on25"],
            ),
            (
                "Canada: you support a spouse or partner with an infirmity, or a child, grandchild, parent, grandparent, sibling, aunt, uncle, niece or nephew (yours or your spouse's) who relies on you for basic necessities because of a mental or physical infirmity. Ontario: an eligible relative 18 or older who depended on you because of an impairment, if you meet the rules for line 30400 or 30450.",
                "c",
                ["ccc", "cra_on25"],
            ),
            (
                "No limit on your own income. The amount goes down as the dependant's net income rises: the Canada amount starts to go down above $20,197 (2025) or $20,601 (2026). For the Ontario amount, the dependant's net income must be less than $26,562 (2025).",
                "c",
                ["cra_index", "cra_on25"],
            ),
            (
                "Dependants must have lived in Canada at some time in the year. The Ontario amount is for Ontario residents at the end of the year.",
                "c",
                ["ccc", "cra_on25"],
            ),
            (
                "Canada caregiver amount for 2025: $2,687 for an infirm child under 18 (or added to the spouse or eligible dependant amount), and up to $8,601 for an infirm dependant 18 or older. For 2026: $2,740 and $8,773. These are amounts claimed on your return, not cash. The Ontario caregiver amount isn't stated on the pages we checked.",
                "c",
                ["ccc", "cra_index"],
            ),
            ("Yearly, on each tax return.", "c", ["ccc"]),
            (
                "You can ask the CRA to change an earlier return to claim a missed amount; the pages above don't set a separate time limit.",
                "n",
                [],
            ),
            (
                "Disability Tax Credit approval for the person can stand in for the medical statement the CRA may ask for. Claiming a caregiver amount doesn't depend on getting EI caregiving benefits.",
                "c",
                ["ccc"],
            ),
            (
                "Nothing is sent with the return, but the CRA may ask for a signed statement from a medical practitioner showing when the infirmity began and how long it's expected to last. Not needed if the CRA already has an approved Form T2201 for that period.",
                "c",
                ["ccc"],
            ),
            (
                "Claim on your tax return: Schedule 5 for most federal lines (30300, 30400, 30425, 30450), line 30500 for a child under 18, and Form ON428 line 58185 for the Ontario caregiver amount.",
                "c",
                ["ccc", "cra_on25"],
            ),
        ),
        notes=[
            "Ontario caregiver amount: Between will add the dollar amount once it's confirmed on an official page. The 2025 income limit ($26,562) is confirmed by the CRA."
        ],
        works=[
            (
                "dtc",
                "If the person you care for has a severe, long-lasting impairment, look at the Disability Tax Credit too.",
                "Form T2201 completed by a medical practitioner",
            ),
            (
                "ei-caregiving",
                "Taking time off work to care for someone? See EI caregiving benefits.",
                "600 insured hours and a medical certificate",
            ),
        ],
    ),
    b(
        "child-care-costs",
        name="Child care costs",
        short="Child care costs: reduced fees and the Ontario Child Care Tax Credit",
        level="provincial",
        levelNote="Government of Ontario (with the Government of Canada), and the City of Toronto for the fee subsidy",
        type="D",
        sit=["children", "pregnant", "lowpay"],
        guide="childcare-subsidy",
        guides=["childcare-subsidy", "childcare-waitlist", "earlyon"],
        lead="Three kinds of help with child care: fees capped at $22 a day for children under 6 in enrolled programs, Toronto's fee subsidy for families who qualify, and Ontario's Child Care Tax Credit when you file your taxes.",
        max="Fees no more than $22 a day (under 6, enrolled programs). Tax credit: 75% to 1% of your claimed child care expenses, for family income up to $150,000",
        period="Fee cap since January 1, 2025; tax credit rates from the 2025 Schedule ON479-A",
        apply="Fee cap: automatic. Fee subsidy: online or 416-338-8888. Tax credit: Schedule ON479-A with your tax return",
        verified="2026-11-30",
        link=("Ontario Child Care Tax Credit (ontario.ca)", "https://www.ontario.ca/childcarecredit"),
        sections=[
            (
                "Reduced fees (Canada-wide child care)",
                [
                    (
                        "What is it?",
                        "Lower fees for children under 6 in licensed child care programs enrolled in the Canada-wide Early Learning and Child Care system. Ontario is working toward an average of $10 a day.",
                        "c",
                        ["cwelcc"],
                    ),
                    (
                        "How much?",
                        "Fees have been capped at $22 a day since January 1, 2025, in enrolled programs; programs that already charged less kept their lower fee.",
                        "c",
                        ["cwelcc", "to_cwelcc"],
                    ),
                    (
                        "Who qualifies?",
                        "Children under 6 in an enrolled licensed program. No income test. Programs must tell parents in their handbook whether they're enrolled.",
                        "c",
                        ["cwelcc"],
                    ),
                    (
                        "How to apply",
                        "No application: you don't need to apply to get the reduced fee. If your program isn't enrolled, fees aren't reduced.",
                        "c",
                        ["cwelcc"],
                    ),
                    (
                        "When will fees go lower?",
                        "Ontario hasn't published a date or amount for fees below $22 a day.",
                        "n",
                        [],
                    ),
                ],
            ),
            (
                "Toronto Child Care Fee Subsidy",
                [
                    (
                        "Who qualifies?",
                        "Families living in or moving to Toronto, with a child up to 12 who needs licensed care, where each parent is working, in school (or planning to be), or a parent or child has extra support needs, and each parent filed taxes for the latest year (newcomers this year and applicants under 18 are exceptions).",
                        "c",
                        ["to_subsidy"],
                    ),
                    (
                        "Income and fees",
                        "The City's page doesn't list income limits or fees; use the City's Fee Subsidy Calculator to estimate.",
                        "n",
                        ["to_subsidy"],
                    ),
                    (
                        "How to apply",
                        "Apply online or call 416-338-8888 (on Ontario Works, ask your caseworker). There's a waitlist, so apply early, even while pregnant. Step-by-step help is in Between's fee subsidy guide.",
                        "c",
                        ["to_subsidy"],
                    ),
                ],
            ),
            (
                "Ontario Child Care Tax Credit (CARE)",
                [
                    (
                        "What is it?",
                        "An Ontario tax credit worked out as a percentage of the federal child care expenses deduction you claim (line 21400). It's claimed on your tax return. If your Ontario credits are more than the tax you owe, the CRA says you may get a refund for the difference.",
                        "c",
                        ["care_on", "cra_on25"],
                    ),
                    (
                        "Who qualifies?",
                        "You can claim the federal child care expenses deduction, your family income is $150,000 or less, and you lived in Ontario at the end of the tax year.",
                        "c",
                        ["care_on", "cra_on25"],
                    ),
                    (
                        "How much?",
                        "Your claimed child care expenses multiplied by a rate based on family adjusted income: 75% up to $20,000, then lower in steps (for example 55% at $45,000 to $50,000, 51% at $55,000 to $60,000), down to 1% at $146,400 to $150,000, and 0% above $150,000 (2025 Schedule ON479-A).",
                        "c",
                        ["care_form"],
                    ),
                    (
                        "Most per child",
                        "Ontario's tax credit page lists $6,000 (under 7), $3,750 (7 to 16) and $8,250 (severe disability) as the most per child, but the page is undated and the 2025 tax form doesn't show these figures, so they aren't confirmed for the current tax year.",
                        "u",
                        ["care_on"],
                    ),
                    (
                        "What counts",
                        "Caregivers, child care centres and day nurseries, camps (including overnight camps), and the child care part of school fees. Not: medical care, clothing, transportation, tuition, recreation fees, or care by a parent or a sibling under 18.",
                        "c",
                        ["care_on"],
                    ),
                    (
                        "Combined with the fee subsidy",
                        "Whether a fee subsidy changes what you can claim isn't stated on these pages; you can only claim costs you paid.",
                        "n",
                        [],
                    ),
                    (
                        "How to claim",
                        "File your tax return with Schedule ON479-A and keep your receipts.",
                        "c",
                        ["care_on", "care_form"],
                    ),
                ],
            ),
        ],
        works=[
            (
                "welcome-policy",
                "For City recreation programs and after-school care, the Welcome Policy credit may help.",
                "family income below the City's limit",
            ),
            (
                "ontario-works",
                "On Ontario Works? Ask about the Child Care Start-Up Benefit.",
                "a job or training start that needs fees paid in advance",
            ),
        ],
    ),
    b(
        "autism-program",
        name="Ontario Autism Program",
        short="Ontario Autism Program (OAP)",
        level="provincial",
        type="C",
        sit=["children", "disability", "caregiver"],
        lead="Ontario's program for children and youth under 18 with an autism diagnosis. Register once, then your family can get services as they become available, including needs-based funding for core clinical services.",
        max="Core clinical services: funding set by a needs assessment (amounts not published). Interim one-time funding: $22,000 (under 6) or $5,500 (6 to 17) for children registered by March 31, 2021",
        period="Interim amounts based on age on April 1, 2026",
        apply="Register with AccessOAP: 1-833-425-2445 or accessoap.ca",
        verified="2026-11-30",
        link=("Ontario Autism Program (ontario.ca)", "https://www.ontario.ca/page/ontario-autism-program"),
        q=qa(
            (
                "Services and funding for autistic children and youth and their families: foundational family services (for everyone registered), caregiver-mediated early years programs (12 to 48 months), the entry to school program, urgent response services, and core clinical services.",
                "c",
                ["oap"],
            ),
            (
                "A child or youth under 18 who lives in Ontario and has a written autism diagnosis from a qualified professional. The letter must include the child's full name and birth date, the assessment date, a statement that the child meets the criteria for autism spectrum disorder, and the professional's name and credentials.",
                "c",
                ["oap"],
            ),
            ("No income or asset test is mentioned.", "n", ["oap"]),
            ("Under 18; services continue until 18. Ontario resident.", "c", ["oap"]),
            (
                "Core clinical services: an AccessOAP care coordinator works out your child's needs and funding; Ontario doesn't publish amounts. Interim one-time funding, only for children registered by March 31, 2021: $22,000 for a child under 6 or $5,500 for ages 6 to 17, based on age on April 1, 2026, with up to two payments.",
                "c",
                ["oap_core", "oap_interim"],
            ),
            (
                "Core clinical services: AccessOAP issues the funding, and expenses are reported before the next payment; the funding period isn't stated. Interim funding: spend it within a year (up to 18 months).",
                "n",
                ["oap_core", "oap_interim"],
            ),
            (
                "Not stated. Interim funding can't pay for anything bought before the funding starts.",
                "n",
                ["oap_interim"],
            ),
            (
                "Children are invited to core clinical services in the order they registered. Children in core clinical services can't use a caregiver-mediated early years program at the same time; the entry to school program can be combined with other OAP supports except core clinical services. Taking interim funding doesn't change your place for core clinical services. Whether OAP funding affects ACSD isn't stated.",
                "n",
                ["oap_core", "oap_cmey", "oap_eys", "oap_interim"],
            ),
            (
                "The diagnosis letter described above, plus documents AccessOAP asks for when you register.",
                "c",
                ["oap"],
            ),
            (
                "Create an AccessOAP account and register online. AccessOAP, the program's independent intake organization: 1-833-425-2445 or info@AccessOAP.ca. Questions about funding you already have go to the ministry (see Ontario's contact page).",
                "c",
                ["oap", "accessoap", "oap_contact"],
            ),
        ),
        notes=["Childhood budgets were for children registered before April 2021; new families can't get them."],
        works=[
            (
                "acsd",
                "You might also qualify for Assistance for Children with Severe Disabilities.",
                "household income of $77,640 or less",
            ),
            ("ssah", "Special Services at Home can help with respite and activities.", "a separate application"),
            (
                "child-disability",
                "If your child is approved for the Disability Tax Credit, the Child Disability Benefit is added to the Canada Child Benefit.",
                "Disability Tax Credit approval for the child",
            ),
        ],
    ),
    b(
        "enhanced-respite",
        name="Enhanced Respite for Medically Fragile and/or Technology Dependent Children",
        short="Enhanced Respite (medically fragile children)",
        level="provincial",
        type="C",
        sit=["children", "disability", "caregiver"],
        lead="A yearly grant to pay for respite care, for families caring at home for a child under 18 who needs care 24 hours a day because they're medically fragile or depend on medical technology.",
        max="Up to $4,130 a year per child (the latest amount Ontario has published)",
        period='Ontario lists $4,130 as "beginning in 2023-24"; its 2026-27 service objectives repeat the same figure',
        apply="Contact your Ministry of Children, Community and Social Services regional office",
        verified="2026-11-30",
        link=(
            "Family support and respite (ontario.ca)",
            "https://www.ontario.ca/page/family-support-and-respite-children-and-youth-special-needs",
        ),
        q=qa(
            (
                "A grant paid to families to buy respite care: you pay for respite, then claim it back.",
                "c",
                ["respite"],
            ),
            (
                "A child under 18 who lives at home, needs care and monitoring 24 hours a day, 365 days a year, and fits one of five groups: on a mechanical ventilator for part of each day; prolonged intravenous nutrition or drugs; prolonged device-based tracheotomy care, suctioning, oxygen or tube feeding; devices that replace vital body functions plus daily or near-daily nursing care; or medically fragile without a device.",
                "c",
                ["respite_2627"],
            ),
            ("No income or asset test is stated.", "n", ["respite"]),
            (
                "Under 18; Ontario resident and legally entitled to live in Canada (the same rules as Special Services at Home).",
                "c",
                ["ssah_g"],
            ),
            (
                'Up to $4,130 a year per child. This is the latest amount Ontario has published: its respite page gives it for 2023-24, and its 2026-27 service objectives document says families may get up to $4,130 "beginning in 2023-24". Neither page shows a newer amount.',
                "c",
                ["respite", "respite_2627"],
            ),
            (
                "Yearly, paid back against your claims. It covers the same respite services and supports as Special Services at Home.",
                "c",
                ["respite"],
            ),
            ("The official pages don't say.", "n", []),
            (
                "It shares Special Services at Home's expense rules. Whether one child can get both SSAH and Enhanced Respite isn't stated.",
                "n",
                ["respite", "ssah_g"],
            ),
            (
                "Proof of the child's age and Ontario residency (as for SSAH). Medical documents aren't listed.",
                "c",
                ["ssah_g"],
            ),
            (
                "Contact your ministry regional office; Ontario doesn't describe an online application. The regional office can also tell you about in-home and out-of-home respite from local agencies.",
                "c",
                ["respite", "mccss_reg"],
            ),
        ),
        works=[
            (
                "ssah",
                "Special Services at Home funds respite and activities for children with disabilities.",
                "a separate application",
            ),
            (
                "acsd",
                "You might also qualify for Assistance for Children with Severe Disabilities.",
                "household income of $77,640 or less",
            ),
            (
                "ei-caregiving",
                "Taking time off work to care for a critically ill child? See EI caregiving benefits.",
                "600 insured hours and a medical certificate",
            ),
        ],
    ),
    b(
        "temporary-care",
        name="Temporary Care Assistance",
        short="Temporary Care Assistance",
        level="provincial",
        levelNote="Ontario Works, delivered by the City of Toronto",
        type="D",
        sit=["caregiver", "children", "now"],
        lead="Monthly money from Ontario Works for an adult who is caring short-term for a child who isn't their own, when the child is in financial need. The caregiver's own income isn't counted.",
        max="$274 a month for the first child and $224 for each additional child",
        period="Ontario Works directive dated April 2026",
        apply="Apply for Ontario Works as a temporary caregiver: online or 1-888-999-1142",
        verified="2026-11-30",
        link=(
            "Ontario Works child-related benefits (toronto.ca)",
            "https://www.toronto.ca/community-people/employment-social-support/child-family-support/ontario-works-child-related-benefits/",
        ),
        q=qa(
            (
                "Ontario Works money paid to an adult on behalf of a child who is living with them for a short time and is expected to go back to their parents as soon as possible.",
                "c",
                ["ow_d310"],
            ),
            (
                "The child lives with you temporarily and is in financial need; the child isn't a dependant on someone's Ontario Works or ODSP; you have no legal obligation to support the child; and you aren't paid to care for the child under child welfare law.",
                "c",
                ["ow_d310", "to_ow_child"],
            ),
            (
                "Only the child's income and assets count: the child can have up to $500 in assets. The caregiver's income and assets aren't assessed.",
                "c",
                ["ow_d310"],
            ),
            ("A child under 18 living with you in Ontario.", "c", ["ow_d310"]),
            (
                "$274 a month for the first child and $224 for each additional child (more in parts of the far North).",
                "c",
                ["ow_d310", "to_ow_child"],
            ),
            (
                "Monthly, while the child is in your temporary care. The child also gets Ontario Works health benefits, including drug, dental and vision coverage.",
                "c",
                ["ow_d310"],
            ),
            ("The official pages don't say.", "n", []),
            (
                "Housing Stabilization Fund help is available to Ontario Works households, including Temporary Care Assistance. Who gets the Canada Child Benefit for the child isn't stated on these pages.",
                "n",
                ["hsf", "ow_d310"],
            ),
            (
                "The temporary care application and a Declaration of Support and Maintenance (Form 2212), plus other documents Ontario Works asks for. You sign the application; a child aged 16 or 17 signs too.",
                "c",
                ["ow_d310"],
            ),
            (
                "Apply for Ontario Works and say you're applying as an adult caring for a child who isn't yours: online or 1-888-999-1142.",
                "c",
                ["to_ow_child", "socass"],
            ),
        ),
        works=[
            (
                "hsf",
                "Facing a housing emergency? The Housing Stabilization Fund covers Temporary Care Assistance households.",
                "a request through your caseworker",
            ),
            (
                "welcome-policy",
                "For recreation programs and camps, look at the Welcome Policy credit.",
                "family income below the City's limit",
            ),
        ],
    ),
    b(
        "welcome-policy",
        name="Welcome Policy recreation fee subsidy",
        short="Welcome Policy (recreation fee subsidy)",
        level="city",
        type="D",
        sit=["children", "lowpay"],
        guide="school-costs",
        guides=["school-costs"],
        lead="A yearly credit from the City of Toronto for City recreation programs, camps and after-school care, for families with low income.",
        max="$683.04 per child or youth (up to age 24) and $314.60 per adult (25 and over), each year",
        period="Income limits updated October 2026; page updated November 26, 2026",
        apply="Apply online (recommended), by paper form, or by appointment",
        verified="2026-11-30",
        link=(
            "Welcome Policy (toronto.ca)",
            "https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/welcome-policy-application/",
        ),
        q=qa(
            (
                "A credit you can use for registered City of Toronto recreation programs, including swimming and sports lessons, camps, after-school care, memberships and passes.",
                "c",
                ["welcome"],
            ),
            (
                "The main applicant is 18 or older and lives in Toronto, and total after-tax family income is below the City's low income limit. Being on Ontario Works, ODSP or a child care fee subsidy doesn't qualify you automatically, but you can use your program ID number as proof of income.",
                "c",
                ["welcome"],
            ),
            (
                "After-tax family income below: $31,317 (1 person), $44,289 (2), $54,243 (3), $62,634 (4), $70,027 (5), $76,711 (6), $82,857 (7), $88,578 (8). Larger families: see the City's page. Updated October 2026.",
                "c",
                ["welcome"],
            ),
            ("Toronto residents; the main applicant must be 18 or older.", "c", ["welcome"]),
            (
                "$683.04 a year for each child or youth up to age 24, and $314.60 a year for each adult 25 and over. Credits can't be moved between family members.",
                "c",
                ["welcome"],
            ),
            (
                "Yearly: the credit lasts 12 months from approval and unused credit doesn't carry over. Reapply each year; renew within six weeks of the expiry date.",
                "c",
                ["welcome"],
            ),
            ("No: credit is added from the approval date.", "c", ["welcome"]),
            (
                "Can be used for City after-school recreation care. Being on Ontario Works, ODSP or the child care fee subsidy makes proof of income easier but doesn't qualify you automatically.",
                "c",
                ["welcome"],
            ),
            (
                "Proof of income for everyone 18 or older (Notice of Assessment, Service Canada account pages, recent pay stubs, or a support letter if you have no income documents). ID or proof of address only if your income documents don't match.",
                "c",
                ["welcome"],
            ),
            (
                "Online (you'll get a confirmation number and an outcome email within 5 business days), by paper form (up to 8 weeks), or in person by appointment. Phone applications (416-338-8888) are only for people on social assistance.",
                "c",
                ["welcome"],
            ),
        ),
        works=[
            (
                "child-care-costs",
                "For licensed child care, see reduced fees, the fee subsidy and the Ontario Child Care Tax Credit.",
                "a licensed program or eligible child care costs",
            )
        ],
    ),
]


# ---- Approved overlap plan and decisions (Nov 30, 2026)
def _ow3(x):
    x["family"] = {
        "items": [
            (
                "Newborn Child Allowance",
                "Up to $260 for a crib and up to $100 for other items, from 4 months before the due date to 1 year after birth or adoption.",
            ),
            (
                "Pregnancy and breast/chest-feeding nutritional allowance",
                "$40 a month ($50 if lactose intolerant), from pregnancy until the child is 12 months old.",
            ),
            (
                "Child Care Start-Up Benefit",
                "One month of child care fees paid in advance when needed to start work or training: up to $600 per child for informal care, no maximum for licensed care; once every 12 months.",
            ),
            (
                "Transition Child Benefit",
                "Up to $230 a month per child, automatically, for families not yet getting the full Ontario Child Benefit; it may be recovered later.",
            ),
            (
                "Learning, Earning and Parenting (LEAP)",
                "$233 a month per parent plus $500 on completion, for parents 16 to 17 (automatic) or 18 to 25 without high school (opt in). Not the same as LEAP for energy bills.",
            ),
            (
                "Temporary Care Assistance",
                "For an adult caring short-term for a child who isn't theirs: see the Temporary Care Assistance page.",
            ),
        ],
        "src": ["to_ow_child"],
    }
    x["works"] += [
        (
            "temporary-care",
            "Caring for a child who isn't yours? See Temporary Care Assistance.",
            "the child's financial need",
        )
    ]
    x["sit"] = list(dict.fromkeys(x["sit"] + ["pregnant"]))


_edit("ontario-works", _ow3)
_edit(
    "eef-leap",
    lambda x: x.setdefault("notes", []).append(
        "Not the same as Ontario Works' Learning, Earning and Parenting (LEAP) program for young parents."
    ),
)
_edit(
    "ccb-ocb",
    lambda x: (
        x["sit"].append("pregnant"),
        x["works"].append(
            (
                "ei-maternity-parental",
                "Taking time off work for a new baby? See EI maternity and parental benefits.",
                "600 insured hours",
            )
        ),
    ),
)
for _id in ("passport", "ssah", "acsd"):
    _edit(_id, lambda x: x["sit"].append("caregiver"))
_edit(
    "ssah",
    lambda x: x["works"].append(
        (
            "enhanced-respite",
            "For a medically fragile child needing 24-hour care, look at Enhanced Respite.",
            "a request through your regional office",
        )
    ),
)

SITUATIONS.insert(1, {"id": "pregnant", "icon": "bottle", "title": "I'm pregnant or have a new baby"})
SITUATIONS.insert(5, {"id": "caregiver", "icon": "hand", "title": "I'm caring for a family member"})
