# Stage 5, the balance harness: build plan

**Status:** for the designer's approval, 2026-12-24: drafted by an Opus agent and read by the main thread. E52 to E54 are answered (2026-12-24) and their outcomes stand under each question; the designer approved the plan on 2026-12-24 ("go ahead and build the harness") and it is built; where the build departed from it, the code and `docs/architecture.md` are right and the review guide lists the departures. The next free engine number is E56. Every vote figure below was measured before the income groups changed from thirds to 60 / 30 / 10 (D-177), unless it says otherwise.
**Related:** `answers.md` (E45 to E51 word for word), `questions.md` (the research), `../../docs/roadmap.md` (decided for stage 5; what is carried into it), `../../docs/architecture.md` (the runner), `../../docs/decisions.md` (D-173 to D-176).

Temporary file. It is deleted when the designer closes stage 5.

## In short

- **What gets built:** Python code that plays many thousands of games, searches for the best plans, freezes one policy at a time and shows the result in one notebook.
- **In what order:**
  1. The runner learns to play many games in one start.
  2. The Python packages are put on record and the Python tests get a command.
  3. The harness: small Python modules in `balance/`.
  4. The notebook and the first real runs on Hungary.
  5. Docs and the review guide.
- **Size:** 5 major steps, 14 minor steps. 5 small new files in `runner/`, one new function in `sim/`, 8 small Python modules, 2 Python test files, 1 notebook.
- **Who builds:** Opus the runner and the search. Sonnet the other Python modules, the tests and the small docs. Fable briefs, integrates, verifies and talks to you.
- **New packages:** none.
- **What you get to use:** `uv run balance/balance_run.py quick` after a change to the data (about 5 minutes), `full` before judging a wave (about half an hour), and the notebook that charts the result. Both times are calculated, not measured.

## Questions

Answer with a number and a letter. A skipped question takes its default.

**E52. Is this the right shape for the batch's two files?**
[Decided: a file of plans goes in, one file of results comes out; a change you cannot afford is skipped and reported; the output holds what each change cost (E45, E46).]

*Plans in:* one JSON object per line, one line per game. `actions` is the list the one-game command already takes: one list of changes per turn.

```json
{"id": "vat-first", "path": "steady", "actions": [[{"policy": "vat", "to": 30, "partly": true}], []]}
```

*Results out:* a CSV with one row per game, read with `pd.read_csv`.

| Column | Holds |
|---|---|
| `id` | The plan's name, as given |
| `path`, `seed` | The growth path, and a seed that draws it, so that the one-game command can replay the game |
| `vote_share`, `won` | The result on election day; `won` is 1 or 0 |
| `changes` | What was really done, with its cost: `1:vat:29:2` means turn 1, VAT to 29, 2 points of capital. Entries are separated by a bar |
| `skipped` | The same, for changes there was no capital for; the cost is what it would have taken |

One part of this is new to you: `"partly": true`. It means "go as far towards this level as the capital allows". Without it, "VAT to 30 as fast as possible" can only be planned by a program that knows the prices and the capital rules, and Python would have to copy them.

- a) **As above, with `partly` (default).** On request the command also writes a second CSV with every turn of every game, for the stuck-and-flat checks.
- b) **The same without `partly`, plus a table of prices.** Python then plans the partial moves itself. It must copy the rules for earning and holding capital, which `CLAUDE.md` forbids.

Recommendation: a.

**Answer (2026-12-24):** "I have not valuable input on this, you design the batch testing as you see fit"

**Outcome:** Claude's call, and it is (a): plans in as JSON lines, results out as one CSV row per game, a change may carry `"partly": true`, and on request a second CSV holds every turn of every game. D-178. Nothing is built.

**E53. May the runner get a small third command that writes down a scenario's basic facts?**
The harness has to know which levels each policy allows, each figure's range, and the names of the paths. They stand in YAML files, and none of the Python packages on record can read YAML.

- a) **Yes: a command that writes one JSON file of facts (default).** The game's own loader reads the YAML, so Python never interprets the data files a second time.
- b) **Add the package PyYAML.** Python then reads the files itself. It is a new package, and the rules for steps and named choices would exist twice.

Recommendation: a.

