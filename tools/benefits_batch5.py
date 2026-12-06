"""Benefits & Grants, Batch 5: Seniors & Retirement (consolidated cycle, Nov 30, 2026).
Loaded by tools/benefits_data.py after benefits_batch4.py.
Labels: c confirmed, g good to know, n not stated, m partly confirmed, u unclear/unconfirmed.
OAS, GIS and Allowance amounts are for October to December 2026 (they change every January,
April, July and October). Tax credits are described as amounts on a tax return, never as cash
unless the credit is refundable or paid as a grant.
"""

S.update(
    {
        "oas_pay": (
            "Old Age Security payment amounts, October to December 2026 (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html",
        ),
        "oas_el": (
            "Old Age Security: do you qualify (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html",
        ),
        "oas_apply": (
            "Old Age Security: apply, delay or change your start date (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/apply.html",
        ),
        "oas_amt": (
            "Old Age Security: how much you could receive (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/benefit-amount.html",
        ),
        "oas_when": (
            "Old Age Security: when to start (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html",
        ),
        "oas_contact": (
            "Contact Old Age Security (Canada.ca)",
            "https://www.canada.ca/en/employment-social-development/corporate/contact/oas.html",
        ),
        "gis_el": (
            "Guaranteed Income Supplement: do you qualify (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/eligibility.html",
        ),
        "gis_apply": (
            "Guaranteed Income Supplement: apply (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/apply.html",
        ),
        "allow": (
            "The Allowance (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance.html",
        ),
        "allow_el": (
            "The Allowance: do you qualify (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/eligibility.html",
        ),
        "allows": (
            "Allowance for the Survivor (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor.html",
        ),
        "allows_el": (
            "Allowance for the Survivor: do you qualify (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor/eligibility.html",
        ),
        "cpp_el": (
            "CPP retirement pension: do you qualify (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp/eligibility.html",
        ),
        "cpp_amt": (
            "CPP retirement pension: how much you could receive (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html",
        ),
        "cpp_when": (
            "CPP retirement pension: when to start (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp/when-start.html",
        ),
        "cpp_apply": (
            "CPP retirement pension: apply (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp/apply.html",
        ),
        "cpp_contact": (
            "Contact the Canada Pension Plan (Canada.ca)",
            "https://www.canada.ca/en/employment-social-development/corporate/contact/cpp.html",
        ),
        "cpp_surv": (
            "CPP survivor's pension (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html",
        ),
        "cpp_child": (
            "CPP benefits for children under 25 (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html",
        ),
        "cpp_death": (
            "CPP death benefit (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html",
        ),
        "gains": (
            "Ontario Guaranteed Annual Income System (GAINS) (Ontario, updated July 2, 2026)",
            "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors",
        ),
        "oshptg": (
            "Senior Homeowners' Property Tax Grant (Ontario, updated November 10, 2026)",
            "https://www.ontario.ca/page/senior-homeowners-property-tax-grant",
        ),
        "oscahtc": (
            "Ontario Seniors Care at Home Tax Credit (Ontario, updated June 26, 2025)",
            "https://www.ontario.ca/page/ontario-seniors-care-home-tax-credit",
        ),
        "osptc": (
            "Ontario Seniors' Public Transit Tax Credit (Ontario, updated March 17, 2026)",
            "https://www.ontario.ca/page/ontario-seniors-public-transit-tax-credit",
        ),
        "line31400": (
            "Line 31400: pension income amount (CRA)",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31400-pension-income-amount.html",
        ),
        "to_relief": (
            "Property tax, water and solid waste relief (City of Toronto)",
            "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/",
        ),
        "to_relief_app": (
            "2026 property tax, water and solid waste relief application (City of Toronto)",
            "https://www.toronto.ca/wp-content/uploads/2026/05/9047-2026PropertyTaxWater-ReliefApplication.pdf",
        ),
    }
)

TYPES[4]["sub"] = "Pensions, income supplements and tax relief for older adults."

