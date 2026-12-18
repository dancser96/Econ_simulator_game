# Roadmap

**Status:** pre-phase 0. No code yet. Next: the phase 0 design questions.
**Related:** `../CLAUDE.md` (working rules and the first-version scope line), `remote-access.md`.

This file owns the phases, the open decisions and the question numbering. The live plan of the step being built is in `worknotes/`; it is deleted when the step closes.

## Phases

Each phase is a major step: it starts wide, has a plan the designer approves, and ends in the designer's review.

| # | Phase | Delivers | State |
|---|---|---|---|
| 0 | Design questions | Answers on turn and term length, budget and political capital, how voter groups form and vote, how effects combine and how delays work, win/lose conditions | Next |
| 1 | Foundations | `CLAUDE.md` updated from the answers, the doc set, the repo structure, Node.js and uv installed, the two hooks | Not started |
| 2 | Sim core | Data schema, validator, first-version data, sim logic, tests, headless runner | Not started |
| 3 | Playable UI | The minimal UI of the scope line | Not started |
| 4 | Deployment | GitHub Actions publishing `main` to GitHub Pages | Not started |
| 5 | Balance harness | Python harness that calls the headless runner, with one example analysis | Not started |

## Open decisions

| ID | Question | Default | Needs |
|---|---|---|---|
| OD-01 | One doc tree or a separate `design/` folder? | One tree: game-design specs under `docs/design/`, backlog as a section of this file | The designer's answer to question 5 |

## Question numbering

Questions are numbered across all rounds. The last number used is 10; the next question is 11.
