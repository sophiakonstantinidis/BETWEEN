"""Benefits & Grants, Batch 1: the reviewed content (Between – Benefits & Grants: Batch 1 review,
approved Nov 30, 2026). Run `python3 -I tools/benefits_data.py` to write it into src/content.js
between the BENEFITS markers. Every answer carries a label:
  c = confirmed by the official source linked beside it
  g = good to know (general guidance, not an eligibility rule)
  n = not stated by the official source
  m = partly confirmed: an official rule plus a detail from a partner agency or municipal office (named in the answer)
  u = unconfirmed (official sources disagree; being verified)
Never add an amount or rule here without an official source.
"""

import json, re, sys, pathlib

# ---- Official sources (opened or read during the Batch 1 research)
S = {
    "on_ow": ("Ontario Works (Ontario)", "https://www.ontario.ca/page/ontario-works"),
    "on_ow_elig": (
        "Eligibility for Ontario Works (Ontario)",
        "https://www.ontario.ca/page/eligibility-ontario-works-financial-assistance",
    ),
    "ow_dir42": (
        "Ontario Works directive 4.2: asset limits",
        "https://www.ontario.ca/document/ontario-works-policy-directives/42-asset-limits",
    ),
    "to_assets": (
        "Ontario Works assets policy (City of Toronto)",
        "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/assets/",
    ),
    "on_ow2": ("Ontario Works (ontario.ca/ontarioworks)", "https://www.ontario.ca/ontarioworks"),
    "to_rates": (
        "Ontario Works rates (City of Toronto)",
        "https://www.toronto.ca/community-people/employment-social-support/employment-support/employment-seekers-in-financial-need/ontario-works-rates",
    ),
    "to_ea": ("Emergency Assistance (City of Toronto)", "https://www.toronto.ca/services-payments/assistance/"),
    "simcoe": (
        "Ontario Works rates (Simcoe County, a municipal OW office)",
        "https://simcoe.ca/residents/ontario-works/rates/",
    ),
    "york": ("Ontario Works (York Region, a municipal OW office)", "https://www.york.ca/node/44096"),
    "to_apply": (
        "How to apply for Ontario Works (City of Toronto)",
        "https://www.toronto.ca/wp-content/uploads/2025/01/944f-How-to-Apply-for-Ontario-WorksENGLISHFINAL.pdf",
    ),
    "socass": ("Apply for social assistance (Ontario)", "https://www.ontario.ca/page/social-assistance"),
    "to_ow": (
        "Ontario Works in Toronto (City of Toronto)",
        "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works",
    ),
    "odsp": ("Ontario Disability Support Program (Ontario)", "https://www.ontario.ca/odsp"),
    "odsp_elig": (
        "ODSP eligibility (Ontario)",
        "https://www.ontario.ca/page/ontario-disability-support-program-eligibility-income-support",
    ),
    "odsp_d11": (
        "ODSP directive 1.1: applications",
        "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/11-applications",
    ),
    "odsp_d12": (
        "ODSP directive 1.2: disability",
        "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/12-disability",
    ),
    "odsp_d14": (
        "ODSP directive 1.4: date of grant",
        "https://ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/14-date-grant",
    ),
    "odsp_d41": (
        "ODSP directive 4.1: assets",
        "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/41-definition-and",
    ),
    "odsp_d51": (
        "ODSP directive 5.1: income",
        "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/51-definition-and",
    ),
    "odsp_d53": (
        "ODSP directive 5.3: earnings",
        "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/53-deductions",
    ),
    "odsp_d514": (
        "ODSP directive 5.14: benefits for families with children",
        "https://ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/514-treatment-federal",
    ),
    "odsp_inc": ("Income support from ODSP (Ontario)", "https://www.ontario.ca/page/income-support-odsp"),
    "odsp_work": (
        "Working and earning on ODSP (Ontario)",
        "https://www.ontario.ca/page/working-and-earning-ontario-disability-support-program",
    ),
    "to_odsp": (
        "Applying for ODSP through Ontario Works (City of Toronto)",
        "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/applying-for-ontario-disability-support-program-through-ontario-works/",
    ),
    "cdb": (
        "Canada Disability Benefit (Canada.ca)",
        "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html",
    ),
    "cdb_el": (
        "Canada Disability Benefit: eligibility (Canada.ca)",
        "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/eligibility.html",
    ),
    "cdb_amt": (
        "Canada Disability Benefit: how much (Canada.ca)",
        "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/amount.html",
    ),
    "cdb_apply": (
        "Canada Disability Benefit: apply (Canada.ca)",
        "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/apply.html",
    ),
    "dtc": (
        "Disability tax credit (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html",
    ),
    "dtc_el": (
        "Disability tax credit: who is eligible (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/eligible-dtc.html",
    ),
    "dtc_claim": (
        "Disability tax credit: claiming (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/claiming-dtc.html",
    ),
    "cra_web": (
        "CRA webinar for persons with disabilities",
        "https://www.canada.ca/en/revenue-agency/news/cra-multimedia-library/individuals-video-gallery/webinar-persons-disabilities.html",
    ),
    "cra_on": (
        "Province of Ontario programs (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html",
    ),
    "ccb_ov": (
        "Canada child benefit (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview.html",
    ),
    "ccb_before": (
        "Canada child benefit: before you apply (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-before-you-apply.html",
    ),
    "ccb_apply": (
        "Canada child benefit: how to apply (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-apply.html",
    ),
    "ccb_get": (
        "Canada child benefit: keep getting your payments (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/get-payments.html",
    ),
    "ccb_news": (
        "Canada Child Benefit payments increasing in 2026-2027 (Government of Canada)",
        "https://www.canada.ca/en/employment-social-development/news/2026/07/canada-child-benefit-payments-increasing-in-2026-2027.html",
    ),
    "cdisb": (
        "Child disability benefit (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html",
    ),
    "shelter_fact": (
        "Women in shelters factsheet (CRA)",
        "https://www.canada.ca/content/dam/cra-arc/camp-promo/factsheet/fctsht_wmn_shltrs-en.pdf",
    ),
    "cgeb": (
        "Canada Groceries and Essentials Benefit (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html",
    ),
    "cgeb_how": (
        "Canada Groceries and Essentials Benefit: how much (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit/how-much.html",
    ),
    "rc4210": (
        "CRA guide RC4210, 2026-2027",
        "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4210.html",
    ),
    "on_otb": ("Ontario Trillium Benefit (Ontario)", "https://www.ontario.ca/trilliumbenefit"),
    "on_epc": ("Ontario Energy and Property Tax Credit (Ontario)", "https://www.ontario.ca/energypropertycredit"),
    "on_noec": ("Northern Ontario Energy Credit (Ontario)", "https://www.ontario.ca/northernenergycredit"),
    "oeptc_sheet": (
        "2026 OEPTC calculation sheet for couples (CRA)",
        "https://www.canada.ca/content/dam/cra-arc/serv-info/benefits/ptc26_clc_mns-eng.pdf",
    ),
    "cra_calc": (
        "Child and family benefits calculator (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-family-benefits-calculator.html",
    ),
    "cwb": (
        "Canada workers benefit (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-workers-benefit.html",
    ),
    "cwb_el": (
        "Canada workers benefit: who is eligible (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/acwb-eligibility.html",
    ),
    "cwb_amt": (
        "Canada workers benefit: how much (CRA)",
        "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/acwb-amount.html",
    ),
    "rb_to1": (
        "Toronto Rent Bank (City of Toronto)",
        "https://www.toronto.ca/community-people/employment-social-support/housing-support/financial-support-for-renters/toronto-rent-bank/",
    ),
    "rb_to2": (
        "Toronto Rent Bank eligibility (City of Toronto)",
        "https://www.toronto.ca/community-people/housing-shelter/homeless-help/toronto-rent-bank/",
    ),
    "rb_to3": (
        "Toronto Rent Bank income limits (City of Toronto)",
        "https://www.toronto.ca/community-people/employment-social-support/housing-support/financial-housing-support/toronto-rent-bank/",
    ),
    "rb_flyer": (
        "Toronto Rent Bank flyer (City of Toronto)",
        "https://www.toronto.ca/wp-content/uploads/2021/08/8c2d-DS-21-0190TorontoRentBankflyerC3.pdf",
    ),
    "rb_link": ("toronto.ca/rentbank", "https://www.toronto.ca/rentbank"),
    "rb_app": ("Toronto Rent Bank application site", "https://applicant.torontorentbank.ca/eligibility-criteria"),
    "nip_rb": (
        "Neighbourhood Information Post (the City's Rent Bank partner)",
        "https://nipost.org/toronto-rent-bank/",
    ),
    "hsf": (
        "Housing Stabilization Fund policy (City of Toronto)",
        "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund",
    ),
    "eef": (
        "Emergency Energy Fund (City of Toronto)",
        "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/emergency-energy-fund-eef/",
    ),
    "leap": (
        "Low-income Energy Assistance Program (Ontario Energy Board)",
        "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program",
    ),
    "oesp": (
        "Ontario Electricity Support Program (Ontario Energy Board)",
        "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program",
    ),
}

