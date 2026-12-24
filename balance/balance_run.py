"""Play everything a balance report needs and write it to a folder; the report only reads files.

Run from the repo root: `uv run --locked balance/balance_run.py quick` (or `full`).
"""

import argparse
import json
import time
from collections.abc import Callable
from concurrent.futures import Executor, ProcessPoolExecutor
from datetime import datetime
from pathlib import Path

import numpy as np
import pandas as pd
from named_strategies import build_named
from plans import draw_plan, list_fast_moves, list_one_moves
from restricted_play import run_restricted_play
from run_sizes import SIZES, WORKERS
from runner_calls import (
    REPO,
    Facts,
    Plan,
    hash_inputs,
    load_facts,
    play_many,
    play_plans,
    play_turns,
    read_changes,
)

# The per-turn table has a row per game and turn, so only some of the random plans go into it.
RANDOM_PLANS_PER_TURN_TABLE = 200


def build_hand_plans(facts: Facts) -> dict[str, Plan]:
    """Build doing nothing, and the named strategies if the scenario has their policies."""
    plans: dict[str, Plan] = {"nothing": [[] for _ in range(facts.turns)]}
    named = build_named(facts.turns)
    needed = {change["policy"] for plan in named.values() for turn in plan for change in turn}
    missing = needed - set(facts.levels)
    if missing:
        print(f"Doing nothing only: {facts.scenario} lacks {', '.join(sorted(missing))}.")
        return plans
    return plans | named


def play_classes(pool: Executor, facts: Facts) -> pd.DataFrame:
    """Play every single move and every fast move on every path."""
    paths = list(facts.path_chances)
    single = play_many(pool, facts.scenario, list_one_moves(facts), paths)
    # A single move that was skipped is the same game as doing nothing.
    single = single[single["skipped"] == ""]
    fast = play_many(pool, facts.scenario, list_fast_moves(facts), paths)
    return pd.concat(
        [single.assign(move_class="single"), fast.assign(move_class="fast")], ignore_index=True
    )


def pick_best_plans(climbs: pd.DataFrame, turns: int) -> dict[str, Plan]:
    """Read back each path's best plan over all the climbs."""
    best = climbs.loc[climbs.groupby("path")["vote_share"].idxmax()]
    return {
        f"best-{path}": read_changes(cell, turns)
        for path, cell in zip(best["path"], best["changes"], strict=True)
    }


def write_part(folder: Path, name: str, build: Callable[[], pd.DataFrame]) -> pd.DataFrame:
    """Build one table, write it as `<name>.csv` and print how long that took."""
    started = time.perf_counter()
    table = build()
    table.to_csv(folder / f"{name}.csv", index=False, encoding="utf8")
    # flush: a long run is often watched through a pipe, which would hold the lines back.
    print(f"{name}: {time.perf_counter() - started:.0f} s", flush=True)
    return table


def write_tables(pool: Executor, folder: Path, facts: Facts, size_name: str, seed: int) -> None:
    """Play every part of a run and write its table."""
    size = SIZES[size_name]
    paths = list(facts.path_chances)
    # Two independent streams from the one seed: the search must not share the random plans'.
    search_seeds, plan_seeds = np.random.SeedSequence(seed).spawn(2)
    rng = np.random.default_rng(plan_seeds)
    random_plans = {
        f"random-{number}": draw_plan(facts, rng, None) for number in range(size.random_plans)
    }
    hand_plans = build_hand_plans(facts)

    write_part(folder, "named", lambda: play_plans(facts.scenario, hand_plans, paths))
    write_part(folder, "classes", lambda: play_classes(pool, facts))
    write_part(folder, "random", lambda: play_many(pool, facts.scenario, random_plans, paths))
    search_seed = int(search_seeds.generate_state(1)[0])
    climbs = write_part(
        folder, "climbs", lambda: run_restricted_play(pool, facts, size, search_seed)
    )
    turn_plans = (
        hand_plans
        | pick_best_plans(climbs, facts.turns)
        | dict(list(random_plans.items())[:RANDOM_PLANS_PER_TURN_TABLE])
    )
    write_part(folder, "turns", lambda: play_turns(facts.scenario, turn_plans, paths))


def run_balance(scenario: str, size_name: str, seed: int) -> Path:
    """Play everything of one size and write its tables to a folder under runs/balance/."""
    started = time.perf_counter()
    facts = load_facts(scenario)
    # Taken before playing: a file edited during the run must not pass for what was played.
    fingerprint = hash_inputs(scenario)
    folder = REPO / "runs" / "balance" / f"{scenario}-{size_name}"
    folder.mkdir(parents=True, exist_ok=True)
    # run.json is written last, so a folder without it holds a run that did not finish.
    (folder / "run.json").unlink(missing_ok=True)
    with ProcessPoolExecutor(WORKERS) as pool:
        write_tables(pool, folder, facts, size_name, seed)
    about = {
        "scenario": scenario,
        "size": size_name,
        "seed": seed,
        "date": datetime.now().astimezone().isoformat(timespec="seconds"),
        "fingerprint": fingerprint,
        "minutes": round((time.perf_counter() - started) / 60, 2),
    }
    (folder / "run.json").write_text(json.dumps(about, indent=2) + "\n", encoding="utf8")
    print(f"{about['minutes']} minutes in all: {folder}")
    return folder


def read_arguments() -> argparse.Namespace:
    """Read the command line."""
    parser = argparse.ArgumentParser(description="Play everything a balance report needs.")
    parser.add_argument("size", choices=SIZES)
    parser.add_argument("--scenario", default="hungary")
    parser.add_argument("--seed", type=int, default=1)
    return parser.parse_args()


# Windows starts each worker process by importing this file again; only the first may run.
if __name__ == "__main__":
    arguments = read_arguments()
    run_balance(arguments.scenario, arguments.size, arguments.seed)
