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
| Scenario | One country's data: starting figures, policies, variables, voter blocs, situations, effects. Phase 1 has one, Hungary |
| Base year | The year whose official statistics give the scenario's starting figures |
| Variable | A simulated number with a range, such as a budget line or a social measure |
| Money variable | A variable that is an amount of money. Always a plain sum |
| Base level | A variable's value before any effect is added |
| Policy | A lever the player adjusts. Each has a cost or a revenue |
| Intensity | How far a policy is turned up |
| Tax base | The variable a tax policy's income scales with |
| Effect | One push from a source onto a target variable: one row of the effects file |
| Source, target | What pushes (a policy, variable or situation) and the variable being pushed |
| Weight | How strong an effect is at full strength |
| Curve | The shape of one effect: one name from a short list |
| Lag | How long nothing happens after the source changes, in months |
| Phase-in | How long the effect then takes to build up to full strength, in months. Column `phase_in` |
| Response | Phase 2: the shape that turns the sum of a variable's incoming effects into its value. Phase 1 has `linear` only |
| Situation | A condition that switches on when a variable passes a threshold and off at a lower one, such as the debt crisis |
| Voter bloc | One of five separate groups of voters, with a population share and an approval level |
| Approval | How satisfied a bloc is with the government |
| Vote share | The part of the vote the player gets in the election. More than half wins |
| Political capital | What limits how much the player can change per turn |

## The budget

| Term | Meaning |
|---|---|
| Revenue, spending | The money coming in and going out, per year |
| Balance (budget) | Revenue minus spending. Negative is a deficit, positive a surplus |
| Debt | What the state owes: past deficits added up |
| Interest bill | What the debt costs per year. Part of spending |
| Debt crisis | The situation that starts when debt passes a visible threshold |

## Building it

| Term | Meaning |
|---|---|
| Sim | The pure simulation logic in `sim/`. No UI, no clock, no unseeded randomness |
| Seed | The number that fixes the random generator, so the same data, seed and actions give the same run |
| Headless runner | The command that runs the sim without the UI and writes its results to a file |
| Balance (game) | Whether the game is fair and interesting: no dominant strategy, no variable that explodes or flatlines |
| Balance harness | The Python code in `balance/` that runs many simulated playthroughs through the headless runner |
| Check | `npm run check`: type check, lint, format check and tests in one command |
| Hook | A script Claude Code runs by itself at a fixed moment, such as before each tool call |
| Handover | A checkpoint file in `worknotes/handovers/` from which a new chat can resume |
