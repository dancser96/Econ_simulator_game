"""The only module that starts the game's headless runner; no game logic is repeated in Python."""

import hashlib
import json
import math
import os
import subprocess
import tempfile
import warnings
from concurrent.futures import Executor
from dataclasses import dataclass
from functools import partial
from pathlib import Path
from typing import Any

import pandas as pd

REPO = Path(__file__).resolve().parent.parent

Level = float | str
Change = dict[str, Any]  # {"policy": ..., "to": ..., "partly": ...}
Plan = list[list[Change]]  # one list of changes per turn, the first for turn 1


@dataclass(frozen=True)
class Facts:
    """What the runner says about a scenario."""

    scenario: str
    turns: int
    path_chances: dict[str, float]
    levels: dict[str, list[Level]]
    start_levels: dict[str, Level]
    variables: pd.DataFrame  # index: ID; columns: kind, min, max
    effects: pd.DataFrame  # columns: source, target, strength


def run_runner(script: str, *args: str) -> None:
    """Run one of the runner's commands from the repo root; raise its message if it fails."""
    # node itself, because Python cannot start npm on Windows.
    done = subprocess.run(
        ["node", f"runner/{script}", *args],
        cwd=REPO,
        capture_output=True,
        encoding="utf8",
    )
    if done.returncode != 0:
        # The exit code too: a runner that crashes outright leaves no message.
        raise RuntimeError(
            f"runner/{script} failed (exit code {done.returncode}): {done.stderr.strip()}"
        )
    # The loader's warnings about weak data; Python shows each message once.
    if done.stderr:
        warnings.warn(done.stderr.strip(), stacklevel=2)


def load_facts(scenario: str) -> Facts:
    """Ask the runner for a scenario's facts."""
    with tempfile.TemporaryDirectory() as folder:
        out = Path(folder) / "facts.json"
        run_runner("facts.ts", "--scenario", scenario, "--out", str(out))
        facts = json.loads(out.read_text(encoding="utf8"))
    return Facts(
        scenario=facts["scenario"],
        turns=facts["turns"],
        path_chances={path["id"]: path["chance"] for path in facts["paths"]},
        levels={policy["id"]: policy["levels"] for policy in facts["policies"]},
        start_levels={policy["id"]: policy["start"] for policy in facts["policies"]},
        variables=pd.DataFrame(facts["variables"]).set_index("id"),
        effects=pd.DataFrame(facts["effects"], columns=["source", "target", "strength"]),
    )


def write_plans(file: Path, plans: dict[str, Plan], paths: list[str]) -> None:
    """Write the batch's plans file: each plan once per path, in the order given."""
    with file.open("w", encoding="utf8") as lines:
        for name, actions in plans.items():
            for path in paths:
                line = {"id": name, "path": path, "actions": actions}
                lines.write(json.dumps(line) + "\n")


def read_table(file: Path) -> pd.DataFrame:
    """Read one of the runner's CSV files, keeping its texts as texts."""
    return pd.read_csv(
        file,
        encoding="utf8",
        # An empty `changes` cell is an empty text, and a choice named "none" is not missing.
        keep_default_na=False,
        dtype={"id": str, "path": str, "changes": str, "skipped": str},
    )


def run_batch(
    scenario: str, plans: dict[str, Plan], paths: list[str], with_turns: bool
) -> pd.DataFrame:
    """Start the batch once; return its results, or its per-turn table if `with_turns`."""
    with tempfile.TemporaryDirectory() as folder:
        plans_file = Path(folder) / "plans.jsonl"
        results = Path(folder) / "results.csv"
        turns = Path(folder) / "turns.csv"
        write_plans(plans_file, plans, paths)
        args = ["--scenario", scenario, "--plans", str(plans_file), "--out", str(results)]
        if with_turns:
            args += ["--turns-out", str(turns)]
        run_runner("batch.ts", *args)
        return read_table(turns if with_turns else results)


def play_plans(scenario: str, plans: dict[str, Plan], paths: list[str]) -> pd.DataFrame:
    """Play every plan on every path in one start of the runner; one row per game."""
    return run_batch(scenario, plans, paths, with_turns=False)


def play_many(
    pool: Executor, scenario: str, plans: dict[str, Plan], paths: list[str]
) -> pd.DataFrame:
    """Play every plan on every path, split over the pool; the same table as `play_plans`."""
    # One chunk per processor; a smaller pool just queues them. `map` keeps their order.
    size = max(1, math.ceil(len(plans) / os.cpu_count()))
    items = list(plans.items())
    chunks = [dict(items[start : start + size]) for start in range(0, len(items), size)]
    # A partial of a module-level function can be sent to another process on Windows.
    tables = pool.map(partial(play_plans, scenario, paths=paths), chunks)
    return pd.concat(tables, ignore_index=True)


def play_turns(scenario: str, plans: dict[str, Plan], paths: list[str]) -> pd.DataFrame:
    """Play every plan on every path; one row per turn, with every figure."""
    return run_batch(scenario, plans, paths, with_turns=True)


def read_level(text: str) -> Level:
    """Read a level of a `changes` entry: a number, or else a choice's ID."""
    try:
        return float(text)
    except ValueError:
        return text


def read_changes(cell: str, turns: int) -> Plan:
    """Turn a `changes` cell of the results back into a plan."""
    plan: Plan = [[] for _ in range(turns)]
    for entry in cell.split("|") if cell else []:
        turn, policy, level, _cost = entry.split(":")
        plan[int(turn) - 1].append({"policy": policy, "to": read_level(level)})
    return plan


def hash_inputs(scenario: str) -> str:
    """Return the fingerprint of the scenario's files and the engine's code.

    Covered: the name and bytes of every file in `data/<scenario>/` and of every `.ts` file in
    `sim/` and `runner/` that is not a test (the runner picks the seeds and fits the plans, so
    it can change a vote too). Not covered: the installed packages.
    """
    data = [file for file in (REPO / "data" / scenario).iterdir() if file.is_file()]
    code = [
        file
        for folder in ("sim", "runner")
        for file in (REPO / folder).rglob("*.ts")
        if not file.name.endswith(".test.ts")
    ]
    named = {file.relative_to(REPO).as_posix(): file for file in data + code}
    digest = hashlib.sha256()
    for name in sorted(named):
        content = named[name].read_bytes()
        # The name and length keep two different sets of files from reading as the same bytes.
        digest.update(f"{name}\0{len(content)}\0".encode())
        digest.update(content)
    return digest.hexdigest()
