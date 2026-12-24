# Balance runs

**Status:** current. How to run the balance harness and read its report. Run quick after a change to the data, and full before believing a number.
**Related:** [docs index](README.md), [commands](commands.md), [glossary](glossary.md), [architecture → The balance harness](architecture.md#the-balance-harness) (how it works inside), [roadmap](roadmap.md) (what the runs have found).

## 1. Run it

| Size | Command | When | Time on Hungary |
|---|---|---|---|
| quick | `uv run --locked balance/balance_run.py quick` | After a change to the data | 4 to 6 minutes |
| full | `uv run --locked balance/balance_run.py full` | Before believing a number | About 33 minutes |

Both take `--scenario` (default `hungary`) and `--seed` (default 1).

A run writes to `runs/balance/<scenario>-<size>/`:

| File | Holds |
|---|---|
| `named.csv` | Doing nothing and the named strategies |
| `classes.csv` | Every single change, and one or two policies moved as fast as political capital allows |
| `random.csv` | Random plans |
| `climbs.csv` | The search |
| `turns.csv` | Selected games, turn by turn |
| `run.json` | Scenario, size, seed, date, fingerprint, minutes. Written last: no `run.json` means the run did not finish |

## 2. Read it

Open `balance/balance_report.ipynb` ([how](commands.md#notebooks)), set `RUN` to the run's folder and run all cells from the top. Votes are in percent, one group of results per path.

| Part | Answers | How far to trust it |
|---|---|---|
| 1. Doing nothing, named strategies, best plan found | Does one way of playing beat the rest? | The strategies' figures are exact. The best plan found is made for one path and may be beaten by a better one |
| 2. Random plans | How hard is it to win without thinking? | Depends on the recipe for drawing a plan, which the report states |
| 3. Freezing each policy | Which policies matter? | A blue bar is not proof. Trust a policy that is blue and long on every path. A grey bar cannot be told from zero |
| 4. The gift in the last turn | Does a last-minute gift pay? | A jump between turns is not proof: compare the same change across turns. The with/without figures overstate what waiting gains |
| 5. Stuck and flat figures | Which figures sit at an end of their range, or hardly move? | Only the games played. The 1% line for "flat" is only what the chart lists |
| 6. Loops | Can the effects feed on themselves and run away? | A warning sign only; see section 4 |

## 3. Compare before and after a change

A run **overwrites** the last run of the same scenario and size.

1. Run, then copy the folder under a new name: `cp -r runs/balance/hungary-quick runs/balance/hungary-quick-before`
2. Change the data.
3. Run again with the same size and seed.
4. In the report, set `RUN` to one folder, then the other.

The report of the old folder now warns that the game's data or code has changed. That is expected. Its stored tables are still what was played then, but the parts that play games or read the data when the report runs (the last-turn comparison, stuck and flat figures, loops) use today's game. The warning does not watch the Python code, so a changed named strategy or search does not set it off.

**Never edit `data/<scenario>/` while a run is playing.** Every step of the search reads the data files again, so the run would mix two games.

**To try a value without touching the real data,** play a copy:

1. Copy the scenario's folder: `cp -r data/hungary runs/hungary_try`
2. Change the value in the copy.
3. Start the run with `--scenario ../runs/hungary_try`. Its tables land in `runs/runs/hungary_try-quick/`, not under `runs/balance/`, because the scenario's name is used as a path.

## 4. What it cannot tell

- **It shows what is possible, not what players do.** A policy that costs the search much to lose is strong for a perfect planner. Whether it feels too strong is decided by the designer's own games, and a solo game has no natural target such as 50% wins.
- **It cannot call a policy redundant.** A policy whose loss cannot be told from zero is one that a perfect planner can replace when it alone is forbidden, in a game judged by the vote after 16 turns. It may still be needed when two are forbidden together, may matter under a budget that presses, and may do its work after the election. Read the single moves in `classes.csv` beside it: they show whether the policy moves the vote at all.
- **The best plan found is a lower bound.** Finding no dominant plan is never proof of balance.
- **A loss from freezing a policy leans upward.** Read it beside the search's own miss, which part 3 prints.
- **The quick size's spread comes from 3 climbs,** so which bars are grey is a weak guide.
- **The loop number has blind spots.** It ignores signs, and does not see loops through the budget or a situation. Judge those from the games.
- **The named strategies are Hungary's,** and are inputs to the analysis, not game rules. A scenario that lacks one of their policies gets doing nothing only. They are in `balance/named_strategies.py`.

More limits: [architecture → Limits of the harness](architecture.md#limits-of-the-harness).
