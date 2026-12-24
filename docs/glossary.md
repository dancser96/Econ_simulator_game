# Glossary

**Status:** current: phase 1 as built. One meaning per term; a new or changed term is updated here in the same change.
**Related:** [docs index](README.md), [design specs](design/README.md), [decision log](decisions.md), [architecture](architecture.md), [commands](commands.md), [balance runs](balance-runs.md).

## Planning

| Term | Meaning |
|---|---|
| Phase | The longest planning window. It ends in a version worth playing. Phase 1 is closed (2026-12-24); phase 2 is next |
| Stage | A major step inside a phase, with its own plan and review. Named by number and a few words. Phase 1 had stage 0: design questions, stage 1: foundations, stage 2: sim core, stage 3: playable UI and stage 5: harness; stage 4: deployment was folded into stage 3 |
| Wave | One batch of content after phase 1 that gives the player one new kind of decision, such as wave A, "the budget presses again". Listed in the [content roadmap](content-roadmap.md) |
| Scope line | The limits on phase 1 content, in `../CLAUDE.md` |
| Backlog | Ideas for later phases, each with a line of scope, in the [roadmap](roadmap.md) |
| Open decision | A question the designer has not yet answered, with an `OD-nn` ID, in the [roadmap](roadmap.md) |
| Content round | A short question round in which one group of content is authored: variables, policies, voter groups, effects |

## The game