Q = [
    "What is it?",
    "Who qualifies?",
    "Income and asset limits",
    "Age or residency",
    "How much?",
    "Recurring or one-time?",
    "Back pay?",
    "Combining with other benefits",
    "Documents",
    "How to apply",
    "Official link",
    "Last verified",
]


def b(id, **kw):
    kw["id"] = id
    return kw


def qa(*rows):
    """rows: (answer, label, [source keys]) for questions 1-10 (11 and 12 are generated)."""
    assert len(rows) == 10, len(rows)
    return [{"a": a, "l": l, "s": src} for a, l, src in rows]


BENEFITS = [
    b(
        "ontario-works",
        name="Ontario Works",
        short="Ontario Works (OW)",
        level="provincial",
        levelNote="Government of Ontario, delivered by the City of Toronto",
        type="G",
        sit=["now"],
        guide="ontario-works",
        svc="svc-ow",
        lead="Monthly money for food and housing for people in financial need, plus health benefits and help finding work. It's the program to apply for first when you can't pay for food or housing right now.",
        max="Up to $733 a month for a single person",
        period="Rates in effect since October 1, 2018, and still current on November 29, 2026",
        apply="Online at ontario.ca/SocialAssistance, or call 1-888-999-1142",
        verified="2026-11-29",
        link=("Apply for social assistance (ontario.ca)", "https://www.ontario.ca/page/social-assistance"),
        q=qa(
            (
                "Monthly money for food and housing for people in financial need, plus health-related benefits (such as prescription drugs and eye exams) and help finding and keeping a job.",
                "c",
                ["on_ow"],
            ),
            (
                "People in financial need who live in Ontario, are at least 16, and are willing to take part in activities that help them find work. Only Ontario Works can decide if you qualify.",
                "c",
                ["on_ow_elig"],
            ),
            (
                "Assets: up to $10,000 for a single person, $15,000 for a couple, $10,500 for a single parent with one child, plus $500 for each extra dependant. Your home isn't counted. Income: there's no fixed cut-off; your income must be lower than what Ontario Works would pay for your household.",
                "c",
                ["ow_dir42", "to_assets"],
            ),
            (
                "At least 16 and an Ontario resident. People aged 16 or 17 have extra rules, so they should contact the office first.",
                "c",
                ["on_ow_elig"],
            ),
            (
                "Single person: $343 for basic needs plus up to $390 for housing, so up to $733 a month. Single parent with 1 child: $360 plus up to $642. Couple: $494 plus up to $642. Couple with 1 child: $494 plus up to $697. The housing part covers your actual rent or housing costs, up to the maximum. These rates have been in effect since October 1, 2018, and were still current on November 29, 2026.",
                "c",
                ["on_ow2", "to_rates"],
            ),
            ("Monthly. Separate short-term Emergency Assistance is available for people in a crisis.", "c", ["to_ea"]),
            ("The official pages don't say whether payments can be backdated.", "n", []),
            (
                "You can apply for ODSP while on Ontario Works. Child benefits such as the Canada Child Benefit and Ontario Child Benefit must be reported but aren't deducted (as explained by a municipal Ontario Works office). Most other income is counted.",
                "g",
                ["odsp_d11", "simcoe"],
            ),
            (
                "For everyone applying: SIN, birth certificate or immigration papers, and health card. Also bank information, income and asset details, and an email address to apply online. You can apply before you have everything.",
                "g",
                ["york"],
            ),
            (
                "Online, 24/7, in about 20 to 30 minutes (you need an email address), or by phone at 1-888-999-1142 (TTY 1-800-387-5559), Monday to Friday, 8:30 a.m. to 5 p.m. A caseworker then contacts you to check your information.",
                "c",
                ["to_apply", "socass"],
            ),
        ),
        works=[
            (
                "odsp",
                "If you have a disability, you can apply for ODSP while on Ontario Works.",
                "ODSP's own disability review",
            ),
            (
                "hsf",
                "On Ontario Works and behind on rent or utilities? Ask your caseworker about the Housing Stabilization Fund.",
                "an emergency housing need",
            ),
            (
                "ccb-ocb",
                "Families on Ontario Works can also get the Canada Child Benefit and Ontario Child Benefit.",
                "a tax return filed every year",
            ),
        ],
    ),
    b(
        "odsp",
        name="Ontario Disability Support Program",
        short="ODSP",
        level="provincial",
        type="C",
        sit=["disability"],
        guide="odsp",
        svc="svc-odsp",
        lead="Monthly money and health benefits for people with a disability who are in financial need. You can keep the first $1,000 a month you earn from work, and the amount rises with inflation every July.",
        max="Up to $1,436 a month for a single person",
        period="From July 1, 2026 (changes each July)",
        apply="Online at ontario.ca/SocialAssistance, by phone at 1-888-999-1142, or through your Ontario Works caseworker",
        verified="2026-11-30",
        link=("ODSP (ontario.ca)", "https://www.ontario.ca/odsp"),
        q=qa(
            (
                "Monthly money for living costs such as food and rent, plus health benefits, for people with a disability who are in financial need.",
                "c",
                ["odsp"],
            ),
            (
                "You must be in financial need and meet ODSP's definition of disability: a substantial physical or mental impairment, continuous or recurrent, expected to last a year or more, that substantially restricts your ability to work, care for yourself or take part in community life, verified by an approved health care professional. Some people (\"prescribed classes\") don't need the disability review.",
                "c",
                ["odsp_elig", "odsp_d12"],
            ),
            (
                "Assets: up to $40,000 for a single person, $50,000 for a couple, plus $500 for each other dependant. ODSP can approve a higher limit to save for an approved disability-related item. Work income: the first $1,000 a month of take-home pay isn't counted; after that, your payment goes down by 75 cents for each extra dollar (you keep 25%).",
                "c",
                ["odsp_d41", "odsp_d53"],
            ),
            (
                "Ontario resident. The pages I could read don't state a separate minimum age for ODSP itself.",
                "n",
                ["odsp_elig"],
            ),
            (
                "Single person: $825 for basic needs plus up to $611 for housing, so up to $1,436 a month, from July 1, 2026. Couples and families get different amounts, and ODSP tells you yours. More may be paid for some needs, such as transportation to medical appointments.",
                "c",
                ["odsp_inc"],
            ),
            ("Monthly, adjusted for inflation each July.", "c", ["odsp_work"]),
            (
                "Yes. Payments start from when your application was complete: that date if you applied directly to ODSP, or the first day of the next month if you applied through Ontario Works. The old four-month limit on back pay was removed in 2006.",
                "c",
                ["odsp_d14"],
            ),
            (
                "If you need money right away, Ontario Works checks your eligibility first and can pay you while ODSP reviews your application. CPP and CPP Disability count as income and are deducted from ODSP; CPP benefits paid for children are exempt. The Canada Child Benefit and Ontario Child Benefit aren't counted. In Ontario, the Canada Disability Benefit doesn't affect ODSP.",
                "c",
                ["odsp", "odsp_d11", "odsp_d51", "odsp_d514"],
            ),
            (
                "Financial information for you and your family first. If you qualify financially, you get a Disability Determination Package: 4 forms, 2 completed by you and 2 by your health care professional, at no cost to you.",
                "c",
                ["to_odsp"],
            ),
            (
                "Online at ontario.ca/SocialAssistance, by phone at 1-888-999-1142, or through your Ontario Works caseworker. After the financial check, you have 90 days to return the Disability Determination Package; you can ask in writing for more time.",
                "c",
                ["odsp_elig"],
            ),
        ),
        notes=[
            "Decisions can take months, which is why people in urgent need apply through Ontario Works first. A community legal clinic can help with refusals and appeals."
        ],
        works=[
            (
                "cdb",
                "You might also be able to get the Canada Disability Benefit. In Ontario it doesn't reduce ODSP.",
                "Disability Tax Credit approval, age 18 to 64, and a tax return for you and your partner",
            ),
            (
                "dtc",
                "ODSP and the Disability Tax Credit use different definitions of disability. Approval for one doesn't mean approval for the other.",
                "a separate application on Form T2201",
            ),
            (
                "hsf",
                "On ODSP and behind on rent or utilities? Ask your caseworker about the Housing Stabilization Fund.",
                "a referral from your ODSP caseworker",
            ),
            (
                "trillium",
                "You might also be able to get the Ontario Trillium Benefit.",
                "a tax return with Form ON-BEN",
            ),
        ],
    ),
    b(
        "cdb",
        name="Canada Disability Benefit",
        short="Canada Disability Benefit",
        level="federal",
        type="C",
        sit=["disability"],
        guide="cdb",
        lead="A federal monthly payment for working-age people with a disability and a low income who are approved for the Disability Tax Credit. In Ontario it doesn't reduce ODSP.",
        max="Up to $204.20 a month",
        period="July 2026 to June 2027",
        apply="Online (fastest), by phone, in person at Service Canada, or by mail",
        verified="2026-11-30",
        link=(
            "Canada Disability Benefit (canada.ca)",
            "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html",
        ),
        q=qa(
            ("A federal monthly payment for people aged 18 to 64 with a disability and a low income.", "c", ["cdb"]),
            (
                "All of these: aged 18 to 64; approved for the Disability Tax Credit; a Canadian resident for tax purposes; you (and your spouse or common-law partner, if you have one) filed a 2025 tax return; and you're a citizen, permanent resident, registered (or entitled to be registered) under the Indian Act, a protected person, or a temporary resident who has lived in Canada for the past 18 months.",
                "c",
                ["cdb_el"],
            ),
            (
                "No asset test. Canada.ca says the payment starts going down once adjusted family net income passes $23,000 (single) or $32,500 (couple), counted after a working income exemption, by 20% of the income above that line (10% each if both partners qualify). These income lines are the figures Canada.ca currently lists; its own note says its examples still use July 2025 to June 2026 data, so they may be adjusted for 2026 to 2027.",
                "c",
                ["cdb_amt"],
            ),
            (
                "18 to 64. You can apply up to 6 months before turning 18, but nothing is paid until you're 18.",
                "c",
                ["cdb_el"],
            ),
            (
                "Up to $204.20 a month from July 2026 to June 2027 (it was $200 the year before). Working income exemption for this period: $10,210 single, $14,294 couple.",
                "c",
                ["cdb_amt"],
            ),
            ("Monthly, on the third Thursday of the month.", "c", ["cdb"]),
            (
                "Yes: up to 24 months back from when your application is received, but never for months before June 2025. People 65 or older can still get back pay up to the month they turned 65.",
                "c",
                ["cdb", "cdb_el"],
            ),
            (
                "In Ontario, the Canada Disability Benefit doesn't affect your ODSP eligibility or payment. Qualifying for the Disability Tax Credit doesn't mean you'll get this benefit: income, age and tax filing rules still apply.",
                "c",
                ["odsp"],
            ),
            (
                "Your SIN, legal status in Canada and mailing address (and the 6-digit code if Service Canada sent you a letter). Helpful: banking details for direct deposit and your 2024 net income (line 23600).",
                "c",
                ["cdb_apply"],
            ),
            (
                "Online (fastest), by phone with Service Canada, in person at a Service Canada office, or by mailing a paper form. A trusted person can help, or a legal representative can apply with proof of authority.",
                "c",
                ["cdb_apply"],
            ),
        ),
        works=[
            ("dtc", "You need Disability Tax Credit approval first.", "a medical practitioner to complete Form T2201"),
            ("odsp", "You can get this benefit and ODSP at the same time in Ontario.", "ODSP's own eligibility rules"),
        ],
    ),
    b(
        "dtc",
        name="Disability Tax Credit",
        short="Disability Tax Credit (DTC)",
        level="federal",
        type="A",
        sit=["disability", "children"],
        lead="A tax credit for people with a severe, long-lasting impairment, or the family members who support them. Approval also opens the door to several other programs, each with its own rules.",
        max="A $10,138 disability amount, plus up to $5,914 for a child under 18 (claimed on the tax return, not paid as cash)",
        period="2025 tax year",
        apply="Form T2201, Disability Tax Credit Certificate, sent with the digital application or by mail",
        verified="2026-11-29",
        link=(
            "Disability tax credit (canada.ca)",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html",
        ),
        q=qa(
            (
                "A tax credit that reduces the income tax a person with a disability, or a family member supporting them, may have to pay. It's \"non-refundable\": it lowers tax owed but isn't paid out as cash on its own.",
                "c",
                ["dtc"],
            ),
            (
                "A medical practitioner must certify one of these: a severe and prolonged impairment in one area; significant limitations in two or more areas that together equal one severe impairment; or therapy to support a vital function. Areas: walking, mental functions, dressing, feeding, eliminating, hearing, speaking, vision. The restriction must last, or be expected to last, at least 12 months in a row and be present nearly all the time (generally 90%).",
                "c",
                ["dtc_el"],
            ),
            (
                "None for approval. The credit only saves money if someone has income tax to reduce; if the person has little income, a supporting family member may be able to use it.",
                "c",
                ["dtc"],
            ),
            (
                "Any age. People 18 or older claim the disability amount; for a child under 18 a supplement is added.",
                "c",
                ["dtc_claim"],
            ),
            (
                "2025 tax year: disability amount of $10,138; supplement for children under 18 of up to $5,914. These are amounts claimed on the tax return, not cash payments.",
                "c",
                ["dtc_claim"],
            ),
            ("Claimed on each year's tax return while approved.", "g", []),
            (
                "The CRA lists amounts you may claim for the past 10 years, by changing earlier tax returns.",
                "c",
                ["dtc_claim"],
            ),
            (
                "Approval is needed for the Child Disability Benefit, the Canada Workers Benefit disability supplement, the RDSP and the Canada Disability Benefit. Each still has its own rules: approval alone doesn't mean you'll get any of them.",
                "c",
                ["cra_web"],
            ),
            (
                "Form T2201, Disability Tax Credit Certificate: one part for you, and one part your medical practitioner completes.",
                "c",
                ["dtc"],
            ),
            (
                'Send the two-part application with the CRA\'s digital DTC application or by mail, not through "submit documents" in a CRA account.',
                "c",
                ["dtc"],
            ),
        ),
        notes=[
            "Not stated on the official pages: how long processing takes, and whether medical practitioners can charge to complete the form.",
            "Beware of companies that charge a percentage of your refund to apply for you. Applying directly with the CRA is free.",
        ],
        works=[
            (
                "cdb",
                "You might also be able to get the Canada Disability Benefit.",
                "age 18 to 64, a low income and a tax return for you and your partner",
            ),
            (
                "cwb",
                "Working on a low income? You might also get the Canada Workers Benefit disability supplement.",
                "income from work below the limits",
            ),
            (
                "ccb-ocb",
                "For a child under 18, the family might also get the Child Disability Benefit with the Canada Child Benefit.",
                "eligibility for the Canada Child Benefit",
            ),
        ],
    ),
    b(
        "ccb-ocb",
        name="Canada Child Benefit and Ontario Child Benefit",
        short="Canada Child Benefit + Ontario Child Benefit",
        level="federal",
        levelNote="Government of Canada and Government of Ontario, paid together by the CRA",
        type="D",
        sit=["children", "newcomer"],
        svc="svc-ccb",
        guide="benefits-taxes",
        lead="Tax-free monthly payments for families with children under 18. One application covers both, and they arrive in the same deposit.",
        max="Up to $8,157 a year per child under 6 and $6,883 per child aged 6 to 17, plus up to $146.66 a month per child from the Ontario Child Benefit",
        period="July 2026 to June 2027",
        apply="Tick the box when registering a birth, add the child in your CRA account, or mail Form RC66",
        verified="2026-11-30",
        link=(
            "Canada child benefit (canada.ca)",
            "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview.html",
        ),
        q=qa(
            (
                "Tax-free monthly payments to help with the cost of raising children under 18. The Ontario Child Benefit is funded by Ontario and paid by the CRA in the same deposit as the Canada Child Benefit.",
                "c",
                ["cra_on"],
            ),
            (
                "All of these: you live with a child under 18; you're mainly responsible for their care; you're a Canadian resident for tax purposes; and you or your spouse or partner is a citizen, permanent resident, protected person, registered (or entitled to be) under the Indian Act, or a temporary resident who has lived in Canada for the past 18 months and has a valid permit in the 19th month. People holding only a Refugee Protection Claimant Document aren't eligible.",
                "c",
                ["ccb_before"],
            ),
            (
                "No asset test. Both are income-tested on adjusted family net income: the Ontario Child Benefit starts going down above $26,865. The Canada Child Benefit threshold for July 2026 to June 2027 isn't on the CRA's page yet, so use the CRA's calculator to estimate your amount.",
                "c",
                ["cra_on", "cra_calc"],
            ),
            ("For children under 18. Canadian resident for tax purposes.", "c", ["ccb_before"]),
            (
                "July 2026 to June 2027: Canada Child Benefit up to $8,157 per child under 6 and up to $6,883 per child aged 6 to 17 per year; Ontario Child Benefit up to $146.66 per child per month. Families with a child approved for the Disability Tax Credit may also get the Child Disability Benefit: up to $3,480 a year for July 2026 to June 2027.",
                "c",
                ["ccb_news", "cra_on", "cdisb"],
            ),
            ("Monthly. Recalculated every July from the previous year's tax return.", "c", ["ccb_get"]),
            (
                "You can apply for past periods. For periods starting more than 11 months ago, the CRA asks for extra proof (citizenship, residence, birth and primary care). The page doesn't state an overall limit.",
                "c",
                ["ccb_apply"],
            ),
            (
                "ODSP doesn't count these child benefits as income. For Ontario Works, a municipal office explains that they're reported but not deducted. The Child Disability Benefit needs the child to be approved for the Disability Tax Credit.",
                "m",
                ["odsp_d514", "simcoe", "cdisb"],
            ),
            (
                "Proof of birth (such as a birth certificate) if the CRA has never paid benefits for the child and you apply online or by mail. Newcomers also complete Schedule RC66SCH. Documents not in English or French need a translation.",
                "c",
                ["ccb_apply"],
            ),
            (
                "Easiest: tick the box when registering a newborn's birth. Or add the child in your CRA account, or mail Form RC66. After that, you and your spouse or partner must file taxes every year, by April 30, even with no income, or payments stop.",
                "c",
                ["ccb_apply", "ccb_get"],
            ),
        ),
        notes=[
            "If you left an abusive partner, you can apply without contacting that partner: the CRA accepts a letter from a shelter, a police report or a protection order instead."
        ],
        noteSrc=["shelter_fact"],
        works=[
            (
                "cgeb",
                "You might also get the child amount of the Canada Groceries and Essentials Benefit.",
                "a tax return every year",
            ),
            (
                "dtc",
                "For a child with a disability, Disability Tax Credit approval can add the Child Disability Benefit.",
                "Form T2201 approved by the CRA",
            ),
        ],
    ),
    b(
        "cgeb",
        name="Canada Groceries and Essentials Benefit",
        short="Canada Groceries and Essentials Benefit (formerly the GST/HST credit)",
        level="federal",
        type="A",
        sit=["senior", "children", "student", "lowpay", "newcomer"],
        svc="svc-gst",
        guide="benefits-taxes",
        lead="A tax-free payment every three months to help with groceries and everyday essentials. It replaced the GST/HST credit in July 2026, with the same rules and 25% more money for five years.",
        max="Up to $679 a year for a single person, $890 for a couple, plus $234 per child under 19",
        period="July 2026 to June 2027",
        apply="File your tax return every year, even with no income",
        verified="2026-11-30",
        link=(
            "Canada Groceries and Essentials Benefit (canada.ca)",
            "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html",
        ),
        q=qa(
            (
                "A tax-free payment every three months to help people with low and modest incomes pay for groceries and everyday essentials. It replaced the GST/HST credit in July 2026; who qualifies and how it's calculated didn't change.",
                "c",
                ["cgeb"],
            ),
            (
                "You're a resident of Canada for income tax purposes when payments are made, and you're 19 or older, or younger but have (or had) a spouse or partner, or are (or were) a parent living with your child. Your income must be low enough; the CRA works this out from your tax return.",
                "c",
                ["rc4210"],
            ),
            (
                "No asset test. Based on adjusted family net income from your 2025 tax return. The CRA doesn't publish the income levels where it stops, so use its calculator to estimate your amount.",
                "c",
                ["cgeb_how", "cra_calc"],
            ),
            ("19 or older (or the exceptions above); Canadian resident for tax purposes.", "c", ["rc4210"]),
            (
                "July 2026 to June 2027: up to $679 for a single person, up to $890 for a couple, and up to $234 for each child under 19.",
                "c",
                ["cgeb_how"],
            ),
            (
                "Paid four times a year and recalculated every July. The 25% increase lasts five years (2026 to 2031).",
                "c",
                ["cgeb"],
            ),
            ("The official pages don't say.", "n", []),
            (
                "It's separate from, and paid in addition to, the Canada Child Benefit. Couples get one payment for the family; the amount is the same whichever partner gets it.",
                "c",
                ["rc4210"],
            ),
            ("None beyond your tax return.", "c", ["cgeb"]),
            (
                "File your tax return every year, even with no income; the CRA checks automatically. People new to Canada can apply before their first tax return (Form RC151).",
                "c",
                ["cgeb"],
            ),
        ),
        works=[
            (
                "trillium",
                "You might also be able to get the Ontario Trillium Benefit.",
                "a tax return with Form ON-BEN",
            ),
            (
                "ccb-ocb",
                "With children, you might also get the Canada Child Benefit and Ontario Child Benefit.",
                "a child under 18 in your care",
            ),
        ],
    ),
    b(
        "trillium",
        name="Ontario Trillium Benefit",
        short="Ontario Trillium Benefit (OTB)",
        level="provincial",
        type="A",
        sit=["senior", "student", "lowpay"],
        guide="trillium-benefit",
        lead="Ontario's tax-free help with rent or property tax, energy costs and sales tax. Renters often miss it because it needs one extra form with the tax return.",
        max="Up to $1,307 a year for energy and property tax (ages 18 to 64; $1,488 at 65+), plus up to $378 per person in sales tax relief",
        period="2026 benefit year (July 2026 to June 2027)",
        apply="File your 2025 tax return and fill in Form ON-BEN",
        verified="2026-11-30",
        link=("Ontario Trillium Benefit (ontario.ca)", "https://www.ontario.ca/trilliumbenefit"),
        q=qa(
            (
                "One tax-free payment combining three Ontario credits: the Ontario Energy and Property Tax Credit (help with rent or property tax and energy costs), the Ontario Sales Tax Credit, and the Northern Ontario Energy Credit. You need to qualify for at least one.",
                "c",
                ["on_otb"],
            ),
            (
                "Energy and Property Tax Credit: an Ontario resident on December 31, 2025, aged 18 or older (or meeting another listed condition), who paid rent or property tax for their main home, paid to live in a public long-term care home, or paid home energy costs on a reserve.",
                "c",
                ["on_epc"],
            ),
            (
                "No asset test. The Sales Tax Credit goes down by 4% of income above $29,047 (single, no children) or $36,309 (single parent or couple), for July 2026 to June 2027. The Energy and Property Tax Credit is also income-tested; the rule for single people isn't on the official pages, so use the CRA's calculator.",
                "c",
                ["cra_on", "cra_calc"],
            ),
            (
                "Ontario resident on December 31, 2025. Energy and Property Tax Credit: generally 18 or older.",
                "c",
                ["on_epc"],
            ),
            (
                "2026 benefit year (July 2026 to June 2027): Energy and Property Tax Credit up to $1,307 (ages 18 to 64), $1,488 (65 or older), or $290 (on a reserve or in a public long-term care home). Sales Tax Credit up to $378 per adult and per child. Northern Ontario Energy Credit up to $189 single or $290 for a family.",
                "c",
                ["on_epc", "on_noec", "cra_on"],
            ),
            (
                "Usually paid monthly on the 10th, starting July 2026. If your yearly amount is $500 or less, it comes as one payment in July. You can choose one payment in June 2027 instead.",
                "c",
                ["cra_on"],
            ),
            ("The official pages don't say how many past years you can claim.", "n", []),
            (
                "Separate from the federal Canada Groceries and Essentials Benefit; you can get both. Seniors who own their home may also get the Ontario Senior Homeowners' Property Tax Grant (up to $500), claimed on the same form.",
                "c",
                ["cra_on"],
            ),
            (
                "Your tax return, and the amount of rent or property tax you paid in 2025. Keeping rent receipts helps if the CRA asks.",
                "c",
                ["cra_on"],
            ),
            (
                "File your 2025 tax return and fill in Form ON-BEN with it to apply for the Energy and Property Tax Credit. The Sales Tax Credit needs no application.",
                "c",
                ["cra_on"],
            ),
        ),
        works=[("cgeb", "You might also get the Canada Groceries and Essentials Benefit.", "a tax return every year")],
    ),
    b(
        "cwb",
        name="Canada Workers Benefit",
        short="Canada Workers Benefit (CWB)",
        level="federal",
        type="A",
        sit=["lowpay", "disability"],
        lead="A refundable tax credit for people who work but earn little. You can get it as money even if you owe no tax, and up to half can come early.",
        max="Up to $1,633 (single) or $2,813 (family), plus up to $843 with Disability Tax Credit approval",
        period="2025 tax year",
        apply="Claim it on your tax return (line 45300)",
        verified="2026-11-29",
        link=(
            "Canada workers benefit (canada.ca)",
            "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-workers-benefit.html",
        ),
        q=qa(
            (
                'A refundable tax credit for working people and families with low income. "Refundable" means you can get it as money even if you owe no tax. It has a basic amount and a disability supplement.',
                "c",
                ["cwb"],
            ),
            (
                "You earned income from work in the year; your net income is below the limit; you were a Canadian resident all year; and you were 19 or older on December 31, or lived with a spouse, partner or child. Not eligible: full-time students for more than 13 weeks of the year (unless they have a dependant), people in prison for 90 days or more, and diplomats.",
                "c",
                ["cwb_el"],
            ),
            (
                "No asset test. 2025 basic amount (Ontario): single, reduced above $26,855 net income and ends at $37,742; family, reduced above $30,639 and ends at $49,393. Disability supplement: single, reduced above $37,740 and ends at $43,360.",
                "c",
                ["cwb_amt"],
            ),
            (
                "19 or older on December 31 (or living with a spouse, partner or child); Canadian resident for the whole year.",
                "c",
                ["cwb_el"],
            ),
            (
                "2025 tax year: up to $1,633 single or $2,813 for a family, plus a disability supplement of up to $843 if you're approved for the Disability Tax Credit.",
                "c",
                ["cwb_amt"],
            ),
            (
                "Yearly, through your tax return. Up to half can be paid in advance in three instalments (July, October and January); the rest comes when you file.",
                "c",
                ["cwb_amt"],
            ),
            ("The official pages don't say.", "n", []),
            (
                "The disability supplement needs Disability Tax Credit approval, but approval alone doesn't qualify you: you still need work income below the limits.",
                "c",
                ["cwb_amt"],
            ),
            ("Your tax return with your work income.", "c", ["cwb"]),
            (
                "When you file your tax return (line 45300). Advance payments are automatic; you don't need to apply for them.",
                "c",
                ["cwb"],
            ),
        ),
        notes=["2026 amounts will be set for 2026 tax returns, filed in spring 2027."],
        works=[
            (
                "dtc",
                "Disability Tax Credit approval can add the disability supplement.",
                "work income below the limits",
            ),
            ("cgeb", "You might also get the Canada Groceries and Essentials Benefit.", "a tax return every year"),
        ],
    ),
    b(
        "rent-bank",
        name="Toronto Rent Bank",
        short="Toronto Rent Bank",
        level="city",
        type="B",
        sit=["behind", "now"],
        guide="rent-help",
        svc="svc-rent-bank",
        lead="A City of Toronto grant (not a loan) for renters who are behind on rent or need help with a first and last month's rent deposit. It's for people who aren't on Ontario Works or ODSP.",
        max="Up to $5,000 or four months of rent owed, whichever is less; deposits up to $2,000 to $3,500",
        period="Arrears limit since March 1, 2024; deposit amounts current on November 29, 2026",
        apply="Call 416-397-RENT (7368), Monday to Friday, 9 a.m. to 4:30 p.m.",
        verified="2026-11-29",
        link=("Toronto Rent Bank (toronto.ca)", "https://www.toronto.ca/rentbank"),
        q=qa(
            (
                "A City of Toronto grant for renters who are behind on rent, or who need help with a first and last month's rent deposit, so they can stay housed. The money goes to the landlord (per the City's partner agency).",
                "m",
                ["rb_to1", "nip_rb"],
            ),
            (
                "Renters who are behind on rent (or need a deposit), live in or are moving to Toronto, pay market rent for a unit covered by the Residential Tenancies Act, are within the income limits, and aren't receiving Ontario Works or ODSP.",
                "c",
                ["rb_to2", "rb_flyer"],
            ),
            (
                "Household income up to $46,500 a year for 1 person, $52,000 for 2, $58,000 for 3 (higher for larger households). The Rent Bank's application site adds: rent no more than 85% of household income, no real estate, and other assets under the program's limits.",
                "m",
                ["rb_to3", "rb_app"],
            ),
            (
                "Living in Toronto or moving to Toronto. Moving out of Toronto doesn't qualify for a deposit. The official pages don't state an age.",
                "m",
                ["rb_to2", "nip_rb"],
            ),
            (
                "Rent owed: up to $5,000 or four months of rent, whichever is less. If you owe more, you can still apply and an intake worker helps negotiate a repayment plan with your landlord. Deposit: up to $2,000 (bachelor), $2,500 (1-bedroom), $3,000 (2-bedroom), $3,500 (3-bedroom). The arrears limit has applied since March 1, 2024; the deposit amounts were current on November 29, 2026.",
                "c",
                ["rb_to1", "rb_link"],
            ),
            ("One-time grant. You can't have had a Rent Bank grant in the past 12 months.", "g", ["rb_app"]),
            ("Not applicable: it pays rent already owed.", "n", []),
            (
                "Not for people on Ontario Works or ODSP: they should ask their caseworker about the Housing Stabilization Fund instead. It covers rent only; for utility bills, see the Emergency Energy Fund and LEAP.",
                "c",
                ["rb_flyer", "rb_to3"],
            ),
            ("The official pages don't list them. An intake worker tells you what's needed.", "n", []),
            (
                "Call 416-397-RENT (7368), Monday to Friday, 9 a.m. to 4:30 p.m. Service is also offered in Arabic, Cantonese, French, Mandarin, Italian, Serbian, Spanish and Tamil (per the City's partner agency).",
                "m",
                ["rb_flyer", "nip_rb"],
            ),
        ),
        works=[
            (
                "hsf",
                "On Ontario Works or ODSP? Use the Housing Stabilization Fund instead.",
                "a request through your caseworker",
            ),
            (
                "eef-leap",
                "Behind on hydro or gas? See the Emergency Energy Fund and LEAP.",
                "a past-due bill or disconnection notice",
            ),
        ],
    ),
    b(
        "hsf",
        name="Housing Stabilization Fund",
        short="Housing Stabilization Fund (HSF)",
        level="city",
        type="B",
        sit=["behind", "now", "disability", "children"],
        lead="Toronto's emergency housing money for people on Ontario Works or ODSP: rent or energy arrears, last month's rent, moving costs, and setting up a home. It's the option for people who can't use the Rent Bank or the Emergency Energy Fund.",
        max="Up to $1,600 a year (single person or couple), $2,000 (family with dependent adults), $3,000 (family with children)",
        period="Per calendar year, as published on the City policy page last updated April 11, 2025",
        apply="Through your Ontario Works caseworker (assessment) or ODSP caseworker (referral)",
        verified="2026-11-29",
        link=(
            "Housing Stabilization Fund (toronto.ca)",
            "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/housing-stabilization-fund",
        ),
        q=qa(
            (
                "City of Toronto money for emergency housing needs, to prevent homelessness and help people find or keep housing.",
                "c",
                ["hsf"],
            ),
            (
                "Toronto residents receiving Ontario Works (including Temporary Care Assistance) or ODSP income support, or migrants receiving Emergency Assistance under a humanitarian authorization. It can help people leaving a shelter or the street, and housed people who must move because of domestic violence, fire or flood, a change in family size, rent they can't afford, or eviction.",
                "c",
                ["hsf"],
            ),
            (
                "No separate test: you must already be on Ontario Works or ODSP. Your housing costs must be affordable for you, at no more than 85% of your monthly income.",
                "c",
                ["hsf"],
            ),
            ("Toronto residents.", "c", ["hsf"]),
            (
                "Yearly maximum per calendar year: $1,600 (single person or couple), $2,000 (family with dependent adults), $3,000 (family with children), plus $560 per child in temporary care. Set amounts within that: setting up a new home $800, $1,000 or $1,500; moving costs $350 (single or couple) or $425 (family); bed bug replacements of $45 to $500 per item. Amounts as published on the City policy page last updated April 11, 2025.",
                "c",
                ["hsf"],
            ),
            ("As needed, up to the yearly maximum. Bed bug replacements only once every 24 months.", "c", ["hsf"]),
            ("No: it doesn't pay back costs you already paid before asking.", "c", ["hsf"]),
            (
                'Used instead of the Toronto Rent Bank and Emergency Energy Fund, which aren\'t open to Ontario Works or ODSP recipients. For rent or energy arrears, future payments must go directly to the landlord or utility ("pay direct").',
                "c",
                ["hsf", "rb_flyer"],
            ),
            (
                "Depends on the need. Last month's rent: lease, landlord letter or Promise of Address. Rent arrears: landlord letter, N4 or other late or eviction notice. Energy arrears: the bill or disconnection notice, in your name. Setting up a home: your own written statement. Moving: tell your caseworker. Fire or flood: landlord, police or insurance letter. Bed bugs: proof of treatment, requested within 60 days.",
                "c",
                ["hsf"],
            ),
            (
                "Ontario Works: ask your caseworker for an assessment. ODSP: ask your ODSP caseworker for a referral. There's no public phone line for the fund itself.",
                "c",
                ["hsf"],
            ),
        ),
        notes=["Rent and rent arrears are paid to the landlord, and energy arrears to the utility, not to you."],
        works=[
            ("ontario-works", "You need to be on Ontario Works or ODSP to use this fund.", "an emergency housing need"),
            (
                "rent-bank",
                "Not on Ontario Works or ODSP? The Toronto Rent Bank is the matching program.",
                "income under the Rent Bank limits",
            ),
        ],
    ),
    b(
        "eef-leap",
        name="Emergency Energy Fund and LEAP",
        short="Emergency Energy Fund and LEAP",
        level="city",
        levelNote="City of Toronto (Emergency Energy Fund) and the Ontario Energy Board (LEAP)",
        type="B",
        sit=["behind", "now"],
        svc="svc-eef",
        guide="electricity-help",
        lead="Two programs for Toronto households behind on hydro or gas bills: the City's Emergency Energy Fund, and the Ontario Energy Board's LEAP grant. The money goes straight to the utility.",
        max="LEAP: up to $650 for electricity ($780 if electrically heated) and up to $650 for natural gas. Emergency Energy Fund: amount not published",
        period="LEAP amounts current on November 29, 2026 (the Energy Board's page shows no effective date)",
        apply="Emergency Energy Fund: call Neighbourhood Information Post (phone number being confirmed). LEAP: through an intake agency; in Toronto, 416-924-2543",
        verified="2026-11-29",
        link=(
            "LEAP (oeb.ca)",
            "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/low-income-energy-assistance-program",
        ),
        q=qa(
            (
                "Emergency Energy Fund (City of Toronto): help with energy emergencies, such as reconnecting service, stopping a disconnection, or paying arrears for hydro, gas or oil. LEAP (Ontario Energy Board): a one-time emergency grant toward electricity or natural gas arrears.",
                "c",
                ["eef", "leap"],
            ),
            (
                "Emergency Energy Fund: low-income Toronto residents who aren't on Ontario Works or ODSP. LEAP: households behind on their bill and facing possible disconnection, within the income limits.",
                "c",
                ["eef", "leap"],
            ),
            (
                "Emergency Energy Fund: the official page doesn't list income or asset limits. LEAP: after-tax household income up to $38,000 (1 person), $54,000 (2), $65,000 (3 or 4), or $71,000 (5 to 7).",
                "c",
                ["eef", "leap"],
            ),
            (
                "Emergency Energy Fund: Toronto residents. LEAP: Ontario electricity or gas customers.",
                "c",
                ["eef", "leap"],
            ),
            (
                "LEAP: electricity up to $650 ($780 if electrically heated); natural gas up to $650; never more than you owe. Current on November 29, 2026; the Energy Board's page shows no effective date. Emergency Energy Fund: the amount isn't published.",
                "c",
                ["leap", "eef"],
            ),
            (
                "Both are for emergencies, not ongoing help. For ongoing help with electricity bills, see OESP.",
                "c",
                ["leap"],
            ),
            ("Not applicable: both pay arrears.", "n", []),
            (
                "The Emergency Energy Fund isn't for Ontario Works or ODSP recipients: they ask their caseworker, who may use the Housing Stabilization Fund. People who got LEAP in the past two years, or who are on OESP, get extra protection under utility collection rules.",
                "c",
                ["eef", "leap"],
            ),
            (
                "Emergency Energy Fund: not listed on the official page. LEAP: ID, current electricity and gas bills, any disconnection notice, proof of address (lease or rent receipt), proof of income and a recent bank statement.",
                "c",
                ["eef", "leap"],
            ),
            (
                "Emergency Energy Fund: call Neighbourhood Information Post, Monday to Friday, 9 a.m. to 4:30 p.m. LEAP: through an intake agency, with an interview; the agency can ask your utility to pause a disconnection while it decides. In Toronto, call 416-924-2543 (as listed by the City).",
                "c",
                ["eef", "leap", "rb_to3"],
            ),
        ),
        unconfirmed=[
            "Emergency Energy Fund phone number: being confirmed. The City's Emergency Energy Fund page lists 647-727-8988; another City page lists 416-397-7368. If one doesn't work, try the other, or call 211."
        ],
        works=[
            (
                "oesp",
                "For ongoing help with your electricity bill, you might also get OESP.",
                "income under the OESP limits",
            ),
            (
                "hsf",
                "On Ontario Works or ODSP? Ask your caseworker about the Housing Stabilization Fund.",
                "a request through your caseworker",
            ),
        ],
    ),
    b(
        "oesp",
        name="Ontario Electricity Support Program",
        short="Ontario Electricity Support Program (OESP)",
        level="provincial",
        levelNote="Ontario Energy Board",
        type="B",
        sit=["senior", "lowpay", "behind"],
        guide="electricity-help",
        lead="A monthly credit on the electricity bill for lower-income households, for two years at a time. Unlike LEAP, it's ongoing help, and you don't need to be behind on your bill.",
        max="About $35 to $75 off your bill each month",
        period="Current on November 29, 2026 (the Energy Board's page shows no effective date)",
        apply="Online at OntarioElectricitySupport.ca, by paper form, or with an intake agency; phone 1-855-831-8151",
        verified="2026-11-30",
        link=(
            "OESP (oeb.ca)",
            "https://www.oeb.ca/consumer-information-and-protection/bill-assistance-programs/ontario-electricity-support-program",
        ),
        q=qa(
            (
                "A monthly credit on the electricity bill for lower-income households. People in sub-metered apartments and condos can qualify too.",
                "c",
                ["oesp"],
            ),
            (
                "Households whose combined after-tax income is under the limit for the number of people living there.",
                "c",
                ["oesp"],
            ),
            (
                "No asset test. Combined after-tax household income up to $38,000 (1 person), $54,000 (2 people), $65,000 (3 or 4 people) or $71,000 (5 to 7 people).",
                "c",
                ["oesp"],
            ),
            ("Ontario electricity customers.", "c", ["oesp"]),
            (
                "About $35 to $75 a month, depending on household size and income (current on November 29, 2026; the Energy Board's page shows no effective date). Higher credits for electrically heated homes, people who rely on certain medical devices, and lower-income Indigenous Ontarians.",
                "c",
                ["oesp"],
            ),
            ("Monthly, for 2 years; then you reapply.", "c", ["oesp"]),
            ("The official page doesn't say.", "n", []),
            (
                "You can get OESP and still apply for LEAP in an emergency. Being on OESP also gives you extra protection under utility collection rules.",
                "c",
                ["leap"],
            ),
            (
                "Your electricity bill; names and birthdates of everyone in the home, as registered with the CRA; SINs (or tax numbers) for everyone 18 or older; and a signed consent form so the CRA can confirm your income. If you haven't filed taxes recently, apply through an intake agency with proof of income.",
                "c",
                ["oesp"],
            ),
            (
                "Online at OntarioElectricitySupport.ca (fastest; you then mail the consent form), by paper form, or with free help from an intake agency. Phone 1-855-831-8151, 8:30 a.m. to 5 p.m. A decision takes about 4 to 6 weeks; credits show on your bill about 6 to 8 weeks after that.",
                "c",
                ["oesp"],
            ),
        ),
        works=[
            (
                "eef-leap",
                "Behind on your bill right now? LEAP is the emergency grant.",
                "a past-due bill and possible disconnection",
            )
        ],
    ),
]