**Answer (2026-12-24):** "Yes"

**Outcome:** (a): the runner gets a third command that writes a scenario's facts as one JSON file; no YAML package for Python. D-178. Nothing is built.

**E54. Are these the named strategies you want to follow over time?**
[Decided: a short hand-written list of strategies that read like players, compared before and after a change to the data (E48).]
They are inputs to the analysis, not game rules. Every move is made "partly", in the order written, until its level is reached.

| Name | What it does |
|---|---|
| `repair_with_vat` | VAT to 30% from turn 1, then hold |
| `cut_services` | From turn 1: health to 3,545, education to 3,710, public order to 1,284, family benefits to 1,784 |
| `gifts_late` | Nothing until turn 13. Then the 14th month of pension, health to 4,445, family benefits to 2,384 |
| `repair_then_gifts` | VAT to 30% in the first year, then the same gifts from turn 13 |
| `cut_taxes` | From turn 1: income tax to 10%, VAT to 23% |
| `help_the_poor` | From turn 1: family benefits to 2,484, housing support to 396, minimum wage to 50%, paid in part by corporate tax at 15% |

I played them once with the real engine in a throwaway script, only to see that they can be played and differ from each other. Vote in %:

| | Steady | Downturn | Slowdown | Upswing |
|---|---|---|---|---|
| Doing nothing | 49.6 | 45.3 | 47.5 | 51.6 |
| `repair_with_vat` | 48.7 | 44.4 | 46.6 | 50.6 |
| `cut_services` | 46.9 | 42.6 | 44.8 | 48.8 |
| `gifts_late` | 54.7 | 50.2 | 52.5 | 56.6 |
| `repair_then_gifts` | 53.6 | 49.2 | 51.4 | 55.5 |
| `cut_taxes` | 46.1 | 42.5 | 44.0 | 59.1 |
| `help_the_poor` | 52.9 | 48.4 | 50.7 | 54.9 |

- a) **These six (default).**
- b) **These six with your changes.** Name the row and the change.
- c) **Only the first four.** They cover the budget question; the last two are about taste.

Recommendation: a.

**Answer (2026-12-24):** "repair_with_vat should be dropped; a few potential strategies should include raising currently low taxes (income and/or corporate), potentially decreasing VAT to help the poor."

**Outcome:** (b), with the list below. The levels in the three new rows and in the changed fifth are Claude's draft, not the designer's figures; they are inputs to the analysis and can be changed at any time. Nothing is built.

| Name | What it does | Against the list asked |
|---|---|---|
| `cut_services` | From turn 1: health to 3,545, education to 3,710, public order to 1,284, family benefits to 1,784 | unchanged |
| `gifts_late` | Nothing until turn 13. Then the 14th month of pension, health to 4,445, family benefits to 2,384 | unchanged |
| `cut_taxes` | From turn 1: income tax to 10%, VAT to 23% | unchanged |
| `help_the_poor` | From turn 1: family benefits to 2,484, housing support to 396, minimum wage to 50%, paid in part by corporate tax at 15% | unchanged |
| `raise_corporate_tax` | From turn 1: corporate tax to 15%, then hold | new |
| `raise_income_tax` | From turn 1: income tax to 20%, then hold | new |
| `shift_from_vat` | From turn 1: corporate tax to 15%, VAT down to 22%, income tax to 20%, in that order | new |
| `repair_then_gifts` | Corporate tax to 15% and income tax to 20% from turn 1, then the gifts of `gifts_late` from turn 13 | its repair was VAT to 30% |

- `repair_with_vat` is dropped, as answered.
- Why 15% and 20%: the docs' own figures say the corporate tax brings almost all it can by 15%, and 20% is halfway from today's income tax to its neutral level of 25%.
- None of the eight has been played since the income groups changed. The table of votes in the question above is from before, with thirds.

## Choices Claude takes without asking

Object to any.

