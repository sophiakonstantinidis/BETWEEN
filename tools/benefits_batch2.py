"""Benefits & Grants, Batch 2: Disability & Medical. From the approved review
(Between - Benefits & Grants: Batch 2 review, approved Nov 30, 2026).
Loaded by tools/benefits_data.py (exec'd into its namespace: uses S, b, qa, qx).
Labels: c confirmed, g good to know, n not stated, m partly confirmed, u unclear/unconfirmed.
"""

S.update(
    {
        "adp": ("Assistive Devices Program (Ontario)", "https://www.ontario.ca/page/assistive-devices-program"),
        "adp_mob": ("Mobility aids: Assistive Devices Program (Ontario)", "https://www.ontario.ca/page/mobility-aids"),
        "adp_hear": (
            "Hearing devices: Assistive Devices Program (Ontario)",
            "https://www.ontario.ca/page/hearing-devices",
        ),
        "adp_form": (
            "ADP mobility devices application information sheet, January 2025 (Ministry of Health)",
            "https://forms.mgcs.gov.on.ca/dataset/b1b9ec8c-bd67-4eb6-b510-08f54874c22f/resource/4e58f249-97f6-4908-bf25-c5e2bb9c5aba/download/2196-67e_info.pdf",
        ),
        "hvmp_on": (
            "Home and Vehicle Modification Program (Ontario)",
            "https://www.ontario.ca/page/home-and-vehicle-modification-program",
        ),
        "hvmp_dc": (
            "Ontario Home and Vehicle Modification Program (Disability Can, the program's operator)",
            "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program",
        ),
        "rdsp_cra": (
            "Registered disability savings plan (CRA)",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html",
        ),
        "rdsp_cra_el": (
            "RDSP eligibility and contributions (CRA)",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/eligibility-contributions.html",
        ),
        "rdsp": (
            "Registered Disability Savings Plan (Canada.ca)",
            "https://www.canada.ca/en/employment-social-development/programs/disability/savings.html",
        ),
        "rdsp_who": (
            "Who can open a plan and apply for grants and bonds (Canada.ca)",
            "https://www.canada.ca/en/employment-social-development/programs/disability/savings/rdsp.html",
        ),
        "rdsp_much": (
            "How much you could get in grants and bonds (Canada.ca)",
            "https://www.canada.ca/en/employment-social-development/programs/disability/savings/how-much.html",
        ),
        "acsd": (
            "Assistance for Children with Severe Disabilities (Ontario)",
            "https://www.ontario.ca/page/assistance-children-severe-disabilities-program",
        ),
        "mccss_reg": (
            "Regional offices, Ministry of Children, Community and Social Services (Ontario)",
            "https://www.ontario.ca/page/regional-offices-ministry-children-community-and-social-services",
        ),
        "odsp_health": (
            "ODSP health and disability benefits (Ontario)",
            "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits",
        ),
        "odsp_d912": (
            "ODSP directive 9.12: mandatory special necessities",
            "https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/912-mandatory-special",
        ),
        "ow_d72": (
            "Ontario Works directive 7.2: health benefits",
            "https://ontario.ca/document/ontario-works-policy-directives/72-health-benefits",
        ),
        "ow_d71": (
            "Ontario Works directive 7.1: summary of benefits",
            "https://www.ontario.ca/document/ontario-works-policy-directives/71-summary-benefits",
        ),
        "ow_health": (
            "Ontario Works health-related benefits (Ontario)",
            "https://www.ontario.ca/page/ontario-works-health-related-benefits",
        ),
        "to_ow_mt": (
            "Ontario Works medical transportation policy (City of Toronto)",
            "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/policies-and-procedures/medical-transportation",
        ),
        "wt_gen": ("Wheel-Trans general information (TTC)", "https://www.ttc.ca/wheel-trans/general-information"),
        "wt_el": (
            "Wheel-Trans eligibility categories (TTC)",
            "https://www.ttc.ca/en/wheel-trans/eligibility-categories",
        ),
        "wt_app": ("Wheel-Trans eligibility application (TTC)", "https://www.ttc.ca/wheel-trans/WT-Application"),
        "wt_fare": (
            "Wheel-Trans fare payment policy (TTC)",
            "https://www.ttc.ca/wheel-trans/wheel-trans-policies/fare-payment-policy",
        ),
        "ssah": ("Special Services at Home (Ontario)", "https://www.ontario.ca/page/special-services-home"),
        "passport": (
            "Passport program for adults with a developmental disability (Ontario)",
            "https://www.ontario.ca/page/passport-program-adults-developmental-disability",
        ),
        "passport_g": (
            "Passport Program guidelines (Ontario)",
            "https://www.ontario.ca/page/passport-program-guidelines",
        ),
        "tdp": (
            "Get help with high prescription drug costs: Trillium Drug Program (Ontario)",
            "https://www.ontario.ca/page/get-help-high-prescription-drug-costs",
        ),
        "cppd": (
            "CPP disability benefits: overview (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html",
        ),
        "cppd_el": (
            "CPP disability benefits: eligibility (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-disability-benefit/eligibility.html",
        ),
        "cppd_amt": (
            "CPP disability benefits: how much you could receive (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/benefit-amount.html",
        ),
        "cpp_amts": (
            "CPP pensions and benefits monthly amounts (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html",
        ),
        "cppd_recv": (
            "CPP disability benefits: receiving your benefit (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/receive-benefits.html",
        ),
        "cppd_apply": (
            "CPP disability benefits: apply (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/apply.html",
        ),
        "cppd_after": (
            "CPP disability benefits: after you apply (Canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/after-apply.html",
        ),
        "metc": (
            "Lines 33099 and 33199: eligible medical expenses (CRA)",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html",
        ),
        "rmes": (
            "Line 45200: refundable medical expense supplement (CRA)",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45200-refundable-medical-expense-supplement.html",
        ),
        "hatc": (
            "Line 31285: home accessibility expenses (CRA)",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html",
        ),
        "cra_b25": (
            "Budget 2025: CRA information on select measures",
            "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/federal-government-budgets/budget-2025-cra-information-select-measures.html",
        ),
        "to_emp": (
            "Employment seekers in financial need: health benefits when leaving Ontario Works (City of Toronto)",
            "https://www.toronto.ca/community-people/employment-social-support/employment-support/employment-seekers-in-financial-need",
        ),
        "app": (
            "Get an accessible parking permit (Ontario)",
            "https://www.ontario.ca/page/get-accessible-parking-permit",
        ),
    }
)