| Term | Meaning |
|---|---|
| Turn | One step of the game. Three months in phase 1 |
| Term | One period in government: four years, 16 turns, ending in an election |
| Turns per year | The data setting that fixes the turn length. Four in phase 1 |
| Scenario | One country's data: starting figures, policies, variables, voter groups, situations, effects. Phase 1 has one, Hungary |
| Base year | The year whose official statistics give the scenario's starting figures. 2025 for Hungary |
| Variable | A simulated number in real units with a range, such as a budget line or a social measure |
| Range | A variable's lowest and highest value; the value is cut off there. Listed in [scenario](design/scenario.md) → Ranges. Changing it changes every effect that leaves the variable: see the caution in [effects](design/effects.md) → Units and ranges |
| Designed index | A variable with no official series behind it, such as "health services, 0–100", used where no real series reacts within a term. Marked as designed in the data. Phase 1 has none |
| Capacity variable | In a service theme, the variable money moves quickly, such as doctors per 10,000 people |
| Outcome variable | In a service theme, the variable that follows its capacity variable with a delay and that voters judge, such as the share in good health |
| External driver | A variable set from outside the country, not by the player's policies. Its values come from the scenario file. Phase 1 has two, growth abroad and the usual pace |
| Growth abroad | The EU's real growth, the first external driver of phase 1. Stored as an index with 2025 = 100; the screen shows the yearly growth rate |
| Usual pace | The second external driver of phase 1: an index of ordinary growth, 2025 = 100, rising 1.5% a year on every path. Its rows balance what ordinary growth does, so that quiet years leave unemployment still. The rows are in [economy](design/economy.md) |
| Path (of a driver) | One sequence of a driver's yearly values over the term, with a chance in the data. Growth abroad has four paths; one is drawn when a game starts, and all share the first year. The balance harness calls it a growth path |
| Money variable | A variable that is an amount of money. Always a plain sum |
| Base level | A variable's value before any effect is added |
| Policy | A lever the player adjusts. Nearly every one has a cost or a revenue. Phase 1 has twelve, listed in [scenario](design/scenario.md) |
| Intensity | How far a policy is turned up, in fixed steps |
| Neutral level (of a policy) | The level at which a policy neither lifts nor lowers a voter group's starting approval. One number per policy in the data. The rule is in [voters](design/voters.md) |
| Step (of a policy) | One move of a policy's level: a fixed step size between its lowest and highest level, or the next of its named choices in order |
| Named choice | One of a policy's levels that has a name and a meaning of its own, in place of a number. In phase 1 only pensions has them |
| Tax base | The variable a tax policy's income scales with |
| Collected share | The part of a tax's headline rate that is actually collected. A variable, one per tax. It starts at the value that gives the 2025 revenue exactly (about 0.7 for VAT) and falls faster and faster as the rate rises. The figures are in [budget](design/budget.md) |
| Effect | One push from a source onto a target variable: one row of the effects file |
| Source, target | What pushes (a policy, variable or situation) and the variable being pushed |
| Twin row | A second effect row that repeats a push on gross pay for the wage bill, because pay is in the model twice: as net earnings per person and as the wage bill. Listed in [economy](design/economy.md) |
| Weight | How far an effect moves its target, in the target's units, when the source crosses its whole range |
| Curve | The shape of one effect: one name from a short list |
| Lag | How long nothing happens after the source changes, in months |
| Phase-in | How long the effect then takes to build up to full strength, in months. Column `phase_in` |
| Instant share | The share of an effect, from 0 to 1, that arrives in the turn the source moves; the rest follows the lag and phase-in. Column `instant_share`, empty means 0 |
| Response | Phase 2: the shape that turns the sum of a variable's incoming effects into its value. Phase 1 has `linear` only |
| Situation | A condition that switches on when a variable, or a figure worked out from variables, passes a threshold and off at a second one, so that it does not flicker. Phase 1 has three: the debt crisis, the doctor shortage and the export slump. Listed in [scenario](design/scenario.md) |
| Doctor shortage | The situation that is on when working doctors per 10,000 people fall below a threshold |
| Export slump | The situation that is on when growth abroad falls below zero. The player cannot prevent it |
| Voter group | One of eight groups with an approval of its own: five livelihood groups and three income groups. Every voter belongs to one of each. Listed in [voters](design/voters.md) |
| Livelihood group | A voter group defined by what the household lives on, such as pensioners or people out of work. Phase 1 has five |
| Income group | A voter group defined by income: the lower 60%, the next 30% or the top 10% of adults, by household income per person on Eurostat's equivalised scale |
| Combination (of voter groups) | One livelihood group together with one income group. There are fifteen, each with a share of adults |
| Support | The average approval of a voter's two groups. It decides how likely they are to vote for the player |
| Approval | How satisfied a voter group is with the government, from 0 to 100, where 50 is neutral. An ordinary variable, moved by effects |
| Steepness (of the vote curve) | How sharply the share who vote for the player changes around a support of 50. One number per scenario. See [voters](design/voters.md) |
| Vote share | The part of the vote the player gets in the election. More than half wins |
| Political capital | What limits how much the player can change per turn. The larger the share of its range a policy moves in one turn, the more it costs. The formula is in [turn](design/turn.md) |
| Tenth of the range | The unit in which a change is measured to price it: a tenth of the distance between a policy's lowest and highest level. Two points of VAT are one tenth |

## The budget

| Term | Meaning |
|---|---|
| Budget variables | The six variables of the budget: revenue, spending without interest, the interest bill, the balance, the debt and GDP |
| Constant prices | Money measured in base-year prices, so growth is real growth and inflation does not change an amount. The debt is the one exception (erosion of the debt) |
| Revenue, spending | The money coming in and going out, per year |
| Spending trend | The set yearly rate at which spending grows when the player changes nothing. 1.5% a year on top of inflation, on every line except interest. One number in the scenario data |
| Balance (budget) | Revenue minus spending minus the interest bill. Negative is a deficit, positive a surplus |
| Debt | What the state owes: past deficits added up, less what inflation wore away |
| Erosion of the debt | What rising prices take off the real value of the debt, because it is owed in the money of the day. See [budget](design/budget.md) |
| Interest bill | What the debt costs per year. A budget variable of its own, kept apart from spending |
| Debt crisis | The situation that starts when the debt, as a share of GDP, passes a visible threshold. Described in [budget](design/budget.md) |

## The screen