BENEFITS += [
    b(
        "oas",
        name="Old Age Security pension",
        short="Old Age Security (OAS)",
        level="federal",
        type="E",
        sit=["senior"],
        guide="oas-gis",
        guides=["oas-gis"],
        lead="A monthly pension from the Government of Canada starting at 65. You don't need to have worked. Most people are enrolled automatically.",
        max="Up to $762.50 a month (65 to 74) or $838.75 (75 and older), with a full pension",
        period="October to December 2026; amounts rise with the cost of living each January, April, July and October",
        apply="Usually automatic: watch for a letter around your 64th birthday. Otherwise apply online or by paper form",
        verified="2026-11-30",
        link=(
            "Old Age Security (canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security.html",
        ),
        q=qa(
            (
                "A monthly pension for people 65 and older. It's taxable income. You can get it even if you've never worked or are still working.",
                "c",
                ["oas_el", "oas_pay"],
            ),
            (
                "65 or older. Living in Canada: a Canadian citizen or legal resident when your pension is approved, and at least 10 years living in Canada since age 18. Living outside Canada: at least 20 years in Canada after 18.",
                "c",
                ["oas_el"],
            ),
            (
                "Annual net world income (2025) under $152,062 at 65 to 74, or under $157,923 at 75 and older. If your net income is over $93,454 (2025), you may have to pay back part or all of the pension (the recovery tax). You must file a tax return every year.",
                "c",
                ["oas_el", "oas_amt"],
            ),
            (
                "65 or older. A full pension needs 40 years in Canada after 18; with 10 to 39 years you get a partial pension (years in Canada divided by 40).",
                "c",
                ["oas_el", "oas_amt"],
            ),
            (
                "Full pension, October to December 2026: up to $762.50 a month at 65 to 74, and up to $838.75 at 75 and older (a permanent 10% increase from the month after your 75th birthday). If you delay starting after 65, payments go up 0.6% a month, up to 36% at 70.",
                "c",
                ["oas_pay", "oas_when", "oas_amt"],
            ),
            (
                "Monthly, for life. Amounts are reviewed every January, April, July and October and don't go down if the cost of living falls.",
                "c",
                ["oas_pay", "oas_amt"],
            ),
            (
                "If you're already over 65 when you apply, you may get up to 11 months of back payments.",
                "c",
                ["oas_when"],
            ),
            (
                "Low income? You may also get the Guaranteed Income Supplement (GIS), and in Ontario, GAINS. Delaying OAS doesn't increase the GIS or the Allowance. OAS is separate from the CPP; you can get both.",
                "c",
                ["oas_when", "gis_el"],
            ),
            (
                "If you need to apply: your SIN, your spouse's or partner's SIN and date of birth, where you've lived since 18, your preferred start date, banking information, and income details if you haven't filed taxes.",
                "c",
                ["oas_apply"],
            ),
            (
                "If Service Canada has your information, you get an enrolment letter around your 64th birthday and don't need to apply. No letter a month after your 64th birthday? Contact Service Canada: 1-800-277-9914 (TTY 1-800-255-4786), Monday to Friday, 8:30 a.m. to 4:30 p.m. You can apply online through My Service Canada Account or with a paper form.",
                "c",
                ["oas_apply", "oas_contact"],
            ),
        ),
        works=[
            (
                "gis-allowance",
                "Low income? The Guaranteed Income Supplement is added to OAS.",
                "income under the GIS limit",
            ),
            (
                "gains",
                "In Ontario, low-income seniors on OAS and GIS also get GAINS automatically.",
                "OAS and GIS, and a tax return every year",
            ),
            (
                "cpp-retirement",
                "If you worked in Canada, you can also get a CPP retirement pension; you have to apply for it.",
                "at least one valid CPP contribution",
            ),
        ],
    ),
    b(
        "gis-allowance",
        name="Guaranteed Income Supplement and the Allowances",
        short="Guaranteed Income Supplement (GIS), Allowance and Allowance for the Survivor",
        level="federal",
        type="E",
        sit=["senior", "death", "lowpay"],
        guide="oas-gis",
        guides=["oas-gis"],
        lead="Tax-free monthly payments for people with low income: the GIS for people 65 and older on OAS, and two Allowances for people 60 to 64 whose spouse gets the GIS or has died.",
        max="GIS up to $1,138.90 a month; Allowance up to $1,448.06; Allowance for the Survivor up to $1,726.18",
        period="October to December 2026; recalculated each July from last year's income",
        apply="The GIS is often started automatically; the Allowances need an application",
        verified="2026-11-30",
        link=(
            "Guaranteed Income Supplement (canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement.html",
        ),
        sections=[
            (
                "Guaranteed Income Supplement (65 and older)",
                [
                    (
                        "Who qualifies",
                        "65 or older, receiving the OAS pension, living in Canada, not under a sponsorship agreement, and with income below the limit.",
                        "c",
                        ["gis_el"],
                    ),
                    (
                        "Income limits and amounts",
                        "Single, widowed or divorced: income under $23,112, up to $1,138.90 a month. Spouse gets the full OAS: combined income under $30,528, up to $685.56. Spouse gets the Allowance: combined under $42,768, up to $685.56. Spouse gets neither: combined under $55,392, up to $1,138.90. OAS, GIS and Allowance payments don't count as income.",
                        "c",
                        ["oas_pay", "gis_el"],
                    ),
                    (
                        "Sponsored immigrants",
                        "You can't get the GIS for the whole length of a sponsorship agreement, unless your sponsor has died, is in prison for more than 6 months, was convicted of an offence against you, or declared bankruptcy. Since October 1, 2025, parent and grandparent sponsorships last 20 years.",
                        "c",
                        ["gis_el"],
                    ),
                    (
                        "Is it automatic?",
                        "Often. If Service Canada has enough information, your OAS letter around your 64th birthday says it will try to enrol you for the GIS automatically. If not, you get a letter inviting you to apply. Back-payment rules for the GIS aren't stated on these pages.",
                        "c",
                        ["gis_apply"],
                    ),
                    (
                        "Keeping it",
                        "File a tax return every year. Payments are recalculated each July based on your income the year before, and can go up, down or stop.",
                        "c",
                        ["oas_pay"],
                    ),
                    (
                        "How to apply",
                        "Online through My Service Canada Account, or with the paper application for OAS and GIS. Service Canada: 1-800-277-9914.",
                        "c",
                        ["gis_apply", "oas_contact"],
                    ),
                ],
            ),
            (
                "Allowance (60 to 64, spouse on GIS)",
                [
                    (
                        "Who qualifies",
                        "60 to 64, your spouse or common-law partner gets OAS and is eligible for the GIS, you're a Canadian citizen or legal resident with at least 10 years in Canada since 18, neither of you is under a sponsorship agreement, and your combined income is under $42,768.",
                        "c",
                        ["allow_el", "oas_pay"],
                    ),
                    ("How much", "Up to $1,448.06 a month, tax-free.", "c", ["oas_pay", "allow"]),
                    (
                        "When to apply",
                        "6 to 11 months before you turn 60, or as soon as possible if you're already 60 to 64. If your spouse dies while you get the Allowance, it switches to the Allowance for the Survivor automatically.",
                        "c",
                        ["allow"],
                    ),
                ],
            ),
            (
                "Allowance for the Survivor (60 to 64, spouse has died)",
                [
                    (
                        "Who qualifies",
                        "60 to 64, your spouse or common-law partner has died and you haven't remarried or started a new common-law relationship, at least 10 years in Canada since 18, not under a sponsorship agreement, and income under $31,152.",
                        "c",
                        ["allows_el", "oas_pay"],
                    ),
                    ("How much", "Up to $1,726.18 a month, tax-free.", "c", ["oas_pay", "allows"]),
                    (
                        "When to apply",
                        "You have to apply. You can apply up to 11 months before your 60th birthday.",
                        "c",
                        ["allows"],
                    ),
                ],
            ),
        ],
        works=[
            (
                "gains",
                "Ontario adds GAINS for low-income seniors on OAS and GIS.",
                "OAS and GIS, and a tax return every year",
            ),
            (
                "osdcp",
                "Low income at 65 or older? Free dental care through the seniors' program.",
                "income at or below the program's limit",
            ),
            (
                "drug-costs",
                "Low-income seniors can pay less for prescriptions through the Seniors Co-Payment Program.",
                "an application",
            ),
            (
                "cpp-survivor",
                "Lost a spouse? You may also get a CPP survivor's pension.",
                "your spouse's CPP contributions and an application",
            ),
        ],
    ),
    b(
        "cpp-retirement",
        name="Canada Pension Plan retirement pension",
        short="CPP retirement pension",
        level="federal",
        type="E",
        sit=["senior"],
        lead="A monthly pension based on how much you paid into the Canada Pension Plan while working. You can start it between 60 and 70, and you have to apply.",
        max="Up to $1,507.65 a month at 65 (2026 maximum); the average new pension at 65 was $858.34 (July 2026)",
        period="2026",
        apply="Apply online through My Service Canada Account, up to 12 months before you want it to start",
        verified="2026-11-30",
        link=(
            "CPP retirement pension (canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp.html",
        ),
        q=qa(
            (
                "A taxable monthly pension that replaces part of your work earnings, based on your CPP contributions.",
                "c",
                ["cpp_amt"],
            ),
            (
                "At least 60 years old, with at least one valid CPP contribution (from work in Canada, or credits from a former spouse or partner after a divorce or separation).",
                "c",
                ["cpp_el"],
            ),
            ("No income or asset test.", "c", ["cpp_el"]),
            (
                "You can start as early as 60 or as late as 70. People who worked in Quebec may deal with the Quebec Pension Plan instead.",
                "c",
                ["cpp_when", "cpp_el"],
            ),
            (
                "Depends on your contributions and when you start. 2026 maximum at 65: $1,507.65 a month; the average new pension at 65 (July 2026) was $858.34. Starting before 65 lowers payments by 0.6% a month (up to 36% at 60); starting after 65 raises them by 0.7% a month (up to 42% at 70).",
                "c",
                ["cpp_amt", "cpp_when"],
            ),
            ("Monthly, for life.", "c", ["cpp_amt"]),
            (
                "If you apply after 65, up to 12 months of back payments (11 months plus the month you apply), but not before the month after your 65th birthday. No back payments for a pension started before 65.",
                "c",
                ["cpp_amts"],
            ),
            (
                "You can get CPP and OAS at the same time. A CPP disability benefit changes to a retirement pension at 65 automatically. If you work while getting CPP before 70, you keep contributing and earn a post-retirement benefit. CPP counts as income for the GIS and GAINS.",
                "c",
                ["cpp_el", "cpp_apply", "gains"],
            ),
            (
                "Your SIN, banking information for direct deposit, and information about periods you were raising children under 7 if you're applying for the child-rearing provision.",
                "c",
                ["cpp_apply"],
            ),
            (
                "You must apply; it isn't automatic. Apply online through My Service Canada Account or by paper form, up to 12 months before your chosen start date. Questions: 1-800-277-9914 (TTY 1-800-255-4786).",
                "c",
                ["cpp_apply", "cpp_contact"],
            ),
        ),
        works=[
            (
                "oas",
                "OAS is a separate pension from 65; most people are enrolled automatically.",
                "10 years in Canada after 18",
            ),
            (
                "cpp-disability",
                "Can't work because of a disability before 65? See CPP Disability.",
                "enough recent contributions and Service Canada's disability rules",
            ),
        ],
    ),
    b(
        "cpp-survivor",
        name="CPP survivor, children's and death benefits",
        short="CPP survivor's pension, children's benefit and death benefit",
        level="federal",
        type="E",
        sit=["death", "senior", "children"],
        lead="When someone who paid into the Canada Pension Plan dies, their spouse or partner, children and estate may be able to get CPP benefits. Each one needs an application.",
        max="Death benefit up to $5,000 (one time). Survivor's pension up to $803.54 a month (under 65) or $904.59 (65 and older). Children's benefit up to $307.81 a month per child",
        period="2026",
        apply="Apply online through My Service Canada Account or by paper form, as soon as possible after the death",
        verified="2026-11-30",
        link=(
            "CPP survivor's pension (canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html",
        ),
        sections=[
            (
                "Survivor's pension",
                [
                    (
                        "Who qualifies",
                        "The legal spouse or common-law partner (lived together at least 1 year) of the person who died. A separated legal spouse may qualify if there was no common-law partner, unless a CPP credit split was approved in January 2025 or later (with an exception if you lived together again for 12 months before the death). The pension continues if you remarry.",
                        "c",
                        ["cpp_surv"],
                    ),
                    (
                        "How much",
                        "65 and older: 60% of the deceased's CPP retirement pension. Under 65: a flat amount plus 37.5%. 2026 maximums: $803.54 a month under 65 and $904.59 at 65 and older. Combined with your own CPP pension, the total is capped.",
                        "c",
                        ["cpp_surv", "cpp_amts"],
                    ),
                    (
                        "Back payments",
                        "Up to 12 months (11 months plus the month you apply). Apply as soon as possible.",
                        "c",
                        ["cpp_surv"],
                    ),
                ],
            ),
            (
                "Children's benefit",
                [
                    (
                        "Who qualifies",
                        "Dependent children of a CPP contributor who died (or who gets CPP disability): under 18, or 18 to 25 and in school full-time or part-time.",
                        "c",
                        ["cpp_child"],
                    ),
                    (
                        "How much",
                        "2026: up to $307.81 a month (under 18, or 18 to 25 in school full-time), or $153.91 (18 to 25 part-time). A child can get up to 2 children's benefits.",
                        "c",
                        ["cpp_child"],
                    ),
                    ("Back payments", "Up to 12 months. Apply when a parent or guardian dies.", "c", ["cpp_child"]),
                ],
            ),
            (
                "Death benefit",
                [
                    (
                        "What it is",
                        "A one-time payment to the estate or other eligible people. For deaths since January 1, 2025: a basic $2,500, plus a $2,500 top-up if the person never received CPP or QPP retirement or disability benefits and left no spouse or partner eligible for a survivor's pension. Most: $5,000.",
                        "c",
                        ["cpp_death"],
                    ),
                    (
                        "Who applies",
                        "The executor or court-appointed administrator, ideally within 60 days of the death. If there's no estate, or the executor doesn't apply, other people can apply in an order of priority set by the CPP.",
                        "c",
                        ["cpp_death"],
                    ),
                    (
                        "Contributions needed",
                        "The person must have contributed for at least one-third of the years in their contributory period (at least 3 years), or for 10 years.",
                        "c",
                        ["cpp_death"],
                    ),
                ],
            ),
        ],
        notes=[
            "Service Canada: 1-800-277-9914 (TTY 1-800-255-4786). Report the death and ask which benefits apply; the death benefit is taxable to whoever receives it."
        ],
        noteSrc=["cpp_contact", "cpp_death"],
        works=[
            (
                "gis-allowance",
                "60 to 64 with low income after your spouse died? Look at the Allowance for the Survivor.",
                "income under $31,152 and an application",
            ),
            (
                "cpp-retirement",
                "Already getting your own CPP pension? It's combined with the survivor's pension, up to a limit.",
                "",
            ),
        ],
    ),
    b(
        "gains",
        name="Ontario Guaranteed Annual Income System",
        short="Ontario Guaranteed Annual Income System (GAINS)",
        level="provincial",
        type="E",
        sit=["senior", "lowpay"],
        lead="A monthly, tax-free Ontario payment for seniors with low income, added on top of the federal OAS and GIS. If you get OAS and GIS, you don't need to apply.",
        max="Up to $92 a month",
        period="Benefit year July 1, 2026 to June 30, 2027",
        apply="No application if you get OAS and GIS; file your tax return every year",
        verified="2026-11-30",
        link=("GAINS (ontario.ca)", "https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors"),
        q=qa(
            (
                "A monthly, non-taxable Ontario payment for seniors with low income, paid on top of the federal OAS pension and GIS.",
                "c",
                ["gains"],
            ),
            (
                "65 or older, a Canadian resident for at least 10 years, living in Ontario for the past 12 months (or 20 years in total since 18), and getting OAS and the GIS.",
                "c",
                ["gains"],
            ),
            (
                "Annual private income up to $4,416 (single) or $8,832 (couple). Different limits apply if your spouse is under 65 or not on OAS. Private income includes workplace pensions, CPP and bank interest.",
                "c",
                ["gains"],
            ),
            ("65 or older; Ontario residency as above.", "c", ["gains"]),
            (
                "Up to $92 a month for the 2026 benefit year; the maximum if you had no private income in 2025. Ontario's tables show the amount by age, marital status and income.",
                "c",
                ["gains"],
            ),
            (
                "Monthly, on or about the 25th, July to June. The amount can change during the year if your income or marital status changes.",
                "c",
                ["gains"],
            ),
            ("The official page doesn't say.", "n", []),
            ("Only for people getting OAS and GIS. CPP and other private income reduce it.", "c", ["gains"]),
            (
                "None if you get OAS and GIS; Ontario uses information from Service Canada and your tax return.",
                "c",
                ["gains"],
            ),
            (
                "No application if you get OAS and GIS. To keep getting it, file your tax return every year by April 30, even with no income to report.",
                "c",
                ["gains"],
            ),
        ),
        works=[
            ("gis-allowance", "GAINS depends on getting the GIS.", "income under the GIS limit"),
            (
                "seniors-tax-credits",
                "Ontario seniors may also get a property tax grant and tax credits.",
                "a tax return every year",
            ),
        ],
    ),
    b(
        "seniors-tax-credits",
        name="Seniors' tax credits and grants",
        short="Seniors' tax credits and grants (Ontario and federal)",
        level="provincial",
        levelNote="Government of Ontario and Government of Canada, through your tax return",
        type="E",
        sit=["senior", "medical"],
        lead="Tax-time help for older adults: Ontario's property tax grant for senior homeowners, two refundable Ontario credits for care at home and public transit, and federal amounts that lower the tax you owe.",
        max="Property tax grant up to $500; Seniors Care at Home Tax Credit up to $1,500; Public Transit Tax Credit up to $450",
        period="Claimed on your 2025 tax return (filed in 2026)",
        apply="Claim on your tax return: Form ON-BEN for the property tax grant and Form ON479 for the Ontario credits",
        verified="2026-11-30",
        link=(
            "Senior Homeowners' Property Tax Grant (ontario.ca)",
            "https://www.ontario.ca/page/senior-homeowners-property-tax-grant",
        ),
        sections=[
            (
                "Senior Homeowners' Property Tax Grant (Ontario)",
                [
                    (
                        "Who qualifies",
                        "As of December 31 of the previous year: you (or your spouse) were 64 or older, lived in Ontario, owned and lived in your home, and paid Ontario property tax for the year. Income: less than $50,000 (single) or less than $60,000 combined (couple).",
                        "c",
                        ["oshptg"],
                    ),
                    (
                        "How much",
                        "Up to $500 a year. Single: the full $500 if adjusted family net income was $35,000 or less, reduced by 3.33% of income over $35,000. Couple: the full $500 at $45,000 or less, reduced by 3.33% of income over $45,000. Only one person per couple can get it.",
                        "c",
                        ["oshptg"],
                    ),
                    (
                        "How to apply",
                        "File your tax return every year, even with no income, and complete Form ON-BEN, reporting the property tax you paid on line 61120. It's paid 4 to 8 weeks after your notice of assessment. This is a grant paid to you, not a deduction.",
                        "c",
                        ["oshptg"],
                    ),
                ],
            ),
            (
                "Ontario Seniors Care at Home Tax Credit",
                [
                    (
                        "What it is",
                        "A refundable credit (you can get it even if you owe no tax) for medical expenses, including things that help you live at home, like hearing aids, walkers, hospital beds and attendant care.",
                        "c",
                        ["oscahtc"],
                    ),
                    (
                        "Who qualifies",
                        "You or your spouse turned 70 or older in the year, and you lived in Ontario at the end of the year, in any type of home.",
                        "c",
                        ["oscahtc"],
                    ),
                    (
                        "How much",
                        "25% of claimable medical expenses up to $6,000, so up to $1,500. Reduced by 5% of family net income over $35,000, and fully phased out by $65,000 at most. Claimable expenses are eligible medical expenses over 3% of net income.",
                        "c",
                        ["oscahtc"],
                    ),
                    (
                        "How to claim",
                        "On Form ON479 with your tax return, after the medical expense lines. It can be claimed on top of the medical expense tax credits for the same expenses. Keep receipts.",
                        "c",
                        ["oscahtc"],
                    ),
                ],
            ),
            (
                "Ontario Seniors' Public Transit Tax Credit",
                [
                    (
                        "What it is",
                        "A refundable credit for public transit fares, including specialized transit like Wheel-Trans.",
                        "c",
                        ["osptc"],
                    ),
                    (
                        "Who qualifies",
                        "65 or older on the last day of the previous tax year, and living in Ontario at the end of the tax year. For a 2025 return: 65 by December 31, 2024.",
                        "c",
                        ["osptc"],
                    ),
                    ("How much", "Up to $450 a year, on up to $3,000 of eligible transit costs.", "c", ["osptc"]),
                ],
            ),
            (
                "Federal amounts that lower your tax",
                [
                    (
                        "Age amount",
                        "A non-refundable amount for people 65 or older: up to $9,028 for 2025 and $9,208 for 2026, reduced when net income is over $45,522 (2025) or $46,432 (2026). It lowers the tax you owe; it isn't paid as cash.",
                        "c",
                        ["cra_index"],
                    ),
                    (
                        "Pension income amount",
                        "Up to $2,000 (2025) if you reported eligible pension or annuity income. Some pension income only counts at 65 or older. Not paid as cash.",
                        "c",
                        ["line31400"],
                    ),
                ],
            ),
        ],
        works=[
            (
                "trillium",
                "Low to moderate income? The Ontario Trillium Benefit is applied for on the same Form ON-BEN.",
                "a tax return every year",
            ),
            (
                "medical-tax-credits",
                "Medical expenses and home accessibility renovations may also be claimed through federal credits.",
                "receipts and a tax return",
            ),
            (
                "toronto-tax-water-relief",
                "Toronto homeowners with low income can also apply to cancel or defer property tax increases.",
                "an application by October 31",
            ),
        ],
    ),
    b(
        "toronto-tax-water-relief",
        name="Toronto property tax, water and garbage bill relief",
        short="Toronto property tax, water and solid waste relief (low-income seniors and people with disabilities)",
        level="city",
        type="B",
        sit=["senior", "disability", "behind"],
        lead="Toronto homeowners who are low-income seniors or people with disabilities can apply to cancel or defer property tax increases and get rebates on water and garbage bills. You must reapply every year.",
        max="Cancellation or deferral of the year's property tax increase, plus water and solid waste rebates (amounts depend on your bill)",
        period="2026 program year: apply by October 31, 2026",
        apply="Apply online or by paper form each year, with your Notice of Assessment",
        verified="2026-11-30",
        link=(
            "Property tax, water and solid waste relief (toronto.ca)",
            "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-water-solid-waste-relief-and-rebate-programs/property-tax-and-utility-relief-program/",
        ),
        q=qa(
            (
                "Four City of Toronto programs: the Property Tax Increase Cancellation Program, the Property Tax Increase Deferral Program, the Water Rebate Program and the Solid Waste Rebate Program. Approved relief is applied to your property tax or utility account.",
                "c",
                ["to_relief"],
            ),
            (
                "Homeowners who have owned and lived in the home as their main residence for at least a year before October 31, 2026, with no taxes owing from earlier years and the utility account paid in full, who are: 65 or older; or 60 to 64 and getting the GIS (or the Allowance if widowed); or getting disability benefits. Deferral and rebates also accept people over 50 getting a registered pension.",
                "c",
                ["to_relief"],
            ),
            (
                "Combined household income (all owners living at the home, and spouses) of $62,000 or less. For tax cancellation, the home's assessment must be under $975,000.",
                "c",
                ["to_relief", "to_relief_app"],
            ),
            ("Toronto homeowners; age must be reached by December 31 of the tax year.", "c", ["to_relief"]),
            (
                "Cancellation: the year's property tax increase is cancelled. Deferral: the increase is deferred. Water rebate: for metered homes using less than 400 cubic metres a year. Solid waste rebate: for small, medium or large bins or bag-only service. The City's page doesn't list dollar amounts.",
                "c",
                ["to_relief"],
            ),
            ("Yearly: you must reapply every year with supporting documents by the deadline.", "c", ["to_relief"]),
            (
                "The deadline was moved to October 31; the City can accept some late applications. Applying for earlier years isn't described.",
                "n",
                ["to_relief"],
            ),
            (
                "You can apply for more than one program on the same application. Separate from Ontario's Senior Homeowners' Property Tax Grant, which you claim on your tax return.",
                "c",
                ["to_relief", "oshptg"],
            ),
            (
                "An unaltered Notice of Assessment from the CRA for each owner living at the home; T4A slips for OAS, GIS or the Allowance if you have them; proof of age the first time (birth certificate or driver's licence); or proof of disability benefits (ODSP, CPP Disability, WSIB, EI sickness or private disability insurance).",
                "c",
                ["to_relief"],
            ),
            (
                "Apply online or with the paper application each year by October 31. Check your application's status in the City's Property Tax Lookup. Questions: call 311.",
                "c",
                ["to_relief", "to_relief_app"],
            ),
        ),
        notes=[
            "How deferred taxes are repaid (for example, when the home is sold) isn't explained on the City's page; ask the City before choosing deferral."
        ],
        works=[
            (
                "seniors-tax-credits",
                "Ontario's Senior Homeowners' Property Tax Grant gives up to $500 back through your tax return.",
                "age 64+ and a tax return",
            ),
            (
                "trillium",
                "The Ontario Energy and Property Tax Credit, part of the Ontario Trillium Benefit, also helps with property tax.",
                "a tax return with Form ON-BEN",
            ),
        ],
    ),
]

_edit(
    "cpp-disability",
    lambda x: x["works"].append(
        ("cpp-retirement", "At 65, CPP Disability changes to a CPP retirement pension automatically.", "")
    ),
)
_edit(
    "trillium",
    lambda x: x["works"].append(
        (
            "seniors-tax-credits",
            "Seniors who own their home: the Senior Homeowners' Property Tax Grant is applied for on the same form.",
            "age 64+ and property tax paid",
        )
    ),
)

SITUATIONS.append(
    {
        "id": "death",
        "icon": "leaf",
        "title": "Someone close to me has died",
        "intro": "Benefits don't start on their own after a death: each one needs an application, and some can only be paid back 12 months. Service Canada (1-800-277-9914) can tell you which ones apply.",
    }
)