1. **A path is chosen by finding a seed that draws it.** The rules in `sim/` then stay as they are, and every row can be replayed. The search for such a seed already exists in the tests (`runner/testScenario.ts`, line 20).
2. **Only an unaffordable change is skipped.** An unknown policy, a level that does not exist or a policy changed twice in one turn stops the whole batch, with the plan's name. Those are bugs in the harness, not game results.
3. **Within a turn, changes are taken in the order listed.** Each is made if what is left pays for it.
4. **No price table.** Skipping and `partly` make it unnecessary, and the results carry the costs.
5. **The Python tests get their own command, `npm run test:py`,** beside `lint:py` and not inside `npm run check`. The check then still needs no Python. GitHub runs both. I run it after every change to Python, `runner/` or `sim/`.
6. **The search tries 200 changed plans per step and keeps the best,** instead of one at a time. One at a time would start the command about 20,000 times. Measured for this plan, it finds plans that are just as good (see "Checked while writing this plan").
7. **Each climb gets as many games as the research used, but there are 8 per frozen case instead of 12.** Starting the command costs time that the 36 minutes of E50 left out; 8 brings the full run back to about half an hour. The free search gets 24 climbs per path, because every loss is measured against it and it would otherwise leave processors idle.
8. **A full run is a command, not a notebook cell.** It writes its tables to `runs/balance/`, and the notebook reads them. Half an hour inside a cell is lost when the notebook closes.
9. **Each run stores a fingerprint** (a hash, a short code computed from file contents) of the scenario's files and of `sim/`. The notebook warns when a result is older than the data.
10. **The notebook also plays each path's best plan on the other three paths.** It is 16 games. The best plan for a known path is an upper limit; a player does not know the path.

## The commands and signatures

A **type** in TypeScript is like a Python type hint that is checked before the code runs. An **interface** is like a `TypedDict`: it names the fields of an object.

**`sim/plan.ts`, one new function** (step 1.1). `sim/capital.ts` has the price (`changeCost`, line 10) and the refusal of a whole turn (lines 52 to 54). `findReach` (`sim/plan.ts`, line 45) already finds how far the capital goes.

```ts
/** A change a plan asks for; with `partly` it goes as far as the capital allows. */
export interface AskedChange extends PolicyChange { partly?: boolean }

/** A change with its price in political capital. */
export interface PricedChange extends PolicyChange { cost: number }

/** Splits one turn's wishes into those the capital pays for, in the order given, and the rest. */
export function fitChanges(
  data: GameData,
  places: number[],
  asked: AskedChange[],
  capital: number,
): { made: PricedChange[]; skipped: PricedChange[] };
```

- A change to the level the policy already has is dropped: it is neither made nor skipped. The same holds for a `partly` change that cannot move a single step yet.
- The lookup of a policy by ID and the check for a policy changed twice move out of `chargeChanges` into small functions that both use.

**`runner/`** (steps 1.2 and 1.3)

```bash
node runner/batch.ts --scenario hungary --plans runs/plans.jsonl --out runs/results.csv [--turns-out runs/turns.csv]
node runner/facts.ts --scenario hungary --out runs/facts.json
```

Also as `npm run batch` and `npm run facts`. Python calls `node` directly, because it cannot start `npm` on Windows (measured by the research).

```ts
// findSeed.ts (moved out of testScenario.ts)
/** Finds the first seed that draws a path; throws when no seed from 1 to 1000 does. */
export function findSeed(data: GameData, pathId: string): number;

// playPlan.ts
export interface Plan { id: string; path: string; actions: AskedChange[][] }
export interface PlayedPlan {
  state: GameState;
  /** Per turn, the first for turn 1. */
  made: PricedChange[][];
  skipped: PricedChange[][];
}
/** Reads a file of plans, one JSON object per line; a bad line is an error that names it. */
export function readPlans(text: string): Plan[];
/** Plays one plan to the election, leaving out what the capital does not pay for. */
export function playPlan(data: GameData, seed: number, plan: Plan): PlayedPlan;

// output.ts (additions)
/** The header of the batch's results. */
export const RESULT_COLUMNS: string[];
/** One game as one row of the results. */
export function toResultRow(data: GameData, plan: Plan, played: PlayedPlan): string;
/** The per-turn header and rows, which `toRunCsv` and the batch's `--turns-out` share. */
export function listTurnColumns(data: GameData): string[];
export function listTurnRows(data: GameData, state: GameState): (string | number)[][];

// facts.ts
/** What the harness must know about a scenario before it can plan. */
export function toFactsJson(data: GameData, scenario: string): string;  // scenario: the --scenario value (as built)
```

