# Voters and the election

**Status:** directions decided, including the eight voter groups in two layers, how approval works, how the vote is added up, and no turnout. The shares, what each group cares about, its starting approval and the vote formula are open.
**Related:** [design index](README.md), [effects.md](effects.md), [scenario.md](scenario.md) (no real parties), [decision log](../decisions.md).

## Decided

**Two layers, eight voter groups**
- Every voter belongs to one livelihood group and one income third. There are five of the first and three of the second.
- Each of the eight groups has its own approval.
- The groups are social groups, not party bases.

**The five livelihood groups, by what the household lives on**
1. Pensioners.
2. Employees of private firms.
3. Public-service employees (teachers, nurses, doctors, police, officials).
4. Business owners and the self-employed.
5. People out of work.

**The three income thirds:** low, middle and high. Low pay is the low third, not a livelihood group.

**From approval to the vote**
1. The two layers give fifteen combinations, such as pensioners in the low third.
2. A voter's support is the average of the approval of their two groups.
3. Support translates smoothly into the share of the combination that votes for the player. There is no hard switch at 50%.
4. The election adds up the fifteen combinations by their shares of the votes cast.

**What approval reacts to**
- Each group's approval is an ordinary variable, moved by ordinary effect rows ([effects.md](effects.md)) from the variables and policies the group cares about.
- A row counts how far its source has moved since the start of the term. Voters therefore judge what has changed since the player took office, with delays.
- The eight approvals come on top of the 19 simulated variables listed in [scenario.md](scenario.md).
- A guide for the effects round, not a rule: levers that work through income (VAT, benefits, the minimum wage) land mostly on the income thirds, and the others on the livelihood groups.

**Turnout**
- Turnout is not modelled, for now.
- The weight of a combination is its share of the votes cast, one fixed number in the data. People who vote more, such as pensioners, therefore count for more than their head count.

**The election and the ending**
- The term ends in an election after 16 turns ([turn.md](turn.md)).
- The player wins with more than half the vote.
- Only the election ends the game. A debt crisis or unrest costs votes but never ends it early.

In the backlog: simulated individual voters, household types for redistribution, modelled turnout, voters who get used to an improvement, early endings and a score.

## Open

| Question | Decided in |
|---|---|
| The fifteen shares of the votes cast; statistics may give them only roughly | Being looked up, then round 8 |
| What each group cares about, and its starting approval | Round 8 and the effects round |
| The formula that turns support into a vote share | Engine plan |

## Evidence

- The reference game simulates individual voters, each in several groups. A voter backs the player above 50% happiness; the developer says this threshold makes results swing hard. (read)
- The developer lists "voters judge levels rather than changes" among the reasons the late game gets too easy. (read)
- Approval per group is simple to read and to balance, and an election result can be explained group by group. Individual voters are richer and probably what the redistribution layer needs later, at the price of more code and less clarity about why an election was lost. (own)

Sources
- Developer blog on voter happiness: https://positech.co.uk/cliffsblog/2020/10/21/modelling-voter-happiness-in-a-video-game-is-interesting-but-also-horrendous (read)
- Developer blog on balancing longer games: https://positech.co.uk/cliffsblog/2022/02/24/an-update-on-balancing-democracy-4-for-longer-games (read)
