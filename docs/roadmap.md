# Roadmap

**Status:** phase 1, stage 0 in progress. No code yet. Design questions 11–26 are all answered; stage 0 closes on the designer's word.
**Related:** `../CLAUDE.md` (working rules and the phase 1 scope line), `remote-access.md`.

This file owns the phases, the stages of the current phase, the open decisions, the backlog and the question numbering. The live plan of the stage being built is in `worknotes/`; it is deleted when the stage closes.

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
| 0 | Design questions | Answers on turn and term length, budget and political capital, how voter groups form and vote, how effects combine and how delays work, win/lose conditions | In progress |
| 1 | Foundations | `CLAUDE.md` updated from the answers, the doc set including `docs/design/`, the repo structure, Node.js and uv installed, the two hooks | Not started |
| 2 | Sim core | Data schema, validator, phase 1 data, sim logic, tests, headless runner | Not started |
| 3 | Playable UI | The minimal UI of the scope line | Not started |
| 4 | Deployment | GitHub Actions publishing `main` to GitHub Pages | Not started |
| 5 | Balance harness | Python harness that calls the headless runner, with one example analysis | Not started |

## Open decisions

None open. The next ID is OD-02. The stage 0 questions and answers are in `worknotes/stage-0/questions.md` until the decision log exists.

## Backlog

The wishlist for later phases. Nothing here is being built. Each item has a line of scope and its origin, and gets a phase when the designer assigns one. Only the first item is assigned so far.

### From the designer's answers

- **Response shapes per variable. Phase 2.** After its incoming effects are added up, a variable passes the sum through a named shape: `logistic` (log-odds) or `exponential` (multiplying), next to phase 1's `linear`. Weights on a variable that changes its shape are authored again. From answers 17, 23 and 26.
- **Six turns a year and multi-turn decisions.** A turn becomes two months, and some decisions take several turns to enact. The data is ready for it: durations are in months and money flows per year. From answer 14.
- **Yearly budget round.** Once a budget year the player sets the year's budget and lives with it: a second game loop on top of the per-turn budget. From question 11, option b.
- **More flexible effect formulas.** More than a weight and a named curve: further curves, an effect whose strength depends on a third variable, or a small formula language of our own. A third-party formula library needs its own decision. From answers 16 and 23.- **Simulated individual voters.** Each voter belongs to several groups; household types for redistribution. From question 18, option b.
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

Questions are numbered across all rounds. The last number used is 26; the next question is 27. In stage 0, questions 11–21 are round 1, 22–25 are round 2 and 26 is round 3.