TYPES = [
    {"id": "A", "title": "Government benefits and tax credits", "sub": "Payments and credits through your tax return."},
    {"id": "B", "title": "Housing and household help", "sub": "Rent, deposits and energy bills."},
    {"id": "C", "title": "Disability and medical", "sub": "Income support and benefits for people with a disability."},
    {"id": "D", "title": "Family and caregiver", "sub": "Help with the cost of raising children."},
    {"id": "E", "title": "Seniors and retirement", "sub": "Coming in a later update."},
    {"id": "F", "title": "Education and employment funding", "sub": "Coming in a later update."},
    {"id": "G", "title": "Emergency and crisis", "sub": "Money when you can't pay for food or housing right now."},
    {"id": "H", "title": "Special circumstances", "sub": "Coming in a later update."},
]
SITUATIONS = [
    {"id": "now", "icon": "alert", "title": "I need money right now"},
    {"id": "behind", "icon": "home", "title": "I'm behind on rent or bills"},
    {"id": "disability", "icon": "health", "title": "I have a disability"},
    {"id": "children", "icon": "family", "title": "I have children"},
    {"id": "lowpay", "icon": "work", "title": "I'm working but earning little"},
    {"id": "senior", "icon": "seniors", "title": "I'm 65 or older"},
    {"id": "student", "icon": "book", "title": "I'm a student"},
    {"id": "newcomer", "icon": "globe", "title": "I'm new to Canada"},
]


