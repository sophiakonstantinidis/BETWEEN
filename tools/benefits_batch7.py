"""Benefits & Grants, Batch 7: Housing & Cost of Living (consolidated cycle, Nov 30, 2026).
Loaded by tools/benefits_data.py after benefits_batch6.py.
Already covered elsewhere and linked, not repeated: Toronto Rent Bank, Housing Stabilization Fund,
Emergency Energy Fund and LEAP, OESP, Ontario Trillium Benefit, Canada Groceries and Essentials
Benefit (Batch 1); Toronto property tax, water and solid waste relief (Batch 5).
"""

S.update(
    {
        "rgi": (
            "Rent-Geared-to-Income housing (City of Toronto)",
            "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/",
        ),
        "rgi_el": (
            "Eligibility for Rent-Geared-to-Income housing (City of Toronto, modified April 1, 2026)",
            "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/eligibility-for-rent-geared-to-income/",
        ),
        "rgi_apply": (
            "Applying for Rent-Geared-to-Income housing (City of Toronto)",
            "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/applying-for-rent-geared-to-income-housing/",
        ),
        "rgi_keep": (
            "Maintaining your RGI application (City of Toronto, modified November 17, 2026)",
            "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/maintaining-rgi-application/",
        ),
        "rgi_choice": (
            "Choice-based housing offer process (City of Toronto)",
            "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/choice-based-housing-offer/",
        ),
        "rgi_offer": (
            "Receiving a housing offer (City of Toronto)",
            "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/receiving-a-housing-offer/",
        ),
        "rgi_prio": (
            "RGI priority access (City of Toronto)",
            "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/rent-geared-to-income-priority-access/",
        ),
        "cohb": (
            "Canada-Ontario Housing Benefit (City of Toronto)",
            "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/",
        ),
        "fairpass": (
            "Fair Pass Transit Discount Program (City of Toronto, modified November 26, 2026)",
            "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/",
        ),
        "cfi": (
            "Connecting Families Initiative (Government of Canada)",
            "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative",
        ),
        "cfi_el": (
            "Connecting Families Initiative: eligibility (Government of Canada, modified January 9, 2026)",
            "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative/eligibility",
        ),
        "cfi_plans": (
            "Connecting Families Initiative: low-cost plans (Government of Canada, modified July 20, 2026)",
            "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative/low-cost-plans",
        ),
    }
)