The facts file holds:
- `turns`, and the paths with their chances;
- per policy its ID, the allowed levels and the starting one;
- per variable its ID, kind, `min` and `max` (null where there is none);
- per effect row between two variables that both have a range: source, target and `strength`. That is the largest share of the target's range that the row adds per share of the source's range. It is computed with the engine's own curves, so Python needs no copy of them.

**`balance/`** (step 3)

```python
# runner_calls.py: the only module that starts the runner
Level = float | str
Change = dict[str, Any]          # {"policy": ..., "to": ..., "partly": ...}
Plan = list[list[Change]]        # one list of changes per turn, the first for turn 1

@dataclass(frozen=True)
class Facts:
    """What the runner says about a scenario."""
    scenario: str
    turns: int
    path_chances: dict[str, float]
    levels: dict[str, list[Level]]
    start_levels: dict[str, Level]
    variables: pd.DataFrame      # index: ID; columns: kind, min, max
    effects: pd.DataFrame        # columns: source, target, strength

def load_facts(scenario: str) -> Facts:
    """Ask the runner for a scenario's facts."""
def play_plans(scenario: str, plans: dict[str, Plan], paths: list[str]) -> pd.DataFrame:
    """Play every plan on every path in one start of the runner; one row per game."""
def play_many(pool: Executor, scenario: str, plans: dict[str, Plan], paths: list[str]) -> pd.DataFrame:
    """Do the same for a large set, split over several processes."""
def play_turns(scenario: str, plans: dict[str, Plan], paths: list[str]) -> pd.DataFrame:
    """Play every plan on every path; one row per turn, with every figure."""
def read_changes(cell: str, turns: int) -> Plan:
    """Turn a `changes` cell of the results back into a plan."""
def hash_inputs(scenario: str) -> str:
    """Return the fingerprint of the scenario's files and the engine's code."""

# plans.py: building plans
def list_one_moves(facts: Facts) -> dict[str, Plan]:
    """List every single move in every turn; the last turn's moves are the last-minute gifts."""
def list_fast_moves(facts: Facts) -> dict[str, Plan]:
    """List one or two policies moved to a level as fast as capital allows, pairs in both orders."""
def draw_plan(facts: Facts, rng: np.random.Generator, frozen: str | None) -> Plan:
    """Draw a random plan that never touches the frozen policy."""
def drop_policy(plan: Plan, policy: str) -> Plan:
    """Return the plan without one policy's changes."""
def drop_turn(plan: Plan, turn: int) -> Plan:
    """Return the plan without one turn's changes."""

# named_strategies.py
NAMED_MOVES: dict[str, list[tuple[int, int, str, Level]]]   # first turn, last turn, policy, level
def build_named(turns: int) -> dict[str, Plan]:
    """Build the eight named strategies (the outcome of question E54) as plans."""

# climbing.py: one search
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

def change_plan(plan: Plan, facts: Facts, rng: np.random.Generator, frozen: str | None) -> Plan:
    """Return the plan with one to three random edits: add, drop, shift a level, shift a turn."""
def climb(job: ClimbJob) -> pd.DataFrame:
    """Climb from each starting plan; one row per climb with its vote and its plan."""

# restricted_play.py: freezing one policy at a time
def run_restricted_play(pool: Executor, facts: Facts, size: RunSize, seed: int) -> pd.DataFrame:
    """Search each path freely, then with each policy frozen; one row per climb."""
def measure_losses(climbs: pd.DataFrame) -> pd.DataFrame:
    """Work out, per path and policy, what freezing it costs and how far the climbs spread."""

# checks.py
def share_stuck(turns: pd.DataFrame, facts: Facts) -> pd.Series:
    """Per variable, the share of turns spent at an end of its range."""
def largest_moves(turns: pd.DataFrame, facts: Facts) -> pd.Series:
    """Per variable, its largest move from the start in any game, as a share of its range."""
def loop_strength(effects: pd.DataFrame) -> float:
    """Return the largest absolute eigenvalue of the effect rows; one or more means a runaway loop."""

# run_sizes.py: how much the two sizes of run play
@dataclass(frozen=True)
class RunSize:
    """How much a run plays."""
    random_plans: int
    climbs_per_job: int          # as built: the plan first called it frozen_climbs
    free_jobs: int
    steps: int
    tries: int

SIZES = {"quick": RunSize(500, 4, 3, 20, 200), "full": RunSize(2000, 8, 3, 100, 200)}
WORKERS = 16

# balance_run.py: the command
def run_balance(scenario: str, size_name: str, seed: int) -> Path:
    """Play everything of one size and write its tables to a folder under runs/balance/."""
```

