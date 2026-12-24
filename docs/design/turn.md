# Turn and term

**Status:** directions decided, including fixed steps for policy intensity and the formula for what a change costs in political capital. The amounts and prices of capital are starting values. The order of events inside a turn is decided.
**Related:** [design index](README.md), [effects.md](effects.md) (delays use the calendar units below), [voters.md](voters.md) (the election that ends the term), [decision log](../decisions.md), [architecture](../architecture.md) (how the engine does it).

## Decided

**Length**
- A turn is three months: four turns a year in phase 1.
- A term is four years, so 16 turns. It ends in an election.
- Six turns a year, with decisions that take several turns, is planned for a later phase (backlog in the [roadmap](../roadmap.md)).
- Turns per year is a data setting. Nothing in `sim/` assumes four.

**Calendar units in data files**
- Durations (`lag`, `phase_in`) are written in months.
- Costs and revenues are written per year.
- The sim converts both with the turns-per-year setting.
- A duration that is not a whole number of turns is rounded to the nearest turn, at least one if above zero, with a warning on load ([architecture](../architecture.md) → Months to turns). A multiple of six months fits both four and six turns a year.

**Order of a turn**
- Changes, outside drivers, effects (approval included), money, derived figures, situations, vote, new political capital ([architecture](../architecture.md) → The order of a turn).
- An effect row that reads a budget figure, a derived figure or a situation reads its value from the previous turn.

**Political capital**

Political capital limits how much the player can change in one turn.
- Four points arrive each turn. They can be saved up to a cap of 12, and the game starts with 4. These are starting values for the balance runs.
- Small changes are cheap and large ones expensive, and a large change can cost more than the player can hold.
- The price rises the further a policy moves in one turn. The distance is measured as a share of the policy's whole range, not as a count of steps. A policy with many small steps therefore pays no more than one with a few large steps for the same share.
- For now, a policy's price follows the money it moves: a policy that moves more money costs more.

*The formula*
1. Measure the move, x, in tenths of the policy's whole range. Two points of VAT are one tenth of its range (15–35%). The count restarts every turn and runs separately for each policy.
2. The cost is the policy's price × x(x+1)/2. One, two, three and four tenths cost the price 1, 3, 6 and 10 times. A move smaller than a tenth costs less than the price.
3. The unpopular direction (raising a tax, cutting spending) costs one and a half times as much; by the designer's rule it stays below double. The minimum wage costs the same both ways.
4. The result is rounded up to a whole point, and no change costs less than 1.

*The prices*

| Policy | Price for one tenth of the range |
|---|---|
| VAT | 2 |
| Personal income tax | 3 |
| Every other numeric policy | 1 |

- Pensions are priced per choice: 5 to add a month, 8 to take one away. The same ladder counts choices in place of tenths, so two months in one turn cost three times as much, 15 and 24, which is out of reach.
- The data holds two prices for each policy, one for raising and one for lowering. The starting values make the unpopular one one and a half times the other: VAT costs 3 to raise and 2 to lower, health 1 to raise and 1.5 to cut. The one and a half is therefore not a setting of its own.
- The unit (a tenth) and the prices live in the data, as starting values for the balance runs.

*Examples* (Claude's own arithmetic; ranges and steps are in [scenario.md](scenario.md)). "Out of reach" means more than the cap of 12.

| Change in one turn | Popular direction | Unpopular direction |
|---|---|---|
| VAT, 1 point | 1 | 2 |
| VAT, 2 points | 2 | 3 |
| VAT, 4 points | 6 | 9 |
| VAT, 6 points | 12 | 18, out of reach |
| Personal income tax, 3 points | 3 | 5 |
| Personal income tax, 6 points | 9 | 14, out of reach |
| Corporate tax, 5 points | 3; not possible from today's 9%, the lowest level is 5% | 5 |
| Health, 1 step (100) | 1 | 1 |
| Health, 3 steps (300) | 2 | 3 |
| Health, 6 steps (600) | 5 | 7 |
| Pensions, one month | 5 | 8 |
| Pensions, two months | 15, out of reach | 24, out of reach |

**Caution: repairing the budget may be too easy.** On one turn's income the player can raise VAT by two points and cut health by one step, about 720 billion forint a year together. That is about 3% of GDP a year if every point goes into repairing the budget, faster than real governments manage. If the balance runs show it is too easy, the prices go up. (own: Claude's arithmetic)

In the [backlog](../roadmap.md): a separate cost for introducing or changing a major policy, and a richer version that is not scoped yet.

**Policy intensity is set in fixed steps**
- Every policy moves in fixed steps.
- A numeric policy gives its lowest level, highest level and step size in the data. A fine step size gives slider-like control with no code change.
- A numeric level is stored as the starting figure plus or minus whole steps. The starting figure stays as published, and the screen rounds it.
- A policy with named choices lists them in order, from less to more. Phase 1 has one, pensions ([scenario.md](scenario.md)).
- One mechanism in the engine, whole-number political-capital costs, a finite set of moves for the balance runs, and controls that work on a phone.
- Named choices with no order, each with its own effects, are in the backlog ([roadmap](../roadmap.md)).

## Open

| Question | Decided in |
|---|---|
| Whether the starting values of political capital hold up: points per turn, cap, unit and the two prices of each policy | Still open: to be tuned with the balance harness and the designer's own games |

## Evidence

- In the reference game's data files, each policy has separate capital costs for raising and for lowering it. (seen) How the cost of one move depends on its size is in the program, not in the data; from memory it grows with the distance moved. (unverified)
- One turn is a quarter in the reference game, the genre standard. (read)
- A year per turn gives 4–5 turns, too few decisions to learn from; a month per turn gives 48, many with nothing worth changing. (own)
- Capital that grows with approval snowballs: popular governments can do more and become more popular. This was stated in the question round of stage 0: design questions; its source was not recorded. (unverified)

Sources
- Modding pages of the reference game: https://positech.co.uk/democracy4/modding.html (read)
