# Roadmap

**Status:** phase 1. Stages 0, 1 and 2 are closed. Stage 3 (playable UI) is built, reviewed and handed over, with publishing folded into it, and waits for the designer's review. The design round of stage 5 (balance harness) is closed, and its build plan waits for the designer's word. The designs `control` and `board` are both kept for now. The order of the first content waves after phase 1 is decided ([content roadmap](content-roadmap.md)). No open decision has an ID.
**Related:** [docs index](README.md), [status](status.md), [content roadmap](content-roadmap.md), [design specs](design/README.md), [decision log](decisions.md), `../CLAUDE.md` (working rules and the phase 1 scope line).

This file owns the phases, the stages of the current phase and their state, the open decisions, the backlog and the question numbering. The live plan of the stage being built is in `worknotes/`; it is deleted when the stage closes.

## Phases

A phase is the longest planning window. It ends in a version worth playing, and the plan is refreshed before the next phase starts.

| # | Phase | Scope | State |
|---|---|---|---|
| 1 | First version | The scope line in `../CLAUDE.md`: one term in Hungary, with the budget felt every turn | In progress |
| 2 | Not named yet | So far: response shapes per variable. The rest comes in the waves of the [content roadmap](content-roadmap.md), and from the backlog, once phase 1 is closed. The order of the first three waves is decided (D-171): the budget's pressure, taxes, events | Not started |
| 3+ | Not defined | Chosen from the backlog | Not started |

## Stages of phase 1

Each stage is a major step: it starts wide, has a plan the designer approves, and ends in the designer's review.

| # | Stage | Delivers | State |
|---|---|---|---|
| 0 | Design questions | Answers on turn and term length, budget and political capital, how voter groups form and vote, how effects combine and how delays work, win/lose conditions | Done |
| 1 | Foundations | `CLAUDE.md` updated from the answers, the doc set including `docs/design/`, the repo structure, Node.js and uv installed, the two hooks | Done |
| 2 | Sim core | Data schema, validator, phase 1 data, sim logic, tests, headless runner, the check workflow on GitHub, an architecture doc | Done |
| 3 | Playable UI | The minimal UI of the scope line, and GitHub Actions publishing `main` to GitHub Pages | Built from the approved plan (`worknotes/stage-3/plan.md`): a full term plays in the browser, with the rules in [screen](design/screen.md). Reviewed by independent reviews and a play-through in a real browser, and handed over with `worknotes/stage-3/review-guide.md`; it waits for the designer's review. E28 to E41 are answered with their defaults and built. Added since: inflation wears the debt away (D-167) and raises the interest rate on it (D-169), short names for the figures and the voter groups (D-170), and a trial of designs beside the classic screen: `control` and `board` are both kept, and no choice is made now (D-168). Committed and pushed on 2026-12-24 (7054db4). The check workflow then ran on GitHub for the first time and failed on one browser test, so the publishing job was skipped and has still not run ([architecture](architecture.md) → Tooling) |
| 4 | Deployment | Nothing of its own | Folded into stage 3 (E20, [screen](design/screen.md) → Publishing) |
| 5 | Balance harness | Python harness that calls the headless runner, with one example analysis | The wide start is done and its design round is closed (E45 to E51, D-173 to D-176). The build plan is written and waits for the designer's approval (`worknotes/stage-5/plan.md`, questions E52 to E54) |

**Stage 2 ran on two tracks (D-033).** The content rounds settled variables, policies, voter groups, situations and effects. The engine was built in a chat of its own, against a tiny made-up dataset with obviously fake names, Toyland. Hungary's data files were written as the content rounds closed, and the loader checks them (D-110).

**The effect rows** were written in three rounds, all answered.
1. Round 10: the economy's core, with the three taxes and the minimum wage. The rows are in [economy](design/economy.md).
2. Round 11: the eight spending levers, with their capacities and outcomes, in the same spec.
3. Round 12: the approval rows ([voters](design/voters.md)), the interest rule and the debt crisis ([budget](design/budget.md)), the export slump and the doctor shortage ([scenario](design/scenario.md)).

**Carried into the stage 3 plan.** The layout of the share of GDP next to every spending lever, every tax's revenue and the two totals (D-043; a smaller second figure, [screen](design/screen.md)). Claude's proposal of a "what moved this number" list in the UI, now decided (D-139, [screen](design/screen.md)); the engine already records what every effect row added each turn. Lint rules for React and tests that run in a browser (packages allowed, D-143). The save module: the game state is plain data that survives a round trip through JSON (D-100); what a save holds is decided in [screen](design/screen.md). The loader now also runs in a real browser: the page loads its scenario with it, and the browser tests cover that.