## Steps

Every minor step ends with `npm run check`, `npm run lint:py` and `npm run test:py` when Python, `runner/` or `sim/` changed (`test:py` exists from 2.1), the `code-reviewer` agent, the `simplicity-review` skill and the handover. **Parallel** marks steps that own different files.

### 1. The runner plays many games

**1.1 Fit a turn's changes to the capital.** Opus.
- Files: `sim/plan.ts`, `sim/capital.ts`, `sim/plan.test.ts`.
- Tests on made-up prices: the second change is skipped when the first uses up the capital; a cheaper third one is still made; `partly` stops where `findReach` does; what `fitChanges` keeps is always accepted by `chargeChanges` at the same cost.
- Left out: any change to `advanceTurn` or to the screen.

**1.2 The batch command.** Opus. After 1.1. Needs E52.

| File | Change |
|---|---|
| `runner/batch.ts`, `runner/playPlan.ts`, `runner/findSeed.ts` | New |
| `runner/output.ts` | The result row; the per-turn header and rows are split out of `toRunCsv`, whose output does not change |
| `runner/testScenario.ts` and the test files that import `findSeed` | The import line |
| `package.json` | The script `batch` |
| `runner/batch.test.ts` | New |

- `readPlans` checks each line with zod, the library the loader already uses. An `id` may hold letters, digits, `_`, `-` and `.`, so no cell needs quoting.
- A result that is not a finite number stops the batch, as in the one-game command (`runner/output.ts`, lines 105 to 122).
- Tests, with the real command:
  1. The recorded Toyland plan, played by both commands: every figure of every turn is the same, and so are the vote and the replay from the row's seed.
  2. A file of three plans, the second with an unaffordable change: three rows come out, and the second says what was skipped and its price.
  3. An unknown policy ends with exit code 1 and names the plan.
- Left out: choosing a game by seed. Four paths are all there is until events draw random numbers; then a `seed` field joins `path`.

**1.3 The facts command.** Sonnet; Opus reviews `strength`. After 1.2, because both edit `package.json`. Needs E53.
- Files: `runner/facts.ts`, `runner/facts.test.ts`, `package.json`.
- The try-and-print-the-message block at the end of `runner/run.ts` (lines 107 to 113) would now exist three times. It moves into `runner/reportErrors.ts`.
- Test: Toyland's levels, start and ranges come out as in its files, and one row's strength matches a figure worked out by hand.

### 2. Python on record

**2.1 Packages, test command, workflow.** Sonnet. Parallel with 1.1 to 1.3, except that `package.json` is edited by one agent at a time.

| File | Change |
|---|---|
| `pyproject.toml` | New. The four packages at the versions installed now: pandas 3.1.2, numpy 2.5.5, matplotlib 3.11.2, ipykernel 7.4.0. Python 3.14. Marked as "not a package", so uv only installs what it needs |
| `uv.lock` | New, written by `uv lock`. It pins every package under those four, like `package-lock.json` |
| `package.json` | `"test:py": "uv run --locked python -m unittest discover -s balance"` |
| `.github/workflows/check.yml` | One more step after `lint:py`; the comment that says there is no `uv.lock` goes |
| `ruff.toml` | Its first comment says "(later) balance/"; corrected |
| `balance/explore_run.ipynb` | The start instructions: the packages now come from the lock file |

