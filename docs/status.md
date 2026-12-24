# Status

**Status:** phase 1 is closed, with all its stages. Wave A of the content roadmap, "the budget presses again", is next. Updated 2026-12-24.
**Related:** [docs index](README.md), [roadmap](roadmap.md) (the state of every stage, open decisions, backlog), [`../CLAUDE.md`](../CLAUDE.md).

## Now

- **Working on:** nothing. Phase 1's last item, the approval rows for the 60 / 30 / 10 income groups, is in the data (questions 155 to 165, D-179, [voters](design/voters.md) → The approval rows).
  - The low group's VAT row is weaker and it feels the income tax and its pay; deficits and debt now cost votes.
  - A quick balance run on the new rows: giving money away still wins by a landslide, a little lower than before, and repairing the budget got harder ([roadmap](roadmap.md), Observations for stage 5 and the playtests).
- **Just closed (2026-12-24):** stage 3: playable UI and stage 5: harness, and phase 1 with them.
  - The designer confirmed the debt crisis's step on the interest rate (1 point over 12 months, [budget](design/budget.md) → The debt crisis) and keeps the named strategies' levels for now.
  - The harness's first runs found that giving money away and borrowing wins by a landslide, and that the budget does not stop it ([roadmap](roadmap.md), Observations for stage 5 and the playtests). Wave A starts from there.
