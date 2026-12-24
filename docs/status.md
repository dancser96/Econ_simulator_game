# Status

**Status:** phase 1. Stage 2 (sim core) is closed. Stage 3: playable UI and stage 5: harness are built and wait for the designer's review. Updated 2026-12-24.
**Related:** [docs index](README.md), [roadmap](roadmap.md) (the state of every stage, open decisions, backlog), [`../CLAUDE.md`](../CLAUDE.md).

## Now

- **Working on:** closing phase 1's building: the designer's reviews of stage 3: playable UI and stage 5: harness.
  - Stage 3 is built from the approved plan (`../worknotes/stage-3/plan.md`; the screen's rules are in [screen](design/screen.md)). It was checked by independent reviews and a play-through in a real browser, and is handed over with `../worknotes/stage-3/review-guide.md`; it waits for the designer's review. The designer committed and pushed stages 2 and 3 on 2026-12-24 (7054db4), and that morning's later changes as a785d99.
  - Added on 2026-12-23: inflation wears the debt away and raises the interest rate on it ([budget](design/budget.md)); a trial of designs, `control` and `board`, which are both kept for now ([architecture](architecture.md) → The design trial); short names for the figures, a calmer chart scale and readable cause bars ([screen](design/screen.md)). Added on 2026-12-24: short names for the voter groups (E41).
  - Stage 5: harness is built from the approved plan (`../worknotes/stage-5/plan.md`, approved 2026-12-24) and every step was reviewed: the runner's batch and facts commands, the Python harness in `balance/`, the run command, the report notebook and the docs ([balance runs](balance-runs.md)). It is not committed.
  - Its first runs on Hungary (quick with two seeds, and full): the best plans found get 84 to 92% of the vote on every path by giving money away and borrowing until the election, and the budget does not stop it; VAT is the one policy that stands far out ([roadmap](roadmap.md), Observations for stage 5 and the playtests).
  - Question E55 is answered and applied (2026-12-24): the debt crisis keeps lowering approval, and it now adds a smaller step to the interest rate ([budget](design/budget.md) → The debt crisis). The findings above were measured with the earlier step.
  - Before any harness run the designer changed the income groups from thirds to 60 / 30 / 10 of adults (D-177, [voters](design/voters.md)).
  - The designer finds the main goal of phase 1 (playable, fun) already achieved. What follows is researched, for several countries and not only Hungary, in the [content roadmap](content-roadmap.md). Its direction is decided (D-171, D-172): phase 1 is closed first, then come the repair of the budget's pressure, deeper taxes and events. Nothing of it is built, and what each wave holds is still open.
  - Both designs, `control` and `board`, were code-reviewed and the findings fixed. The classic screen stays as the plain base (E42). The workflow keeps the picture of a failed browser test (E43), unverified until a browser test fails there.
- **Answered so far:** rounds 1 to 12, with their outcomes in the [design specs](design/README.md) and the [decision log](decisions.md) (D-033 to D-094, D-112 to D-129 and D-145 to D-151; the sizes are in the specs only).
- **Waiting for the designer:**
  - the review of stage 3: playable UI (`../worknotes/stage-3/review-guide.md`);
  - the word to close stage 5: harness. Its review is in (2026-12-24): the debt crisis's step of 1 point over 12 months is confirmed, and the named strategies' levels stay for now;
  - the answers to the question round on the approval rows (`../worknotes/approval-rows/questions.md`, questions 155 to 160): the designer ordered them changed for the 60 / 30 / 10 groups, and no row changes before the round is answered;
  - a commit and push of what changed after a785d99, the whole harness included (`uv.lock` together with `pyproject.toml`);
  - corrections to the short names of the figures and the voter groups, which are Claude's wording (`../data/hungary/variables.yaml`, `../data/hungary/voters.yaml`);
  - Settings → Pages → Source set to "GitHub Actions", without which the publishing job fails. It is not done: the job failed for that reason on 2026-12-24 (a785d99).
- **Next:** the two reviews close phase 1's building. Then the repair of the budget's pressure through costs that grow by themselves, then deeper taxes, then events (D-171, D-172; [content roadmap](content-roadmap.md)). The repair starts wide, as a major step; nothing of it is designed.
- **Blockers:** publishing. The check passes on GitHub since a785d99, but the publishing job fails at its Pages step until the designer switches GitHub Pages on (Settings → Pages → Source: "GitHub Actions"; [architecture](architecture.md) → Tooling).

## What exists

- The screen (`npm run dev`): a full 16-turn term from "New game" to the election, saved after every turn ([screen](design/screen.md)). It runs in three designs, `classic`, `control` and `board`. The public link is not live: the checks pass on GitHub, but the publishing job fails at its Pages step until GitHub Pages is switched on.
- The engine, described in [architecture](architecture.md): `sim/` loads and checks a scenario's data files and plays a game turn by turn; `runner/` runs a game without the UI (`npm run sim`) and writes CSV or JSON.
- Two scenarios. Toyland is made up for the tests (`data/toyland/`). Hungary (`data/hungary/`) has its variables, policies, voter shares, thresholds and 124 effect rows, from rounds 1 to 12 and question E38; approval moves, the situations act and the interest rule runs.
- The balance harness in `balance/`, on the runner's batch and facts commands (`npm run batch`, `npm run facts`): a quick and a full run (`uv run --locked balance/balance_run.py quick` or `full`), and the report notebook `balance/balance_report.ipynb` ([balance runs](balance-runs.md); how it works: [architecture](architecture.md#the-balance-harness)).
- A notebook, `balance/explore_run.ipynb`, that plays one game through the runner and loads it into pandas.
- Every command you can run is listed in [commands](commands.md).
- `npm run check`: type check, lint, format check and tests (43 test files, 341 tests, all passing on the desktop on 2026-12-24; some in the installed Chrome). `npm run test:py` runs the harness's 22 tests and `npm run lint:py` lints the Python. A workflow runs the checks on GitHub on every push and then publishes `main`; the check passes there since the second push of 2026-12-24, and the publishing job still fails ([architecture](architecture.md) → Tooling).
- The design of phase 1, in [design/](design/README.md), with the content authored round by round.

## Log of major changes

| Date | Change |
|---|---|
| 2026-12-18 | Kickoff: working rules in `CLAUDE.md`, the remote-access guide, the review and delegation tooling |
| 2026-12-19 | Stage 0 closed: design questions 11–26 answered |
| 2026-12-19 | Stage 1 built and closed: Node.js, uv and Python installed; project skeleton; compaction and keep-awake hooks; usage report; doc set |
| 2026-12-19 | Stage 2 started; a ceiling of 25–30% set for the Fable share of usage (D-032) |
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
| 2026-12-24 | Stages 2 and 3 committed and pushed (7054db4). The check workflow ran on GitHub for the first time and failed on one browser test of 323, so publishing was skipped |
| 2026-12-24 | Questions 150 to 154 and E41 answered (D-168 replaced, D-170 to D-172): both designs kept, the order of the content waves, short names for the voter groups (built) |
| 2026-12-24 | Questions E42 to E51 answered with their defaults: the workflow keeps the picture of a failed browser test (built), a code review of both designs started, and stage 5's design round closed (D-173 to D-176) |
| 2026-12-24 | Second push (a785d99): the check passes on GitHub for the first time, the Python lint included; the publishing job ran and failed, because GitHub Pages is not switched on |
| 2026-12-24 | The income groups changed from thirds to 60 / 30 / 10 of adults (D-177), with the fifteen shares and the starting shift worked out again; the stage 5 plan's questions E52 to E54 answered (D-178) |
| 2026-12-24 | Stage 5: harness built and first runs played: the best plans found win by a landslide on every path by giving money away and borrowing, and the budget does not stop it. Question E55 answered and applied (D-088): the debt crisis adds a smaller step to the interest rate |