def qx(*rows):
    """rows: (question, answer, label, [source keys]) for short cards with their own questions."""
    return [{"q": q, "a": a, "l": l, "s": src} for q, a, l, src in rows]


exec(
    compile(
        (pathlib.Path(__file__).parent / "benefits_batch2.py").read_text(encoding="utf8"), "benefits_batch2.py", "exec"
    )
)
exec(
    compile(
        (pathlib.Path(__file__).parent / "benefits_batch3.py").read_text(encoding="utf8"), "benefits_batch3.py", "exec"
    )
)
exec(
    compile(
        (pathlib.Path(__file__).parent / "benefits_batch4.py").read_text(encoding="utf8"), "benefits_batch4.py", "exec"
    )
)
exec(
    compile(
        (pathlib.Path(__file__).parent / "benefits_batch5.py").read_text(encoding="utf8"), "benefits_batch5.py", "exec"
    )
)
exec(
    compile(
        (pathlib.Path(__file__).parent / "benefits_batch6.py").read_text(encoding="utf8"), "benefits_batch6.py", "exec"
    )
)
exec(
    compile(
        (pathlib.Path(__file__).parent / "benefits_batch7.py").read_text(encoding="utf8"), "benefits_batch7.py", "exec"
    )
)
exec(
    compile(
        (pathlib.Path(__file__).parent / "benefits_batch8.py").read_text(encoding="utf8"), "benefits_batch8.py", "exec"
    )
)