- **Answered so far:** content rounds 1 to 12, with their outcomes in the [design specs](design/README.md) and the [decision log](decisions.md) (D-033 to D-094, D-112 to D-129 and D-145 to D-151; the sizes are in the specs only).
- **Waiting for the designer:**
  - the word to close the approval rows step, so that `../worknotes/approval-rows/` can be swept and deleted;
  - the scope line for phase 2 (`../CLAUDE.md` → Scope line still gives phase 1's limits), set at the start of wave A;
  - Settings → Pages → Source set to "GitHub Actions", planned with the next push;
  - corrections to the short names of the figures and the voter groups, which are Claude's wording (`../data/hungary/variables.yaml`, `../data/hungary/voters.yaml`);
  - the two trial designs: accept or drop their three differences from the spec and their added texts ([screen](design/screen.md) → The two trial designs), and choose one of them. Claude advises choosing before the first wave's screen work, because until then every new piece of screen is built twice;
  - whether the public test link counts as the "first public release" of the save-format rule. Claude reads it as no, so saves may still break;
  - whether to delete three git-ignored scripts whose import is broken: `runs/hu_verify.mjs`, `runs/r12-check.mjs` and `runs/r12-more.mjs`.
- **Next:** phase 2, which opens with wave A, "the budget presses again" ([content roadmap](content-roadmap.md)). It is a major step and starts wide, in a new chat (`../worknotes/handovers/wave-a.md`). Its first job is to refresh the plan for the phase. Nothing of it is designed. Deeper taxes and then events follow (D-171, D-172).
- **Blockers:** publishing only. The checks pass on GitHub, but the publishing job fails on every push until GitHub Pages is switched on ([architecture](architecture.md) → Tooling).

## What exists

- The screen (`npm run dev`): a full 16-turn term from "New game" to the election, saved after every turn ([screen](design/screen.md)). It runs in three designs, `classic`, `control` and `board`. The public link is not live yet (Blockers, above).
- The engine, described in [architecture](architecture.md): `sim/` loads and checks a scenario's data files and plays a game turn by turn; `runner/` runs a game without the UI (`npm run sim`) and writes CSV or JSON.
- Two scenarios. Toyland is made up for the tests (`data/toyland/`). Hungary (`data/hungary/`) has its variables, policies, voter shares, thresholds and 133 effect rows, from rounds 1 to 12, question E38 and the approval rows of 2026-12-24; approval moves, the situations act and the interest rule runs.
- The balance harness in `balance/`, on the runner's batch and facts commands (`npm run batch`, `npm run facts`): a quick and a full run (`uv run --locked balance/balance_run.py quick` or `full`), and the report notebook `balance/balance_report.ipynb` ([balance runs](balance-runs.md); how it works: [architecture](architecture.md#the-balance-harness)).
- A notebook, `balance/explore_run.ipynb`, that plays one game through the runner and loads it into pandas.
- Every command you can run is listed in [commands](commands.md).
- `npm run check`: type check, lint, format check and tests (43 test files, 341 tests, all passing on the desktop on 2026-12-24; some in the installed Chrome). `npm run test:py` runs the harness's 22 tests and `npm run lint:py` lints the Python. A workflow runs all three on GitHub on every push and then publishes `main`. All three pass there, the harness's tests since 50fa4ac; publishing does not work yet (Blockers, above).
- The design of phase 1, in [design/](design/README.md), with the content authored round by round.

## Log of major changes

| Date | Change |
|---|---|
| 2026-12-18 | Kickoff: working rules in `CLAUDE.md`, the remote-access guide, the review and delegation tooling |
| 2026-12-19 | Stage 0: design questions closed: design questions 11–26 answered |
| 2026-12-19 | Stage 1: foundations built and closed: Node.js, uv and Python installed; project skeleton; compaction and keep-awake hooks; usage report; doc set |
| 2026-12-19 | Stage 2: sim core started; a ceiling of 25–30% set for the Fable share of usage (D-032) |
| 2026-12-19 | Stage 2 question round 1 answered (questions 31–43, D-033 to D-045) |
| 2026-12-19 | Stage 2 question round 2 answered (questions 44–59, D-046 to D-055): growth abroad, the 16 variables, the collected share of each tax |
| 2026-12-20 | Stage 2 question round 3 answered (questions 60–64, D-056 to D-061): fixed policy steps, `instant_share`, four paths of growth abroad with chances, the ranges; settled rounds move to `answers.md` |
| 2026-12-23 | Stage 2 question round 4 answered (questions 65–70, D-062 to D-068): the middle-third rule for ranges, the spending trend, a collected share that falls as the rate rises, the list of twelve policies |
| 2026-12-23 | Stage 2 question round 5 answered (questions 71–79, D-062 amended, D-069 to D-075): the collected shares become variables, much wider tax ranges, the make-up and steps of the spending levers, the pension rule, the minimum wage as a share of the average wage, a capital cost that grows with the size of a change |
| 2026-12-23 | Stage 2 question round 6 answered (questions 80–86, D-076 to D-081): the spending trend of 1.5%, wider ranges for four spending levers, how a change is priced in political capital, five voter groups by livelihood, approval as an ordinary variable, no turnout |
| 2026-12-23 | Stage 2 question round 7 answered (questions 87–89, D-082 to D-084): the political-capital formula, eight voter groups in two layers, the three situations. The engine build is handed to a separate chat |
| 2026-12-23 | Stage 2 question round 8 answered (questions 90–97, D-081 amended, D-085 to D-091): what each voter group cares about, starting approval from today's policy levels, thresholds and effects of the three situations, the fifteen shares of adults |
| 2026-12-23 | Stage 2 question round 9 answered (questions 98–101, D-092 to D-094): the rule for starting approval, how far and how fast each tax's collected share falls, the order of the remaining effect rows |
| 2026-12-23 | Stage 2 engine built against the made-up scenario Toyland (questions E1 to E7, D-095 to D-111): the loader, the sim, the headless runner, the tests, the check workflow for GitHub, the architecture doc |
| 2026-12-23 | Stage 2 question rounds 10 and 11 answered (questions 102–130, D-043 and D-089 amended, D-112 to D-129): the effect rows of the economy's core and of the spending levers, a second outside driver, new thresholds for the doctor shortage, the economy spec |
| 2026-12-23 | Hungary's data files written from rounds 1 to 11, with round 12's parts as marked placeholders; stage 3 started with its first question round (E8 to E21) |
| 2026-12-23 | Stage 2 question round 12 answered (questions 131–148, D-080, D-085 and D-092 amended, D-145 to D-151): the approval rows, where the vote starts, the interest rule, the sizes of the three situations; the content rounds are closed |
| 2026-12-23 | Stage 3 question round 1 answered (questions E8 to E21, D-130 to D-144): the screen spec, a slider for policies, publishing pulled into stage 3; round 2 (E22) asked and answered (D-152): one slider for all twelve policies; the build plan drafted, then approved with all defaults (E23 to E26, D-153 to D-157), and the build started |
| 2026-12-23 | Decision log pruned (question 149): a row owned by a design spec holds the rule, the reason and a pointer, with the sizes in the spec only; six pairs of rows merged into the later one, 146 rows in all. The content chat of stage 2 closed, with the sweep of its question files. Round 12's rows entered in Hungary's data files |
| 2026-12-23 | Stage 3 built: the screen, saving, the election page, the publishing job (questions E22 to E27 answered, D-152 to D-158); a full term plays in the browser; reviewed, played through in a real browser and handed over with a review guide |
| 2026-12-23 | Stage 2 closed after the sweep; its worknotes folder and both handovers deleted |
| 2026-12-23 | Inflation wears the debt away (D-167), after the designer's first play; a trial of four designs to choose from (D-168); questions E36 and E37 answered, E38 to E40 asked |
| 2026-12-23 | Second round of the design trial after the designer played it: one design dropped, `control` and `board` reworked; short names for eighteen figures, the chart's scale and the cause bars changed in every design; questions E38 to E40 answered, and the interest rate follows inflation (D-169) |
| 2026-12-23 | The content roadmap: what could follow phase 1, researched across several countries and proposed in seven waves ([content roadmap](content-roadmap.md)); nothing decided, questions 150 to 154 and E41 asked |
| 2026-12-24 | Stage 2: sim core and stage 3: playable UI committed and pushed (7054db4). The check workflow ran on GitHub for the first time and failed on one browser test of 323, so publishing was skipped |
| 2026-12-24 | Questions 150 to 154 and E41 answered (D-168 replaced, D-170 to D-172): both designs kept, the order of the content waves, short names for the voter groups (built) |
| 2026-12-24 | Questions E42 to E51 answered with their defaults: the workflow keeps the picture of a failed browser test (built), a code review of both designs started, and stage 5's design round closed (D-173 to D-176) |
| 2026-12-24 | Second push (a785d99): the check passes on GitHub for the first time, the Python lint included; the publishing job ran and failed, because GitHub Pages is not switched on |
| 2026-12-24 | The income groups changed from thirds to 60 / 30 / 10 of adults (D-177), with the fifteen shares and the starting shift worked out again; the stage 5 plan's questions E52 to E54 answered (D-178) |
| 2026-12-24 | Stage 5: harness built and first runs played: the best plans found win by a landslide on every path by giving money away and borrowing, and the budget does not stop it. Question E55 answered and applied (D-088): the debt crisis adds a smaller step to the interest rate |
| 2026-12-24 | Stage 3: playable UI and stage 5: harness closed by the designer, and phase 1 with them; their lasting facts moved into the docs. The harness is committed and pushed (50fa4ac, 4976d01). Questions 155 to 165 on the approval rows answered and the rows changed for the 60 / 30 / 10 income groups (D-179) |
