# Game design

**Status:** phase 1 design directions are decided (stage 0, closed 2026-12-19). The variable list, starting figures, ranges and the list of twelve policies are chosen ([scenario.md](scenario.md)), with the levels of every lever, and so are the paths of growth abroad ([effects.md](effects.md)), the eight voter groups ([voters.md](voters.md)), the three situations ([scenario.md](scenario.md)) and the political-capital formula ([turn.md](turn.md)). No content is authored in data yet: no variable file, policy, voter group, situation or effect.
**Related:** [docs index](../README.md), [decision log](../decisions.md), [roadmap](../roadmap.md) (open decisions and backlog), [glossary](../glossary.md).

This folder owns what the game does. Each spec has three parts: what is decided, what is still open and where it gets decided, and the evidence with its sources.

## Specs

| Spec | Owns |
|---|---|
| [turn.md](turn.md) | Turn and term length, calendar units, political capital and the cost of a change, policy steps |
| [effects.md](effects.md) | How policies and variables push other variables: the effects file, curves, lag, phase-in and instant share, how effects add up, the paths of growth abroad |
| [budget.md](budget.md) | The budget as a per-turn constraint, tax revenue and the collected share, the spending trend, debt and interest, the debt crisis, the starting position |
| [voters.md](voters.md) | The eight voter groups in two layers, approval, the election and the ending |
| [scenario.md](scenario.md) | Hungary as one scenario's data, the sourcing rule, the variable list and ranges, the policy list, the situation list, no real politics |

## Phase 1 in one paragraph

The player runs Hungary's government for one four-year term of 16 quarterly turns. Each turn they adjust twelve policies, limited by political capital. Nearly every policy costs or earns money, and the budget balance, the debt and the interest bill are always on screen. Policies and variables push other variables through a network of effects with delays. Eight voter groups in two layers (livelihood and income) react, and the term ends in an election that the player wins with more than half the vote. The limits on content are the scope line in [`../../CLAUDE.md`](../../CLAUDE.md).

## Design principles

These come from the stage 0 research and guide every later round.

1. **An interesting decision has a trade-off, depends on the situation and gets visible feedback.** (Sid Meier)
2. **The player must be able to see why a number changed.** When rules drive the game, hidden causes read as randomness. (Soren Johnson)
3. **Simulation the player cannot perceive is pure cost.** Use the smallest model that supports the intended stories. (Tynan Sylvester)
4. **Feedback on a budget choice should arrive within the turn.** Budget games fail when consequences hide behind many moves. (the "Building better budget games" article; their reasoning, not a test)

## What goes wrong in the genre

Marks used in every spec: **read** = the page was opened. **snippet** = search-result text only. **seen** = seen in the local reference files. **own** = Claude's reasoning.

- Too forgiving: a PC Gamer review of Democracy 3 won on high difficulty with over 90% of the vote. (read)
- The developer's own list for Democracy 4: the late game is too easy, problems stay solved, voters judge levels rather than changes. (read)
- Debt does not bite. There is no default; players report quadrupling the debt with no effect, and that a surplus brings nothing. (snippet)
- Abstract budget points do not work: critics and players of Suzerain say nobody can tell what one point is worth. (snippet)
- For scale: the reference game has about 270 policies, 76 variables, 21 voter groups and 79 situations. Phase 1 is about a twentieth of that. (seen)

## Sources

Design guidance
- Sid Meier, GDC 2012: https://gamedeveloper.com/design/gdc-2012-sid-meier-on-how-to-see-games-as-sets-of-interesting-decisions (read)
- Soren Johnson, GDC 2014: https://docs.google.com/presentation/d/1Uvt--rtLY2lcPGh3NUpOfJNVevr3G4G26p_HRsEM4h4/htmlpresent (read)
- Tynan Sylvester, "The Simulation Dream": https://gamedeveloper.com/design/the-simulation-dream (read)
- "Building better budget games": https://www.gamedeveloper.com/game-platforms/sgs-feature-building-better-budget-games- (read)

The genre
- PC Gamer review of Democracy 3: https://www.pcgamer.com/democracy-3-review/ (read)
- Developer blog on balancing longer games: https://positech.co.uk/cliffsblog/2022/02/24/an-update-on-balancing-democracy-4-for-longer-games (read)
- Player reports on debt: https://forums.positech.co.uk/t/debt-crisis-balancing-is-completly-broken/16248 and https://forums.positech.co.uk/t/surplus-cash-question/15970 (snippet)
- Suzerain budget criticism: https://steamcommunity.com/app/1207650/discussions/0/4358995119363747661 (snippet)

The reference game is studied for structure only; nothing is copied from it. The rule is in `../../CLAUDE.md` → Reference material. The structure study behind the "seen" marks was made on 2026-12-18 on an earlier copy of the game files and was not re-run on the purchased copy, which holds the same data files.
