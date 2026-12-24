# Stage 5: harness, review guide

**Status:** the balance harness is built and waits for the designer's review. Written 2026-12-24. Temporary file, deleted with its folder when the designer closes the stage.
**Related:** [build plan](plan.md), [answers](answers.md), [questions and research](questions.md), [handover](../handovers/stage-5.md), [balance runs](../../docs/balance-runs.md), [commands](../../docs/commands.md), [architecture](../../docs/architecture.md#the-balance-harness), [roadmap](../../docs/roadmap.md).

## 1. In short

- **Built:** Python code that plays thousands of games through the runner, searches for strong plans, freezes one policy at a time and shows the result in one notebook.
- **Checks, all run on 2026-12-24:** `npm run check` passes (43 test files, 341 tests), `npm run test:py` passes (22 tests), `npm run lint:py` is clean.
- **First verdict on Hungary:** giving money away and borrowing until the election wins 84 to 92% of the vote on every path, and the budget does not stop it.
- **Your part:** read section 2 and object where you disagree, follow section 4 (about an hour), then commit (section 8).

## 2. Assumptions and departures

Object to any of them. "Plan" is the build plan you approved.

### About the game

1. **The debt crisis adds exactly 1 point to the interest rate.** You wrote "shouldn't be more than 1 percent" (E55). Claude read that as exactly 1. **Confirmed by you on 2026-12-24.**
2. **That point still builds up over 12 months,** as the 2 points did. **Confirmed by you on 2026-12-24.**
3. **The fifteen group shares are Claude's estimate.** You set 60 / 30 / 10 and the direction of two corrections: rich people out of work moved to business owners, and private employees a little richer than public ones. The amounts are Claude's. Table: [voters](../../docs/design/voters.md) → The fifteen shares.
4. **The approval rows did not change with the new group sizes.** They were written for three equal thirds. Changing them is a design call, so it is yours. **Your answer on 2026-12-24: "Change them".** The rows to choose from are a question round of their own, `worknotes/approval-rows/questions.md`.

### About the named strategies

5. **The levels are Claude's draft in four of the eight.** You asked for the ideas (E54), not the figures. The other four stand as you were shown them. **Your answer on 2026-12-24: they are fine for now, and you review them as the game moves on.**

| Strategy | Levels to judge |
|---|---|
| `raise_corporate_tax` | Corporate tax to 15% |
| `raise_income_tax` | Income tax to 20% |
| `shift_from_vat` | Corporate tax to 15%, VAT to 22%, income tax to 20%, in that order |
| `repair_then_gifts` | Corporate tax to 15%, income tax to 20%, then the late gifts from turn 13 |

6. **They play on Hungary only.** Another scenario that lacks one of their policies gets doing nothing, with a printed note.

### Departures from the plan

7. **The fingerprint also covers `runner/`,** not only the data and `sim/`. The runner picks seeds and fits plans to the capital, so it can change a vote.
8. **The number of processes comes from the machine,** not a fixed 16. The plan's figure fitted only the desktop.
9. **A field was renamed** from `frozen_climbs` to `climbs_per_job`, because free searches use it too.
10. **The Python tests are in four files,** not two. One file per subject is easier to read.
11. **`toFactsJson` takes a second value,** the scenario's folder name. The loaded data holds only the display name.
12. **The run sizes stayed as planned.** The plan expected about 33 minutes for a full run, and it took 32.5. An estimate during the build said 52 and was wrong.
13. **Step 4.3 was done early,** beside the search. It compares the economy's expected figures with the engine, and needed only the runner.
14. **The notebook starts with a longer command** that fetches JupyterLab for that one use. JupyterLab is not one of the project's packages.
15. **One extra doc:** [commands](../../docs/commands.md), the list you asked for when you approved the plan.

### Choices the plan left open

16. **How the search is split into jobs.** A job is several climbs in one process. Each path gets 3 free jobs, and each frozen policy one job per path. A full run has 8 climbs in a job, a quick run 4.
17. **Four kinds of edit, equally likely:** add a change, drop one, move one to the next level, move one to the next turn. Each new version gets one to three edits.
18. **The recipe for a random plan:** 0, 1 or 2 changes a turn, each to a random other level, as far as the capital allows. The share of random plans that win depends on this recipe.
19. **Changes that move nothing disappear without a note.** The `changes` column therefore shows the plan that was played, not the plan that was asked for.
20. **A plan with more turns than the term stops the batch.** It is a mistake in the harness, not a game result.
21. **Only 200 random plans go into the turn-by-turn table.** That table is built in memory.

## 3. What is unverified

- **One full run only,** with seed 1. Two quick runs with other luck in the search agree on the main findings.
- **The full run is from before E55.** Its report shows a warning that the game has changed. That warning is right. After the change only a quick run was played: every search ended with the same plan and vote as before.
- **That the best plans found are near the best possible.** Nobody knows the true best.
- **The Python tests on GitHub.** The step is new and has not run there.
- **The same fingerprint on two machines** from the same commit.
- **The notebook in VS Code or JupyterLab.** Its cells ran from top to bottom through scripts, on the full run too, but not in either program.
- **Why more than 14 processes hardly help.** Memory handling is a suspicion.
- **Speed and setup in a cloud session.**

## 4. What to check, and in which order

Run everything from the repo's root folder. All commands are from [commands](../../docs/commands.md).

1. **Open the report** (15 minutes): `uv run --locked --with jupyterlab jupyter lab balance/balance_report.ipynb`. In the first code cell set `RUN = "runs/balance/hungary-full"`, then run all cells.
   - The warning about changed data must appear.
   - Part 1: "best plan found" should show about 90 / 92 / 88 / 84% on steady / upswing / slowdown / downturn.
   - Part 3: only VAT should be long and blue on every path.
   - Ask yourself whether the charts answer your questions without this guide.
2. **Read the findings** (10 minutes): [roadmap](../../docs/roadmap.md) → "Observations for stage 5 and the playtests". Look for a line that contradicts your own games.
3. **Make a quick run of your own** (5 minutes): `uv run --locked balance/balance_run.py quick`.
   - It overwrites `runs/balance/hungary-quick`.
   - Set `RUN` back to that folder and run the notebook again. No warning should appear.
   - "Best plan found" should show 87.9 / 89.0 / 86.3 / 81.9%. The same seed gives the same result.
4. **Leave the notebook as it was:** `RUN` on `hungary-quick`, outputs cleared.
5. **Judge the strategies** (5 minutes): the levels in section 2, item 5. They are in `balance/named_strategies.py`.
6. **Read two docs** (10 minutes): [balance runs](../../docs/balance-runs.md), above all "What it cannot tell", and [budget](../../docs/design/budget.md) → "The debt crisis" for your answer to E55.
7. **Take the code tour** (15 minutes): section 5.
8. **Run the checks if you like:** `npm run check`, `npm run test:py`, `npm run lint:py`.

## 5. A tour of five files

Read them in this order. A game goes down from Python to the runner and comes back as a table.

### `runner/playPlan.ts`: one plan, one game

- **For:** reading a line of the plans file and playing it to the election.
- **Read:** `readPlans`, then `playPlan`.
- `planSchema` is a zod schema. It is like a pydantic model: it checks the shape of the input and names what is wrong.
- `interface Plan` is like a `TypedDict`.
- `state.history.at(-1)!` is `history[-1]`. The `!` tells the type checker that the value exists.
- `fitted.made.map(({ policy, to }) => ({ policy, to }))` is a list comprehension that keeps two fields of each item.
- The rule that decides what the capital pays for is not here. It is `fitChanges` in `sim/plan.ts`.

### `balance/runner_calls.py`: the only door to the game

- **For:** every other Python file gets its games through this one.
- **Read:** `run_batch`, `read_changes`, `hash_inputs`.
- `run_batch` writes the plans to a temporary folder, starts the runner and reads the CSV back.
- `read_table` sets `keep_default_na=False`. Without it, pandas would turn an empty plan into a missing value.
- `read_changes` turns `"1:vat:29:2"` back into a plan: turn 1, VAT to 29, at a price of 2.
- `play_many` splits the plans into chunks and hands them to a pool of processes, then uses `pd.concat`.

### `balance/climbing.py`: one search

- **For:** hill climbing. Start from a plan, try 200 changed versions, keep the best, repeat.
- **Read:** `climb`, then `play_tries`, then `edit_plan`.
- `groupby("climb")["vote_share"].idxmax()` picks each climb's best row.
- The new versions stand before the current plan in the table, and `idxmax` takes the first of equals. So a climb also moves to a plan that is only as good, and can cross flat ground.
- Each step continues from the plan that was played, not the one that was asked for.

### `balance/restricted_play.py`: what is a policy worth?

- **For:** searching freely, then again with each policy forbidden.
- **Read:** `run_restricted_play`, then `measure_losses`.
- `SeedSequence.spawn` is how numpy gives each parallel job its own random stream. The result is then the same on any number of processes.
- `measure_losses` is plain pandas: a `groupby().max()` for the best vote, a `groupby().std()` for the spread, and a `merge`.
- The loss is what the search lost without the policy. It leans upward.
- `above_spread` is `False` when a loss cannot be told from zero.

### `balance/balance_report.ipynb`: the report

- **For:** reading one run's folder and drawing it. The searching and measuring is in the modules.
- **Read:** the first code cells (the run and the warning), part 3 (freezing) and part 4 (the last turn).
- Almost all of it reads stored tables. Part 4 also plays a few games when you run it.
- Part 4 uses `pivot` to put the same change in every turn side by side. That table shows the jump of the VAT cut from turn 12 to turn 13.

## 6. What the findings suggest asking

**These are Claude's leanings, not decisions, and nothing here is designed.** They belong to the next major step, the repair of the budget's pressure, which starts wide. They are not questions of this stage. The evidence is in the [roadmap](../../docs/roadmap.md) → "Observations for stage 5 and the playtests".

1. **Should a deficit cost votes before the election?** Leaning: yes. Today only the high income group, 10% of adults, reacts to it.
2. **Should a debt crisis that starts in the last turn count at the election?** Leaning: yes, in some form. The best plans found start it exactly in turn 16, when it costs nothing.
3. **Should inflation drop so much for a year after a VAT cut?** Leaning: make it smaller. The game treats rises and cuts alike, but the evidence says that cuts reach prices far less ([economy](../../docs/design/economy.md) → Cautions).
4. **Do six policies need a reason to matter?** They are corporate tax, business support, health, education, housing support and public order. Leaning: look at health and education first. The finding only says that other policies can replace each one alone.
5. **Should the approval rows follow the new sizes of the income groups?** Leaning: yes, look at them again. The low group is now 60% of adults and has no row for pay or income tax.
6. **Are the named strategies' levels the ones you want to follow over time?** Leaning: keep them until the first wave, then add one that spends and borrows like the best plans found.

## 7. The sweep of `worknotes/stage-5/`

Every "lives in" below was checked by opening the doc. Nothing is left outside a lasting doc. **The folder may be deleted only after you close the stage.**

Short names: **Arch** is `docs/architecture.md`, **Runs** is `docs/balance-runs.md`, **Roadmap** is `docs/roadmap.md`.

### Moved on 2026-12-24

These stood only in this folder until then.

| # | Item | Lives in |
|---|---|---|
| 1 | The two readings of E55 (exactly 1 point; 12 months unchanged), marked as not confirmed | `docs/design/budget.md` → The debt crisis |
| 2 | The search shows what is possible, not what players do | Runs → What it cannot tell |
| 3 | Which search comes next, and when | Arch → Left out on purpose |
| 4 | The five measures not built | Arch → Left out on purpose |
| 5 | Why a step tries 200 plans | Arch → The search |
| 6 | About 10^72 possible plans (an estimate) | Arch → The search |
| 7 | Trying a changed data value on a copy; never editing the data during a run | Runs → Compare before and after a change |
| 8 | The named strategies: levels are a draft, the reasons, the dropped one | Arch → The modules of `balance/` |
| 9 | Packages turned down | Arch → Python packages |
| 10 | Cloud sessions unverified; no balance runs on GitHub | Arch → Limits of the harness |
| 11 | The eight sources, how far each was read, and the warning about automatic tuning | Arch → Sources |

### `answers.md`

| Item | Lives in |
|---|---|
| E45 batch command | D-173; Arch → Many games: the batch |
| E46 unaffordable change is skipped | D-173; same section |
| E47 the yardstick | D-174; Arch → The balance harness |
| E48 what is played first | D-175; Arch → One run, The search |
| E48 reacting strategies wait | Roadmap → Decided for stage 5: harness |
| E48 when evolutionary search comes | Arch → Left out on purpose |
| E49 the small report | D-175; Runs → Read it |
| E49 (b) the other measures | Arch → Left out on purpose |
| E50 two sizes | D-175; Arch → The two sizes |
| E51 packages on record | D-176; Arch → Python packages |
| E52 the batch's files, `partly` | D-178; Arch → Many games: the batch |
| E53 the facts command | D-178; Arch → The facts of a scenario |
| E54 the list of eight | `balance/named_strategies.py`; Arch → The modules of `balance/` |
| E54 levels, reasons, the dropped one | Arch → The modules of `balance/` |
| E55 approval rows stay, smaller step | D-088; Budget → The debt crisis |
| E55 the designer's reason | Same places |
| E55 the two readings | `docs/design/budget.md` → The debt crisis |
| E55 the spiral | Roadmap → Backlog |
| E55 effect of the change | Roadmap → Observations; Budget → The debt crisis |
| E55 options A to C, timing | No home needed: settled |

The designer's orders on the income groups:

| Item | Lives in |
|---|---|
| 60 / 30 / 10 | D-177; Voters → The three income groups |
| The fifteen shares, corrected | Voters → The fifteen shares |
| How they were estimated | Voters → Evidence, The shares |
| The two corrections | Same place |
| The first, uncorrected shares | No home needed: superseded |
| The shift of −0.11 | Voters → Where approval starts |
| Rows written for thirds | Voters → Cautions |
| Doing nothing, before and after | Budget → Inflation wears the debt away |
| Single moves | Voters → What single moves do to the vote |
| A point of GDP on the balance, 0.7 to 0.2 | Voters → Cautions |

### `questions.md`

| Item | Lives in |
|---|---|
| 0.1, 1 what the runner offers | Arch → One game |
| 0.2, 2 starting is most of the time | Arch → Many games: the batch |
| 0.3 a seed only picks a path | Arch → Randomness and determinism |
| 0.4 winning is too coarse | D-174; Arch → The balance harness |
| 0.5 the search is noisy | D-175; Arch → The search, Limits |
| 1 the gaps | Closed by the batch and facts commands |
| 1 a price table | Not built: `partly` replaces it (D-178) |
| 1 changed data on a copy | Runs → Compare before and after a change |
| 2 timings | No home needed: superseded by Arch → Limits |
| 2 a process that stays open | Arch → Limits, ways to keep runs affordable |
| 3 capital and positions | `docs/design/turn.md`; the facts file |
| 3 the size of the search | Arch → The search |
| 3 the small classes | Arch → One run |
| 4 restricted play, the idea | Arch → The search; `docs/content-roadmap.md` → Adding depth without burying the player |
| 4 the other kinds of search | Arch → Left out on purpose |
| 4 first results on Hungary | No home needed: superseded by Roadmap → Observations |
| 4 cures for the noise | Arch → The search |
| 5 measures that were built | Arch → The checks; Runs → Read it |
| 5 measures that were not | Arch → Left out on purpose |
| 5 one plan for all paths | Arch → Left out on purpose |
| 5 the loop check, its blind spot | Arch → The checks, Limits |
| 6 calling the runner from Python | Comments in `balance/runner_calls.py` |
| 6 reproducible runs, fingerprint | Arch → One run, The search |
| 6 packages turned down | Arch → Python packages |
| 7 what must not break | Arch → Tests |
| 7 no test for "the best" plan | Arch → Limits (why nobody knows it) |
| Disagree: perfect or human players | Runs → What it cannot tell |
| Disagree: how much numbers decide | Runs → What it cannot tell |
| Disagree: one best or a map | Arch → Left out on purpose |
| Disagree: "nobody has won Hungary" | No home needed: the line is gone |
| Not verified: cloud and GitHub speed | Arch → Limits of the harness |
| Not verified: only a lower limit | Arch → Limits; Runs → What it cannot tell |
| Not verified: the first freeze figures | No home needed: measured again |
| Not verified: the 10^72 | Arch → The search |
| Not verified: limits of the loop check | Arch → Limits |
| Not verified: papers read in part; no strategy-game write-up found | Arch → Sources |
| Sources 1 to 8 | Arch → Sources |

### `plan.md`

| Item | Lives in |
|---|---|
| Questions E52 to E54 | See `answers.md` above |
| Choice 1 a path through its seed | Arch → Many games: the batch |
| Choice 2 what stops a batch | Same section |
| Choice 3 changes in the order listed | Same section |
| Choice 4 no price table | D-178 |
| Choice 5 `test:py` on its own | Arch → Python packages, Tooling |
| Choice 6 200 tries, the reason | Arch → The search |
| Choice 7 climbs per case | Arch → The two sizes |
| Choice 8 a command, not a cell | Arch → One run |
| Choice 9 the fingerprint | Arch → One run |
| Choice 10 best plans on other paths | The report, part 1; Roadmap → Observations |
| Choice 10 "upper limit" | No home needed: wrong wording, corrected in Arch → Limits |
| Commands and signatures | Arch → The runner, The modules of `balance/`; the code |
| Steps 1 to 3 | No home needed: done |
| Step 4.2 the first runs | Roadmap → Observations |
| Step 4.3 the economy's figures | `docs/design/economy.md` → What the core rows do together |
| Step 5 docs | No home needed: done |
| Left out: reacting strategies | Roadmap → Decided for stage 5: harness |
| Left out: other kinds of search | Arch → Left out on purpose |
| Left out: single data values | Arch → Left out on purpose |
| Left out: things for one wave | `docs/content-roadmap.md`, each wave's own list |
| Left out: a faster engine | No home needed: Node's share is in Arch → Limits |
| Left out: packages | Arch → Python packages |
| Left out: changing numbers on a finding | `CLAUDE.md` → Consulting the designer |
| Left out: runs on GitHub | Arch → Limits of the harness |
| Left out in steps: three or more policies; a game by seed | Arch → Left out on purpose |
| Risk: possible, not likely | Runs → What it cannot tell |
| Risk: "best" is a lower limit | Arch → Limits |
| Risk: losses are rough and lean upward | Arch → Limits |
| Risk: calculated times | No home needed: measured, Arch → The two sizes |
| Risk: GitHub's red check | Arch → Tooling |
| Risk: a virus scanner | No home needed: the runs met the planned time |
| Risk: sleep | `CLAUDE.md` → Git and environment |
| Assumption: old figures | No home needed: measured again |
| Assumption: judged on Hungary only | `docs/glossary.md` → Toyland; Arch → Known limits |
| Checked: 1 to 200 tries per step | Arch → The search |
| Unverified: run times | No home needed: measured |
| Unverified: cloud session | Arch → Limits of the harness |
| Unverified: old `.venv`; other paths | No home needed: both worked |

## 8. What to commit

**Everything that `git status` lists, in one commit.** `uv.lock` goes in together with `pyproject.toml`. `runs/` is ignored by git and stays out.

| Group | Changed | New |
|---|---|---|
| Data | `data/hungary/effects.csv`, `voters.yaml` | |
| Engine, `sim/` | `capital.ts`, `plan.ts`, `plan.test.ts`, `causes.test.ts` | |
| Runner, `runner/` | `output.ts`, `run.ts`, `testScenario.ts`, `hungary.test.ts`, `wholeGame.test.ts` | `batch.ts`, `batch.test.ts`, `facts.ts`, `facts.test.ts`, `findSeed.ts`, `playPlan.ts`, `reportErrors.ts` |
| Screen, `ui/` | `quarterNews.test.ts` (one import) | |
| Harness, `balance/` | `explore_run.ipynb` | `balance_report.ipynb`, `balance_run.py`, `checks.py`, `climbing.py`, `named_strategies.py`, `plans.py`, `restricted_play.py`, `run_sizes.py`, `runner_calls.py` |
| Its tests, `balance/` | | `test_checks.py`, `test_harness.py`, `test_plans.py`, `test_search.py` |
| Docs, `docs/` | `README.md`, `architecture.md`, `content-roadmap.md`, `decisions.md`, `glossary.md`, `remote-access.md`, `roadmap.md`, `status.md` | `balance-runs.md`, `commands.md` |
| Specs, `docs/design/` | `budget.md`, `economy.md`, `screen.md`, `voters.md` | |
| Project files | `CLAUDE.md`, `package.json`, `ruff.toml`, `.github/workflows/check.yml` | `pyproject.toml`, `uv.lock` |
| Notes, `worknotes/` | `handovers/stage-5.md`, `stage-5/answers.md`, `plan.md`, `questions.md` | `stage-5/review-guide.md` |

After the push, look at the check on GitHub. The Python tests run there for the first time. The publishing job will still fail until GitHub Pages is switched on.

## Usage

From `/efficiency` for the build session (2026-12-24). The figures are list prices, used as one unit across models; they are not a bill.

| Model | Thread | Requests | $ | Share |
|---|---|---|---|---|
| Fable 5.2 | main | 169 | 25.94 | 52% |
| Opus 5 | subagents | 115 | 19.42 | 39% |
| Sonnet 5 | subagents | 83 | 4.55 | 9% |

- **The Fable share is 52%, above the ceiling of 25 to 30%.** The subagents did the building, the runs, the docs and the reviews for about 24 dollars; the main thread cost as much by itself.
- **Why:** 137 of its 169 requests ran on a context of 100k to 300k tokens (20 of its 26 dollars). One chat carried the answers to E52 to E54, the change of the income groups, the whole build, the runs and E55.
- **What would have lowered it:** a new chat from the handover once the code was built and reviewed, before the runs and the docs. The rule exists (`delegation` skill) and was not followed.
- **Costliest subagents:** the first real runs (5.37 dollars, mostly waiting on a 58-minute job with a large context), this guide with its sweep (4.04), the batch command (1.52). The runs could have been started by a script and read by a smaller agent afterwards.
- **Whole-context rewrites:** 6, about 3.6 dollars; nothing stands out.
