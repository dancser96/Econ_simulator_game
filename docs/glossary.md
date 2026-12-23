# Glossary

**Status:** current for phase 1 design. One meaning per term; a new or changed term is updated here in the same change.
**Related:** [docs index](README.md), [design specs](design/README.md), [decision log](decisions.md).

## Planning

| Term | Meaning |
|---|---|
| Phase | The longest planning window. It ends in a version worth playing. The current one is phase 1 |
| Stage | A major step inside a phase, with its own plan and review. Phase 1 has stages 0–5 |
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
| External driver | A variable set from outside the country, not by the player's policies. Its values come from the scenario file. Phase 1 has one, growth abroad |
| Growth abroad | The EU's real growth, the phase 1 external driver. Stored as an index with 2025 = 100; the screen shows the yearly growth rate |
| Path (of a driver) | One sequence of a driver's yearly values over the term, with a chance in the data. Growth abroad has four paths; one is drawn when a game starts, and all share the first year |
| Money variable | A variable that is an amount of money. Always a plain sum |
| Base level | A variable's value before any effect is added |
| Policy | A lever the player adjusts. Nearly every one has a cost or a revenue. Phase 1 has twelve, listed in [scenario](design/scenario.md) |
| Intensity | How far a policy is turned up, in fixed steps |
| Step (of a policy) | One move of a policy's level: a fixed step size between its lowest and highest level, or the next of its named choices in order |
| Named choice | One of a policy's levels that has a name and a meaning of its own, in place of a number. In phase 1 only pensions has them |
| Tax base | The variable a tax policy's income scales with |
| Collected share | The part of a tax's headline rate that is actually collected. A variable, one per tax. It starts at the value that gives the 2025 revenue exactly (about 0.7 for VAT) and falls faster and faster as the rate rises |
| Effect | One push from a source onto a target variable: one row of the effects file |
| Source, target | What pushes (a policy, variable or situation) and the variable being pushed |
| Weight | How far an effect moves its target, in the target's units, when the source crosses its whole range |
| Curve | The shape of one effect: one name from a short list |
| Lag | How long nothing happens after the source changes, in months |
| Phase-in | How long the effect then takes to build up to full strength, in months. Column `phase_in` |
| Instant share | The share of an effect, from 0 to 1, that arrives in the turn the source moves; the rest follows the lag and phase-in. Column `instant_share`, empty means 0 |
| Response | Phase 2: the shape that turns the sum of a variable's incoming effects into its value. Phase 1 has `linear` only |
| Situation | A condition that switches on when a variable passes a threshold and off at a second one, so that it does not flicker. Phase 1 has three: the debt crisis, the doctor shortage and the export slump. Listed in [scenario](design/scenario.md) |
| Doctor shortage | The situation that is on when working doctors per 10,000 people fall below a threshold |
| Export slump | The situation that is on when growth abroad falls below zero. The player cannot prevent it |
| Voter group | One of eight groups with an approval of its own: five livelihood groups and three income thirds. Every voter belongs to one of each. Listed in [voters](design/voters.md) |
| Livelihood group | A voter group defined by what the household lives on, such as pensioners or people out of work. Phase 1 has five |
| Income third | A voter group defined by income: the low, middle or high third |
| Combination (of voter groups) | One livelihood group together with one income third. There are fifteen, each with a share of the votes cast |
| Support | The average approval of a voter's two groups. It decides how likely they are to vote for the player |
| Approval | How satisfied a voter group is with the government. An ordinary variable, moved by effects |
| Vote share | The part of the vote the player gets in the election. More than half wins |
| Political capital | What limits how much the player can change per turn. The larger the share of its range a policy moves in one turn, the more it costs. The formula is in [turn](design/turn.md) |
| Tenth of the range | The unit in which a change is measured to price it: a tenth of the distance between a policy's lowest and highest level. Two points of VAT are one tenth |

## The budget

| Term | Meaning |
|---|---|
| Budget variables | The six variables of the budget: revenue, spending without interest, the interest bill, the balance, the debt and GDP |
| Constant prices | Money measured in base-year prices, so growth is real growth and there is no inflation |
| Revenue, spending | The money coming in and going out, per year |
| Spending trend | The set yearly rate at which spending grows when the player changes nothing. 1.5% a year on top of inflation, on every line except interest. One number in the scenario data |
| Balance (budget) | Revenue minus spending. Negative is a deficit, positive a surplus |
| Debt | What the state owes: past deficits added up |
| Interest bill | What the debt costs per year. Part of spending |
| Debt crisis | The situation that starts when debt passes a visible threshold |

## Building it

| Term | Meaning |
|---|---|
| Sim | The pure simulation logic in `sim/`. No UI, no clock, no unseeded randomness |
| Seed | The number that fixes the random generator, so the same data, seed and actions give the same run. In phase 1 it decides only which path of growth abroad is drawn |
| Headless runner | The command that runs the sim without the UI and writes its results to a file |
| Balance (game) | Whether the game is fair and interesting: no dominant strategy, no variable that explodes or flatlines |
| Balance harness | The Python code in `balance/` that runs many simulated playthroughs through the headless runner |
| Check | `npm run check`: type check, lint, format check and tests in one command |
| Hook | A script Claude Code runs by itself at a fixed moment, such as before each tool call |
| Handover | A checkpoint file in `worknotes/handovers/` from which a new chat can resume |