BENEFITS += [
    b(
        "rgi-housing",
        name="Rent-geared-to-income housing",
        short="Rent-geared-to-income (RGI) housing",
        level="city",
        levelNote="City of Toronto, under Ontario's Housing Services Act",
        type="B",
        sit=["behind", "lowpay", "senior", "disability", "newcomer"],
        guide="rgi",
        guides=["rgi"],
        svc="svc-rgi",
        lead="Subsidized housing where rent is set at about 30% of household income. Eligible households join a long waiting list, so it's a long-term plan, not help for an emergency.",
        max="Rent of about 30% of household income, on average",
        period="Income limits on the City's page (modified April 1, 2026)",
        apply="Online through MyAccesstoHousingTO, or call the Application Support Centre: 416-338-8888",
        verified="2026-11-30",
        link=(
            "Rent-Geared-to-Income housing (toronto.ca)",
            "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/",
        ),
        q=qa(
            (
                "Housing assistance where low-income renters pay on average 30% of their income on rent. Applicants join the Centralized Waiting List; wait times are long because there are far more applicants than units.",
                "c",
                ["rgi"],
            ),
            (
                "At least one person is 16 or older and able to live independently (with or without supports); household income and assets are under the limits; everyone has valid status in Canada (citizen, permanent resident, applied for permanent residence, refugee claimant or Convention refugee); no one 16 or older owes money to a social housing provider or has an RGI-related conviction; and everyone 16 or older (except full-time students) gives a Notice of Assessment.",
                "c",
                ["rgi_el"],
            ),
            (
                "Household income limits by unit size: studio $60,000; 1 bedroom $70,000; 2 bedrooms $79,000; 3 bedrooms $84,000; 4 to 5 bedrooms $83,000. Household assets under $150,000.",
                "c",
                ["rgi_el"],
            ),
            ("At least one household member 16 or older; Toronto applications through the City.", "c", ["rgi_el"]),
            (
                "Rent of about 30% of household income, on average. Once you're housed, there's an annual review.",
                "c",
                ["rgi", "rgi_offer"],
            ),
            ("Ongoing while you live in RGI housing, with an annual review.", "c", ["rgi_offer"]),
            ("Not applicable.", "n", []),
            (
                "Priority groups are served first, starting with survivors of domestic abuse or human trafficking (Special Priority Program). Accepting the Canada-Ontario Housing Benefit means leaving the waiting list.",
                "c",
                ["rgi_prio", "cohb"],
            ),
            (
                "Status in Canada documents for everyone; the most recent Notice of Assessment for everyone 16 or older (a waiver can be requested); an asset declaration; a consent form signed by everyone. Students need proof of enrolment. Medical documents if you need an accessible unit or an extra bedroom.",
                "c",
                ["rgi_apply", "rgi_el"],
            ),
            (
                "Create a MyAccesstoHousingTO account and apply. While waiting: keep your information and Notice of Assessment up to date and complete the 24-month review, or you may lose your place. Offers come through choice-based cycles every two weeks; under the Single-Offer Rule, refusing a suitable offer removes you from the list. You have 2 business days to respond to an offer. Help: 416-338-8888 (TTY 711).",
                "c",
                ["rgi_apply", "rgi_keep", "rgi_choice", "rgi_offer"],
            ),
        ),
        notes=["Need a place to stay tonight? Call Central Intake, 24/7: 416-338-4766 or 1-877-338-3398."],
        noteSrc=["rgi"],
        works=[
            (
                "cohb",
                "Some households on the waiting list are referred for the Canada-Ontario Housing Benefit instead.",
                "a referral from a partner agency",
            ),
            (
                "rent-bank",
                "Behind on rent where you live now? See the Toronto Rent Bank.",
                "Toronto Rent Bank criteria",
            ),
        ],
    ),
    b(
        "cohb",
        name="Canada-Ontario Housing Benefit",
        short="Canada-Ontario Housing Benefit (COHB)",
        level="provincial",
        levelNote="Governments of Canada and Ontario, with referrals through the City of Toronto",
        type="B",
        sit=["behind", "lowpay"],
        guide="rgi",
        guides=["rgi"],
        lead="A monthly benefit that helps pay rent in the private market and moves with you. In Toronto you can't apply directly: you're referred by a partner homelessness agency when the City is taking referrals.",
        max="Not published by the City; the amount is reassessed every year",
        period="2026-27 program year open for referrals",
        apply="Referral only, through an approved community partner agency",
        verified="2026-11-30",
        link=(
            "Canada-Ontario Housing Benefit (toronto.ca)",
            "https://www.toronto.ca/community-people/housing-shelter/access-community-housing/rent-geared-to-income-subsidy/canada-ontario-housing-benefit/",
        ),
        q=qa(
            (
                "A rent supplement funded by Canada and Ontario, paid to the household and portable, to help with rent in private rental housing.",
                "c",
                ["cohb"],
            ),
            (
                "Households on (or eligible for) the Centralized Waiting List for social housing, who are working with an approved referral agency while the City is accepting referrals. Ontario lets Toronto enrol a limited number of households each year.",
                "c",
                ["cohb"],
            ),
            (
                "You must qualify for the social housing waiting list (see RGI housing for income and asset limits).",
                "c",
                ["cohb", "rgi_el"],
            ),
            ("Toronto residents eligible for the waiting list.", "c", ["cohb"]),
            (
                "The City's page doesn't state the amount; it's reassessed every year based on your household information.",
                "n",
                ["cohb"],
            ),
            (
                "Monthly, with a mandatory renewal every year: Ontario's Ministry of Finance mails or emails renewal forms in May.",
                "c",
                ["cohb"],
            ),
            ("Not stated.", "n", []),
            ("If you accept COHB, you must agree to be removed from the Centralized Waiting List.", "c", ["cohb"]),
            (
                "The referral agency helps with the application; documents aren't listed on the City's page.",
                "n",
                ["cohb"],
            ),
            (
                "You can't apply on your own in Toronto: work with a shelter, drop-in or housing help agency that makes COHB referrals. Questions: the provincial benefit office, 1-888-544-5101 (TTY 1-800-263-7776), or the City's Application Support Centre, 416-338-8888. Need shelter now? Call Central Intake: 416-338-4766.",
                "c",
                ["cohb"],
            ),
        ),
        works=[
            ("rgi-housing", "COHB households must qualify for the RGI waiting list.", "RGI eligibility"),
            (
                "hsf",
                "On Ontario Works or ODSP and need first and last month's rent? Ask about the Housing Stabilization Fund.",
                "an emergency housing need",
            ),
        ],
    ),
    b(
        "fair-pass",
        name="Fair Pass Transit Discount",
        short="Fair Pass Transit Discount (TTC)",
        level="city",
        type="B",
        sit=["lowpay", "now", "disability"],
        guide="fair-pass",
        guides=["fair-pass"],
        lead="A City of Toronto discount on TTC and Wheel-Trans fares for adults 20 to 64 with low income, loaded onto your PRESTO card for a year.",
        max="36% off adult single fares: $2.10 instead of $3.30; monthly cap of $98.70 after 47 paid trips",
        period="Fares and income limits on the City's page (modified November 26, 2026; income limits updated October 2026)",
        apply="Apply online, or call 416-338-8888",
        verified="2026-11-30",
        link=(
            "Fair Pass (toronto.ca)",
            "https://www.toronto.ca/community-people/employment-social-support/support-for-people-in-financial-need/assistance-through-ontario-works/fair-pass-transit-discount-program/",
        ),
        q=qa(
            (
                "A 36% discount on TTC adult single fares and Wheel-Trans trips, applied to your PRESTO card for 12 months.",
                "c",
                ["fairpass"],
            ),
            (
                "Toronto residents 20 to 64 with a PRESTO card number and family income below 75% of Statistics Canada's Low-Income Measure (after tax). People on Ontario Works, Emergency Assistance or ODSP meet the income rule. People 13 to 19 and 65 and older already have reduced TTC fares.",
                "c",
                ["fairpass"],
            ),
            (
                "Net annual family income below: $23,488 (1 person), $33,217 (2), $40,682 (3), $46,976 (4), $52,520 (5), $57,533 (6), $62,143 (7), $66,434 (8), $70,463 (9), $74,275 (10). Only family members 20 to 64 are counted. Updated October 2026.",
                "c",
                ["fairpass"],
            ),
            ("20 to 64 and living in Toronto.", "c", ["fairpass"]),
            (
                "$2.10 per ride instead of $3.30, saving $1.20. With TTC fare capping, you pay no more than $98.70 a month after 47 paid trips. Amounts can change with TTC fares.",
                "c",
                ["fairpass"],
            ),
            (
                "12 months. Since August 1, 2026, the City reviews eligibility every year; people on Ontario Works, ODSP or a child care fee subsidy are reviewed through City records.",
                "c",
                ["fairpass"],
            ),
            ("Not applicable.", "n", []),
            (
                "The program is funded each year by City Council. It's separate from the Ontario Seniors' Public Transit Tax Credit for people 65 and older.",
                "c",
                ["fairpass", "osptc"],
            ),
            (
                "A PRESTO card number. No income documents if you get Ontario Works, ODSP or the Toronto child care fee subsidy (give your program number). Otherwise, income proof for everyone in your family 18 or older, such as a Notice of Assessment, EI, CPP or OAS statements.",
                "c",
                ["fairpass"],
            ),
            (
                "Apply online, or by phone at 416-338-8888. Existing clients don't need to reapply unless asked.",
                "c",
                ["fairpass"],
            ),
        ),
        works=[
            (
                "medical-travel",
                "Need rides to medical appointments? See Getting to Medical Appointments.",
                "the program's rules",
            )
        ],
    ),
    b(
        "connecting-families",
        name="Connecting Families: low-cost internet",
        short="Connecting Families: low-cost home internet",
        level="federal",
        type="B",
        sit=["lowpay", "children", "senior"],
        lead="Discounted home internet for families getting the maximum Canada Child Benefit and seniors getting most of the Guaranteed Income Supplement. You can only join if you get an invitation letter.",
        max="Internet for $10 or $20 a month (plus tax)",
        period="Plans on the Government of Canada's page (modified July 20, 2026)",
        apply="Wait for the invitation letter, then sign up in the Connecting Families registration portal",
        verified="2026-11-30",
        link=(
            "Connecting Families Initiative (ised-isde.canada.ca)",
            "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/connecting-families-initiative",
        ),
        q=qa(
            (
                "A Government of Canada program offering discounted home internet through participating providers (including Bell, Rogers, TELUS, Beanfield and others). People who qualify can also ask for a low-cost device, while supplies last.",
                "c",
                ["cfi"],
            ),
            (
                "Families who get the maximum Canada Child Benefit, and seniors who get at least 80% of the maximum Guaranteed Income Supplement. Eligibility is confirmed every year, and only people who get an invitation letter can take part.",
                "c",
                ["cfi_el", "cfi"],
            ),
            (
                "Based on getting the maximum CCB or at least 80% of the maximum GIS; no separate income test.",
                "c",
                ["cfi_el"],
            ),
            ("Not stated beyond the CCB and GIS rules.", "n", ["cfi_el"]),
            (
                "Plan 1: $10 a month plus tax (up to 10 Mbps download, 100 GB). Plan 2: $20 a month plus tax (up to 50 Mbps download, 200 GB).",
                "c",
                ["cfi_plans"],
            ),
            ("Monthly, while you stay eligible.", "c", ["cfi_el"]),
            ("Not applicable.", "n", []),
            (
                "You must stay with the provider you choose unless you move somewhere it doesn't serve.",
                "c",
                ["cfi_plans"],
            ),
            ("Your invitation letter.", "c", ["cfi"]),
            (
                "Sign up in the Connecting Families registration portal with the information in your letter.",
                "c",
                ["cfi"],
            ),
        ),
        works=[
            (
                "ccb-ocb",
                "Families need the maximum Canada Child Benefit, which needs a tax return every year.",
                "a tax return every year",
            ),
            (
                "gis-allowance",
                "Seniors need at least 80% of the maximum GIS.",
                "low income and a tax return every year",
            ),
        ],
    ),
]

for _id in ("rent-bank", "hsf"):
    _edit(
        _id,
        lambda x: x["works"].append(
            (
                "rgi-housing",
                "Looking for long-term affordable housing? Apply for RGI housing; the wait is long.",
                "RGI eligibility",
            )
        ),
    )