**Carried into the stage 5 plan.** A warning for a loop of effects whose combined strength is one or more, as a few lines of numpy on the effects file. A check for variables stuck at the end of their range, and many games in one process if one process per game is too slow. From the review of the runner: its CSV carries no seed and no path name, turn 0 is a row, the JSON names the scenario by its display name, and `data/` is found relative to the working directory. The test table of the economy's core ([economy](design/economy.md) → What the core rows do together: what the core should give after 16 turns) has not been repeated in the engine; that is a stage 5 item.

**Decided for stage 5 (D-173 to D-176).** Answered on 2026-12-24 (E45 to E51). None of it is built, and no build plan exists.
1. The runner gets a batch command beside the one-game command, which stays as it is with its two formats. The batch reads a file of plans and writes one file of results. Each row carries the seed and the growth path's name, a game can be chosen by path name, and the output includes what each change cost.
2. In a batch, a change the player cannot afford is skipped, the game goes on, and the output says which changes were skipped.
3. The yardstick is the share of the vote on each of the four growth paths, with the win rate beside it.
4. The harness first plays:
   - every plan of the small classes in full: do nothing, one move in one turn, one or two policies moved to a level as fast as capital allows, a gift in the last turn;
   - restricted play: the best result with each policy frozen in turn, found by random plans and many hill climbs side by side;
   - a short hand-written list of named strategies. Strategies that react to the game wait for events.
5. The first report is small, in one notebook, charts before tables: the vote by path for doing nothing and for the best plan found; how random plans do; what freezing each policy costs, with the spread of the search beside it; the gain from a gift in the last turn; figures stuck at an end of their range and figures that never move; the check for loops of effects.
6. Two sizes of run: a quick one of a few minutes after a data change, and a full one of about half an hour on demand.
7. A `pyproject.toml` with a lock file in the repo's root records the Python packages (pandas, numpy, matplotlib, ipykernel; no new package).