| Term | Meaning |
|---|---|
| Design trial | The game runs in three looks, `classic`, `control` and `board`. The last two are both kept for now, and the choice between them is put off (D-168). See [architecture](architecture.md) |
| Detail panel | The panel a click on a figure or a policy name opens. For a figure: its chart and what moved it. See [screen](design/screen.md) |
| Expected vote | The vote share if the election were held at the end of the latest turn |
| Key figure | One of the figures in view on the main screen without a click. See [screen](design/screen.md) |
| Planned change | A policy change collected in the turn's plan, which counts only at next turn. See [screen](design/screen.md) |
| Plan preview | What the screen says about the planned changes before next turn: price, money at today's figures and what they push on. Not a forecast |
| Points (pts) | The unit of a change in a percentage: from 4.2% to 4.5% is +0.3 pts |
| Reach | How far political capital lets a policy move this turn, beside the other planned changes |
| This quarter box | The short summary of what happened in the turn just played. See [screen](design/screen.md) |

## Building it

| Term | Meaning |
|---|---|
| Sim | The pure simulation logic in `sim/`. No UI, no clock, no unseeded randomness |
| Seed | The number that fixes the random generator, so the same data, seed and actions give the same run. In phase 1 it decides only which path of growth abroad is drawn |
| Headless runner | The command that runs the sim without the UI and writes its results to a file: `npm run sim`, in `runner/` |
| Toyland | The made-up scenario with obviously fake names that the engine is built and tested against, in `data/toyland/`. Its numbers mean nothing |
| Ordinary variable | A variable whose value is its starting figure plus what its incoming effects add. The only kind an effect row may target |
| Accounting variable | One of the five budget figures the engine works out each turn by the budget's own arithmetic: revenue, spending, the interest bill, the balance and the debt |
| Derived variable | A figure the engine works out from other variables by a named formula, such as the debt as a share of GDP. Not moved by effects |
| Signal | What one effect row passes on in a turn, from 0 to 1: its curve's output for the source, after the row's lag, phase-in and instant share |
| Contribution | What one effect row adds to its target in a turn, in the target's units: the weight times the change of the signal since the start of the game. Recorded every turn |
| Position, place (of a policy) | A position is one of the levels a policy can be set to; its place is the number of the position it stands at, counted in the list of positions |
| Recorded run | One Toyland game whose every figure is stored in `runner/recorded/`; a test fails when the engine no longer reproduces it |
| Balance (game) | Whether the game is fair and interesting: no dominant strategy, no variable that explodes or flatlines |
| Balance harness | The Python code in `balance/` that runs many simulated playthroughs through the headless runner. See [balance runs](balance-runs.md) |
| Balance run | One pass of the balance harness over a scenario, in the size quick or full; it writes a folder of tables that the report reads |
| Batch | Many games played in one start of the runner, one result row each: `npm run batch` |
| Plan | The policy changes of a whole term, one list per turn |
| Random plan | A plan drawn by chance by a fixed recipe |
| Named strategy | A hand-written plan that reads like a way of playing, such as "cut taxes". An input to the analysis, not a game rule |
| Climb | One search for a better plan: change the current plan in many ways, play them all, keep the best, repeat |
| Best plan found | The plan with the highest vote on a path among all the search played. A better one may exist |
| Restricted play (freezing a policy) | Searching again with one policy that may never be touched, to see what the policy is worth |
| Loss | How many points of vote lower the best plan found is when a policy is frozen |
| Spread | How far the climbs of one case differ from each other (their standard deviation). A loss no larger cannot be told from zero |
| Search's own miss | How far the climbs with every policy allowed fell short of the best plan any climb found |
| Stuck figure, flat figure | A variable at or past an end of its range; a variable that hardly moves from its start in any game played |
| Loop number | One figure worked out from the effect rows: below 1, a push around a loop dies out; at 1 or more it may run away |
| Fingerprint | A short code worked out from the contents of the scenario's files and the code of `sim/` and `runner/`, without their tests and without the harness's Python. If it differs from a run's, the game has changed since |
| Facts file | The JSON file in which the runner states a scenario's policies, variables and effect strengths, so that Python never reads the data files |
| Check | `npm run check`: type check, lint, format check and tests in one command |
| Hook | A script Claude Code runs by itself at a fixed moment, such as before each tool call |
| Handover | A checkpoint file in `worknotes/handovers/` from which a new chat can resume |
