"""Building plans: whole classes of small plans, random plans, and plans with a part removed."""

from itertools import permutations

import numpy as np
from runner_calls import Change, Facts, Level, Plan


def list_moves(facts: Facts, policy: str) -> list[Level]:
    """List the levels a policy can be moved to from where it starts."""
    return [level for level in facts.levels[policy] if level != facts.start_levels[policy]]


def list_one_moves(facts: Facts) -> dict[str, Plan]:
    """List every single move in every turn; the last turn's moves are the last-minute gifts."""
    plans: dict[str, Plan] = {}
    for policy in facts.levels:
        for level in list_moves(facts, policy):
            for turn in range(1, facts.turns + 1):
                plan: Plan = [[] for _ in range(facts.turns)]
                plan[turn - 1].append({"policy": policy, "to": level})
                plans[f"{policy}-{level}-turn{turn}"] = plan
    return plans


def repeat_partly(moves: list[tuple[str, Level]], turns: int) -> Plan:
    """Ask for the same moves in every turn, each as far as the capital allows."""
    changes: list[Change] = [
        {"policy": policy, "to": level, "partly": True} for policy, level in moves
    ]
    return [list(changes) for _ in range(turns)]


def list_fast_moves(facts: Facts) -> dict[str, Plan]:
    """List one or two policies moved to a level as fast as capital allows, pairs in both orders."""
    moves = [(policy, level) for policy in facts.levels for level in list_moves(facts, policy)]
    plans: dict[str, Plan] = {}
    for policy, level in moves:
        plans[f"{policy}-{level}"] = repeat_partly([(policy, level)], facts.turns)
    # permutations gives (a, b) and (b, a): the policy named first gets the capital first.
    for first, second in permutations(moves, 2):
        if first[0] != second[0]:
            name = f"{first[0]}-{first[1]}-then-{second[0]}-{second[1]}"
            plans[name] = repeat_partly([first, second], facts.turns)
    return plans


def draw_plan(facts: Facts, rng: np.random.Generator, frozen: str | None) -> Plan:
    """Draw a random plan that never touches the frozen policy.

    Each turn gets 0, 1 or 2 changes, equally likely, each of a different policy drawn uniformly.
    The level is drawn uniformly from the policy's levels other than the one the plan last asked
    for (at first, the start). Every change is `partly`, so that a change the capital cannot pay
    in full is cut short instead of skipped.
    """
    policies = [policy for policy in facts.levels if policy != frozen]
    asked = dict(facts.start_levels)
    plan: Plan = []
    for _ in range(facts.turns):
        changes: list[Change] = []
        for index in rng.choice(len(policies), size=rng.integers(3), replace=False):
            policy = policies[index]
            others = [level for level in facts.levels[policy] if level != asked[policy]]
            asked[policy] = others[rng.integers(len(others))]
            changes.append({"policy": policy, "to": asked[policy], "partly": True})
        plan.append(changes)
    return plan


def drop_policy(plan: Plan, policy: str) -> Plan:
    """Return the plan without one policy's changes."""
    return [[change for change in changes if change["policy"] != policy] for changes in plan]


def drop_turn(plan: Plan, turn: int) -> Plan:
    """Return the plan without one turn's changes; turns count from 1."""
    return [[] if number == turn else list(changes) for number, changes in enumerate(plan, 1)]
