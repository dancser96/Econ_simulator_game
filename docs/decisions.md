# Decision log

**Status:** current. 31 decisions, the last is D-031; the next ID is D-032.
**Related:** [docs index](README.md), [roadmap](roadmap.md) (open decisions), [design specs](design/README.md).

One row per decision: the rule, one sentence of why, and the doc that owns the detail. A new decision that replaces an old one replaces its row in place. "Q" is the number of the designer's question. The working rules of questions 1–10 are stated in `../CLAUDE.md`, which owns them; only question 5 has a row here.

## Technology

| ID | Decision | Why | Owner |
|---|---|---|---|
| D-001 | TypeScript with Vite, React for the UI, browser first, client-side only with no server | Set by the designer at kickoff | `CLAUDE.md` → Tech rules |
| D-002 | All saving goes through one storage module | It can be swapped for local files when the game is wrapped for a desktop release | `CLAUDE.md` → Tech rules |
| D-003 | `sim/` is pure logic with no UI imports; `ui/` only displays and sends player actions | The sim must run without the UI, for tests and for thousands of simulated playthroughs | `CLAUDE.md` → Tech rules |
| D-004 | One seeded random generator, passed in; no clock and no unseeded randomness in `sim/` | The same data, seed and actions must give the same run | `CLAUDE.md` → Tech rules |
| D-005 | Every rule, number and interaction lives in `data/`: entities in YAML, effects as a CSV edge list | Human-editable, diff-friendly, and loadable by both TypeScript and pandas | `CLAUDE.md` → Tech rules |
| D-006 | Data is validated on load; a typo or unknown ID fails with the file, the row and the bad value | A silent data error would look like a game-balance problem | `CLAUDE.md` → Tech rules |
| D-007 | A headless runner runs the sim without the UI; `balance/` is Python that calls it and never reimplements sim logic | One implementation of the rules; the designer analyses runs in pandas | `CLAUDE.md` → Tech rules |
| D-008 | GitHub Actions publishes `main` to GitHub Pages | The game is playable from a link, with no hosting to run | `CLAUDE.md` → Git and environment |
| D-027 | Development tools: ESLint with `typescript-eslint` and `eslint-plugin-jsdoc`, Prettier, ruff; TypeScript pinned to 6.0.x (Q27) | The code-style rules are enforced by tooling; `typescript-eslint` does not accept TypeScript 7 yet | `CLAUDE.md` → Git and environment |

## Ways of working

| ID | Decision | Why | Owner |
|---|---|---|---|
| D-009 | One doc tree: game-design specs live in `docs/design/`, and the backlog is a section of the roadmap (Q5) | One place to look and one index | `CLAUDE.md` → Layout |
| D-010 | A phase is the longest planning window and a stage is a major step inside it | The wishlist for later phases has to be scoped apart from the current plan | [roadmap](roadmap.md) |
| D-011 | The reference game may be studied for structure; nothing is copied from it | "Inspired by" means the genre, not a recreation; the repo is public | `CLAUDE.md` → Reference material |
| D-028 | The status file owns the current status; `CLAUDE.md` links to it and to the design specs (Q28) | Each fact has one owner doc | [status](status.md) |
| D-029 | Before a question-and-answer file is deleted, it is gone through item by item and every lasting fact is confirmed in a lasting doc (Q29) | A deleted worknote must not take a decision with it | `CLAUDE.md` → Workflow |
| D-030 | The compaction hook reminds at 225k tokens, holds auto-compaction from 300k until a handover is written, and lets it through at 400k (Q30) | Compaction right after a checkpoint loses nothing; elsewhere it loses the state of the work | `CLAUDE.md` → Tooling |
| D-031 | A bigger build ends with a breakdown of token usage by model | The designer wants to see whether the work could have been cheaper | `CLAUDE.md` → Workflow |

## Game design, phase 1

| ID | Decision | Why | Owner |
|---|---|---|---|
| D-012 | The budget is a constraint felt every turn: every policy has a cost or a revenue (Q11) | Budget decisions should matter from the first version | [budget](design/budget.md) |
| D-013 | High debt raises the interest rate gently and, past a visible threshold, starts a debt-crisis situation that stops at a lower one (Q12) | Pressure before the cliff and a clear cliff, with no new machinery | [budget](design/budget.md) |
| D-014 | The player starts with an inherited deficit and sizeable debt (Q13) | The first turn already poses a budget problem | [budget](design/budget.md) |
| D-015 | Four turns a year and a 16-turn term; turns per year is a data setting (Q14) | The genre standard now, with six turns a year planned | [turn](design/turn.md) |
| D-016 | An effect has a `lag` and a `phase_in`, as two columns (Q15) | The designer wants both kinds of delay | [effects](design/effects.md) |
| D-017 | An effect is a weight and a named curve; there is no formula language (Q16) | Every row can be checked on load and read by pandas as plain columns | [effects](design/effects.md) |
| D-018 | Effects on one variable add up and the value is cut off at the ends of its range; the `logistic` and `exponential` responses come in phase 2 (Q17, Q23, Q26) | Plain addition is enough for a first version and every change can be explained as a list | [effects](design/effects.md) |
| D-019 | Data files give durations in months and money per year (Q22) | The data survives a change of turn length | [turn](design/turn.md) |
| D-020 | Voters are five separate blocs, each with a population share and an approval level (Q18) | Simple to read and to balance | [voters](design/voters.md) |
| D-021 | Only the election ends the game; more than half the vote wins (Q19) | One clear goal for the first version | [voters](design/voters.md) |
| D-022 | Political capital is a fixed amount per turn, savable to a cap, spent by the size of each change (Q20) | The simplest limit that still allows saving up for a big reform | [turn](design/turn.md) |
| D-023 | The setting is Hungary, as one scenario's data (Q21) | The designer chose a recognisable country; keeping it in data leaves room for others | [scenario](design/scenario.md) |
| D-024 | Starting figures are real and sourced; the structure is simplified; effect weights are designed (Q24) | Recognisable numbers without pretending to be a forecast model | [scenario](design/scenario.md) |
| D-025 | No real parties or politicians; voter blocs are social groups (Q25) | Real politics dates quickly and would put real people's names in a public repo | [scenario](design/scenario.md) |
| D-026 | Tax revenue is rate times tax base, handled on the policy, which names the variable its income scales with (Q16) | It is the one phase 1 effect that depends on a second variable | [budget](design/budget.md) |