def build():
    ids = {x["id"] for x in BENEFITS}
    out = []
    for x in BENEFITS:
        for k in ("lead", "max", "period", "apply", "verified", "link", "level", "type", "sit"):
            assert x.get(k), (x["id"], k)
        assert x.get("q") or x.get("sections"), (x["id"], "q")
        for w in x.get("works", []):
            assert w[0] in ids, (x["id"], w[0])

        def row(r, qtext):
            for k in r["s"]:
                assert k in S, (x["id"], k)
            assert r["l"] in "cgnmu", (x["id"], r["l"])
            return {"q": r.get("q", qtext), "a": r["a"], "l": r["l"], "s": [list(S[k]) for k in r["s"]]}

        linkrow = {"q": Q[10], "a": x["link"][0], "l": "c", "s": [list(x["link"])]}
        y = dict(x)
        if x.get("sections"):
            secs = []
            for h, rows in x["sections"]:
                secs.append({"h": h, "q": [row({"q": qq, "a": a, "l": l, "s": src}, qq) for qq, a, l, src in rows]})
            secs[-1]["q"].append(linkrow)
            y["sections"] = secs
            q = [r for sct in secs for r in sct["q"]]
        else:
            q = [row(r, Q[i] if i < len(Q) else "") for i, r in enumerate(x["q"])]
            q.append(linkrow)
        y["q"] = q
        if "compare" in x:
            y["compare"] = dict(x["compare"], src=[list(S[k]) for k in x["compare"]["src"]])
        y.pop("health", None)
        y.pop("family", None)
        lists = []
        for key, title in (("health", "Health benefits"), ("family", "Family benefits")):
            if key in x:
                for k in x[key]["src"]:
                    assert k in S, (x["id"], k)
                lists.append(
                    {
                        "key": key,
                        "title": title,
                        "items": [list(i) for i in x[key]["items"]],
                        "src": [list(S[k]) for k in x[key]["src"]],
                    }
                )
        if lists:
            y["lists"] = lists
        if "related" in x:
            y["related"] = [{"label": a, "href": h, "note": n} for a, h, n in x["related"]]
        y["link"] = list(x["link"])
        y["works"] = [{"id": w[0], "note": w[1], "need": w[2]} for w in x.get("works", [])]
        if "noteSrc" in x:
            y["noteSrc"] = [list(S[k]) for k in x["noteSrc"]]
        allsrc = []
        extra = (
            y.get("compare", {}).get("src", [])
            + [s2 for l in y.get("lists", []) for s2 in l["src"]]
            + y.get("noteSrc", [])
        )
        for s in [s for r in q for s in r["s"]] + extra:
            if s not in allsrc:
                allsrc.append(s)
        y["sources"] = allsrc
        out.append(y)
    used_types = {x["type"] for x in BENEFITS}
    data = {
        "BENEFITS": out,
        "BEN_TYPES": [dict(t, has=t["id"] in used_types) for t in TYPES],
        "BEN_SITUATIONS": [s for s in SITUATIONS if any(s["id"] in x["sit"] for x in BENEFITS)],
    }
    js = (
        "/* BENEFITS:BEGIN — generated by tools/benefits_data.py from the approved Batch 1 review; edit there, not here. */\n"
        "// prettier-ignore\n"  # keeps Prettier from reformatting this generated block
        "Object.assign(window.BETWEEN_CONTENT, "
        + json.dumps(data, ensure_ascii=False, indent=1)
        + ");\n/* BENEFITS:END */"
    )
    p = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "src/content.js")
    s = p.read_text(encoding="utf8")
    if "/* BENEFITS:BEGIN" in s:
        s = re.sub(r"/\* BENEFITS:BEGIN[\s\S]*?/\* BENEFITS:END \*/", lambda m: js, s)
    else:
        s = s.rstrip() + "\n\n" + js + "\n"
    with open(p, "w", encoding="utf8", newline="\n") as f:  # LF on every OS
        f.write(s)
    print(
        f"{len(out)} benefits, {sum(len(x['q']) for x in out)} answers, {len({tuple(s) for x in out for s in x['sources']})} distinct sources written to {p}"
    )


if __name__ == "__main__":
    build()