BENEFITS += [
    b(
        "adp",
        name="Assistive Devices Program",
        short="Assistive Devices Program (ADP)",
        level="provincial",
        type="C",
        sit=["disability", "medical", "children"],
        lead="Ontario pays most of the cost of equipment such as wheelchairs, hearing aids and visual aids for people with a long-term physical disability. Your income isn't considered.",
        max="Usually 75% of the approved cost; up to 100% for people on Ontario Works, ODSP or ACSD",
        period="Current on November 30, 2026 (the ADP page shows no effective date)",
        apply="Through an ADP-registered professional and vendor, before you buy",
        verified="2026-11-30",
        link=("Assistive Devices Program (ontario.ca)", "https://www.ontario.ca/page/assistive-devices-program"),
        q=qa(
            (
                "Help paying for customized equipment and specialized supplies, like wheelchairs, hearing aids and ostomy supplies, for people with long-term physical disabilities.",
                "c",
                ["adp"],
            ),
            (
                'An Ontario resident with a valid Ontario health card and a physical disability that needs the equipment for 6 months or longer, who meets the medical criteria for that device. Not for items already covered by WSIB, or by Veterans Affairs Canada for Group "A" veterans.',
                "c",
                ["adp"],
            ),
            ('None. The program says: "We do not consider your income."', "c", ["adp"]),
            (
                "Ontario residents of any age with a health card. Some devices, such as hearing aids, have separate steps for people 18 and under.",
                "c",
                ["adp", "adp_hear"],
            ),
            (
                "Usually 75% of the approved price; you pay 25%. Some devices have a set maximum instead, for example hearing aids: 75% up to $500 per side. People receiving Ontario Works, ODSP or Assistance for Children with Severe Disabilities can get up to 100%.",
                "c",
                ["adp", "adp_hear"],
            ),
            (
                "Per device. You can ask for a replacement if your needs change, it no longer fits, or it's worn out and can't be repaired at a reasonable cost. Lost or misused devices aren't replaced. Supply grants can be paid once or more a year. The pages don't set a fixed replacement schedule.",
                "c",
                ["adp", "adp_mob"],
            ),
            ("No. If you buy before the steps are done, the program pays nothing.", "c", ["adp_mob", "adp_hear"]),
            (
                "Ontario Works, ODSP and ACSD raise coverage to up to 100%. ADP can't pay for an item WSIB or Veterans Affairs already covers. Covered categories: artificial eyes and facial prosthetics, communication aids, orthotic braces and compression garments, diabetes equipment, enteral feeding and ostomy supplies, hearing devices, home oxygen, mobility aids, breast and limb prostheses, respiratory equipment, ventilators, visual aids. Not covered (examples): repairs, batteries, stair lifts, bath aids, hospital beds, ramps and renovations, incontinence supplies.",
                "c",
                ["adp"],
            ),
            (
                "Your health card and the device's application form, completed with an ADP-registered professional, such as an occupational therapist or physiotherapist for mobility aids, or an audiologist for hearing aids.",
                "c",
                ["adp_mob", "adp_hear"],
            ),
            (
                "Get assessed by an ADP-registered professional, fill in the form with them, choose an ADP-registered vendor, and the vendor sends it in. Do this before buying. ADP aims to decide within 8 weeks; you can appeal a refusal. Email adp@ontario.ca for a list of registered professionals. Phone (from ADP application forms): 416-327-8804 or 1-800-268-6021, TTY 1-800-387-5559.",
                "c",
                ["adp_mob", "adp_form"],
            ),
        ),
        notes=[
            "ADP's main page lists email (adp@ontario.ca), fax and mail but no phone number. The phone numbers above are printed on the Ministry of Health's own ADP application forms (January 2025)."
        ],
        noteSrc=["adp_form"],
        works=[
            (
                "hvmp",
                "For ramps, lifts and home or vehicle changes ADP doesn't cover, look at the Home and Vehicle Modification Program.",
                "ADP and other funding used first, and the program's income limits",
            ),
            (
                "odsp",
                "On ODSP? ADP can cover up to 100%, and ODSP may help with costs ADP doesn't.",
                "approval from your ODSP office before buying",
            ),
        ],
    ),
    b(
        "hvmp",
        name="Home and Vehicle Modification Program",
        short="Home and Vehicle Modification Program (HVMP)",
        level="provincial",
        levelNote="Government of Ontario, run by Disability Can (formerly March of Dimes Canada)",
        type="C",
        sit=["disability", "medical", "senior"],
        lead="Ontario-funded grants for ramps, lifts, accessible bathrooms and vehicle changes, so people with mobility disabilities can stay safely at home and in their communities.",
        max="Up to $15,000 for your home (lifetime) and up to $15,000 for a vehicle (every 10 years)",
        period="Current on November 30, 2026 (no effective date shown)",
        apply="Send an application package to Disability Can: 1-877-369-4867 or hvmp@marchofdimes.ca",
        verified="2026-11-30",
        link=(
            "Disability Can: Home and Vehicle Modification Program",
            "https://disabilitycan.ca/program/ontario-home-and-vehicle-modification-program",
        ),
        q=qa(
            (
                "Funding for basic home or vehicle modifications for children and adults, including seniors, whose disability limits their mobility. Ontario pays for it; Disability Can (formerly March of Dimes Canada) runs it.",
                "c",
                ["hvmp_on", "hvmp_dc"],
            ),
            (
                "A permanent Ontario resident in financial need, with a permanent, ongoing or recurring disability that limits mobility and makes daily activities, or getting to medical care, difficult. You must use any other public or private funding first.",
                "c",
                ["hvmp_on", "hvmp_dc"],
            ),
            (
                "There are household income limits, and households above certain incomes may need to pay part of the cost. Disability Can confirms your share; Between doesn't publish the contribution table because the method isn't clear on the program's page. No asset test is stated.",
                "u",
                ["hvmp_on", "hvmp_dc"],
            ),
            ("Any age; permanent Ontario resident.", "c", ["hvmp_on"]),
            (
                "Home: up to $15,000 in your lifetime for modifications, adaptations and devices. Vehicle: up to $15,000 every 10 years. Funding isn't guaranteed; it depends on eligibility, assessed need and available money.",
                "c",
                ["hvmp_dc"],
            ),
            ("One-time for the home (lifetime maximum); once every 10 years for a vehicle.", "c", ["hvmp_dc"]),
            ("No. Work started before approval isn't paid for.", "c", ["hvmp_dc"]),
            (
                "A last resort: other funding, such as the Assistive Devices Program or insurance, must be used first. Covers basic, essential changes like ramps, lifts and stairlifts, wider doors, bathroom and kitchen changes, roll-in showers, vehicle hand controls, lifts and seating, plus assessment, installation and training costs.",
                "c",
                ["hvmp_on", "hvmp_dc"],
            ),
            (
                "Application form; latest Notice of Assessment; an occupational therapist's assessment or a Verification of Disability form; detailed quotes; property tax bill or landlord approval if needed; photos or drawings for some projects. For vehicles also: licence, ownership, insurance, photos and a safety certificate.",
                "c",
                ["hvmp_dc"],
            ),
            (
                "Fill in the application (regular or large print), gather documents and quotes, and send the package to Disability Can. Phone 1-877-369-4867 or email hvmp@marchofdimes.ca, Monday to Friday, 9 a.m. to 4:30 p.m.",
                "c",
                ["hvmp_dc"],
            ),
        ),
        works=[
            (
                "adp",
                "Use the Assistive Devices Program first for equipment it covers.",
                "ADP's medical criteria and an ADP-registered professional",
            ),
            (
                "medical-tax-credits",
                "Accessibility renovations may also count for the Home Accessibility Tax Credit.",
                "age 65+ or Disability Tax Credit approval, and a tax return",
            ),
        ],
    ),
    b(
        "rdsp",
        name="Registered Disability Savings Plan",
        short="Registered Disability Savings Plan (RDSP)",
        level="federal",
        type="C",
        sit=["disability", "children"],
        lead="A long-term savings plan for people approved for the Disability Tax Credit. The government adds up to $3,500 a year in grants and, for lower-income families, up to $1,000 a year in bonds without any contribution.",
        max="Grant up to $3,500 a year and bond up to $1,000 a year (lifetime: $70,000 grant, $20,000 bond)",
        period="2026 amounts (based on 2024 family income)",
        apply="Open a plan at a participating bank or credit union and apply for the grant and bond there",
        verified="2026-11-30",
        link=(
            "RDSP (canada.ca)",
            "https://www.canada.ca/en/employment-social-development/programs/disability/savings.html",
        ),
        q=qa(
            (
                "A savings plan to help a person approved for the Disability Tax Credit save for long-term financial security. The government can add grants and bonds.",
                "c",
                ["rdsp_cra", "rdsp"],
            ),
            (
                "The person the plan is for must be approved for the Disability Tax Credit, have a SIN, be a resident of Canada, and open the plan by December 31 of the year they turn 59.",
                "c",
                ["rdsp_who"],
            ),
            (
                "No limit to open a plan. Grants and bonds depend on family income from the tax return two years earlier (2024 income for 2026): parents' income for a child, and from age 19 the person's own and their spouse's.",
                "c",
                ["rdsp_much"],
            ),
            (
                "Open by the end of the year you turn 59. Grants and bonds are paid only until December 31 of the year you turn 49. You must be a Canadian resident when the plan is opened and when each contribution is made.",
                "c",
                ["rdsp_who", "rdsp_cra_el"],
            ),
            (
                "2026 grant: if family income is $117,045 or less, $3 for each $1 on the first $500 saved and $2 for each $1 on the next $1,000, so up to $3,500 for $1,500 saved; above $117,045, $1 for each $1 up to $1,000. Bond, no contribution needed: $1,000 a year if family income is $38,237 or less, reduced up to $58,523, none above. Lifetime limits: $70,000 grant, $20,000 bond, $200,000 contributions.",
                "c",
                ["rdsp_much"],
            ),
            (
                "Grants and bonds can be paid each year while you qualify. Taking money out within 10 years of the last grant or bond can mean paying some back.",
                "c",
                ["rdsp"],
            ),
            (
                'Yes, a "carry-forward" for up to 10 past years of Disability Tax Credit approval: up to $11,000 in bonds when the plan opens (no contribution needed) and up to $10,500 in grants in a year (contributions needed).',
                "c",
                ["rdsp_much"],
            ),
            (
                "The federal page says money in the plan doesn't affect eligibility for provincial or territorial benefits, such as Ontario Works and ODSP. Federal benefits aren't covered on that page. The grant, bond and growth are taxable when withdrawn; your own contributions aren't.",
                "c",
                ["rdsp_who", "rdsp_cra"],
            ),
            (
                "SINs for the person and the plan holder, and Disability Tax Credit approval. For grants and bonds, tax returns filed for at least the two previous years.",
                "c",
                ["rdsp_who", "rdsp_much"],
            ),
            (
                "Get Disability Tax Credit approval, then open a plan at a participating bank or credit union and apply for the grant and bond there. Adults who can sign a contract open their own plan; for a child, a parent or legal representative does. Questions: 1-800-622-6232.",
                "c",
                ["rdsp_who"],
            ),
        ),
        works=[
            ("dtc", "You need Disability Tax Credit approval first.", "a medical practitioner to complete Form T2201")
        ],
    ),
    b(
        "acsd",
        name="Assistance for Children with Severe Disabilities",
        short="Assistance for Children with Severe Disabilities (ACSD)",
        level="provincial",
        type="C",
        sit=["children", "disability"],
        lead="Monthly help for parents with the extra costs of raising a child under 18 with a severe disability, plus health coverage for the child such as full Assistive Devices Program coverage, dental and vision care.",
        max="$25 to $678 a month",
        period="Maximum from July 1, 2026 (adjusted each July)",
        apply="Online, or a paper form to your Ministry of Children, Community and Social Services regional office",
        verified="2026-11-30",
        link=("ACSD (ontario.ca)", "https://www.ontario.ca/page/assistance-children-severe-disabilities-program"),
        q=qa(
            (
                "Monthly help for parents and guardians with some of the extra costs of caring for a child with a severe disability.",
                "c",
                ["acsd"],
            ),
            (
                "A parent or guardian of a child under 18 who lives at home and has a severe disability, with household income of $77,640 or less, plus other criteria.",
                "c",
                ["acsd"],
            ),
            (
                "Household income of $77,640 or less. The amount depends on income, family size, how severe the disability is and extra disability costs; the page doesn't explain the calculation. No asset limit is mentioned.",
                "c",
                ["acsd"],
            ),
            ("Child under 18, living at home in Ontario.", "c", ["acsd"]),
            (
                "$25 to $678 a month. The maximum rose 1.9% on July 1, 2026 and is adjusted for inflation each July. The child can also get: the Assistive Devices Program assessment and your 25% share, batteries and repairs for mobility devices, prescription drugs (OHIP+), dental care (Healthy Smiles Ontario), hearing aids and vision care including glasses.",
                "c",
                ["acsd"],
            ),
            (
                "Monthly. It helps with travel to medical and disability-related appointments, special shoes and clothing, and parental relief such as respite.",
                "c",
                ["acsd"],
            ),
            ("The official page doesn't say.", "n", []),
            (
                "The Canada Disability Benefit isn't counted as income for ACSD. Whether the Canada Child Benefit or the Child Disability Benefit affects ACSD isn't stated on the page.",
                "n",
                ["acsd"],
            ),
            ("The official page doesn't list them.", "n", []),
            (
                "Apply online (save and finish within 90 days) or send a paper form to your regional office; one application per child. A community agency, health professional, social worker, family member or friend can help. To disagree with a decision, ask for an internal review within 30 days, then appeal to the Social Benefits Tribunal. For questions, contact your regional office (see link below).",
                "c",
                ["acsd", "mccss_reg"],
            ),
        ),
        works=[
            (
                "child-disability",
                "You might also get the Child Disability Benefit with the Canada Child Benefit.",
                "Disability Tax Credit approval for the child",
            ),
            (
                "ssah",
                "You might also get Special Services at Home for respite and activities.",
                "a separate application",
            ),
            ("adp", "ACSD raises Assistive Devices Program coverage to up to 100%.", "the device's medical criteria"),
        ],
    ),
    b(
        "child-disability",
        name="Child Disability Benefit",
        short="Child Disability Benefit",
        level="federal",
        type="C",
        sit=["children", "disability"],
        svc="svc-ccb",
        lead="A tax-free extra payment for each child under 18 approved for the Disability Tax Credit, added automatically to the Canada Child Benefit.",
        max="Up to $290 a month ($3,480 a year) per eligible child",
        period="July 2026 to June 2027",
        apply="No separate application: paid automatically once the child is approved for the Disability Tax Credit",
        verified="2026-11-30",
        link=(
            "Child disability benefit (canada.ca)",
            "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html",
        ),
        q=qa(
            (
                "A tax-free monthly payment for families caring for a child under 18 with a severe and prolonged impairment in physical or mental functions.",
                "c",
                ["cdisb"],
            ),
            (
                "You're eligible for the Canada Child Benefit, and the child is approved for the Disability Tax Credit.",
                "c",
                ["cdisb"],
            ),
            (
                "No asset test. Reduced when adjusted family net income is over $82,847: by 3.2% of the income above that line for one eligible child, 5.7% for two or more.",
                "c",
                ["cdisb"],
            ),
            ("Child under 18; the Canada Child Benefit residency rules apply.", "c", ["cdisb", "ccb_before"]),
            ("Up to $3,480 a year ($290 a month) for each eligible child, July 2026 to June 2027.", "c", ["cdisb"]),
            ("Monthly. Not tied to set expenses; the family decides how to use it.", "c", ["cdisb"]),
            (
                "Yes. The CRA automatically calculates the current and two previous benefit years; earlier years need a written request to your tax centre.",
                "c",
                ["cdisb"],
            ),
            (
                "Requires the Canada Child Benefit. ODSP doesn't count federal child benefits as income. The CRA page doesn't address other programs, and the ACSD page doesn't say whether ACSD counts it as income.",
                "n",
                ["cdisb", "odsp_d514"],
            ),
            (
                "Disability Tax Credit approval for the child (Form T2201) and Canada Child Benefit registration.",
                "c",
                ["cdisb"],
            ),
            (
                "If you already get the Canada Child Benefit for a child approved for the Disability Tax Credit, it's paid automatically.",
                "c",
                ["cdisb"],
            ),
        ),
        notes=[
            "Not the same as the Canada Disability Benefit. Child Disability Benefit: for children under 18, paid automatically with the Canada Child Benefit. Canada Disability Benefit: for adults 18 to 64, applied for separately."
        ],
        works=[
            (
                "dtc",
                "The child needs Disability Tax Credit approval first.",
                "a medical practitioner to complete Form T2201",
            ),
            ("ccb-ocb", "It's paid together with the Canada Child Benefit.", "a tax return filed every year"),
            (
                "acsd",
                "You might also get Assistance for Children with Severe Disabilities.",
                "household income of $77,640 or less",
            ),
        ],
    ),
    b(
        "medical-travel",
        name="Getting to Medical Appointments",
        short="Getting to Medical Appointments",
        level="provincial",
        levelNote="ODSP and Ontario Works (Ontario), and TTC Wheel-Trans (City of Toronto)",
        type="C",
        sit=["disability", "medical"],
        lead="Three kinds of help in Toronto: ODSP and Ontario Works pay medical travel costs of about $15 or more a month, and TTC Wheel-Trans gives door-to-door accessible rides at the regular TTC fare.",
        max="ODSP and Ontario Works: your medical travel costs of about $15 or more a month. Wheel-Trans: a regular TTC fare, and a support person can ride free",
        period="Current on November 30, 2026",
        apply="ODSP or Ontario Works: ask your caseworker before you travel. Wheel-Trans: TTC application, 416-393-4111",
        verified="2026-11-30",
        link=("TTC Wheel-Trans (ttc.ca)", "https://www.ttc.ca/WheelTrans"),
        sections=[
            (
                "On ODSP: medical transportation",
                [
                    (
                        "Who qualifies?",
                        "ODSP recipients and their families who spend $15 or more a month getting to appointments with an approved health care professional, such as a doctor, dentist or nurse. Mental health therapy, counselling and drug or alcohol recovery groups may also count.",
                        "c",
                        ["odsp_health", "odsp_d912"],
                    ),
                    (
                        "How much?",
                        "Your travel costs, at the most economical option, when they're $15 or more in the month and nobody else repays them.",
                        "c",
                        ["odsp_d912"],
                    ),
                    (
                        "Back pay?",
                        "Talk to your ODSP worker before spending money. In an emergency, keep your receipts and show them to your worker.",
                        "c",
                        ["odsp_health"],
                    ),
                    (
                        "How to apply",
                        "Ask your ODSP caseworker for the Mandatory Special Necessities request form; a health professional confirms the need.",
                        "c",
                        ["odsp_health"],
                    ),
                    (
                        "After you leave ODSP",
                        "People who leave ODSP because of other income and have high health costs may keep medical travel and other health coverage through the Extended Health Benefit.",
                        "c",
                        ["odsp_health"],
                    ),
                ],
            ),
            (
                "On Ontario Works: travel for medical purposes",
                [
                    (
                        "Who qualifies?",
                        "Ontario Works recipients and their families, when medical travel costs are more than $15 in a month and a health provider confirms the need. In Toronto this includes treatment from regulated health professionals and drug and alcohol recovery programs.",
                        "c",
                        ["ow_d72", "to_ow_mt"],
                    ),
                    (
                        "How much?",
                        "Actual costs. A personal car is paid at 40 cents per km (outside Northern Ontario). For ongoing appointments, a monthly amount equal to a transit pass can be issued. Nothing extra is paid if another source already covers the travel.",
                        "c",
                        ["ow_d72", "to_ow_mt"],
                    ),
                    (
                        "The $15 rule",
                        'Ontario\'s rule says costs that "exceed $15"; Toronto\'s policy page (updated April 1, 2019) says "$15 or more". Your caseworker confirms which applies.',
                        "u",
                        ["ow_d72", "to_ow_mt"],
                    ),
                    ("How to apply", "Ask your Ontario Works caseworker.", "c", ["ow_d72"]),
                ],
            ),
            (
                "TTC Wheel-Trans and the Support Person Assistance Card",
                [
                    (
                        "What is it?",
                        "The TTC's door-to-door accessible transit for people with disabilities, anywhere in Toronto, using accessible buses and contracted taxis.",
                        "c",
                        ["wt_gen"],
                    ),
                    (
                        "Who qualifies?",
                        "People whose disability (physical, sensory, cognitive or mental health, permanent or temporary) stops them using regular transit for all or part of a trip. It isn't based on disability type, income or age. Three categories: unconditional, conditional (for example in bad weather or to places that aren't accessible) and temporary.",
                        "c",
                        ["wt_el", "wt_app"],
                    ),
                    (
                        "How much?",
                        "A regular TTC fare for each trip. With a Support Person Assistance Card, one support person rides free on the TTC and Wheel-Trans; the card belongs to the person with the disability.",
                        "c",
                        ["wt_fare", "wt_app"],
                    ),
                    (
                        "How to apply",
                        "Get the form at ttc.ca/wheel-trans, by calling 416-393-4111 or by emailing WTCS@ttc.ca. Send it by email (WTEligibility@ttc.ca), fax (416-338-0126) or mail. You may be asked to attend an in-person assessment. Apply for the Support Person Assistance Card in the optional section of the same form.",
                        "c",
                        ["wt_app"],
                    ),
                    ("How long does a decision take?", "The TTC's pages don't say.", "n", []),
                    (
                        "Do ODSP or Ontario Works pay Wheel-Trans fares?",
                        "Not stated. Ask your caseworker whether Wheel-Trans fares count as medical travel.",
                        "n",
                        [],
                    ),
                ],
            ),
        ],
        related=[
            (
                "Pay less for the TTC (Fair Pass)",
                "#/guide/fair-pass",
                "Low-income Toronto residents can get a discount on TTC and Wheel-Trans fares.",
            )
        ],
        works=[
            (
                "acsd",
                "Families of children with severe disabilities can get help with travel to appointments through ACSD.",
                "household income of $77,640 or less",
            ),
            (
                "parking-permit",
                "If you drive, you might also get an Accessible Parking Permit.",
                "a health practitioner's certification",
            ),
        ],
    ),
    b(
        "ssah",
        name="Special Services at Home",
        short="Special Services at Home (SSAH)",
        level="provincial",
        type="C",
        sit=["children", "disability"],
        lead="Funding for families caring for a child with a developmental or physical disability, for respite, skill-building and activities that help the child and family.",
        max="No published amount: set by assessed need and available funding",
        period="Funding period April 1, 2025 to March 31, 2026 (claims by March 31, 2027)",
        apply="Online, or a paper form to your Ministry of Children, Community and Social Services regional office",
        verified="2026-11-30",
        link=("Special Services at Home (ontario.ca)", "https://www.ontario.ca/page/special-services-home"),
        q=qa(
            (
                "Funding for families caring for a child with a developmental and/or physical disability, for services and supports that help the child and family do what matters to them.",
                "c",
                ["ssah"],
            ),
            (
                "A child under 18 who needs extra support beyond what's typical for their age because of a disability, lives in Ontario, is legally entitled to live in Canada, and lives at home (or separately without government-funded residential services). A regulated health professional documents the limitations.",
                "c",
                ["ssah"],
            ),
            ("The official page doesn't mention an income or asset test.", "n", []),
            ("Under 18; Ontario resident. Infants without a diagnosis are reassessed at about age 6.", "c", ["ssah"]),
            (
                'No amount is published. It\'s a discretionary program: funding is set at review, "according to available resources".',
                "c",
                ["ssah"],
            ),
            (
                "Funding each year (April 1 to March 31). Eligibility is generally decided once; report big changes with a change-in-circumstance application. Covers day-to-day help (sensory items, self-care, tutoring), activities (hobbies, social activities, fitness, planning) and respite (respite workers, camp, before- and after-school care, caregiver training).",
                "c",
                ["ssah"],
            ),
            (
                "Mostly reimbursement: you pay, then claim. Claims for April 1, 2025 to March 31, 2026 are due by March 31, 2027, and take about 30 business days. Retroactive funding isn't mentioned.",
                "c",
                ["ssah"],
            ),
            (
                "Can't pay for anything another government program funds, including Assistive Devices Program or HVMP items and their co-pays. Also not: food, housing, phone and internet, dental, private school, transportation, therapies (ABA, speech, OT, PT, counselling) or assessments.",
                "c",
                ["ssah"],
            ),
            (
                "A regulated health professional's description of the child's limitations (or, for infants, a statement about delay); proof of Ontario residency and legal status; proof of age such as a birth certificate, health card or passport. For claims: receipts or invoices.",
                "c",
                ["ssah"],
            ),
            (
                "Apply online (save and finish within 90 days) or send a paper form to your regional office. One application per child, made by one parent with decision-making responsibility.",
                "c",
                ["ssah", "mccss_reg"],
            ),
        ),
        notes=[
            "SSAH ends at 18. Adults with a developmental disability can apply for Passport through Developmental Services Ontario."
        ],
        works=[
            (
                "acsd",
                "You might also get Assistance for Children with Severe Disabilities.",
                "household income of $77,640 or less",
            ),
            (
                "passport",
                "At 18, Passport is the adult program for people with a developmental disability.",
                "eligibility through Developmental Services Ontario",
            ),
        ],
    ),
    b(
        "passport",
        name="Passport",
        short="Passport",
        level="provincial",
        type="C",
        sit=["disability"],
        lead="Funding that adults with a developmental disability, and their caregivers, use for community activities, life skills, support workers and respite. You pay, then get reimbursed.",
        max="$5,665 a year for everyone eligible; up to $45,604 a year based on assessed need",
        period="Current on November 30, 2026 (claim deadline March 31, 2027)",
        apply="Contact Developmental Services Ontario (DSO)",
        verified="2026-11-30",
        link=(
            "Passport program (ontario.ca)",
            "https://www.ontario.ca/page/passport-program-adults-developmental-disability",
        ),
        q=qa(
            (
                "Funding for adults with a developmental disability to take part in their community and live as independently as possible, plus respite for their caregivers. It works by reimbursement.",
                "c",
                ["passport"],
            ),
            (
                "Ontario residents 18 or older with a developmental disability confirmed by a registered psychologist or psychological associate, who are still in school and need support to take part in the community, or have left school and live with family or in a supportive arrangement. Caregivers may qualify for respite.",
                "c",
                ["passport"],
            ),
            ("The official page doesn't mention an income or asset test.", "n", []),
            ("18 or older; Ontario resident.", "c", ["passport"]),
            (
                "$5,665 a year for everyone eligible. More, up to $45,604 a year, through an extra application, based on assessed need and available funding. Extra funding is offered from a waitlist ordered by need, not by how long you've waited.",
                "c",
                ["passport"],
            ),
            (
                "A yearly amount, reimbursed against receipts and invoices. Covers community classes and recreation, work, volunteer and daily-life skills, hiring a support worker, person-directed planning, and caregiver respite.",
                "c",
                ["passport", "passport_g"],
            ),
            (
                "Reimbursement only, up to your yearly amount; the page refers to a claim deadline of March 31, 2027.",
                "c",
                ["passport"],
            ),
            ("How ODSP treats Passport money isn't stated on the Passport page.", "n", []),
            (
                "Confirmation of a developmental disability from a registered psychologist or psychological associate; receipts and invoices for claims. Other documents aren't listed.",
                "c",
                ["passport"],
            ),
            (
                'Contact your local Developmental Services Ontario office (Ontario\'s page links to "Find your local DSO"). DSO confirms eligibility and connects you with a Passport agency.',
                "c",
                ["passport"],
            ),
        ),
        works=[
            ("ssah", "Before 18, families can use Special Services at Home.", "a child under 18"),
            (
                "odsp",
                "Adults with a developmental disability may also qualify for ODSP.",
                "ODSP's financial and disability rules",
            ),
        ],
    ),
    b(
        "trillium-drug",
        name="Trillium Drug Program",
        short="Trillium Drug Program",
        level="provincial",
        type="C",
        sit=["medical", "lowpay"],
        guide="prescriptions",
        lead="Help with high prescription drug costs for people who don't have full drug coverage. After a yearly deductible of about 4% of household income, you pay up to $2 per prescription.",
        max="Your eligible drug costs after the deductible; up to $2 per prescription",
        period="Program year August 1 to July 31",
        apply="Online application, or a paper form: 416-642-3038 or 1-800-575-5386",
        verified="2026-11-30",
        link=(
            "Trillium Drug Program (ontario.ca)",
            "https://www.ontario.ca/page/get-help-high-prescription-drug-costs",
        ),
        q=qa(
            (
                "Help with prescription drug costs for people whose costs are high compared with their income.",
                "c",
                ["tdp"],
            ),
            (
                "Ontario residents with a valid health card who don't already qualify for the Ontario Drug Benefit, don't have insurance paying 100% of their drugs, and spend about 4% or more of after-tax household income on prescriptions.",
                "c",
                ["tdp"],
            ),
            (
                "No income cut-off. The deductible is about 4% of household income, based on net income on line 236 of your Notice of Assessment, minus any RDSP withdrawals.",
                "c",
                ["tdp"],
            ),
            (
                "Ontario residents with a health card. People on Ontario Works or ODSP, 65 or older, or under 25 without a private plan are usually covered already through the Ontario Drug Benefit or OHIP+.",
                "c",
                ["tdp"],
            ),
            (
                "Covers drugs on the Ontario Drug Benefit list after you pay the deductible; then you pay up to $2 per prescription for the rest of the program year.",
                "c",
                ["tdp"],
            ),
            (
                "Program year August 1 to July 31. The deductible is split into four quarterly amounts; unpaid amounts carry into the next quarter but not the next year.",
                "c",
                ["tdp"],
            ),
            (
                "Yes for the year just ended: apply by September 30 to be repaid for eligible drugs from the previous program year.",
                "c",
                ["tdp"],
            ),
            (
                "Not for people who already qualify for the Ontario Drug Benefit. Only costs your household pays itself count toward the deductible.",
                "c",
                ["tdp"],
            ),
            (
                "Household income comes from your Notice of Assessment. Other documents aren't listed on the page.",
                "n",
                ["tdp"],
            ),
            (
                "Apply online, or get a paper form by calling 416-642-3038 (Toronto) or 1-800-575-5386, or emailing trillium@ontariodrugbenefit.ca.",
                "c",
                ["tdp"],
            ),
        ),
        notes=[
            "Not the same as the Ontario Trillium Benefit, which is a tax-time payment for rent or property tax, energy and sales tax."
        ],
        works=[
            (
                "medical-tax-credits",
                "Drug costs you pay yourself can also count as medical expenses on your tax return.",
                "receipts, and costs above the tax credit threshold",
            )
        ],
    ),
    b(
        "cpp-disability",
        name="CPP Disability",
        short="CPP Disability",
        level="federal",
        type="C",
        sit=["disability"],
        lead="A monthly payment for people under 65 who paid into the Canada Pension Plan and can't work regularly at any job because of a disability.",
        max="Up to $1,741.20 a month, plus $307.81 a month for each eligible child",
        period="2026 amounts",
        apply="Online through My Service Canada Account, by mail, or in person, plus a medical report",
        verified="2026-11-30",
        link=(
            "CPP disability benefits (canada.ca)",
            "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html",
        ),
        q=qa(
            (
                "A monthly payment for people who paid into the Canada Pension Plan and can't work because of a disability.",
                "c",
                ["cppd"],
            ),
            (
                "You must meet three requirements: age; a mental or physical disability that stops you from working at any job regularly and is long-term or likely to cause death; and CPP contributions in 4 of the 6 years before the disability stopped you working (or 3 of the 6 if you contributed for 25 years or more). People who applied late may still qualify.",
                "c",
                ["cppd_el"],
            ),
            (
                "No family income or asset test. If you work, tell Service Canada when you earn more than $7,400 before tax in 2026; earning about $20,971 or more likely ends eligibility.",
                "c",
                ["cppd_recv"],
            ),
            (
                "Over 18 and under 65. If you live in Quebec, or worked only there, apply to the Quebec Pension Plan instead. At 65 it changes into a CPP retirement pension.",
                "c",
                ["cppd", "cppd_el", "cppd_recv"],
            ),
            (
                "2026: a basic $610.46 plus an amount based on your contributions, up to $1,741.20 a month. Children of a CPP Disability recipient can get $307.81 a month each (under 18, or 18 to 24 and in school full time; $153.91 part time).",
                "c",
                ["cppd_amt", "cpp_amts"],
            ),
            ("Monthly. Service Canada may review your eligibility from time to time.", "c", ["cppd_recv"]),
            (
                "Payments start 4 months after your disability is found to be severe and prolonged, and up to 11 months can be paid back from the date your application was received.",
                "c",
                ["cppd_recv"],
            ),
            (
                "ODSP counts CPP Disability as income and deducts it; CPP benefits paid for children are exempt. Whether CPP Disability affects the Canada Disability Benefit isn't stated on these pages.",
                "n",
                ["odsp_d51", "odsp_d514"],
            ),
            (
                "The application and a medical report (form ISP-2519) from your health care professional. Service Canada pays up to $85 toward the report.",
                "c",
                ["cppd_apply"],
            ),
            (
                "Apply online through My Service Canada Account, by mail or in person, then send the medical form. Service Canada aims to decide within 120 days (5 days for a terminal illness, 30 for a grave condition). To disagree, ask for a reconsideration in writing within 90 days.",
                "c",
                ["cppd_apply", "cppd_after"],
            ),
        ),
        works=[
            (
                "odsp",
                "If you're also in financial need, you can apply for ODSP; ODSP deducts CPP Disability as income.",
                "ODSP's financial and disability rules",
            ),
            (
                "dtc",
                "You might also qualify for the Disability Tax Credit; it has its own definition of disability.",
                "Form T2201 completed by a medical practitioner",
            ),
        ],
    ),
    b(
        "medical-tax-credits",
        name="Medical tax credits",
        short="Medical tax credits: Medical Expense and Home Accessibility",
        level="federal",
        type="A",
        sit=["medical", "disability", "senior"],
        lead="Two federal tax credits that lower the income tax you owe. The Medical Expense Tax Credit is for anyone's medical costs above a threshold. The Home Accessibility Tax Credit is only for accessibility renovations, for people 65+ or approved for the Disability Tax Credit.",
        max="Medical expenses: costs above 3% of net income or $2,834, whichever is less. Home accessibility: up to $20,000 of renovation costs a year",
        period="2025 tax year (the latest the CRA publishes)",
        apply="Claim on your tax return: lines 33099/33199 (medical) and line 31285 (home accessibility)",
        verified="2026-11-30",
        link=(
            "Eligible medical expenses (canada.ca)",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html",
        ),
        compare={
            "title": "The difference at a glance",
            "head": ["", "Medical Expense Tax Credit", "Home Accessibility Tax Credit"],
            "rows": [
                [
                    "Who can claim",
                    "You or your spouse, for yourselves and children under 18; other dependent relatives on line 33199",
                    "A person 65+ at year end or eligible for the Disability Tax Credit, or a spouse or certain relatives for them",
                ],
                [
                    "What counts",
                    "Eligible medical costs, such as hearing aids, wheelchairs, walking aids, attendant care, travel of 40 km or more for care, and some renovations",
                    "Renovations that make a home safer or more accessible: materials, permits, paid trades",
                ],
                [
                    "How much",
                    "Costs above 3% of net income or $2,834, whichever is less (2025), paid in any 12-month period ending in the year",
                    "Up to $20,000 of expenses a year per person",
                ],
                ["Low-income extra", "Refundable Medical Expense Supplement (line 45200)", "None"],
            ],
            "src": ["metc", "hatc", "rmes"],
        },
        q=qa(
            (
                "Two non-refundable federal tax credits: they lower the tax you owe but aren't paid as cash on their own. The Medical Expense Tax Credit covers a wide range of medical costs. The Home Accessibility Tax Credit covers renovations that make a home safer or more accessible.",
                "c",
                ["metc", "hatc"],
            ),
            (
                "Medical expenses: you or your spouse, for yourselves and children under 18 (line 33099), and for other relatives who depended on you (line 33199). Home accessibility: a person 65 or older at year end or eligible for the Disability Tax Credit, or a spouse or certain relatives claiming for them.",
                "c",
                ["metc", "hatc"],
            ),
            (
                "Medical expenses: you claim costs above 3% of net income or $2,834, whichever is less (2025). Home accessibility: no income test. The Refundable Medical Expense Supplement (2025) needs at least $4,390 from work and adjusted family net income under $63,374; the CRA page doesn't state its maximum.",
                "c",
                ["metc", "rmes"],
            ),
            (
                "Canadian tax filers. The refundable supplement also needs you to be 18 or older and a resident of Canada all year.",
                "c",
                ["metc", "rmes"],
            ),
            (
                "Medical expenses: depends on your costs above the threshold. Home accessibility: up to $20,000 of eligible expenses a year per person (shared across all claimants). The CRA pages don't state the credit's value in dollars.",
                "c",
                ["metc", "hatc"],
            ),
            (
                "Yearly, on your tax return. Medical costs can be from any 12-month period ending in the tax year that you didn't claim before.",
                "c",
                ["metc"],
            ),
            (
                "You can change past tax returns to claim missed credits; the pages above don't set a separate time limit.",
                "n",
                [],
            ),
            (
                "The CRA's line 31285 page says one expense can be claimed under both credits. The CRA's Budget 2025 summary describes a proposal to stop that from the 2026 tax year. Check with the CRA before claiming both for 2026.",
                "u",
                ["hatc", "cra_b25"],
            ),
            (
                "Keep receipts showing who was paid; don't send them unless the CRA asks. Some medical costs also need a prescription, a certification or an approved Form T2201. Not eligible for home accessibility: routine repairs, appliances, financing costs, or work done mainly to raise the home's value.",
                "c",
                ["metc", "hatc"],
            ),
            (
                "Claim on your tax return: lines 33099 and 33199 for medical expenses, line 31285 for home accessibility, line 45200 for the refundable supplement.",
                "c",
                ["metc", "hatc", "rmes"],
            ),
        ),
        notes=["2026 amounts will be set for 2026 tax returns, filed in spring 2027."],
        works=[
            (
                "hvmp",
                "For accessibility changes, the Home and Vehicle Modification Program may pay part of the cost first.",
                "the program's income limits",
            ),
            (
                "dtc",
                "Disability Tax Credit approval makes you eligible for the Home Accessibility Tax Credit at any age.",
                "Form T2201 approved by the CRA",
            ),
        ],
    ),
    b(
        "parking-permit",
        name="Accessible Parking Permit",
        short="Accessible Parking Permit",
        level="provincial",
        type="C",
        sit=["disability"],
        brief=True,
        lead="A free Ontario permit to park in accessible parking spaces, for people whose mobility is limited by a disability.",
        max="Free to get, renew or replace",
        period="Permanent permits last 5 years",
        apply="Online, by mail or at ServiceOntario, with a form signed by a health practitioner",
        verified="2026-11-30",
        link=("Accessible parking permit (ontario.ca)", "https://www.ontario.ca/page/get-accessible-parking-permit"),
        q=qx(
            (
                "Who qualifies?",
                "People whose mobility is limited by a permanent or temporary disability, certified by a physician, nurse practitioner, physiotherapist, occupational therapist, chiropractor or podiatrist. Organizations that drive people with disabilities can get a company permit.",
                "c",
                ["app"],
            ),
            ("Cost", 'Free: "There is no cost to get, renew or replace an accessible parking permit."', "c", ["app"]),
            (
                "Types",
                "Permanent (5 years, renew without re-certifying); subject to change (5 years, re-certify to renew); temporary (up to 12 months); traveller's; company.",
                "c",
                ["app"],
            ),
            (
                "How to apply",
                "Fill in Part A yourself and have your practitioner fill in Part B, then send it with ID showing your full name, date of birth and signature: online, by mail or at a ServiceOntario centre. It takes up to 3 weeks online or by mail and about 7 weeks in person; an interim permit may be available at ServiceOntario.",
                "c",
                ["app"],
            ),
        ),
        works=[("medical-travel", "For other ways to get to appointments, see Getting to Medical Appointments.", "")],
    ),
]


