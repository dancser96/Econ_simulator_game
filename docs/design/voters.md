# Voters and the election

**Status:** directions decided in stage 0. The five blocs, what moves their approval and the vote formula are open.
**Related:** [design index](README.md), [effects.md](effects.md), [scenario.md](scenario.md) (no real parties), [decision log](../decisions.md).

## Decided

**Voter blocs**
- Voters are five separate blocs.
- Each bloc has a population share and an approval level.
- The blocs are social groups (by income, age, work), not party bases.
- Approval translates smoothly into the share of the bloc that votes for the player. There is no hard switch at 50%.

**The election and the ending**
- The term ends in an election after 16 turns ([turn.md](turn.md)).
- The player wins with more than half the vote.
- Only the election ends the game. A debt crisis or unrest costs votes but never ends it early.

In the backlog: simulated individual voters who each belong to several groups, household types for redistribution, early endings and a score.

## Open

| Question | Decided in |
|---|---|
| The five blocs and their population shares | Voter groups round |
| What moves a bloc's approval: which variables and policies, and whether blocs react to levels or to changes | Voter groups round and effects round |
| The formula that turns approval into a vote share | Stage 2 plan, confirmed in the voter groups round |
| Whether turnout is modelled | Voter groups round |

## Evidence

- The reference game simulates individual voters, each in several groups. A voter backs the player above 50% happiness; the developer says this threshold makes results swing hard. (read)
- The developer lists "voters judge levels rather than changes" among the reasons the late game gets too easy. (read)
- Five separate blocs are simple to read and to balance, and an election result can be explained bloc by bloc. Individual voters are richer and probably what the redistribution layer needs later, at the price of more code and less clarity about why an election was lost. (own)

Sources
- Developer blog on voter happiness: https://positech.co.uk/cliffsblog/2020/10/21/modelling-voter-happiness-in-a-video-game-is-interesting-but-also-horrendous (read)
- Developer blog on balancing longer games: https://positech.co.uk/cliffsblog/2022/02/24/an-update-on-balancing-democracy-4-for-longer-games (read)