- `unittest` is Python's built-in test tool; a test is a method whose name starts with `test`.
- The hooks are not affected: `.claude/run_python.sh` passes `--no-project`.
- **A test must exist** before `test:py` can pass, because Python 3.12 and later end with an error when they find none. The step therefore brings a first test with it: `balance/test_checks.py` with `loop_strength` in `balance/checks.py`, two rows of 0.5 and 0.5 that feed each other, giving 0.5.
- Left out: pytest, a settings file for the editor.

### 3. The harness

**3.1 Calling the runner.** Sonnet. After 1.3 and 2.1.
- Files: `balance/runner_calls.py`, `balance/test_harness.py`.
- Plans and results go through a temporary folder that is deleted after the call. If the command fails, its message becomes the Python error.
- Side by side means Python's own `ProcessPoolExecutor`: a pool of Python processes that each start the runner themselves. The search needs it anyway, because editing plans in one Python process would hold up the rest. On Windows such functions must live in a module, not in a notebook cell.
- Test: doing nothing on Toyland gives the same vote through `play_plans` and in the last turn of `play_turns`; `read_changes` gives back the plan that was played.

**3.2 Building plans.** Sonnet. After 3.1. Needs E54.
- Files: `balance/plans.py`, `balance/named_strategies.py`, additions to `test_harness.py`.
- For Hungary that is 3,680 single moves (230 levels in 16 turns). Rows whose move was skipped are dropped after playing; the research counts at most 2,352 left.
- And 230 fast moves of one policy, and 47,890 of two. Pairs count twice because the policy named first gets the capital first. On four paths that is about 192,000 games, or roughly half a minute.
- Test: the number of single moves on Toyland; `draw_plan` and `drop_policy` never leave a change to the frozen policy.
- Left out: sets of three or more policies; every set of moves in turn 1 (15,583 sets, wanted by no part of the report).

**3.3 The search.** Opus. After 3.2.
- Files: `balance/climbing.py`, `balance/restricted_play.py`, additions to `test_harness.py`.
- **A climb** is hill climbing. It starts from a plan, tries 200 changed versions, moves to the best one if it is at least as good, and repeats.
  1. It keeps the plan that was *really played*. Skipped changes fall away and do not pile up.
  2. "At least as good" and not "better", so that it can cross flat ground.
- **Freezing,** per path:
  1. 24 free climbs from random plans.
  2. Per policy, 8 climbs that never touch it: 2 from the best free plan with that policy taken out, 6 from random plans. In the quick run it is 1 and 3.
  3. Every frozen plan also counts as a candidate for the free best. A loss can then never be negative.
  4. Loss = best vote of all, minus best vote with the policy frozen.
  5. The spread is the standard deviation over the climbs from **random** plans only. The others start from the same plan and end close together, which would make the search look more exact than it is.
  6. A loss smaller than the spread is marked "cannot be told from zero".