**Observations for stage 5 and the playtests,** from the engine's test games, stage 3's play-through and stage 5's research; unconfirmed. All but the "doing nothing" line, the line on the debt crisis below it and the line on the stage 5 research are from one game each, and from before inflation wore the debt away (D-167) and have not been repeated:
- Repairing the budget through taxes scored worse than doing nothing; small spending cuts avoided the debt crisis and still lost.
- Late giveaways pay at once (a possible dominant strategy): a 14th month of pension in turn 16 added about 12 points of approval among pensioners.
- Once the debt crisis starts, the interest bill rises by about 460 to 580 billion forint a turn. No game played then was won.
- The top corporate tax rates bring almost nothing: after four years +24 billion forint at 30% against +196 at 15%.
- Doing nothing, the debt crisis never starts, and the vote at the election is 45.3% (downturn path), 47.5% (slowdown), 49.6% (steady) and 51.6% (upswing), so on the upswing path doing nothing wins. Before D-167 the crisis came on every path; both sets of figures are in [budget](design/budget.md) → Inflation wears the debt away.
- The debt crisis is now hard to reach even with large extra spending, so the budget presses much less than before D-167. Its thresholds stay for now (E40); watch whether the budget still presses enough. The figures are in [budget](design/budget.md) → The debt crisis.
- The stage 5 research (2026-12-24; one agent's scratch measurement with the real engine, not repeated) found that 61% of random plans win on the steady path, that the best plan found there got 76% of the vote, and that a seed only picks one of four growth paths. The figures are in `worknotes/stage-5/questions.md`.
- In a quiet quarter the "This quarter" box lists very small moves. Watch in playtests whether that bothers; a smallest share of the range would be one more number to tune (D-161, [screen](design/screen.md)).

## Open decisions

Decisions the designer has not made yet. An answered one becomes a row in the [decision log](decisions.md) and is deleted here. The next ID is OD-05.

None at the moment. Each spec in [design/](design/README.md) lists what it still has open.

## Backlog

The wishlist for later phases. Nothing here is being built. Each item has a line of scope and its origin, and gets a phase when the designer assigns one. Only the first item is assigned so far.

The researched candidates for new content (policies, variables, links, events) and the order of the waves are in the [content roadmap](content-roadmap.md). The order of the first waves is decided; an item enters this backlog, or a phase, only when the designer picks it.

### From the designer's answers

- **Response shapes per variable. Phase 2.** After its incoming effects are added up, a variable passes the sum through a named shape: `logistic` (log-odds) or `exponential` (multiplying), next to phase 1's `linear`. Weights on a variable that changes its shape are authored again. From answers 17, 23 and 26.
- **Six turns a year and multi-turn decisions.** A turn becomes two months, and some decisions take several turns to enact. The data is ready for it: durations are in months and money flows per year. From answer 14.
- **Yearly budget round.** Once a budget year the player sets the year's budget and lives with it: a second game loop on top of the per-turn budget. From question 11, option b.
- **More flexible effect formulas.** More than a weight and a named curve: further curves, an effect whose strength depends on a third variable, or a small formula language of our own. A third-party formula library needs its own decision. From answers 16 and 23.
- **Simulated individual voters.** Each voter belongs to several groups; household types for redistribution. From question 18, option b.
- **Other endings.** Early endings (default, collapse of support) or a score. From answer 19.
- **Spending out of income by income group.** How much of an extra forint a household spends differs by income: more at the bottom, less at the top. Phase 1 has one ratio for all take-home pay. From the designer's note on round 10's row 13.
- **Richer political capital.** Not scoped yet. From answer 20.
- **A random swing on election night.** A small random shift of the vote, its size in the data. Balance runs then need many seeds. From answer 34.
- **Small random noise on variables each turn.** Some variables wobble a little each turn, its size in the data, so the world feels alive at some cost to reading causes. From answer 34.
- **Money printing and inflation.** Important to the designer. The central bank finances the deficit and prices respond to it, with nominal money in place of phase 1's constant prices; it touches every money formula. One part is built: inflation wears the debt away (D-167). Raised by the research, endorsed in answer 35.
- **Growth effects.** A kind of effect that adds to its target's yearly growth and accumulates, so a policy could raise the growth rate for good. A second kind of memory in the engine next to the debt; it can run away. Education's effect on long-run growth is the first candidate. From answer 46 and the designer's note on round 11.
- **Changes already in law.** A dated list in the scenario file of changes that take effect during the game, announced to the player, who may reverse them at the usual political cost. From answer 47.
- **A slow systemic rating under health and under education.** An underlying, slower-moving rating fed by infrastructure spending that pushes the visible variables; in the designer's words, "a underlying slower-moving 'systemic rating' that gets influenced by how much we are spending on infrastructure". From answers 54 and 55.
- **Public works lower productivity over time.** A slow push from the public works scheme that wears productivity down the longer it is large. From answer 125.
- **Spending lines that follow a variable of their own.** For example, pensions follow the share of pensioners, in place of one trend for spending. The designer leans towards this for the first wave after phase 1 (D-172). From answer 66.
- **Variables that move a tax's collected share.** Enforcement and the hidden economy, next to the effect of the rate itself. From answer 67.
- **A cost for major policies.** A separate political-capital cost for introducing or changing a major policy. From answer 82.
- **Voters who get used to things.** Voters get used to an improvement, so that its lift on approval fades. From answer 85.
- **Losses weigh more than gains.** Approval falls further for a worsening than it rises for an equal improvement; a new mechanic, because an effect row is symmetrical. From answer 136.
- **Fiscal rules.** The constitutional debt rule and the EU's deficit procedure, with the deeper public-finance layer. From answer 145.
- **Modelled turnout.** A group's turnout moves with how strongly it feels. Any adjustment of the groups' shares for who votes comes with it. From answers 86 and 97.

### From the kickoff scope line

- **Events and dilemmas.** One-off happenings and forced choices on top of the variable network. Includes probability variables that set an event off, such as the designer's war example (answer 23).
- **Deeper public-finance layer.** To be broken into items; the budget entries in this backlog are its first parts.
- **More content.** More policies, voter groups, situations and variables than the phase 1 limits; other countries as further scenario files.
- **Art polish.** Not scoped yet, and still not before phase 1 is fun to play. The design trial of stage 3 (D-168) is the designer's exception; it covers looks and layout only, with no pictures, no fonts from the web and no new package.
- **Desktop release.** An Electron wrapper and Steam integration. The storage module is the only part prepared in phase 1.

### Left out of phase 1's screen

- **Network map.** A picture of the whole network of effects. From stage 3's question E17.
- **Charts of causes over time.** A chart of every cause of a figure across the term; the notebook has them already. From question E17.
- **News texts.** Written news stories about the quarter, in place of fixed sentences. From question E15.
- **Taking a turn back.** An undo across turns; it would make political capital meaningless. From question E18.
- **Several saves.** Named saves to list, open and delete, for comparing strategies. From question E18.
- **Dark mode.** A second colour theme. From stage 3's cautions.
- **Sound.** Not scoped yet. From stage 3's cautions.
- **Tutorial.** A guided first game. From stage 3's cautions.
- **Keyboard handling of the detail panel.** Escape closes it and the focus moves into it, as part of an accessibility pass before a wider release. From question E34 (D-165).
- **Full election analysis.** The fifteen voter combinations and charts of the whole term on the election screen. From question E19.

### Raised by the research, not yet endorsed by the designer

- **Fiscal goals the player picks at the start.** A few chosen goals plus a debt target, the pattern of The Fiscal Ship.
- **Tax brackets.** Not scoped yet.
- **Net earnings worked out from gross pay and the tax rules every turn.** Gross pay becomes the variable the economy moves, and net pay follows exactly; the natural base for brackets. Needs a new kind of formula in the engine. From answer 112.
- **A credit-rating ladder.** Not scoped yet.
- **A legislature that must pass the budget.** Not scoped yet.
- **Policy choices with no order.** Named choices that each carry their own effects, next to ordered steps or levels. From Claude's recommendation on policy steps (D-056), confirmed in answer 60.
- **Ranges that are re-based for games longer than one term.** A static range fits one term; over several terms the money variables would drift to the upper end. From Claude's answer to the designer's question in answer 64.

## Question numbering

Questions are numbered across all rounds. Questions 1–10 set the ways of working, 11–26 were stage 0 and 27–30 stage 1; their outcomes are in the [decision log](decisions.md). Questions 31–43 are stage 2's first round, 44–59 its second, 60–64 its third and 65–70 its fourth (answered 2026-12-23, with the first part of the policies round). Questions 71–79 are its fifth round, answered 2026-12-23, with the second part of the policies round. Questions 80–86 are its sixth round, answered 2026-12-23, with the first part of the voter groups round. Questions 87–89 are its seventh round, answered 2026-12-23: the capital formula, how the voter groups fit together and the three situations. Questions 90–97 are its eighth round, answered 2026-12-23: what each voter group cares about, where approval starts, what the three situations do, and the group shares. Questions 98–101 are its ninth round, answered 2026-12-23: the rule for starting approval, how far and how fast each tax's collected share falls, and the order of the remaining effect rows. Questions 102–116 are its tenth round, answered 2026-12-23: the economy's core. Questions 117–130 are its eleventh round: the eight spending levers. All were answered 2026-12-23. Questions 131–145 are its twelfth round: the approval rows, the vote curve, the interest rule and the three situations. Questions 146–148 are its second part: the redrafted rows, public employees and delays on approval rows. All were answered 2026-12-23. Question 149, on merging near-duplicate rows of the decision log, was answered the same day. Questions 150 to 154, the content roadmap's questions of direction, were answered 2026-12-24 (D-171 and D-172; 150 also D-168; `worknotes/content-roadmap/answers.md`). The next free number is 155. The engine chat numbers its own questions E1, E2 and so on, so that two chats never hand out the same number; E1 to E7 are answered (D-095, D-101 to D-103, D-108, D-110, D-111). E8 to E21 are stage 3's first round, answered 2026-12-23 (D-130 to D-143, `worknotes/stage-3/answers.md`). E22 is its second round, answered 2026-12-23 (D-152, `worknotes/stage-3/answers.md`). E23 to E26 are the build plan's questions, answered 2026-12-23 (D-153 to D-156, `worknotes/stage-3/plan.md`). E27, on the spending levers' base year, was answered the same day (D-158). E28 to E35 were asked in the stage 3 review guide and answered 2026-12-23 (D-159 to D-166, `worknotes/stage-3/answers.md`). E36 and E37, on the new descriptions and the shape of the credit, were answered the same day with their defaults (`worknotes/stage-3/answers.md`). E38 to E40, on inflation and the debt, were answered the same day with their defaults (D-169, D-167 and D-087, `worknotes/stage-3/answers.md`). E41, on short names for the voter groups, was answered 2026-12-24 with its default (D-170, `worknotes/stage-3/answers.md`). E42 to E44, on the classic screen, a picture of the failed test on GitHub and a code review of both designs, were answered 2026-12-24 with their defaults (`worknotes/stage-3/answers.md`; no new decision row, D-168 covers E42). E45 to E51, stage 5's first round, were answered 2026-12-24 with their defaults (D-173 to D-176, `worknotes/stage-5/answers.md`). E52 to E54 are the stage 5 plan's questions, asked 2026-12-24 and open (`worknotes/stage-5/plan.md`). The next free engine question is E55. Stage 2's answers live in the specs under [design/](design/README.md) and in the [decision log](decisions.md).
