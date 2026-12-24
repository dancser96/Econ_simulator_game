# Stage 5, the balance harness: questions and research

**Status:** the wide start of stage 5. Round 1 (E45 to E51) is answered, and so are the build plan's questions E52 to E54 (`answers.md`). Round 2 (E55, raised by the designer during the build) is answered too; no question is open. The research stands below. The next free engine number is E56.
**Related:** [answers](answers.md), [roadmap](../../docs/roadmap.md) (what is carried into stage 5), [architecture](../../docs/architecture.md) (the runner), [turn and term](../../docs/design/turn.md) (political capital), [content roadmap](../../docs/content-roadmap.md) (what each wave expects from the balance run), [research 4](../content-roadmap/research-4-voters-design.md) (G4 and G6).

## Round 2

Answered on 2026-12-24 (E55, the debt crisis); see `answers.md`.

## Round 1

Answered on 2026-12-24 with the defaults; see `answers.md`.

## Research

How to read this:
- **Measured** means a command was run on the designer's desktop on 2026-12-24 (Windows 11, 28 logical cores, Node 26.15.1).
- **Scratch** means a throwaway script outside the repo that imported the real `sim/` functions. Nothing of it is in the repo. Its results are evidence about *how hard the search is*. They are not balance results.
- Line numbers under `docs/` are from the working copy of 2026-12-24 and may shift.

### 0. The findings that matter most

1. **The runner already plays scripted games.** `--actions` takes a full list of changes per turn. What is missing is many games per process.
2. **Starting the program is nearly all of the time.** One game takes about 1.1 ms. Starting Node and loading the data takes about 420 ms. A batch mode is about 370 times faster than one process per game.
3. **Many seeds buy nothing today.** The seed only picks one of four growth paths. For one plan there are exactly four different games. "Thousands of games" must mean thousands of *plans*.
4. **Win or lose is too coarse a measure.** In a scratch test, 61% of random plans won on the steady path. The best plan found there got 76% of the vote. The vote share, not the win, has to be the yardstick.
5. **A simple search is noisy, and that noise can hide what freezing a policy costs.** Twelve searches of the same problem ended between 70.3% and 76.2%. Two of three frozen searches "beat" the free one, which is impossible for true best results.

### 1. What the runner offers today

**What it takes** (`runner/run.ts`)

| Option | What it does | Where |
|---|---|---|
| `--scenario`, `--seed`, `--out` | Required | lines 38–40 |
| `--turns` | 0 to the whole term | lines 87–90 |
| `--actions` | A JSON file: one list of changes per turn, the first for turn 1 | lines 66–79, 91 |

- So it plays a scripted game, not only a do-nothing game. The notebook already does this from Python (`balance/explore_run.ipynb`, "Your own changes").
- One call plays one game and writes one file (`runCommand`, lines 82–105).
- An unaffordable change stops the whole run. It prints the turn and the price, ends with exit code 1 and writes no file. Measured, for VAT from 27 to 15 in turn 1: `Turn 1: The changes cost 42 political capital, but only 4 is held`. The check is in `sim/capital.ts`, lines 52–54.

**What it writes** (`runner/output.ts`)
- **CSV** (lines 15–36): one row per turn, turn 0 included, so 17 rows. Columns are `turn`, `capital`, `vote_share`, then every policy, variable and situation by ID. No seed and no path. About 12 KB for Hungary.
- **JSON** (lines 39–69): `scenario`, `seed`, `path`, `turnsPerYear`, `warnings`, the ID lists, `actions`, and per turn the capital, vote share, levels, values, debt erosion, situations and what each effect row added. It **does** carry the seed and the path. About 71 KB for Hungary.

**What the seed does.** `drawPath` in `startGame` is the only draw in a game (`sim/game.ts`, line 28; no other code outside `sim/random.ts` calls `nextRandom`). For Hungary, seeds 1, 2, 3 and 14 give steady, downturn, slowdown and upswing (measured).

**The gaps**

| Gap | Way round it today | Changes the command line or the output? |
|---|---|---|
| Many games in one process | Many processes at once (section 2) | **Yes, both.** New option or second command, and a new file format |
| Seed and path in the CSV | Read the JSON | **Yes, output**, if the CSV gets them |
| Choosing a path by name | Seeds 1, 2, 3 and 14 | **Yes, command line** |
| A plan that cannot be paid stops the run | Never propose one | **Yes, output.** In a batch, one bad plan must not stop the others |
| Python cannot know what a change costs | None without copying the formula | **Yes, output**, if the runner writes a price table |
| A rule that reacts to the game ("raise VAT when the deficit passes x") | Replay the game from turn 1 for every turn | **Depends** on where rules live; see section 3 |
| Trying a changed data value | A copied scenario folder: `--scenario ../runs/variant` works (measured) | No |