- **Chance:** one seed for the run; every job gets its own derived from it (numpy's `SeedSequence.spawn`). The same seed gives the same result, whatever the number of processes.
- **The end-to-end test,** on Toyland with a fixed seed and a very short search: the result is never worse than doing nothing; the frozen policy has no change in any plan; no loss is below zero.
- Left out: a test that the search finds "the best" plan (nobody knows it); a search for one plan that is good on all paths.

**3.4 The checks.** Sonnet. Parallel with 3.2 and 3.3.
- Files: `balance/checks.py`, `balance/test_checks.py`.
- Stuck and flat are measured on doing nothing, the named strategies, each path's best plan and 200 random plans, all on four paths. Only variables with a range are judged; approvals are included.
- **The loop check has a blind spot,** and the notebook says so beside the number: it sees only effect rows. The loop debt → interest rate → interest bill → debt runs through the budget's own code, and loops through a situation are missing too. Those are judged from the games.

**3.5 The run command.** Sonnet. After 3.3 and 3.4.
- Files: `balance/balance_run.py`, `balance/run_sizes.py` (the latter already with 3.3, which reads it).
- `uv run balance/balance_run.py quick` or `full`, with `--scenario` (default `hungary`) and `--seed` (default 1). It prints a line per finished part, with the time.
- It writes to `runs/balance/<scenario>-<size>/`, over the last run of the same kind: `run.json` (size, seed, date, fingerprint, minutes), `classes.csv`, `random.csv`, `named.csv`, `climbs.csv`, `turns.csv`. To compare before and after a change to the data, copy the folder first.

| Size | Climbs per frozen case | Games per climb | Games in the search | Time, calculated |
|---|---|---|---|---|
| quick | 4 | 4,000 | about 1 million | about 5 minutes |
| full | 8 | 20,000 | about 9.6 million | about 33 minutes |

### 4. The first report

**4.1 The notebook.** Sonnet drafts, Opus reviews the reading of the numbers. After 3.5.
- File: `balance/balance_report.ipynb`. It reads one run's folder and calls the modules; it holds no logic of its own. Outputs are cleared before a commit, as in the first notebook.
- Charts before tables, exactly the content of E49:

| Part | Chart |
|---|---|
| Doing nothing, the named strategies and the best plan found | The vote per path, with the 50% line; below it the cross table of choice 10 |
| Random plans | The spread of votes per path; the share that win |
| Freezing each policy | One bar per policy with its spread, per path; losses that cannot be told from zero in grey |
| The gift in the last turn | The best single move in each turn from 1 to 16, so that turn 16 stands beside turn 12; and the best plan with and without its turn-16 changes |
| Stuck and flat figures | Bars, only for figures that are ever stuck or move less than 1% of their range |
| Loops | One number and its blind spot |

- The 1% is only a line for what the chart lists, not a judgement or a game rule.

**4.2 The first real runs on Hungary.** Opus. After 4.1.
1. Quick, with the time measured. If the times are clearly off, the sizes in `SIZES` are adjusted and the review guide says so.
2. Full, in the background with a deadline of 90 minutes.
3. The best plan of each path is replayed through the one-game command. The vote must be the same.
4. Quick again with another seed, to see how much of the quick report is noise.
5. The findings replace the outdated lines under "Observations for stage 5 and the playtests" in `docs/roadmap.md`. They are findings, not design decisions. **No number in the game is changed;** what they suggest comes to you as questions.

**4.3 The economy's expected figures, once.** Sonnet. Parallel with 4.2.
[Carried into this stage: the table "What the core rows do together" in `docs/design/economy.md` was worked out by a script and never repeated in the engine.]
- A copy of Hungary under `runs/`, with flat paths and ample capital, played through `play_turns`. The paths' own four rows are played on the real scenario.
- Each move is compared with no move, because the spending rows, evasion and the interest rule now act as well and the old script had none of them.
- The result goes into `docs/design/economy.md` as a second set of figures. A gap larger than those rows explain is reported, not repaired.
- No lasting code: a scratch script.

### 5. Docs and hand-over

**5.1 Docs.** Opus the first row, Sonnet the rest.

| Doc | Change |
|---|---|
| `docs/architecture.md` | A new section "The balance harness", owner of D-173 to D-176; the batch and facts commands under "The runner"; the new tests; "Left out on purpose" and "Known limits" corrected |
| `docs/balance-runs.md` (new) | A how-to of one page: run it, read it, compare before and after a change, what it cannot tell. Registered in `docs/README.md` |
| `docs/decisions.md`, `docs/roadmap.md` | The four rows point to the new owner; "Decided for stage 5" shrinks to a pointer; the stage table; the question numbers |
| `CLAUDE.md` | Layout, commands, the state, `test:py` under Verification |
| `docs/glossary.md`, `docs/status.md` | New words (batch, climb, restricted play); the log |

**5.2 Hand-over.** Opus drafts, Fable reads.
- `worknotes/stage-5/review-guide.md`: assumptions first, then what to check and in which order.
- A tour of `playPlan.ts`, `runner_calls.py`, `climbing.py`, `restricted_play.py` and the notebook, with pandas comparisons.
- The item-by-item sweep of `worknotes/stage-5/`: where each answer, finding, caution and source went.
- `/efficiency`, with the Fable share against its ceiling of 25 to 30%.

## Left out

| What | Why |
|---|---|
| Strategies that react to the game | They wait for events (D-175); today only the path differs between games |
| Evolutionary, quality-diversity and tree search, reinforcement learning | Hill climbing answers the question of this stage. It is replaced only if climbs keep getting stuck |
| How the result reacts to single data values | Each value costs a search of its own |
| Anything made for one wave of the content roadmap | The wave's own plan adds it. Wave A's "gift in turn 16 against turn 12" is already in the report |
| Speeding up the engine | Not needed for these sizes |
| pytest, pyarrow, scipy, tqdm | New packages without need |
| Changing a rule or number because of a finding | A design call, so a question to you |
| Running a balance run on GitHub | Its machines are small and unmeasured; only the tests run there |

## Assumptions and risks

**Risks**
- **The search finds what is possible, not what players do.** A policy that costs a lot to lose is strong for a perfect planner. Your own games decide whether it feels too strong.
- **"Best" is a lower limit.** The research's best plan on the steady path got 76.2%. A slightly different climber, written for this plan, got 80.1% with the same number of games. Better searches may move the freeze losses too.
- **Losses are rough.** In both tries the climbs differ by about one to two points. A loss of that size is not a finding.
- **The free search gets more games than each frozen one,** which makes losses look a little too large. Starting two climbs from the best free plan works against it.
- **The times are arithmetic.** The research measured 0.17 ms per game with 14 processes. I measured about 0.9 seconds for a round of 14 starts at once, against 0.4 for one alone. The table in 3.5 combines the two and assumes that 16 processes are as efficient as 14.
- **GitHub's check was red in its first run,** on a browser test of the design `board`. The cause is found and fixed on the desktop, but the fix is unverified on GitHub until the next push. While the check is red there, the Python steps after it do not run.
- **Antivirus and sleep.** Thousands of process starts on Windows can be slowed by a virus scanner. The desktop has to stay awake during a full run.

**Assumptions**
- The research's figures are one agent's scratch measurements, and they are from before the income groups changed to 60 / 30 / 10 (D-177): the best plans, the share of random plans that win and the freeze losses will all differ. Step 4.2 measures again whatever ends up in a lasting doc.
- The harness is judged on Hungary only. Toyland is for tests.

**Checked while writing this plan** (throwaway scripts with the real engine; nothing is in the repo)
- Doing nothing gave 49.6, 45.3, 47.5 and 51.6% (steady, downturn, slowdown, upswing), as in the roadmap then. With the income groups at 60 / 30 / 10 it gives 50.0, 46.7, 48.4 and 51.5% (the main thread, 2026-12-24, with the real engine). Seeds 1, 2, 3 and 14 draw steady, downturn, slowdown and upswing.
- Trying many changed plans per step costs no quality. Steady path, 12 climbs of 20,000 games each:

| Tries per step | Worst | Best | Range after the first 4,000 games |
|---|---|---|---|
| 1 | 76.3 | 79.8 | 74.6 to 77.8 |
| 20 | 77.1 | 80.1 | 73.0 to 78.3 |
| 50 | 76.6 | 80.0 | 74.1 to 78.5 |
| 100 | 76.2 | 79.7 | 73.3 to 79.1 |
| 200 | 77.3 | 79.9 | 72.8 to 78.4 |

- Python's own share of the work (editing a plan, writing it, reading the result) is about 0.04 ms per game.
- No package that reads YAML is installed in `.venv`.

**Unverified**
- The run times of both sizes, and everything about speed in a cloud session or on GitHub.
- That a cloud session's uv fetches Python 3.14 and the locked packages. `docs/remote-access.md` says uv is there and package registries can be reached.
- That the first `uv sync` leaves the existing `.venv` working for the first notebook.
- That climbs behave the same on the other three paths and with a frozen policy. Only the free search on the steady path was tried.

## Who does what

| Work | Model |
|---|---|
| `sim/`, the batch, the search, the first real runs, the architecture section, the review guide | Opus |
| The facts command, packages, calling the runner, building plans, checks, the notebook, the small docs | Sonnet |
| Review of every minor step | The `code-reviewer` agent (Opus) and the `simplicity-review` skill |
| Briefs, integration, verification, the talk with you | Fable, 25 to 30% of the cost at most |

## What the designer does

1. **Now:** approve this plan. E52 to E54 are answered; object to the eight named strategies under E54 if a level is wrong.
2. **At the end:** run `uv run balance/balance_run.py quick`, open the notebook, follow the review guide, answer the questions the first findings raise, and close the stage.
