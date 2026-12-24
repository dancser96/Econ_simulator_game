"""Restricted play: search with each policy frozen in turn, to see what the policy is worth."""

from concurrent.futures import Executor

import numpy as np
import pandas as pd
from climbing import NOTHING_FROZEN, ClimbJob, climb
from plans import draw_plan, drop_policy
from run_sizes import RunSize
from runner_calls import Facts, Plan, read_changes


def build_job(
    facts: Facts,
    path: str,
    frozen: str | None,
    given_starts: list[Plan],
    size: RunSize,
    seed: np.random.SeedSequence,
) -> ClimbJob:
    """Build one job: climbs from the given plans, and from random plans for the rest."""
    rng = np.random.default_rng(seed)
    random_count = size.climbs_per_job - len(given_starts)
    random_starts = [draw_plan(facts, rng, frozen) for _ in range(random_count)]
    return ClimbJob(
        scenario=facts.scenario,
        path=path,
        frozen=frozen,
        start_plans=given_starts + random_starts,
        steps=size.steps,
        tries=size.tries,
        seed=int(rng.integers(2**63)),
    )


def run_free(
    pool: Executor, facts: Facts, size: RunSize, seeds: np.random.SeedSequence
) -> pd.DataFrame:
    """Search each path with every policy allowed, from random plans only."""
    paths = [path for path in facts.path_chances for _ in range(size.free_jobs)]
    jobs = [
        build_job(facts, path, None, [], size, seed)
        for path, seed in zip(paths, seeds.spawn(len(paths)), strict=True)
    ]
    return pd.concat(pool.map(climb, jobs), ignore_index=True).assign(start="random")


def run_frozen(
    pool: Executor,
    facts: Facts,
    best_free: dict[str, Plan],
    size: RunSize,
    seeds: np.random.SeedSequence,
) -> pd.DataFrame:
    """Search each path with each policy frozen, a quarter of the climbs from the best free plan."""
    from_best = size.climbs_per_job // 4
    cases = [(path, policy) for path in facts.path_chances for policy in facts.levels]
    jobs = []
    for (path, policy), seed in zip(cases, seeds.spawn(len(cases)), strict=True):
        given_starts = [drop_policy(best_free[path], policy)] * from_best
        jobs.append(build_job(facts, path, policy, given_starts, size, seed))
    starts = ["best free"] * from_best + ["random"] * (size.climbs_per_job - from_best)
    return pd.concat(
        [table.assign(start=starts) for table in pool.map(climb, jobs)], ignore_index=True
    )


def run_restricted_play(pool: Executor, facts: Facts, size: RunSize, seed: int) -> pd.DataFrame:
    """Search each path freely, then with each policy frozen; one row per climb."""
    # Every job gets its own seed here, before any job starts, and `map` keeps the jobs' order.
    # The table is then the same whatever the number of processes.
    seeds = np.random.SeedSequence(seed)
    free = run_free(pool, facts, size, seeds)
    best_rows = free.loc[free.groupby("path")["vote_share"].idxmax()]
    best_free = {
        path: read_changes(cell, facts.turns)
        for path, cell in zip(best_rows["path"], best_rows["changes"], strict=True)
    }
    frozen = run_frozen(pool, facts, best_free, size, seeds)
    return pd.concat([free, frozen], ignore_index=True)


def measure_losses(climbs: pd.DataFrame) -> pd.DataFrame:
    """Work out, per path and policy, what freezing it costs and how far the climbs spread."""
    frozen = climbs[climbs["frozen"] != NOTHING_FROZEN]
    losses = frozen.groupby(["path", "frozen"], sort=False)["vote_share"].max()
    losses = losses.rename("frozen_vote").reset_index()
    # The best over all climbs: a plan found with a policy frozen is also open to the free search,
    # so no loss can be negative.
    losses["best_vote"] = losses["path"].map(climbs.groupby("path")["vote_share"].max())
    losses["loss"] = losses["best_vote"] - losses["frozen_vote"]
    # Random starts only. The others share one starting plan and end close together, which would
    # make the search look more exact than it is.
    from_random = frozen[frozen["start"] == "random"]
    spread = from_random.groupby(["path", "frozen"])["vote_share"].std().rename("spread")
    losses = losses.merge(spread, on=["path", "frozen"])
    # False means: cannot be told from zero. `>` and not `>=`, so that a loss of 0 never counts.
    losses["above_spread"] = losses["loss"] > losses["spread"]
    return losses