# ---- Links and notes on Batch 1 pages (approved overlap plan, Nov 30, 2026)
def _edit(id, fn):
    x = next(v for v in BENEFITS if v["id"] == id)
    fn(x)


_edit(
    "ccb-ocb",
    lambda x: x["works"].append(
        (
            "child-disability",
            "For a child approved for the Disability Tax Credit, the Child Disability Benefit is added automatically.",
            "Disability Tax Credit approval for the child (Form T2201)",
        )
    ),
)


def _dtc(x):
    x["works"] = [w for w in x["works"] if w[0] != "ccb-ocb"] + [
        (
            "child-disability",
            "For a child under 18, the family might also get the Child Disability Benefit.",
            "eligibility for the Canada Child Benefit",
        ),
        (
            "rdsp",
            "You might also be able to open an RDSP and get government grants and bonds.",
            "a plan opened by the end of the year you turn 59; grants and bonds only until 49",
        ),
    ]


_edit("dtc", _dtc)
_edit(
    "cdb",
    lambda x: x.setdefault("notes", []).append(
        "Not the same as the Child Disability Benefit, which is for children under 18 and is paid automatically with the Canada Child Benefit."
    ),
)


def _odsp(x):
    x["health"] = {
        "items": [
            (
                "Prescription drugs",
                "Covered if on the Ontario Drug Benefit list; some pharmacies charge up to $2 per prescription at 25 or older.",
            ),
            (
                "Dental",
                "Basic dental care for you and your spouse (more if your disability affects your oral health); children through Healthy Smiles Ontario.",
            ),
            ("Vision", "Eye exams every 2 years and glasses every 3 years, if OHIP doesn't cover them."),
            (
                "Mobility devices",
                "Batteries and repairs for wheelchairs, scooters and walkers, if no other funding; ask first.",
            ),
            ("Guide or service dog", "$84 a month per certified dog."),
            ("Medical travel", "Travel costs of $15 or more a month; see Getting to Medical Appointments."),
            (
                "After leaving ODSP",
                "The Extended Health Benefit may continue health coverage if your health costs are high.",
            ),
        ],
        "src": ["odsp_health"],
    }
    x["works"] += [
        (
            "medical-travel",
            "ODSP can help with travel to medical appointments.",
            "travel costs of $15 or more a month, approved by your worker first",
        ),
        (
            "cpp-disability",
            "If you paid into CPP, you might also get CPP Disability; ODSP deducts it as income.",
            "enough CPP contributions and Service Canada's own disability rules",
        ),
        (
            "adp",
            "ADP can cover up to 100% of approved equipment costs for people on ODSP.",
            "the device's medical criteria",
        ),
    ]


_edit("odsp", _odsp)


def _ow(x):
    x["health"] = {
        "items": [
            ("Prescription drugs", "Covered if on the Ontario Drug Benefit list."),
            ("Vision", "Routine eye exams every 24 months if OHIP doesn't cover them."),
            ("Dental", "Adult dental care is a discretionary benefit; ask your caseworker."),
            ("Mobility devices", "Assistive devices, batteries and repairs (Ontario Works directive 7.8)."),
            ("Medical travel", "Costs over $15 a month; see Getting to Medical Appointments."),
            (
                "After leaving",
                "Health benefits may continue for a time when you leave for work (Extended Employment Health Benefit), or if your health costs are high (Extended Health Benefit).",
            ),
        ],
        "src": ["ow_health", "ow_d71", "ow_d72", "to_emp"],
    }
    x["works"] += [
        (
            "medical-travel",
            "Ontario Works can help with travel to medical appointments.",
            "costs over $15 a month, confirmed by a health provider",
        )
    ]


_edit("ontario-works", _ow)

SITUATIONS.insert(3, {"id": "medical", "icon": "plus", "title": "I have medical or equipment costs"})
