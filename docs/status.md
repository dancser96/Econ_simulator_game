# Status

**Status:** phase 1. Stage 3 (playable UI) is built, reviewed and handed over: a full term plays in the browser. Stage 2 (sim core) is closed; stage 3 waits for the designer's review, and the design round of stage 5 (balance harness) is closed. Updated 2026-12-24.
**Related:** [docs index](README.md), [roadmap](roadmap.md) (the state of every stage, open decisions, backlog), [`../CLAUDE.md`](../CLAUDE.md).

## Now

- **Working on:** closing stage 3 (playable UI). The wide start of stage 5 (balance harness) is done.
  - Stage 3 is built from the approved plan (`../worknotes/stage-3/plan.md`; the screen's rules are in [screen](design/screen.md)). It was checked by independent reviews and a play-through in a real browser, and is handed over with `../worknotes/stage-3/review-guide.md`; it waits for the designer's review. The designer committed and pushed stages 2 and 3 on 2026-12-24 (7054db4). The later changes of that day, the short names of the voter groups, the workflow's new step and these docs, are not committed.
  - Added on 2026-12-23: inflation wears the debt away and raises the interest rate on it ([budget](design/budget.md)); a trial of designs, `control` and `board`, which are both kept for now ([architecture](architecture.md) → The design trial); short names for the figures, a calmer chart scale and readable cause bars ([screen](design/screen.md)). Added on 2026-12-24: short names for the voter groups (E41).
  - The designer finds the main goal of phase 1 (playable, fun) already achieved. What follows is researched, for several countries and not only Hungary, in the [content roadmap](content-roadmap.md). Its direction is decided (D-171, D-172): phase 1 is closed first, then come the repair of the budget's pressure, deeper taxes and events. Nothing of it is built, and what each wave holds is still open.
  - Stage 5: the design round is closed (E45 to E51, D-173 to D-176; [roadmap](roadmap.md) → Decided for stage 5). Nothing is built. The build plan is written and waits for the designer's approval (`../worknotes/stage-5/plan.md`, with questions E52 to E54). Both designs were code-reviewed and the findings fixed; the cause of the failed check on GitHub is found and fixed on the desktop, unverified there until the next push.
  - E42 to E44 are answered with their defaults (2026-12-24): the classic screen stays as the plain base; the workflow has a new step that keeps the picture of a failed browser test, unverified until the next push; both designs are being code-reviewed, `control`'s fixes are being applied and the review of `board` is still running.
- **Answered so far:** rounds 1 to 12, with their outcomes in the [design specs](design/README.md) and the [decision log](decisions.md) (D-033 to D-094, D-112 to D-129 and D-145 to D-151; the sizes are in the specs only).
- **Waiting for the designer:**
  - the review of stage 3 (`../worknotes/stage-3/review-guide.md`);
  - the approval of stage 5's build plan and its questions E52 to E54 (`../worknotes/stage-5/plan.md`);
  - a commit and push of the changes of 2026-12-24, which also tests the new step of the workflow;
  - corrections to the short names of the figures and the voter groups, which are Claude's wording (`../data/hungary/variables.yaml`, `../data/hungary/voters.yaml`);
  - Settings → Pages → Source set to "GitHub Actions", without which the publishing job fails. Whether it is done is unverified.
- **Next:** the build of stage 5, once its plan is approved. The review of stage 3 closes that stage.
- **Blockers:** the check on GitHub fails, and that blocks publishing. One browser test, `ui/designs/board/board.browser.test.tsx`, times out there on a click. The cause is not found, and it does not reproduce on the desktop ([architecture](architecture.md) → Tooling).

## What exists

- The screen (`npm run dev`): a full 16-turn term from "New game" to the election, saved after every turn ([screen](design/screen.md)). It runs in three designs, `classic`, `control` and `board`. The public link is not live: the publishing job was skipped, because the check before it failed.
- The engine, described in [architecture](architecture.md): `sim/` loads and checks a scenario's data files and plays a game turn by turn; `runner/` runs a game without the UI (`npm run sim`) and writes CSV or JSON.
- Two scenarios. Toyland is made up for the tests (`data/toyland/`). Hungary (`data/hungary/`) has its variables, policies, voter shares, thresholds and 124 effect rows, from rounds 1 to 12 and question E38; approval moves, the situations act and the interest rule runs.
- A notebook, `balance/explore_run.ipynb`, that plays a game through the runner and loads it into pandas. The balance harness itself is stage 5.
- `npm run check`: type check, lint, format check and tests (40 test files, 323 tests, all passing on the desktop on 2026-12-24; some in the installed Chrome). A workflow runs it on GitHub on every push and then publishes `main`; its first run, on 2026-12-24, failed on one test.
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
