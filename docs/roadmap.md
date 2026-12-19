# Roadmap

**Status:** phase 1. Stage 0 is closed; stage 1 is built and waits for the designer's review. Three decisions are open.
**Related:** [docs index](README.md), [status](status.md), [design specs](design/README.md), [decision log](decisions.md), `../CLAUDE.md` (working rules and the phase 1 scope line).

This file owns the phases, the stages of the current phase and their state, the open decisions, the backlog and the question numbering. The live plan of the stage being built is in `worknotes/`; it is deleted when the stage closes.

## Phases

A phase is the longest planning window. It ends in a version worth playing, and the plan is refreshed before the next phase starts.

| # | Phase | Scope | State |
|---|---|---|---|
| 1 | First version | The scope line in `../CLAUDE.md`: one term in Hungary, with the budget felt every turn | In progress |
| 2 | Not named yet | So far: response shapes per variable. The rest is chosen from the backlog when phase 1 is fun to play | Not started |
| 3+ | Not defined | Chosen from the backlog | Not started |

## Stages of phase 1

Each stage is a major step: it starts wide, has a plan the designer approves, and ends in the designer's review.

| # | Stage | Delivers | State |
|---|---|---|---|
| 0 | Design questions | Answers on turn and term length, budget and political capital, how voter groups form and vote, how effects combine and how delays work, win/lose conditions | Done |
| 1 | Foundations | `CLAUDE.md` updated from the answers, the doc set including `docs/design/`, the repo structure, Node.js and uv installed, the two hooks | Built, waiting for the designer's review: `worknotes/stage-1/review-guide.md` |
| 2 | Sim core | Data schema, validator, phase 1 data, sim logic, tests, headless runner, the check workflow on GitHub | Not started |
| 3 | Playable UI | The minimal UI of the scope line | Not started |
| 4 | Deployment | GitHub Actions publishing `main` to GitHub Pages | Not started |
| 5 | Balance harness | Python harness that calls the headless runner, with one example analysis | Not started |

**Carried into the stage 2 plan.** Engineering choices, reported and not asked: the seeded random generator, how a phase-in builds up, the save format, the order of events inside a turn, the formula of each curve and of the approval-to-vote mapping. The design specs list each under "Open". The first test removes the "pass when there are no tests" flag from the `test` command in `package.json`. From the stage 1 code review: `sim/` gets its own type-check settings without browser and Node types; the headless runner lives outside `sim/`, and its folder is added to the type check and to the test folders in `vite.config.ts`; the return-type and doc-comment rules are extended to functions inside a name-to-function map.

**Carried into the stage 3 plan.** Claude's proposal of a "what moved this number" list in the UI.

## Open decisions

Decisions the designer has not made yet. An answered one becomes a row in the [decision log](decisions.md) and is deleted here. The next ID is OD-05.

| ID | Question | Default | Decided in |
|---|---|---|---|
| OD-02 | Policy intensity: a slider or fixed steps | None yet | Policies round |
| OD-03 | The language of the game text | English | First content round |
| OD-04 | The base year for Hungary's figures | None yet | Variables round |

## Backlog

The wishlist for later phases. Nothing here is being built. Each item has a line of scope and its origin, and gets a phase when the designer assigns one. Only the first item is assigned so far.

### From the designer's answers

- **Response shapes per variable. Phase 2.** After its incoming effects are added up, a variable passes the sum through a named shape: `logistic` (log-odds) or `exponential` (multiplying), next to phase 1's `linear`. Weights on a variable that changes its shape are authored again. From answers 17, 23 and 26.
- **Six turns a year and multi-turn decisions.** A turn becomes two months, and some decisions take several turns to enact. The data is ready for it: durations are in months and money flows per year. From answer 14.
- **Yearly budget round.** Once a budget year the player sets the year's budget and lives with it: a second game loop on top of the per-turn budget. From question 11, option b.
- **More flexible effect formulas.** More than a weight and a named curve: further curves, an effect whose strength depends on a third variable, or a small formula language of our own. A third-party formula library needs its own decision. From answers 16 and 23.
- **Simulated individual voters.** Each voter belongs to several groups; household types for redistribution. From question 18, option b.
- **Other endings.** Early endings (default, collapse of support) or a score. From answer 19.
- **Richer political capital.** Not scoped yet. From answer 20.

### From the kickoff scope line

- **Events and dilemmas.** One-off happenings and forced choices on top of the variable network. Includes probability variables that set an event off, such as the designer's war example (answer 23).
- **Deeper public-finance layer.** To be broken into items; the budget entries in this backlog are its first parts.
- **More content.** More policies, voter groups, situations and variables than the phase 1 limits; other countries as further scenario files.
- **Art polish.** Not scoped yet.
- **Desktop release.** An Electron wrapper and Steam integration. The storage module is the only part prepared in phase 1.

### Raised by the research, not yet endorsed by the designer

- **Fiscal goals the player picks at the start.** A few chosen goals plus a debt target, the pattern of The Fiscal Ship.
- **Tax brackets.** Not scoped yet.
- **A credit-rating ladder.** Not scoped yet.
- **Money printing and inflation.** Not scoped yet.
- **A legislature that must pass the budget.** Not scoped yet.

## Question numbering

Questions are numbered across all rounds. The last number used is 30; the next question is 31. Questions 1–10 set the ways of working, 11–26 were stage 0 and 27–30 stage 1. Their outcomes are in the [decision log](decisions.md).