The price table matters. The cost of a move depends on the distance and the direction (`changeCost`, `sim/capital.ts`, lines 10–18). A Python search needs those costs to propose legal plans, and CLAUDE.md forbids reimplementing sim logic in `balance/`.

**Options**
1. **Batch command.** One process reads a file of plans and writes one file of results. Costs one small new module in `runner/`. Fits every later use.
2. **No change; many processes at once.** Costs nothing in TypeScript. Fits up to about 10,000 games.
3. **A process that stays open and answers line by line.** Costs more code on both sides. Fits only rules or a search that needs an answer before its next question.

**Leaning (the researcher's):** option 1, with three details.
- It takes a path name or a seed for each game.
- It handles changes the player cannot afford in a stated way: either the row reports "refused", or the change is skipped and the output says so. Skipping makes search far simpler, because every random plan becomes playable.
- The existing single-game command and its two formats stay as they are.

### 2. Speed, measured

**One game per process**

| What | Command | Result |
|---|---|---|
| Through npm | `npm run -s sim -- --scenario hungary --seed 1 --out runs/s5.csv`, 5 times | 971 to 1,116 ms, mean 1,056 |
| Node directly | `node runner/run.ts` with the same options, 5 times | 414 to 421 ms |
| Node doing nothing | `node -e 0`, 3 times | 107 to 118 ms |
| From Python, one after another | `subprocess.run(["node", "runner/run.ts", ...])`, 10 times | 516 ms per game |
| From Python, 8, 16 and 28 at once | `ThreadPoolExecutor`, 200 games each | 68, 58 and 57 ms per game |

**Inside one process** (scratch, `node bench.mjs`)

| Part | Time |
|---|---|
| Importing the code | 190 ms |
| Reading and checking Hungary's data | 72 ms |
| The first game | 7.9 ms |
| Each later game, mean of 1,000 and of 10,000 | 1.14 and 1.16 ms |
| Writing one game as CSV text, as JSON text | 0.24 and 0.33 ms |

The stage 3 notes say that replaying a game "takes under a millisecond" and that a turn takes about 0.03 ms (`worknotes/stage-3/questions.md`, lines 40 and 92). Measured now it is slightly over a millisecond for a game, or about 0.07 ms a turn. The order of magnitude holds.

**A prototype batch** (scratch, called from Python): 10,000 Hungary games, plans in as JSON lines, results out as CSV.
- One summary row per game: 11.4 s in all.
- Every turn of every game: 12.7 s, a file of 105 MB with 170,000 rows, read by pandas in 0.12 s.

**How long N games take**

| Way | 1,000 | 10,000 | 100,000 |
|---|---|---|---|
| npm, one process per game | 18 min | 2.9 h | 29 h |
| Node directly, one per game | 7 min | 1.2 h | 12 h |
| Node directly, 16 to 28 at once | 1 min | 10 min | 1.6 h |
| Batch, one process | about 1.5 s | 11 s | about 2 min |
| Batch, 14 processes at once | not worth it | about 2 s | about 17 s |

Only the 10,000-game batch in one process was run as such. The last row is scaled from a scratch run of 960,000 games in 166 s on 14 processes, 0.17 ms per game. The others are the per-game times multiplied up.

**What this means**
- Each batch call costs about 0.4 s before its first game. A search that asks for one game at a time gains nothing from it. A search should ask for a thousand or more plans per call.
- Where the machine is smaller, as in a cloud session, only the batch row stays practical. Not measured there.

**Options**
1. **Batch, one process.** Enough for everything up to about a million games (19 minutes).
2. **Batch, several processes.** A few more lines of Python. Fits restricted play over all paths (section 4).
3. **One process per game, in parallel.** Fits a first look only.

**Leaning (the researcher's):** build option 1 so that Python can start several at once. Speeding up the engine itself is not needed.

### 3. The size of the search

**The rules that limit a plan** (`docs/design/turn.md`, "Political capital"; `data/hungary/scenario.yaml`, line 13)
- 16 turns. The game starts with 4 points of capital, earns 4 a turn and holds at most 12.
- A move of x tenths of the range costs price × x(x+1)/2, rounded up, at least 1. There is no limit of one step a turn: price is the only limit.
- Each policy changes at most once a turn (`sim/capital.ts`, line 44).

**Positions per policy** (measured from the loaded data)

| Policy | Positions | Policy | Positions |
|---|---|---|---|
| VAT | 21 | Family benefits | 19 |
| Income tax | 31 | Housing support | 17 |
| Corporate tax | 26 | Business support | 17 |
| Health | 25 | Public works | 13 |
| Education | 25 | Pensions | 3 |
| Public order | 19 | Minimum wage | 26 |

- All settings together: about 1.1 × 10^15.
- Different sets of changes in turn 1, with 4 points: 15,583 (exact count, including no change). With 12 points held, from the starting position: 80 million.
- Whole plans over 16 turns: **roughly 10^72**. This is a sampled estimate (Knuth's method, 20,000 samples), good to a few powers of ten. Listing every plan is out of the question.

**Classes of simple strategies**

| Class | How many | Can all be played? |
|---|---|---|
| Do nothing | 1 | Yes. 45.3, 47.5, 49.6 and 51.6% on downturn, slowdown, steady and upswing. This repeats `docs/roadmap.md`, line 47 |
| One change in turn 1 | 74 | Yes, in a blink |
| Any set of changes in turn 1, then nothing | 15,583 | Yes, about 70 s for all four paths |
| One change in one turn, any turn | at most 147 × 16 = 2,352 | Yes, about 11 s for all four paths |
| "Move this policy to that level as fast as capital allows", for one or two policies | 230 for one policy, about 24,000 for two | Yes |
| Fixed plan, any | about 10^72 | No. Needs a search |
| Rules that react ("raise VAT when the deficit passes x") | As many as one cares to write | A hand-picked list |

**What a reacting rule can add.** Today only the path differs from game to game, and the first year is the same on every path (`scenario.yaml`, lines 23–25). A rule can therefore beat a fixed plan only by noticing the path from year two on. Once events exist, rules matter much more.

**Options**
1. **List everything in the small classes.** Cheap and exact, with no search noise. Shows which single moves pay, and the last-turn gift.
2. **Search the fixed plans.** Needed for "the best result without this policy".
3. **A handful of named strategies**, such as "repair the budget with VAT", "spend everything late", "cut services". They read like players and can be compared before and after a change to the data.
4. **Reacting rules.** They need either rules in TypeScript or a process that stays open.

**Leaning (the researcher's):** 1, 2 and 3 now. Leave 4 until events arrive.

### 4. How others search for dominant strategies

**Restricted play.** Jaffe's dissertation measures how strong an action is by a player who may never use it, or who must use it (chapter 4.3) [1, read in parts].
- The prototype offers "omit a", "prefer a", "random" and "greedy" players, ranked by how strongly each one stands out (chapter 5.2).
- Random and greedy players are useful in their own right. A random player who does well is a warning: the author marked random play winning 8% and 12% of the time as "unreasonably effective" and "too good" (table 5.1).
- **How it fails.** The prototype used *exact* best play on a very small game. The author names the limits: a restriction can hurt a perfect player far more or less than a real one, and most games are too large to solve (chapter 5.3).
- **Fit.** The idea fits. Two things differ here: there is no opponent, so the measure becomes the loss in vote share; and the best play can only be approximated.

**Random and grid search.** Try many plans and keep the best.
- **Finds:** the typical result, and surprises. **Costs:** almost nothing. **Fails:** on the true best.
- Scratch, 2,000 random plans per path: best 69.5% on the steady path, against 76.2% from hill climbing.

**Hill climbing and evolutionary search.** Change a plan a little and keep it if it is no worse; or keep a whole population of plans.
- In published work, evolutionary search built decks in Hearthstone that an expert then checked [2, summary only]. It also tuned card values: a population of 100, with 300 games per candidate [3, read in parts].
- **A warning from [3]:** the first run reached near-perfect balance by changing almost everything, which no designer could use. The authors then added "as few changes as possible" as a second goal.
- **Fails:** it stops at a local best, and results differ from run to run.
- **Fit.** Good. The game is deterministic, so one game per plan is enough. Hearthstone needed hundreds.

**Quality-diversity search (MAP-Elites).** Keeps the best plan *per kind* of plan, for example per level of final debt and of total taxes [4, read].
- **Finds:** a map of how good each style of play can be. That is close to the question "is there more than one way to win?".
- **Costs:** a small loop, about the size of an evolutionary search. The user must choose the kinds.
- **Fails:** each cell gets fewer tries, so each is less exact. Its authors call their paper a preliminary draft.
- **Fit.** Good, as a second step.

**Monte Carlo tree search.** Builds a tree of moves and spends its tries on promising branches.
- A one-player version exists for puzzles without chance. It too got caught in local bests; restarting with other seeds and keeping the best helped clearly [5, read in parts]. Its comparison run used 1,000 restarts, at 2 to 3 hours per puzzle.
- Jaffe favours it for restricted play, because forbidding a move is easy (chapter 5.4) [1].
- **Fit.** Poor for now. One turn here has thousands to millions of possible moves, so the tree is very wide and only 16 levels deep. It would also have to run turn by turn, next to the engine.

**Reinforcement learning.** Trains a player over many games.
- One paper combined it with tree search to predict how hard human players find puzzle levels; the mix did best on the hardest levels [6, abstract only].
- **Costs:** a large new package, training time and tuning. **Fails:** without a clear sign of why.
- **Fit.** Poor. It pays when the game reacts to the player or contains chance. This one hardly does.

**Automated playtesting in practice**
- The Sims Mobile: a separate copy of the core rules played thousands of games in minutes and led to design changes [7, abstract only]. This repo has the separate rules already.
- Slay the Spire: pick rate and win rate of each card, from real players. The designers warn that numbers are "not telling us how things feel" [8, read].
- No developer write-up of machine-played balance tests for a political or 4X strategy game was found in one search.

**What a simple search does on Hungary** (scratch; hill climbing on whole plans, 20,000 games per climb, vote share in %)

| Path | Do nothing | Random plan, middle | Random plans that win | Best of 2,000 random | Three climbs |
|---|---|---|---|---|---|
| Steady | 49.6 | 51.2 | 61% | 69.5 | 75.2, 72.6, 76.2 |
| Downturn | 45.3 | 43.7 | 11% | 59.8 | 64.4, 68.7, 63.1 |
| Slowdown | 47.5 | 48.5 | 37% | 67.5 | 70.2, 71.0, 69.3 |
| Upswing | 51.6 | 53.4 | 76% | 71.3 | 79.5, 76.0, 77.8 |

- The 76.2% plan was replayed through the real command and gave the same vote (0.76231).
- That one plan, unchanged, got 64.0% on the downturn path, 65.4% on the slowdown and 77.3% on the upswing.
- This contradicts "Nobody has won Hungary yet" (`docs/roadmap.md`, line 45). It agrees with line 44, that late gifts pay. With the changes of turns 13 to 16 removed, and nothing put in their place, the steady climbs fell from about 75% to about 65%.

**Freezing a policy** (scratch; steady path, 12 climbs each)

| Frozen | Worst | Middle | Best | Spread (standard deviation) |
|---|---|---|---|---|
| Nothing | 70.3 | 75.2 | 76.2 | 1.7 |
| VAT | 70.5 | 72.3 | 73.1 | 0.9 |
| Pensions | 70.5 | 73.9 | 77.1 | 1.9 |
| Housing support | 73.4 | 75.1 | 77.6 | 1.3 |

- Freezing can never improve the true best result, because the free player may also leave that policy alone. The 77.1 and 77.6 are therefore plans the free search missed.
- The search error is as large as the effect being measured. VAT may be worth about 3 points; the other two cannot be told from zero.
- **Cures:** count every frozen plan as a candidate for the free best; start frozen searches from the free best plan with that policy taken out; use many restarts; report the spread next to the loss.
- **Cost of doing it properly:** 13 cases × 4 paths × 12 climbs × 20,000 games is 12.5 million games. That is about 36 minutes on 14 processes, or 4 hours on one.

**Options**
1. **Random plans plus many hill climbs in parallel.** About 100 lines of Python, no package. Fits restricted play.
2. **An evolutionary search.** Slightly more code. Fits if climbs keep getting stuck.
3. **Quality-diversity search on top of either.** Fits the question "how many ways to win?".
4. **Tree search or reinforcement learning.** Fits a later game with events and reactions.

**Leaning (the researcher's):** 1, then 3 when the first report is trusted. Run a few hundred climbs side by side, one step each per batch call, so that the start-up time does not matter.

### 5. What to measure

"Standard" means a source in section 4 uses it. "Ours" means it follows from this project's docs.

| Measure | Definition | Origin |
|---|---|---|
| Vote share at the election | `vote_share` in turn 16 | Ours; the main yardstick |
| Win rate by path | Share of a *stated set* of plans that end above 50%, per path | Standard, but meaningless without naming the set |
| Expected vote | Vote per path, weighted by the path's chance: 40, 20, 25 and 15% (`scenario.yaml`, lines 27–47) | Ours |
| Loss from freezing a policy | Best vote free, minus best vote with that policy fixed at its start | Standard (restricted play) |
| Loss from being forced | Best vote free, minus best vote when the policy must move early | Standard ("prefer a") |
| Best and typical result | The best plan found; the middle and the tenths of random plans | Standard (random player) |
| How often good plans use a policy | Share of the top plans that move it, and in which direction | Close to the pick rate in [8] |
| Late-gift gain | Best vote, minus best vote when the last k turns are locked | Ours; wave A asks for it |
| Stuck at an end | Share of turns in which a variable sits at `min` or `max` | Ours (roadmap, line 40) |
| Never moves | Largest move over all plans, as a share of the range | Ours |
| Situation counts | Share of plans in which each situation is ever on | Ours |
| Loops of one or more | See below | Ours (roadmap, line 40) |
| Sensitivity to a data value | Change in the best and the do-nothing vote when one value moves by 10% | Standard practice in modelling; no source opened |

**Two best results, not one.** "The best plan if the path is known" and "the best single plan over all four paths" are different questions. A player does not know the path, so the second is closer to play. The first is an upper limit.

**The loop check, tried out** (scratch, numpy on `effects.csv` and the ranges in `variables.yaml`)
- 53 of the 124 rows run from one ranged variable to another. There are three loops, all through consumption and GDP, with strengths 0.17, 0.09 and 0.07. Together 0.33, well below one.
- As one figure, the largest absolute eigenvalue of the matrix of rows is 0.69. Below one means that these rows alone settle down.
- **The check has a blind spot.** The loop debt → interest rate → interest bill → debt is not all in `effects.csv`. The rows hold only its first step (`debt_share` to `interest_rate`); the budget code does the rest. Loops through a situation or a policy rule are missed too. The debt loop has to be judged from played games.

**Sensitivity costs a search each time.** A changed value can change which plan is best. The cheap version replays a fixed set of plans and says so.

**Options**
1. **A small first report:** vote by path, random plans, freeze losses with their spread, stuck and flat variables.
2. **Everything in the table.** Risks a report nobody reads.

**Leaning (the researcher's):** option 1, plus the late-gift gain, because wave A needs it. Add the loop check as a small separate function.

### 6. The Python side

**What exists**
- `.venv` holds Python 3.14 with pandas 3.1.2, numpy 2.5.5, matplotlib 3.11.2 and ipykernel 7.4.0. `uv run python` uses it (measured).
- **Nothing in the repo records those packages.** There is no `pyproject.toml`, no lock file and no requirements file, and `.venv/` is git-ignored. A cloud session starts without pandas.
- `ruff.toml` already covers `balance/`, with type hints and docstrings required. `npm run lint:py` checks it.

**Calling the runner**
- Use a list: `["node", "runner/run.ts", ...]`, with `cwd` set to the repo root. The notebook does this already.
- Do not call `npm` from Python on Windows. `subprocess.run(["npm", ...])` failed with `FileNotFoundError` (measured), and npm adds about 0.6 s per call.
- Pass `encoding="utf8"` when reading files. Printing the notebook's text failed on this desktop until `PYTHONUTF8=1` was set (measured).

**Shape of the files.** Plans in: one JSON object per line. Results out: one CSV for many games, with a game ID, the path and the turn in front. pandas reads 170,000 such rows in 0.12 s. One file per game means thousands of small files.

**Reproducibility**
- The engine is deterministic, so a stored plan and its path name are enough to replay any game.
- The search has chance of its own. Use one `numpy.random.default_rng(seed)`, passed in, and write its seed into the result.
- A result is only valid for the data it was played on. Store a hash of the scenario folder with it. `architecture.md` lists the same missing fingerprint for saves under "Known limits".

**Packages one might want** (each needs approval)

| Package | Why | Needed now? |
|---|---|---|
| pytest | Nicer tests than the built-in `unittest` | No |
| pyarrow | Smaller, faster files | No. CSV was fast enough |
| scipy | Ready-made optimisers | No. They expect smooth numbers, not lists of steps |
| tqdm | Progress bars | No |

**Options for recording the packages**
1. **A `pyproject.toml` with a lock file.** New files in the root. Fits desktop and cloud alike.
2. **A `requirements.txt` in `balance/`.** Smaller; pins only what it lists.
3. **Leave it.** Then the harness does not run in a cloud session without knowing what to install.

**Leaning (the researcher's):** option 1, with the four packages already in use. No new package.

### 7. Tests

What must not break:
1. **The batch and the single game agree.** Play one Toyland plan both ways and compare every figure. This test belongs in `runner/`, beside `recordedRun.test.ts`, which already starts the real command (lines 40–43 and 55–64).
2. **A refused plan does not stop the batch,** and its row says what happened.
3. **The harness finds something known.** One end-to-end test in Python: a very short search on Toyland with a fixed seed. It must never do worse than doing nothing, and the frozen policy must never have moved.
4. **The loop check** gives the right figure for a loop of two rows worked out by hand.

- No mocks are needed: a Toyland batch is real, small and fast.
- Do not test that a search finds "the best" plan. Nobody knows it, and the test would break with every change to the data.
- GitHub's check workflow runs no Python tests today, only the linter (`.github/workflows/check.yml`). Running test 3 there needs pandas installed in the workflow.

**Options**
1. **`unittest`, run by hand and by an npm script.** No package. Fits the light rule.
2. **`pytest`.** A new dependency; better messages.
3. **Only the TypeScript tests (1 and 2).** Fits if the Python stays a notebook.

**Leaning (the researcher's):** option 1, and put the search in a small module so that the notebook only calls it.

### Where sources disagree

- **Perfect or human-like players.** Jaffe's first tool used perfect players; the same author then argues for weaker, more human ones [1]. The Slay the Spire team relies on real players' data [8]. For this project: a search shows what is *possible*, not what players *do*.
- **How much numbers decide.** The Hearthstone work treats a 50% win rate as the target [3]. The Slay the Spire designers use numbers to find questions and settle them by feel [8]. A solo game has no natural 50%.
- **One best or a map of bests.** Hill climbing and tree search look for one plan. The MAP-Elites authors argue that searching for variety can also find better single results, but in one of their tests there was no significant difference [4].
- **Docs against measurements.** "Nobody has won Hungary yet" (`docs/roadmap.md`, line 45) is out of date. That list says itself that most of its lines are from before D-167.

### Not verified

- Speed in a cloud session or on GitHub's machines. All timings are from this desktop.
- That the climbs come near the true best result. They only give a lower limit.
- The freeze figures: one path, three policies, 12 climbs each. They show the size of the noise, not which policy is strong.
- The count of 10^72 plans is an estimate by sampling.
- The loop check used each curve's steepest slope and left out delays, the ends of ranges, situations and the budget.
- The original restricted-play paper: its site refused the download. The dissertation that contains it was read instead, in parts.
- Whether political or 4X strategy studios run machine-played balance tests. One search found no write-up, which proves little.

### Sources

1. A. Jaffe, *Understanding Game Balance with Quantitative Methods*, University of Washington, 2013. https://digital.lib.washington.edu/researchworks/handle/1773/22797 (**read in parts**: 4.3 and parts of 5.2 to 5.4). The 2012 paper by Jaffe and co-authors: https://ojs.aaai.org/index.php/AIIDE/article/view/12513 (**summary only**)
2. García-Sánchez and others, *Automated Playtesting in Collectible Card Games using Evolutionary Algorithms*, 2018. https://iris.polito.it/handle/11583/2706329 (**summary only**)
3. de Mesentier Silva and others, *Evolving the Hearthstone Meta*, 2019. https://arxiv.org/abs/1907.01623 (**read in parts**: the experiments)
4. Mouret and Clune, *Illuminating search spaces by mapping elites*, 2015. https://ar5iv.labs.arxiv.org/html/1504.04909 (**read** through a page-reading tool's summary)
5. Schadd and others, *Single-Player Monte-Carlo Tree Search*, 2008. https://dke.maastrichtuniversity.nl/m.winands/documents/CGSameGame.pdf (**read in parts**: 4.1 to 5.4)
6. *Predicting Game Engagement and Difficulty Using AI Players*, 2021. https://arxiv.org/abs/2107.12061 (**abstract only**)
7. de Mesentier Silva and others, *Exploring Gameplay With AI Agents*, 2018. https://arxiv.org/abs/1811.06962 (**abstract only**)
8. Interview with the makers of Slay the Spire, Game Developer. https://gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder (**read** through a page-reading tool's summary)
