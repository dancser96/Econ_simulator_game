# Turn and term

**Status:** directions decided in stage 0. The order of events inside a turn and every amount are open.
**Related:** [design index](README.md), [effects.md](effects.md) (delays use the calendar units below), [voters.md](voters.md) (the election that ends the term), [decision log](../decisions.md).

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
- A duration that is not a whole number of turns gets a warning on load. A multiple of six months fits both four and six turns a year.

**Political capital**

Political capital limits how much the player can change in one turn.
- A fixed amount arrives each turn.
- It can be saved, up to a cap.
- Each change costs capital by its size.
- The costs are in the data.

A richer version is in the backlog and not scoped yet.

## Open

| Question | Decided in |
|---|---|
| The order of events inside a turn (player changes, money, effects, situations, approval) | Stage 2 plan |
| How a duration that is not a whole number of turns is rounded, beyond the warning | Stage 2 plan |
| Policy intensity: a slider or fixed steps (OD-02) | Policies round |
| The amounts: capital per turn, the cap, the cost of a change | Policies round, then tuned with the balance harness |

## Evidence

- One turn is a quarter in the reference game, the genre standard. (read)
- A year per turn gives 4–5 turns, too few decisions to learn from; a month per turn gives 48, many with nothing worth changing. (own)
- Capital that grows with approval snowballs: popular governments can do more and become more popular. This was stated in the stage 0 question round; its source was not recorded. (unverified)

Sources
- Modding pages of the reference game: https://positech.co.uk/democracy4/modding.html (read)
