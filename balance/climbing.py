"""Hill climbing: start from a plan, try many changed versions, move to the best one, repeat."""

from collections.abc import Sequence
from dataclasses import dataclass
from typing import TypeVar

import numpy as np
import pandas as pd
from runner_calls import Change, Facts, Level, Plan, load_facts, play_plans, read_changes

# The `frozen` cell of a climb that may use every policy. A word, because pandas reads an empty
# cell of a CSV back as a missing value, and `groupby` leaves missing values out.
NOTHING_FROZEN = "nothing"

# "The same type as what went in", for the type hints of the two functions that pick an item.
Item = TypeVar("Item")


@dataclass(frozen=True)
class ClimbJob:
    """Several climbs of one case, played side by side in one process."""

    scenario: str
    path: str
    frozen: str | None
    start_plans: list[Plan]
    steps: int
    tries: int
    seed: int


def pick_one(items: Sequence[Item], rng: np.random.Generator) -> Item:
    """Pick one of the items, all equally likely."""
    return items[rng.integers(len(items))]


def pick_neighbour(items: Sequence[Item], place: int, rng: np.random.Generator) -> Item:
    """Pick the item just before or just after a place."""
    return pick_one([*items[max(place - 1, 0) : place], *items[place + 1 : place + 2]], rng)


def put_change(changes: list[Change], policy: str, level: Level) -> None:
    """Ask for a level in one turn, in the place of the policy's change there if it has one."""
    # `partly`: an edit that costs too much goes as far as the capital allows, and is not lost.
    new = {"policy": policy, "to": level, "partly": True}
    for place, old in enumerate(changes):
        if old["policy"] == policy:
            changes[place] = new
            return
    changes.append(new)


def edit_plan(plan: Plan, policies: list[str], facts: Facts, rng: np.random.Generator) -> None:
    """Make one random edit in place: add, drop, shift a level or shift a turn."""
    asked = [(turn, change) for turn, changes in enumerate(plan) for change in changes]
    edit = pick_one(["add", "drop", "shift level", "shift turn"], rng)
    if edit == "add" or not asked:
        policy = pick_one(policies, rng)
        put_change(pick_one(plan, rng), policy, pick_one(facts.levels[policy], rng))
        return
    turn, change = pick_one(asked, rng)
    policy, level = change["policy"], change["to"]
    if edit == "shift level":
        levels = facts.levels[policy]
        put_change(plan[turn], policy, pick_neighbour(levels, levels.index(level), rng))
        return
    plan[turn].remove(change)
    if edit == "shift turn":
        put_change(pick_neighbour(plan, turn, rng), policy, level)


def change_plan(plan: Plan, facts: Facts, rng: np.random.Generator, frozen: str | None) -> Plan:
    """Return the plan with one to three random edits: add, drop, shift a level, shift a turn."""
    policies = [policy for policy in facts.levels if policy != frozen]
    changed = [list(changes) for changes in plan]
    for _ in range(rng.integers(1, 4)):
        edit_plan(changed, policies, facts, rng)
    return changed


def play_tries(
    current: pd.DataFrame, job: ClimbJob, facts: Facts, rng: np.random.Generator
) -> pd.DataFrame:
    """Play the changed versions of every climb's current plan, in one start of the runner."""
    tries: dict[str, Plan] = {}
    for climb_number, cell in zip(current["climb"], current["changes"], strict=True):
        # The plan that was really played: changes the capital did not pay for fall away here.
        plan = read_changes(cell, facts.turns)
        for number in range(job.tries):
            tries[f"{climb_number}-{number}"] = change_plan(plan, facts, rng, job.frozen)
    played = play_plans(job.scenario, tries, [job.path])
    return played.assign(climb=np.repeat(current["climb"].to_numpy(), job.tries))


def climb(job: ClimbJob) -> pd.DataFrame:
    """Climb from each starting plan; one row per climb with its vote and its plan."""
    facts = load_facts(job.scenario)
    rng = np.random.default_rng(job.seed)
    starts = {str(number): plan for number, plan in enumerate(job.start_plans)}
    current = play_plans(job.scenario, starts, [job.path])
    current["climb"] = range(len(starts))
    for _ in range(job.steps):
        tries = play_tries(current, job, facts, rng)
        # idxmax takes the first of equal bests. The tries come before the current plan, so a
        # climb also moves to a plan that is only as good, and can cross flat ground.
        candidates = pd.concat([tries, current], ignore_index=True)
        best_rows = candidates.groupby("climb")["vote_share"].idxmax()
        current = candidates.loc[best_rows].reset_index(drop=True)
    current["frozen"] = job.frozen or NOTHING_FROZEN
    return current[["path", "frozen", "vote_share", "changes"]]
