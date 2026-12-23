# Roadmap

**Status:** phase 1. Stages 0 and 1 are closed; stage 2's question rounds 1 to 7 are answered and round 8 is being written. The engine is built in a separate chat, on the designer's go. No open decision has an ID.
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
| 1 | Foundations | `CLAUDE.md` updated from the answers, the doc set including `docs/design/`, the repo structure, Node.js and uv installed, the two hooks | Done |
| 2 | Sim core | Data schema, validator, phase 1 data, sim logic, tests, headless runner, the check workflow on GitHub, an architecture doc | Rounds 1 to 7 answered; round 8 (from question 90: the group shares, what each group cares about, what the situations do) is being written in the content chat. The engine is built in a separate chat that starts from `worknotes/handovers/stage-2-engine.md` on the designer's go. Open questions in `worknotes/stage-2/questions.md`, settled rounds in `worknotes/stage-2/answers.md` |
| 3 | Playable UI | The minimal UI of the scope line | Not started |
| 4 | Deployment | GitHub Actions publishing `main` to GitHub Pages | Not started |
| 5 | Balance harness | Python harness that calls the headless runner, with one example analysis | Not started |

**Stage 2 runs on two tracks (D-033).** The content rounds go on: variables, then policies, voter groups, situations and effects. The engine is built in a chat of its own, which starts from `worknotes/handovers/stage-2-engine.md` on the designer's go. It is built and tested against a tiny made-up dataset with obviously fake names, and real data is added as each content round closes.

**Carried into the stage 2 plan.** The packages `yaml` 2.9.1, `csv-parse` 7.0.3 and `zod` 4.6.7 (D-045); before `zod` is installed, check that one of its errors can be traced back to a line in the YAML file, and if that is awkward, drop `zod` and tell the designer. A third kind of variable next to ordinary and accounting ones: external, with values from the scenario file (D-035), stored as an index (D-048). The do-nothing test no longer expects still figures (D-035). The seeded generator is used once, at the start of a game, for the draw of the path of growth abroad (D-047). The engine starts with a history of policy levels, so a change from before the game keeps arriving (D-049). The effects file has the column `instant_share` (D-057): a value outside 0–1 is a load error, a share on a row with no lag and no phase-in gets a warning, and two rows for one source and target stay allowed, with a warning only when they are identical. A test checks that every turn of the first year is the same on all four paths of growth abroad (D-059). Spending grows by a set yearly trend, added a little every turn, on every line except interest; effects read the level without the trend (D-063, D-076). Each tax's collected share is a variable moved by ordinary effect rows (D-069), and tax revenue multiplies the rate, that variable and the base. The political-capital cost of a change is one small function whose numbers (the unit, the prices per policy for raising and lowering, the pension prices) come from the data (D-082). Each voter group's approval is an ordinary variable moved by ordinary effect rows (D-080). Voters are two layers, and the vote count runs over fifteen combination shares and eight approval variables (D-083). The three situations are the debt crisis, triggered by the debt, the doctor shortage, triggered by doctors per 10,000, and the export slump, triggered by the outside driver, growth abroad (D-084). A policy may have no cost and no revenue (D-068). Engineering choices, reported and not asked: the seeded random generator, how a phase-in builds up, the save format, the order of events inside a turn, the formula of each curve and of the approval-to-vote mapping. The design specs list each under "Open". The first test removes the "pass when there are no tests" flag from the `test` command in `package.json`. From the stage 1 code review: `sim/` gets its own type-check settings without browser and Node types; the headless runner lives outside `sim/`, and its folder is added to the type check and to the test folders in `vite.config.ts`, which stay an explicit list so that nothing under `Democracy_4/` can be picked up as a test; the return-type and doc-comment rules are extended to functions inside a name-to-function map.

**Carried into the stage 3 plan.** Claude's proposal of a "what moved this number" list in the UI. Lint rules for React and tests that run in a browser.

## Open decisions

Decisions the designer has not made yet. An answered one becomes a row in the [decision log](decisions.md) and is deleted here. The next ID is OD-05.

None at the moment. The questions of the current round are in `worknotes/stage-2/questions.md`; each spec in [design/](design/README.md) lists what it still has open.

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
- **A random swing on election night.** A small random shift of the vote, its size in the data. Balance runs then need many seeds. From answer 34.
- **Small random noise on variables each turn.** Some variables wobble a little each turn, its size in the data, so the world feels alive at some cost to reading causes. From answer 34.
- **Money printing and inflation.** Important to the designer. Nominal money with inflation as a working variable, in place of phase 1's constant prices; it touches every money formula. Raised by the research, endorsed in answer 35.
- **Growth effects.** A kind of effect that adds to its target's yearly growth and accumulates, so a policy could raise the growth rate for good. A second kind of memory in the engine next to the debt; it can run away. From answer 46.
- **Changes already in law.** A dated list in the scenario file of changes that take effect during the game, announced to the player, who may reverse them at the usual political cost. From answer 47.
- **A slow systemic rating under health and under education.** An underlying, slower-moving rating fed by infrastructure spending that pushes the visible variables; in the designer's words, "a underlying slower-moving 'systemic rating' that gets influenced by how much we are spending on infrastructure". From answers 54 and 55.
- **Spending lines that follow a variable of their own.** For example, pensions follow the share of pensioners, in place of one trend for spending. From answer 66.
- **Variables that move a tax's collected share.** Enforcement and the hidden economy, next to the effect of the rate itself. From answer 67.
- **A cost for major policies.** A separate political-capital cost for introducing or changing a major policy. From answer 82.
- **Voters who get used to things.** Voters get used to an improvement, so that its lift on approval fades. From answer 85.
- **Modelled turnout.** A group's turnout moves with how strongly it feels. From answer 86.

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
- **A legislature that must pass the budget.** Not scoped yet.
- **Policy choices with no order.** Named choices that each carry their own effects, next to ordered steps or levels. From Claude's recommendation on policy steps (D-056), confirmed in answer 60.
- **Ranges that are re-based for games longer than one term.** A static range fits one term; over several terms the money variables would drift to the upper end. From Claude's answer to the designer's question in answer 64.

## Question numbering

Questions are numbered across all rounds. Questions 1–10 set the ways of working, 11–26 were stage 0 and 27–30 stage 1; their outcomes are in the [decision log](decisions.md). Questions 31–43 are stage 2's first round, 44–59 its second, 60–64 its third and 65–70 its fourth (answered 2026-12-23, with the first part of the policies round). Questions 71–79 are its fifth round, answered 2026-12-23, with the second part of the policies round. Questions 80–86 are its sixth round, answered 2026-12-23, with the first part of the voter groups round. Questions 87–89 are its seventh round, answered 2026-12-23: the capital formula, how the voter groups fit together and the three situations. Its eighth round starts at question 90 and is being written. The engine chat numbers its own questions E1, E2 and so on, so that two chats never hand out the same number. Settled rounds are in `worknotes/stage-2/answers.md`, open ones in `worknotes/stage-2/questions.md`.
