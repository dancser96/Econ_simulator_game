"""The hand-written strategies that read like players, followed before and after a data change.

They are inputs to the analysis, not game rules (outcome of question E54). The policy IDs and
levels are Hungary's, so they play on no other scenario.
"""

from runner_calls import Level, Plan

# First turn, last turn, policy, level. The order of the rows is the order within a turn.
Move = tuple[int, int, str, Level]

GIFTS: list[Move] = [
    (13, 16, "pensions", "fourteenth_month"),
    (13, 16, "health", 4445),
    (13, 16, "family_benefits", 2384),
]

NAMED_MOVES: dict[str, list[Move]] = {
    "cut_services": [
        (1, 16, "health", 3545),
        (1, 16, "education", 3710),
        (1, 16, "public_order", 1284),
        (1, 16, "family_benefits", 1784),
    ],
    "gifts_late": GIFTS,
    "cut_taxes": [(1, 16, "income_tax", 10), (1, 16, "vat", 23)],
    "help_the_poor": [
        (1, 16, "family_benefits", 2484),
        (1, 16, "housing_support", 396),
        (1, 16, "minimum_wage", 50),
        (1, 16, "corporate_tax", 15),
    ],
    "raise_corporate_tax": [(1, 16, "corporate_tax", 15)],
    "raise_income_tax": [(1, 16, "income_tax", 20)],
    "shift_from_vat": [
        (1, 16, "corporate_tax", 15),
        (1, 16, "vat", 22),
        (1, 16, "income_tax", 20),
    ],
    "repair_then_gifts": [(1, 16, "corporate_tax", 15), (1, 16, "income_tax", 20), *GIFTS],
}


def build_named(turns: int) -> dict[str, Plan]:
    """Build the eight named strategies (the outcome of question E54) as plans."""
    return {
        name: [
            [
                {"policy": policy, "to": level, "partly": True}
                for first, last, policy, level in moves
                if first <= turn <= last
            ]
            for turn in range(1, turns + 1)
        ]
        for name, moves in NAMED_MOVES.items()
    }
