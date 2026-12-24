"""Checks for signs that a scenario is out of balance."""

import numpy as np
import pandas as pd
from runner_calls import Facts

# A share of the range, to cover floating-point dust. The engine cuts an ordinary figure off
# exactly at the end of its range. A figure it works out from others (the budget balance as a
# share of GDP) can run past its range; effect rows read nothing more there, so it counts as stuck.
END_TOLERANCE = 1e-9


def ranged_variables(facts: Facts) -> pd.DataFrame:
    """Return the `min` and `max` of the variables that have both, indexed by variable ID."""
    return facts.variables[["min", "max"]].dropna().astype(float)


def share_stuck(turns: pd.DataFrame, facts: Facts) -> pd.Series:
    """Per variable, the share of turns spent at or past an end of its range; turn 0 counts."""
    ranged = ranged_variables(facts)
    slack = (ranged["max"] - ranged["min"]) * END_TOLERANCE
    values = turns[ranged.index]
    stuck = values.le(ranged["min"] + slack) | values.ge(ranged["max"] - slack)
    return stuck.mean()


def largest_moves(turns: pd.DataFrame, facts: Facts) -> pd.Series:
    """Per variable, its largest move from the start in any game, as a share of its range.

    It can be more than 1 for a figure the engine works out from others: those are not cut off.
    """
    ranged = ranged_variables(facts)
    games = turns.set_index(["id", "path"])
    values = games[ranged.index]
    # Each game's row of turn 0, repeated for every turn of that game.
    starts = values[games["turn"] == 0].reindex(values.index)
    return (values - starts).abs().max() / (ranged["max"] - ranged["min"])


def loop_strength(effects: pd.DataFrame) -> float:
    """Return the largest absolute eigenvalue of the effect rows.

    Below 1, the loops among these rows cannot run away; at 1 or more they may. Only "may",
    because signs are ignored and each curve is taken at its steepest. Blind spot: loops through
    the budget's code (debt, interest rate, interest bill) or through a situation are not seen.
    """
    if effects.empty:
        return 0.0
    names = sorted(set(effects["source"]) | set(effects["target"]))
    position = {name: index for index, name in enumerate(names)}
    matrix = np.zeros((len(names), len(names)))
    # ufunc.at adds repeated pairs up; matrix[rows, columns] += would keep only one of them.
    cells = (effects["target"].map(position), effects["source"].map(position))
    np.add.at(matrix, cells, effects["strength"])
    return float(np.abs(np.linalg.eigvals(matrix)).max())
