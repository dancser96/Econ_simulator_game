# Roadmap

**Status:** phase 1. Stages 0, 1 and 2 are closed. Stage 3: playable UI (with publishing folded into it) and stage 5: harness are built and wait for the designer's review; the harness has had its first runs. The designs `control` and `board` are both kept for now. The order of the first content waves after phase 1 is decided ([content roadmap](content-roadmap.md)). No open decision has an ID.
**Related:** [docs index](README.md), [status](status.md), [content roadmap](content-roadmap.md), [design specs](design/README.md), [decision log](decisions.md), [balance runs](balance-runs.md), [commands](commands.md), `../CLAUDE.md` (working rules and the phase 1 scope line).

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
| 3 | Playable UI | The minimal UI of the scope line, and GitHub Actions publishing `main` to GitHub Pages | Built from the approved plan (`worknotes/stage-3/plan.md`): a full term plays in the browser, with the rules in [screen](design/screen.md). Reviewed by independent reviews and a play-through in a real browser, and handed over with `worknotes/stage-3/review-guide.md`; it waits for the designer's review. E28 to E41 are answered with their defaults and built. Added since: inflation wears the debt away (D-167) and raises the interest rate on it (D-169), short names for the figures and the voter groups (D-170), and a trial of designs beside the classic screen: `control` and `board` are both kept, and no choice is made now (D-168). Committed and pushed on 2026-12-24 (7054db4). The check workflow then ran on GitHub for the first time and failed on one browser test, so the publishing job was skipped. Since the second push (a785d99) the check passes there, and the publishing job fails until GitHub Pages is switched on ([architecture](architecture.md) → Tooling) |
| 4 | Deployment | Nothing of its own | Folded into stage 3 (E20, [screen](design/screen.md) → Publishing) |
| 5 | Balance harness | Python harness that calls the headless runner, with one example analysis | Built from the approved plan (`worknotes/stage-5/plan.md`, approved 2026-12-24): how it works is in [architecture](architecture.md#the-balance-harness), how to run and read it in [balance runs](balance-runs.md). Reviewed step by step, and the first runs on Hungary are done (Observations, below). It waits for the designer's review, with `worknotes/stage-5/review-guide.md`; nothing of it is committed |

**Stage 2 ran on two tracks (D-033).** The content rounds settled variables, policies, voter groups, situations and effects. The engine was built in a chat of its own, against a tiny made-up dataset with obviously fake names, Toyland. Hungary's data files were written as the content rounds closed, and the loader checks them (D-110).

**The effect rows** were written in three rounds, all answered.
1. Round 10: the economy's core, with the three taxes and the minimum wage. The rows are in [economy](design/economy.md).
2. Round 11: the eight spending levers, with their capacities and outcomes, in the same spec.
3. Round 12: the approval rows ([voters](design/voters.md)), the interest rule and the debt crisis ([budget](design/budget.md)), the export slump and the doctor shortage ([scenario](design/scenario.md)).

**Carried into the stage 3 plan.** The layout of the share of GDP next to every spending lever, every tax's revenue and the two totals (D-043; a smaller second figure, [screen](design/screen.md)). Claude's proposal of a "what moved this number" list in the UI, now decided (D-139, [screen](design/screen.md)); the engine already records what every effect row added each turn. Lint rules for React and tests that run in a browser (packages allowed, D-143). The save module: the game state is plain data that survives a round trip through JSON (D-100); what a save holds is decided in [screen](design/screen.md). The loader now also runs in a real browser: the page loads its scenario with it, and the browser tests cover that.

**Carried into stage 5: harness.** Nothing is left open. The check for loops of effects, the check for figures stuck at an end of their range and the many games in one process are built ([architecture](architecture.md#the-balance-harness) → The checks, and → The runner for the batch). The notes on the one-game command's output are in [architecture](architecture.md#the-runner); the harness reads the batch's results, which carry the seed and the path's name. The test table of the economy's core was repeated in the engine ([economy](design/economy.md) → What the core rows do together).

**Decided for stage 5: harness (D-173 to D-176, D-178).** The facts are owned by [architecture](architecture.md#the-balance-harness) → The balance harness, and → [The runner](architecture.md#the-runner) for the batch and facts commands. Not stated there:
1. Strategies that react to the game wait for events.
2. The first report is small, in one notebook, charts before tables; its parts are listed in [balance runs](balance-runs.md).

**Observations for stage 5 and the playtests,** from the first balance runs on Hungary (stage 5: harness, 2026-12-24, the game as it was that day, with the debt crisis adding 2 points to the interest rate). They are findings, not decisions. The runs: quick with seed 1, quick with seed 2, and full with seed 1. Unless a line says otherwise, its figure is from the full run and its conclusion held in all three. A "point" is a point of the vote. "Best plan found" is the best the search met; a better one may exist. A "loss" is what the search lost when it could not touch a policy; it leans upward and is not the policy's worth.

_The verdict: giving money away wins by a landslide, and the budget does not stop it._

- **The best plans found get 84 to 92% of the vote,** against 47 to 52% for doing nothing. The two quick runs found 82 to 90%.

| Path | Doing nothing | Best plan found | Random plans that win |
|---|---|---|---|
| Steady | 50.0% | 89.9% | 50% |
| Upswing | 51.5% | 92.0% | 60% |
| Slowdown | 48.4% | 88.2% | 36% |
| Downturn | 46.7% | 84.0% | 19% |

- **They win without knowing the path.** Each path's best plan found also wins on the other three paths, with at least 79.7% (quick: at least 76.5%). Random plans win 35 to 61% of the time on the first three paths and 17 to 20% on the downturn path over the three runs.
- **They are all the same idea.** VAT down in the last four turns, to 15 to 17%; income tax down to 10%; family benefits to the top; a 14th month of pension; the minimum wage to 58 to 60%; more public works. Of the 96 searches with every policy allowed, all lowered VAT and raised family benefits, the minimum wage and public works, and 95 lowered income tax.
- **Only VAT stands far out.** Without it the search lost 8.6 to 10.1 points (quick: 8.2 to 10.7). The search's own miss, how far the free search fell short of the best plan found, is 0.5 to 0.9 points (quick: 1.3 to 3.2).
- **Three more policies matter:** family benefits (lost 3.5 to 4.9 points), income tax (2.8 to 3.3) and the minimum wage (2.0 to 4.2; on the steady path within the spread of the searches). Their order changes between runs, and in the quick runs some of these losses are within the spread. Pensions (1.3 to 1.5) are borderline.
- **Six policies cannot be told from zero on any path:** corporate tax, business support, health, education, housing support and public order (0 to 0.6 points in the full run). The quick runs marked some of them as losses, but not the same ones. Public works (0.4 to 1.2) passes the spread on the downturn path only. This says that others can replace each one alone, not that it does nothing.

_The budget and the debt crisis_

- **The best plans found borrow until the election.** They end with a deficit of 13 to 14% of GDP and a debt of about 88% (doing nothing: 4 to 8%, and 75 to 84%). `balance_share` is past the end of its range (−10%) in turns 13 to 16.
- **They start the debt crisis in turn 16, too late to cost a vote.** Its effects arrive one turn after it starts (D-105, [architecture](architecture.md)). All four best plans found end turn 15 with a debt of 84.95 to 85.00% of GDP, just under the crisis level of 85%, and 95 of the 96 free searches start the crisis exactly in turn 16. In the quick runs the best plans found do the same; some searches, nearly all on the steady and upswing paths, never start it.
- **Doing nothing never starts the crisis,** on any path. Its thresholds stay for now (E40, [budget](design/budget.md) → The debt crisis).
- **A crisis that starts before turn 16 costs 6.6 to 11 points,** measured by playing the same plans on a copy without its approval rows. That does not stop the best plans found: with three to five turns of crisis on another path they still get 80 to 85%.
- **Slowdown path, VAT to 21% as the only change:** in turn 7 it ends at 42.6%, in turn 8 at 53.6%. The debt passes 85% in turn 15 in the first game and in turn 16 in the second.
- **With the crisis's interest step at 1 point in place of 2, almost nothing changes** (a copy, before the change was made; quick, seed 1). All 240 searches ended with the same plans and votes, and no random plan went from losing to winning or back. "Cut taxes" on the steady path gains 0.04 points. Where the crisis is on for several turns, the interest rate ends 0.3 to 1.0 points lower.

_Strategies and timing_ (every plan of these kinds was played, so there is no search noise)

- **Two named strategies win on every path:** gifts in the last four turns (53.9 to 58.8%) and help for the poor (54.1 to 59.0%).
- **Cutting taxes wins only on the upswing path** (61.1%); on the others it brings the crisis on and gets 46 to 49%.
- **Repairing the budget costs votes.** Raising income tax gets 40 to 45%, cutting services 43 to 48%, moving from VAT to other taxes 43 to 48%. Raising corporate tax, and repair followed by gifts, win only on the upswing path (50.0 and 50.7%).
- **The timing of a VAT cut is about inflation.** VAT to 21% on the steady path gets 55.1% in turn 12 and 59.6 to 59.9% in turns 13 to 16. A cut holds inflation down for four turns (1.1% in place of 4.4%), so one made in the last four turns still shows at the election. The other strong single moves, family benefits and income tax, lose a little by waiting.
- **A 14th month of pension in turn 16** lifts approval among pensioners by 12 points and the vote by 2.4. In turn 12 it gives 2.7, so this gift does not gain from being late.
- **A VAT cut paid for with corporate tax is not dominant.** VAT to 23% with corporate tax to 15% gains about 2 points on three paths, and on the downturn path it brings the crisis on and gets 38%.
- **Corporate tax above 20% brings in less.** Four years on, on the steady path, revenue is 239 billion forint a year higher at 15%, 344 at 20% and 295 at 30%.
- **Once the crisis is on, the yearly interest bill grows by about 540 to 700 billion forint a turn** over the first four turns ("cut taxes", three paths).

_Figures that explode or never move_

- **Only `balance_share` is stuck often:** in 25% of the turns of the best plans found, 1.5% of the hand-written games and 0.4% of the random ones (quick: 19 to 20%, 1.5% and 0.4 to 0.5%). `teachers_pay` and `approval_low_income` touch an end in under 2% of the turns of any kind of game, and not in every run.
- **No figure is flat, and no loop among the effect rows can run away** (loop strength 0.69). That number does not see loops through the budget or a situation.

_For the playtests_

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
- **A cost for major policies.** A separate political-capital cost for introducing or changing a major policy. From answer 82. On 2026-12-24 the designer added that the cost of a change should scale between policies and not only within one: a change of VAT is a far larger decision for the budget than most others, and pricing it so is how VAT's dominance is to be reined in.
- **Voters who get used to things.** Voters get used to an improvement, so that its lift on approval fades. From answer 85.
- **Losses weigh more than gains.** Approval falls further for a worsening than it rises for an equal improvement; a new mechanic, because an effect row is symmetrical. From answer 136.
- **Fiscal rules.** The constitutional debt rule and the EU's deficit procedure, with the deeper public-finance layer. From answer 145.
- **Modelled turnout.** A group's turnout moves with how strongly it feels. Any adjustment of the groups' shares for who votes comes with it. From answers 86 and 97.
- **A spiralling debt crisis.** A more extreme crisis that feeds itself through the interest rate, to be weighed in the repair of the budget's pressure. Not designed. The designer's idea of 2026-12-24, with question E55.
- **Markets punish a very large deficit.** Borrowing is what governments do, but it has to be a balancing act: markets would punish a country that runs a deficit of 13% of GDP in one year, as the best plans found do. To be weighed in the repair of the budget's pressure. Not designed. The designer's note of 2026-12-24 on the first balance runs.
- **Moving a policy back and forth costs.** Gifts before an election are accepted as part of politics. The brake would be that voters punish a policy moved in opposite directions within a short or medium time, and that markets do too for economic policies once the game has confidence indexes. Not designed. The designer's note of 2026-12-24.
- **Balance runs that stay affordable, and strategies that follow the findings.** As the game deepens, build some of the ways to make runs cheaper ([architecture](architecture.md#limits-of-the-harness)), and update or add named strategies from what the runs find, such as one that spends and borrows like the best plans found. The designer's wish of 2026-12-24; Claude read "scenarios" there as the named strategies, unconfirmed.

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

Questions are numbered across all rounds. Questions 1–10 set the ways of working, 11–26 were stage 0 and 27–30 stage 1; their outcomes are in the [decision log](decisions.md). Questions 31–43 are stage 2's first round, 44–59 its second, 60–64 its third and 65–70 its fourth (answered 2026-12-23, with the first part of the policies round). Questions 71–79 are its fifth round, answered 2026-12-23, with the second part of the policies round. Questions 80–86 are its sixth round, answered 2026-12-23, with the first part of the voter groups round. Questions 87–89 are its seventh round, answered 2026-12-23: the capital formula, how the voter groups fit together and the three situations. Questions 90–97 are its eighth round, answered 2026-12-23: what each voter group cares about, where approval starts, what the three situations do, and the group shares. Questions 98–101 are its ninth round, answered 2026-12-23: the rule for starting approval, how far and how fast each tax's collected share falls, and the order of the remaining effect rows. Questions 102–116 are its tenth round, answered 2026-12-23: the economy's core. Questions 117–130 are its eleventh round: the eight spending levers. All were answered 2026-12-23. Questions 131–145 are its twelfth round: the approval rows, the vote curve, the interest rule and the three situations. Questions 146–148 are its second part: the redrafted rows, public employees and delays on approval rows. All were answered 2026-12-23. Question 149, on merging near-duplicate rows of the decision log, was answered the same day. Questions 150 to 154, the content roadmap's questions of direction, were answered 2026-12-24 (D-171 and D-172; 150 also D-168; `worknotes/content-roadmap/answers.md`). Questions 155–160 are the round on the approval rows for the new income groups, asked 2026-12-24 and open (`worknotes/approval-rows/questions.md`). The next free number is 161. The engine chat numbers its own questions E1, E2 and so on, so that two chats never hand out the same number; E1 to E7 are answered (D-095, D-101 to D-103, D-108, D-110, D-111). E8 to E21 are stage 3's first round, answered 2026-12-23 (D-130 to D-143, `worknotes/stage-3/answers.md`). E22 is its second round, answered 2026-12-23 (D-152, `worknotes/stage-3/answers.md`). E23 to E26 are the build plan's questions, answered 2026-12-23 (D-153 to D-156, `worknotes/stage-3/plan.md`). E27, on the spending levers' base year, was answered the same day (D-158). E28 to E35 were asked in the stage 3 review guide and answered 2026-12-23 (D-159 to D-166, `worknotes/stage-3/answers.md`). E36 and E37, on the new descriptions and the shape of the credit, were answered the same day with their defaults (`worknotes/stage-3/answers.md`). E38 to E40, on inflation and the debt, were answered the same day with their defaults (D-169, D-167 and D-087, `worknotes/stage-3/answers.md`). E41, on short names for the voter groups, was answered 2026-12-24 with its default (D-170, `worknotes/stage-3/answers.md`). E42 to E44, on the classic screen, a picture of the failed test on GitHub and a code review of both designs, were answered 2026-12-24 with their defaults (`worknotes/stage-3/answers.md`; no new decision row, D-168 covers E42). E45 to E51, the first round of stage 5: harness, were answered 2026-12-24 with their defaults (D-173 to D-176, `worknotes/stage-5/answers.md`). E52 to E54 are the questions of the build plan for stage 5: harness, answered 2026-12-24 (D-178; the designer's order on the income groups came with them, D-177; `worknotes/stage-5/answers.md`). E55, on the step the debt crisis adds to the interest rate, was asked during the build and answered 2026-12-24 (no new decision row, D-088 updated; `worknotes/stage-5/answers.md`). The next free engine question is E56. Stage 2's answers live in the specs under [design/](design/README.md) and in the [decision log](decisions.md).
