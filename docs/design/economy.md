# The economy: the effect rows

**Status:** the rows of the economy's core and of the eight spending levers are decided, as starting values for the balance runs. They are in `data/hungary/effects.csv`. The rows of the interest rate, approval and the situations are in [budget.md](budget.md), [voters.md](voters.md) and [scenario.md](scenario.md).
**Related:** [design index](README.md), [effects.md](effects.md) (how an effect row works, the paths of growth abroad), [scenario.md](scenario.md) (the variables, their ranges, the policies), [budget.md](budget.md) (the rows of the collected shares, the spending trend), [voters.md](voters.md), [decision log](../decisions.md), [architecture](../architecture.md) (how the engine does it).

This spec owns the ordinary effect rows of the Hungary scenario: what moves GDP, pay, spending, jobs, prices, services and living standards, and by how much. The four rows from each tax rate to its collected share are in [budget.md](budget.md).

## Decided

**How to read a row**
- **Weight:** how far the target moves, in its own units, when the source crosses its whole range ([effects.md](effects.md) → Units and ranges).
- **In plain words:** the same size near today's values. These amounts are Claude's arithmetic from the weights and the 2025 figures.
- **Curve:** linear, unless the weight column names another.
- **Lag / phase-in:** in months. Nothing happens during the lag; then the effect builds up over the phase-in.
- **Units:** budget and economy figures are in billion forint (bn) a year, amounts per person in thousand forint a month. One percent of GDP is about 870 bn.
- **How solid:** *solid* = Hungarian data or plain arithmetic; *elsewhere* = other countries or models; *guess* = a design guess with some support; *own* = Claude's calculation.
- **Twin rows:** pay is in the model twice, as net earnings per person and as the wage bill (the income tax base). A row that moves gross pay therefore needs a twin with the same percentage. The income tax has none, because it does not change gross pay.

**The core: rows 1 to 23**

| # | Row | Weight | Lag / phase-in | In plain words | How solid |
|---|---|---|---|---|---|
| 1 | Growth abroad → GDP | +41,900 bn, instant share 0.3 | 0 / 6 | 1% more growth abroad lifts GDP by 0.6% directly and 0.86% with the loops; three tenths of it at once | The designer's size, below the 1.1 measured |
| 2 | Consumption → GDP | +23,700 bn | 0 / 0 | Each forint households spend adds 0.68 forint to GDP; the rest is imports | Solid |
| 3 | Corporate tax → GDP | −3,300 bn | 12 / 24 | One more point costs 0.15% of GDP | The designer's size; sources conflict |
| 4 | GDP → net earnings | +156 thousand forint | 6 / 12 | 1% more GDP lifts pay by 0.4% | The designer's size; total solid, split a guess |
| 5 | Unemployment → net earnings | −65 thousand forint, diminishing | 6 / 12 | One more point lowers pay by 1.6% (7.8 thousand forint) today, less when unemployment is already high | Elsewhere |
| 6 | Income tax → net earnings | −175.5 thousand forint | 0 / 0 | One more point takes 5.85 thousand forint (1.2%), at once | Solid |
| 7 | Minimum wage → net earnings | +28 thousand forint | 0 / 6 | One more point lifts average pay by 0.23% (1.12 thousand forint) | Solid today, guess further up |
| 8 | GDP → wage bill | +11,350 bn | 6 / 12 | Twin of row 4: 0.4% | As row 4 |
| 9 | Unemployment → wage bill, jobs | −4,450 bn | 0 / 0 | One more point means 1.05% fewer people in work: 370 bn, at once | Solid |
| 10 | Unemployment → wage bill, pay | −4,730 bn, diminishing | 6 / 12 | Twin of row 5: 1.6% (565 bn) today | As row 5 |
| 11 | Minimum wage → wage bill | +2,050 bn | 0 / 6 | Twin of row 7: 0.23% (82 bn) | As row 7 |
| 12 | GDP → consumption | +17,400 bn | 6 / 6 | 1% more GDP lifts consumption by 0.5% (218 bn), on top of what runs through pay | Total solid, split a guess |
| 13 | Net earnings → consumption | +19,200 bn | 0 / 12 | 89 fillér of each extra forint of take-home pay is spent; 1% more pay lifts consumption by 0.5% | Solid range (0.4–0.6), size chosen |
| 14 | VAT → consumption | −2,600 bn | 0 / 12 | One more point lowers consumption by 0.3% (130 bn), because prices rise | Elsewhere |
| 15 | GDP → profits | +20,000 bn | 0 / 6 | 1% more GDP lifts profits by 1.5% (250 bn) | Direction solid, size 1.4–2.2 |
| 16 | Minimum wage → profits | −550 bn | 0 / 6 | One more point costs owners 22 bn (0.13%) | Sources conflict |
| 17 | GDP → unemployment | −20 points | 0 / 12 | 1% more GDP lowers unemployment by 0.25 points | Solid |
| 18 | Minimum wage → unemployment | +1.5 points, accelerating | 6 / 12 | One more point adds 0.04 points today and more further up; 43% to 60% adds 1.35 points | Small for sure; the curve is a guess |
| 19 | VAT → inflation | +11 points | 0 / 0 | One more point adds 0.55 points, at once | Solid for rises |
| 20 | VAT → inflation, back down | −11 points | 12 / 0 | Takes row 19 away again after a year | Solid |
| 21 | Minimum wage → inflation | +3 points | 0 / 12 | One more point adds up to 0.12 points, building over a year | Guess |
| 22 | Minimum wage → inflation, back down | −3 points | 12 / 12 | Takes row 21 away again over the next year | Guess |
| 23 | Minimum wage → consumption | −760 bn | 0 / 12 | One more point lowers consumption by 0.07% (30 bn), because prices rise | Guess |

- **Row 1 is set so that the total stays below 1.** The designer wants the economy less reliant on growth abroad than the measured figure makes it.
- **Row 6 takes a fixed amount per point.** It is exact at today's pay and drifts when pay moves; over one term the error stays under 1% of pay. Net earnings worked out from gross pay every turn is in the [backlog](../roadmap.md).
- **Row 23:** consumers pay most of a higher minimum wage through prices. With it, a higher minimum wage is about neutral for GDP.
- **Consumption follows a swing in GDP by 0.9 in total,** through rows 4, 5, 12 and 13 together; the measured figure is 0.8.

**The two outside drivers**

| Driver | Range (2025 = 100) | How it moves | Drawn |
|---|---|---|---|
| Growth abroad | 70–150 | The four paths in [effects.md](effects.md) | Yes, one path a game |
| The usual pace | 70–150 | +1.5% a year, the same on every path | No |

Both need a range because an effect row reads its source over one. Theirs has the shape of the money ranges ([scenario.md](scenario.md) → Ranges).

The usual pace stands for ordinary growth. Voters judge what has changed since the player took office, so without it a player who does nothing would get credit for falling unemployment. Its rows cancel what ordinary growth does, so the rows from GDP bite only when the economy grows faster or slower than usual.

| # | Row | Weight | Lag / phase-in | In plain words, per 1% of the pace | Balances |
|---|---|---|---|---|---|
| 24 | Usual pace → unemployment | +20 points | 0 / 12 | +0.25 points | Row 17: unemployment holds still in quiet years |
| 25 | Usual pace → net earnings | +233.7 thousand forint | 6 / 12 | +0.6% | Row 4: with its 0.4%, pay keeps up with the economy |
| 26 | Usual pace → wage bill | +17,000 bn | 6 / 12 | +0.6% | Row 8, as row 25 |
| 27 | Usual pace → profits | −6,660 bn | 0 / 6 | −0.5% | Row 15: with its 1.5%, profits grow as fast as the economy |
| 28 | Usual pace → GDP | +13,000 bn | 0 / 0 | About +0.2% of GDP (162.5 bn per index point) | The home-grown part of growth |

- Rows 24 to 27 have the delays of the row they balance. All five are Claude's arithmetic.
- **Quiet years give 1.5% growth a year,** the same as the spending trend ([budget.md](budget.md)). About three quarters of it still comes from abroad.
- The player need not see the usual pace.

**The spending levers: rows S1 to S31**

There is no row S29.

*Health, education and public order*

| # | Row | Weight | Lag / phase-in | In plain words | How solid |
|---|---|---|---|---|---|
| S1 | Health → doctors per 10,000 | +11 | 6 / 24 | 100 bn more means 0.46 more doctors per 10,000 people, about 440 doctors | Direction solid; size a guess (8–14) |
| S2 | Doctors → good health | +9 points | 6 / 12 | One more doctor per 10,000 lifts the share in good health by 0.3 points | Guess |
| S3 | Doctors → life expectancy | +2.6 years | 12 / 24 | One more doctor per 10,000 adds 0.09 years, about a month | Elsewhere |
| S4 | Education → teachers' relative pay | +48 points | 0 / 12 | 100 bn more lifts teachers' pay by 2 points against other graduates | Cost per point solid; that 40% of new money goes to pay is a guess |
| S5 | Teachers' relative pay → PISA | +15 points | 12 / 24 | Three points of relative pay are worth one PISA point | Elsewhere; sources conflict (0–25) |
| S6 | Public order → police per 100,000 | +120 | 6 / 18 | 100 bn more means 13 more officers per 100,000 people, about 1,300 officers | Set above history, which gives about 80 |
| S7 | Police → registered crimes | −360 | 0 / 12 | Ten more officers per 100,000 mean 18 fewer crimes per 100,000 (0.8%) | Elsewhere |
| S8 | Unemployment → registered crimes | +550 | 0 / 12 | One more point adds 46 crimes per 100,000 (2%), with no lag | Elsewhere |
| S17 | Health → GDP | +1,300 bn | 0 / 12 | Each forint adds 0.55 forint to GDP directly, 0.8 with the loops | Models for Hungary; wide (0.1–0.9) |
| S18 | Education → GDP | +1,070 bn | 0 / 12 | Each forint adds 0.45 forint to GDP directly, 0.64 with the loops | The designer's size, below S17 |
| S19 | Public order → GDP | +500 bn | 0 / 12 | As S17 | As S17 |

- **Education adds less GDP per forint than the other services (S18),** by the designer's rule: it works in the very long term, and what it does to growth through skills is in no row ([backlog](../roadmap.md), growth effects). What S18 carries is only the money being spent.
- Teachers' relative pay reaches the top of its range (99) at +1,000 bn of education; the last two steps of the lever buy no more pay.
- What a health cut does to the doctor shortage is in [scenario.md](scenario.md) → The situation list.
- The PISA score moves every turn, although the real survey runs every three or four years.

*Pensions and family benefits*

| # | Row | Weight | Lag / phase-in | In plain words | How solid |
|---|---|---|---|---|---|
| S9 | Pensions → poverty or exclusion | −1.5 points, diminishing | 0 / 12 | Losing the 13th month adds 1.1 points, a 14th takes 0.4 off | Own, from Hungarian data; sources conflict |
| S10 | Pensions → Gini | −0.35 | 0 / 12 | One month lowers the Gini by 0.17 | Own |
| S11 | Pensions → consumption | +855 bn | 0 / 6 | 90 fillér of each forint is spent | The designer's share; no Hungarian figure found |
| S12 | Family benefits → poverty or exclusion | −4 points | 0 / 12 | 100 bn lowers it by 0.22 points | Hungarian model, scaled down |
| S13 | Family benefits → Gini | −1.2 | 0 / 12 | 100 bn lowers the Gini by 0.07 | Own, from Hungarian data |
| S14 | Family benefits → consumption | +800 bn | 0 / 6 | 55% of the lever is cash, and 80 fillér of each forint of that is spent: 44 bn per 100 | The 80 is a guess |
| S20 | Family benefits → GDP | +450 bn | 0 / 12 | The 45% of the lever that is services, at the rate of S17: 25 bn per 100 | As S17 |

*Housing support, business support and public works*

| # | Row | Weight | Lag / phase-in | In plain words | How solid |
|---|---|---|---|---|---|
| S15 | Housing support → housing costs too high | −2 points | 6 / 12 | 100 bn lowers the rate by 0.5 points | Guess |
| S16 | Net earnings → housing costs too high | −6 points | 0 / 12 | 1% more take-home pay lowers the rate by 0.07 points | Guess |
| S21 | Business support → GDP | +400 bn | 6 / 12 | Each forint adds 0.5 forint directly, 0.7 with the loops | Hungarian firm data, scaled by hand |
| S22 | Business support → profits | +320 bn | 0 / 6 | 40 fillér of each forint stays with companies as profit | The share is a guess |
| S23 | Public works → unemployment | −1.8 points | 0 / 6 | 100 bn employs 48,600 people and lowers the rate by 0.6 points | People per bn solid; that 60% of them would otherwise be unemployed is assumed |
| S27 | Public works → net earnings | −14 thousand forint | 6 / 12 | Cancels the pay rise that row 5 would bring: 100 bn takes 4.7 thousand forint (1%) off | Direction Hungarian; size set to cancel |
| S27b | Public works → wage bill, pay | −1,020 bn | 6 / 12 | Twin of S27 | As S27 |
| S30 | Public works → consumption | +150 bn | 0 / 6 | 100 bn puts 50 bn more into household spending | Guess |
| S31 | Public works → wage bill, jobs | −430 bn | 0 / 6 | Row 9 counts a public worker at an average wage; 100 bn takes 142 bn off again | Own arithmetic |

- **Why public works need counter-rows.** Lower unemployment lifts everyone's pay (row 5). Without S27 and S27b, 100 bn of public works would add about 240 bn to GDP, three times any other lever, while the Hungarian evidence has private low-skilled pay lower where there are more public workers.

*Poverty and inequality from the rest of the economy*

| # | Row | Weight | Lag / phase-in | In plain words | How solid |
|---|---|---|---|---|---|
| S24 | Unemployment → poverty or exclusion | +5 points | 0 / 12 | One more point adds 0.4 points | Own, from Hungarian data |
| S25 | Net earnings → poverty or exclusion | −5 points | 0 / 12 | 1% more take-home pay lowers it by 0.06 points | Own, rough |
| S26 | Income tax → Gini | −1.5 | 0 / 12 | One more point lowers the Gini by 0.05 | Own arithmetic |
| S28 | Minimum wage → poverty or exclusion | −1.0 point, accelerating | 0 / 12 | Little at first; 43% to 60% lowers it by 0.9 points | Hungarian model |

- S25 works through hardship, not the poverty line: when everyone's pay rises the line rises too, but fewer people go without basics. It also carries the income tax's effect on poverty.

**What 100 bn more a year gives,** once it has built up (Claude's arithmetic: for GDP, the direct size times the loops' 1.43):

| Lever | Its own figures | GDP in the fourth year |
|---|---|---|
| Pensions (one month is 475 bn) | −0.16 points of poverty | +88 bn |
| Family benefits | −0.22 points of poverty; −0.07 Gini | +79 bn |
| Public order | +13 officers per 100,000; then −24 crimes per 100,000 (1%) | +79 bn |
| Health | +0.46 doctors per 10,000; then +0.14 points in good health and 15 days of life | +77 bn |
| Business support | +40 bn of profits directly | +70 bn |
| Education | +2 points of relative pay; then +0.7 PISA points | +64 bn |
| Public works | −0.6 points of unemployment; then −0.25 points of poverty | +47 bn |
| Housing support | −0.5 points of housing costs too high | No row |

- The pension figure for poverty is the average of losing and gaining a month; S9 is curved.
- Spending does not pay for itself: roughly a third of the GDP gained comes back as revenue.

**What the core rows do together**

**The engine does what these rows were expected to do.** Its figures are within 0.1 of the script's in every line but the downturn path, where the export slump comes on top. Neither set is a test.

Change from 2025 to the end of the fourth year. A policy move is made in the first turn and held, with both drivers flat, so its line shows the move alone.

*Expected: Claude's script.* It used the engine's formulas, not the engine. Rows 1 to 28 are in it; the spending rows, evasion, the situations and approval are not.

| Path or move | GDP | Net earnings | Consumption | Profits | Unemployment |
|---|---|---|---|---|---|
| Steady path | +6.1% | +4.6% | +4.5% | +5.9% | 0.0 pt |
| Upswing path | +8.4% | +5.6% | +5.7% | +9.1% | −0.5 pt |
| Slowdown path | +3.9% | +3.4% | +3.1% | +2.7% | +0.5 pt |
| Downturn path | +3.1% | +2.3% | +1.9% | +1.3% | +0.8 pt |
| VAT 27% → 30% | −0.4% | −0.3% | −1.3% | −0.6% | +0.1 pt |
| VAT → 35% | −1.1% | −0.9% | −3.4% | −1.7% | +0.3 pt |
| VAT → 20% | +1.0% | +0.8% | +3.0% | +1.5% | −0.3 pt |
| Income tax 15% → 20% | −1.4% | −7.1% | −4.3% | −2.2% | +0.4 pt |
| Income tax → 40% | −7.2% | −35.3% | −21.2% | −10.7% | +1.8 pt |
| Income tax → 10% | +1.4% | +7.1% | +4.3% | +2.2% | −0.4 pt |
| Corporate tax 9% → 15% | −1.2% | −0.8% | −0.9% | −1.8% | +0.3 pt |
| Corporate tax → 30% | −4.2% | −2.6% | −3.0% | −6.2% | +1.0 pt |
| Minimum wage 43% → 50% | 0.0% | +1.0% | +0.1% | −0.9% | +0.4 pt |
| Minimum wage → 60% | −0.1% | +1.9% | −0.2% | −2.3% | +1.4 pt |

*Measured: the engine, 2026-12-24.* Every row of the data is in it. Moves were played on a copy of Hungary with both drivers flat and political capital to spare, each against no move on the same copy; the paths on Hungary itself, doing nothing. Hungary's income groups were then the lower 60%, the next 30% and the top 10% of adults.

| Path or move | GDP | Net earnings | Consumption | Profits | Unemployment |
|---|---|---|---|---|---|
| Steady path | +6.1% | +4.6% | +4.5% | +5.9% | 0.0 pt |
| Upswing path | +8.4% | +5.6% | +5.7% | +9.1% | −0.5 pt |
| Slowdown path | +3.9% | +3.4% | +3.0% | +2.7% | +0.5 pt |
| Downturn path | +2.8% | +1.3% | +1.2% | +0.9% | +0.8 pt |
| VAT 27% → 30% | −0.4% | −0.3% | −1.3% | −0.6% | +0.1 pt |
| VAT → 35% | −1.1% | −0.9% | −3.4% | −1.7% | +0.3 pt |
| VAT → 20% | +1.0% | +0.8% | +3.0% | +1.5% | −0.2 pt |
| Income tax 15% → 20% | −1.4% | −7.1% | −4.3% | −2.2% | +0.4 pt |
| Income tax → 40% | −7.2% | −35.3% | −21.1% | −10.7% | +1.8 pt |
| Income tax → 10% | +1.4% | +7.1% | +4.3% | +2.2% | −0.4 pt |
| Corporate tax 9% → 15% | −1.2% | −0.8% | −0.9% | −1.8% | +0.3 pt |
| Corporate tax → 30% | −4.2% | −2.7% | −3.1% | −6.3% | +1.0 pt |
| Minimum wage 43% → 50% | 0.0% | +1.0% | +0.1% | −0.9% | +0.4 pt |
| Minimum wage → 60% | −0.1% | +1.9% | −0.2% | −2.3% | +1.4 pt |

- **The downturn path ends lower than expected** because the export slump is on from turn 6 to turn 11. With its two economic rows taken out, the engine gives +3.1%, +2.3%, +1.9%, +1.3% and +0.8 pt, the script's line.

- **The loops make any push on GDP 1.43 times as large.** More GDP brings more pay and spending, which brings more GDP. Every loop passes a row with a six-month lag, so none closes within one turn.
- **GDP lost per forint a tax raises,** before evasion, at the end of the term: VAT 0.4, income tax 0.8, corporate tax 1.4. No row sets these; they come out of the rows together.
- **Inflation** moves only with VAT and the minimum wage. VAT to 30% adds 1.65 points for a year, to 35% adds 4.4, to 20% takes 3.85 off. The minimum wage to 50% adds 0.8 points at its peak after a year, to 60% adds 2.0.
- On the steady path pay and consumption end a little behind GDP because their rows have delays of up to eighteen months.

**Rules that hold across the rows**
1. **The capacity figure is the source of the outcome, never the lever.** Doctors move health, teachers' pay moves the PISA score, police move crime. Otherwise the same money counts twice.
2. **Cash reaches GDP through consumption, services through a GDP row,** and no forint gets both. Pensions are cash. Family benefits are split 55% cash and 45% services. A forint for nurses is then worth about as much to GDP as a forint of cash.
3. **Every delay is a multiple of six months,** a whole number of turns at four and at six turns a year.
4. **Two rows for one pair of source and target** where an effect is undone after a year (inflation) or runs through two channels (unemployment to the wage bill: fewer jobs and lower pay).
5. **Raises for public staff do not move net earnings.** The GDP row stands in for that spending.

**Rows deliberately left out**

| Row | Why |
|---|---|
| Income tax → GDP, through less work | The tax is already the most visible cost, and the extra effect would hardly show within the term |
| VAT or income tax → GDP, through demand | It comes out of the rows by itself |
| Income tax → consumption or poverty | Runs through net earnings |
| Corporate tax → profits | Profits are before tax; the lost revenue is in the collected share |
| Wage bill → consumption | Pay would count twice |
| Inflation → anything in the economy | Money is in constant prices; the loss from a VAT rise has its own row (14) |
| Growth abroad → profits or unemployment | Runs through GDP; the export slump adds the extra |
| Profits → GDP | No evidence gathered, and it would add a fast loop |
| GDP, unemployment or a spending lever → inflation | Slow, mostly after one term; no evidence gathered for the levers |
| Health → good health or life expectancy | Doctors carry it |
| Health, education or public order → consumption | Inside their GDP rows and the loops |
| Pensions or cash benefits → GDP | Runs through consumption |
| Housing support → GDP | The smallest lever, mostly capital grants |
| Business support → unemployment | Runs through GDP; the direct evidence is small |
| Public works → poverty | Runs through unemployment |
| Poverty → crime | Unemployment already carries it |
| GDP → poverty | Runs through unemployment and pay |
| Net earnings → Gini | No clear link while real pay rose 73% |
| Unemployment → Gini | A guess |
| Minimum wage → Gini | Its size rests on a figure seen only in a search result |
| VAT → Gini or poverty | The official figures use income before VAT |
| Education → long-run growth | Real, but arrives after the term; in the [backlog](../roadmap.md) under growth effects |

## Open

Nothing is open. Whether the engine gives the same results as the script was checked on 2026-12-24: it does ("What the core rows do together").

## Cautions

- **Many sizes are guesses;** the "How solid" columns say which. The weakest are doctors to good health (S2), teachers' pay to the PISA score (S5), both housing rows (S15, S16), the corporate tax (3) and the price rows of the minimum wage (21 to 23).
- **The engine treats rises and falls alike.** In reality VAT cuts reached prices far less than rises did, so a VAT cut looks better in the game than it was, and one timed before the election lowers inflation for exactly that year. One study finds that a downturn costs about three times as many jobs per 1% of GDP as an upswing adds.
- **Outcomes barely move within a term.** The top level of a lever held for the whole term gives about +7 PISA points, +0.4 years of life, +1.7 points in good health and 5% fewer crimes. The capacities move visibly: doctors by 12%, teachers' relative pay by 20 points, police by 16%. The sizes stay at what the evidence gives, because a cut hurts no faster than a rise helps, so larger ones would also punish cuts more. If the outcomes feel dead in play, the balance runs are the place to raise them.
- **The public works counter-rows are tied to the core.** S27 and S27b cancel rows 5 and 10 exactly only near today's unemployment rate, and S31 corrects row 9. If one of those core rows changes, the counter-rows must be worked out again.
- **Raising row 4, 5, 12 or 13 strengthens the loops.** The total effect of growth abroad then has to be reset through row 1.
- **The situations come on top of these rows:** the doctor shortage on top of S2, the export slump on top of rows 15 and 17. If one of these rows changes, look at the situation's size again ([scenario.md](scenario.md)).
- **The regressions behind many sizes** use about twenty yearly figures that include 2009, 2020 and the inflation of 2022–23. They show what moves together, not what causes what.
- **Registered crime** swings far more in reality than any row here explains, and more officers also record more crimes.

## Evidence

Looked up 2026-12-23. **Read** = the document or data was opened, some only in part. **Reported** = another text, an abstract or a search result quotes it. **Own** = Claude's calculation. Numbers in brackets are the sources below.

**Growth and GDP (rows 1–3)**
- When the EU grew one point faster, Hungary grew 1.1 points faster, home loops included. (own, yearly 2005–2025 [23]) The central bank's 2006 model gives 0.11 to 0.28, for export demand alone. (read [1])
- 30–33% of each forint households spend goes to imports. (own, from input-output tables [23])
- One point of corporate tax: 0.14–0.35% of GDP in the long run from the central bank's 2016 forecast, about 0.5% from its 2012 model. (read, conversion own [2, 3]) A study of 441 estimates cannot rule out zero. (read, summary page [4])

**Pay and consumption (rows 4–14, 23)**
- 1% more GDP goes with 0.64% more real net earnings, and 0.94% more real wage bill. (own [23])
- 1% more unemployment, relative and not in points, goes with 0.07% lower pay. (abstract read [6])
- One point of income tax is 7.05 thousand forint of gross pay; reliefs shelter 17% of it. (own, from KSH's figures)
- Consumption moves 0.81% with 1% of GDP. With pay and GDP in one regression, pay gets about 0.4 and GDP 0.4 to 0.6. (own [23]) The long-run figure for all income is 0.62. (read [1])
- GDP lost per forint of tax: published ranges are 0.0–0.7 for VAT and 0.2–1.5 for income tax. (read and reported [9–13])
- Consumers paid about 75% of the 2001 minimum wage rise and owners 25%. (abstract read [14]) An earlier draft found no fall in profits. (read [15])

**Profits, jobs and prices (rows 15–22)**
- 1% more GDP goes with 1.4% to 2.2% more profits. (own [23])
- 1% more GDP lowers unemployment by 0.19 points in yearly changes and 0.25 against the trend; 0.60 in downturns and 0.19 in upswings. (read [16])
- Firms fully exposed to the 2001 minimum wage rise had about 10% fewer jobs after four years. (read [18])
- 87% of the 2012 VAT rise reached prices, mostly in January. (read [19]) For the 2006 changes in processed food it was 99% for the rise and 33% for the cut. (read [22])

**Health, education and public order (S1–S8)**
- Doctors' pay rose about 60% in real terms over 2021–23 while doctors rose 18%. (own, from a reported figure [30])
- Ten more primary care doctors per 100,000 went with 51.5 more days of life in US counties, ten more specialists with 19.2. (reported [31])
- The teachers' raises of 2024 and 2025 cost about 340 bn each, about 20 bn per point of relative pay. (reported, conversion own [33])
- Across countries, 10% higher teacher pay goes with 5–10% better results. (reported [34]) Doubling it in Indonesia changed nothing in two to three years. (reported [36]) In Hungary relative pay rose 20 points from 2022 to 2025 while the PISA average fell from 477.3 to 463.7. (read)
- From 2010 to 2018, 61% more real spending on public order went with 17–22% more officers. (own [49])
- 10% more police means 3.4% less violent and 1.7% less property crime in US cities. (read [37]) One more point of unemployment means about 2% more property crime in Europe. (read [38])

**Pensions, benefits and housing (S9–S16)**
- In 2025, 13.8% of people aged 65 and over were below 60% of the median income and 28.5% below 70%, so many sit just above the line. (read [49]) Losing a month adds at most 1.5 points to the national rate and gaining one removes at most 0.7. (own) A 2009 estimate had only 0.1% of people. (reported [27])
- Raising child benefits by 20% lowers poverty by 1.1 points in a Hungarian model. (read [25]) All cash transfers except pensions take 4.2 points off for about 2,650 bn. (own [49])
- For the whole family lever that gives 1.6 points if the cash part works like today's average transfer and 8.8 if all of it were universal child benefit. S12's 4 sits between. (own)
- Hungary's old means-tested housing allowance took 1.55 points off poverty in 2007, so targeted money works. (read [26]) Nothing was found on what housing support does to this rate.

**How spending reaches GDP (S17–S22)**
- Government purchases: 0.8 to 0.9 forint of GDP per forint in the central bank's 2006 model. (read [11]) All government spending: 0.47 on average for 1999–2019, about 0.1 in normal years. (read [24]) The published models disagree on whether purchases or cash transfers give more.
- Firms that won EU grants had 28% more assets, 11–13% more jobs and 17% more sales after three years, with no gain in efficiency. (read [43])

**Public works, poverty and inequality (S23–S31)**
- 134.4 bn paid for 65,300 people in 2025. (read [49]) How many would otherwise be unemployed: 80% is assumed in one study [46]; another says most were inactive before [45]. (read)
- Private low-skilled pay was 9% lower in districts with more public workers. (abstract read; the research does not name the paper, most likely [45]: confirm before quoting)
- 64.7% of the unemployed were at risk of poverty in 2025, against 11.3% of the employed. (read [49])
- In a Hungarian model, 5% and 20% on the minimum wage change poverty by nothing, and 90% lowers it by 3.9 points. (read [25])

**Check before quoting.** The row labels of three PDF tables came out shifted when they were turned into text (sources 11, 25 and 26) and were matched with the papers' prose. So did the country names in source 16, where the row coded HUN was used.

**Not found:** a published figure for how Hungary's GDP follows the EU's; an independent study of the 2017 corporate tax cut; a measured price effect of a Hungarian minimum wage rise; how doctors respond to total health spending; how much of an extra forint pensioners or families spend; a Hungarian estimate of police on crime.

Sources: the core
1. Central bank of Hungary (MNB), Occasional Paper 60, 2006: https://www.mnb.hu/letoltes/op-60.pdf (read)
2. MNB, Inflation Report, December 2016: https://www.mnb.hu/letoltes/eng-ir.pdf (read)
3. Benczúr, Kátay and Kiss, MNB WP 2012/7: https://www.mnb.hu/letoltes/wp-2012-7-final.pdf (read)
4. Gechert and Heimberger, summary page: https://wiiw.ac.at/do-corporate-tax-cuts-boost-economic-growth-p-5821.html (read)
5. Mosberger, MNB, the 2017 corporate tax cut: https://www.mnb.hu/letoltes/mosberger-palma-egykulcsos-tarsasagi-ado-hatasa.pdf (read)
6. Nijkamp and Poot, the wage curve: https://ideas.repec.org/p/tin/wpaper/20020029.html (abstract read)
7. Csáfordi, CEU thesis 2014, the wage curve in Hungary, no address recorded (reported)
8. MNB reports of September and December 2012: https://www.mnb.hu/letoltes/infl-jelentes-201209-en.pdf and https://www.mnb.hu/letoltes/ir-2012-dec-eng.pdf (read)
9. Zeman, National Bank of Slovakia, WP 2/2016: https://nbs.sk/_img/documents/publik/wp_2_2016_zeman_fiscal_multipliers.pdf (read)
10. Baksa, Benk and Jakab 2010, quoted in: https://www.sav.sk/journals/uploads/0905143806%2017%20Zeman%20+%20RS.pdf (reported)
11. MNB Occasional Paper 52, 2006: https://www.mnb.hu/letoltes/op-52.pdf (read)
12. ECB WP 1760: https://ecb.europa.eu/pub/pdf/scpwps/ecbwp1760.en.pdf (read)
13. IMF Selected Issues 2025/101, Estonia: https://www.imf.org/-/media/files/publications/selected-issues-papers/2025/english/sipea2025101.pdf.md (read as an automatic summary)
14. Harasztosi and Lindner, AER 2019: https://www.aeaweb.org/articles?id=10.1257/aer.20171445 (abstract read)
15. The same, 2015 draft: https://cz.cerge-ei.cz/pdf/events/papers/150127_t.pdf (read)
16. Maridueña-Larrea and Martín-Román 2026: https://mpra.ub.uni-muenchen.de/128297/1/MPRA_paper_128297.pdf (read)
17. Boďa and Považanová 2019, no address recorded (reported)
18. AEA research highlight on source 14: https://www.aeaweb.org/research/minimum-wage-impact-unemployment-consumer-prices (read)
19. MNB, Quarterly Report on Inflation, March 2012: https://www.mnb.hu/letoltes/infl-jelentes-201203-en.pdf (read)
20. Benedek and others, IMF WP/15/214: https://www.imf.org/en/publications/wp/issues/2016/12/31/estimating-vat-pass-through-43322/index.md (read as an automatic summary)
21. Felcser, MNB: https://www.mnb.hu/letoltes/felcser.pdf (read)
22. Karádi and Reiff, slides: https://www.mnb.hu/letoltes/reiff-karadi-slides.pdf (read)
23. Eurostat (national accounts, unemployment, `prc_hicp_midx`, `prc_hicp_cind`, `naio_10_cp1750`) and KSH earnings: the data behind the "own" figures of the core

Sources: the spending levers

24. Corvinus Working Paper 2024/02: https://unipub.lib.uni-corvinus.hu/10294/1/cewp_202402.pdf (read in part)
25. Leventi and others, EUROMOD EM8/17: https://www.iser.essex.ac.uk/research/publications/working-papers/euromod/em8-17.pdf (read in part)
26. EUROMOD EM12/19, housing allowances: https://www.iser.essex.ac.uk/research/publications/working-papers/euromod/em12-19.pdf (read in part)
27. Press report on the 2009 estimates: https://hvg.hu/itthon/20091105_nyugdij_csaladi_potlek (reported)
28. Varga 2016, doctors leaving: https://real.mtak.hu/35304/1/bwp1604.pdf (read in part)
29. Doctors' certificates to work abroad, press: https://www.economx.hu/magyar-gazdasag/egeszsegugy-kulfoldi-munkavallalas-apolok-orvosok-gyogyszereszek-fizetes.821861.html (reported)
30. OECD, Health at a Glance: Europe 2024: https://www.oecd.org/en/publications/2024/11/health-at-a-glance-europe-2024_bb301b77/full-report/component-59.html (reported)
31. Basu and others 2019: https://pmc.ncbi.nlm.nih.gov/articles/PMC6435370 (reported)
32. Gallet and Doucouliagos 2017: https://econpapers.repec.org/RePEc:eee:socmed:v:179:y:2017:i:c:p:9-17 (reported)
33. Teachers' raises, press: https://www.economx.hu/belfold/2025/01/29/tanar-berek-emeles-retvaribence-koltsegvetes-803470/ and https://eduline.hu/kozoktatas/20240529_Varga-Mihaly-peadgogusok-fizetesemelese-Brusszel-forras (reported)
34. Dolton and Marcenaro-Gutierrez 2011: https://ideas.repec.org/a/oup/ecpoli/v26y2011i65p5-55..html (reported)
35. Jackson and Mackevicius, working paper: https://www.ipr.northwestern.edu/documents/working-papers/2021/wp-21-15-rev.pdf (read in part); published version: https://www.aeaweb.org/doi/10.1257/app.20220279 (reported)
36. De Ree and others, Indonesia: https://www.nber.org/papers/w21806 (reported)
37. Chalfin and McCrary: https://eml.berkeley.edu/~jmccrary/chalfin_mccrary2012.pdf (read in part)
38. Altindag 2011: https://cla.auburn.edu/econwp/Archives/2011/2011-13.pdf (read in part)
39. Raphael and Winter-Ebmer: https://escholarship.org/content/qt5hb4h56g/qt5hb4h56g.pdf (read in part)
40. Police and crime in Croatia: https://hrcak.srce.hr/file/228814 (read in part)
41. Dutch police study: https://www.cpb.nl/sites/default/files/publicaties/download/police-numbers-crime-rates-down-effect-police-crime-netherlands-1996-2003.pdf (reported)
42. Hungarian crime time series 2013–2022: https://real.mtak.hu/239448/ (reported)
43. Muraközy and Telegdy 2023: https://unipub.lib.uni-corvinus.hu/9701/1/1-s2.0-S0147596722000622-main.pdf (read in part)
44. Banai and others 2017: https://www.mnb.hu/letoltes/eufa-wp-final.pdf (read in part)
45. Szabó 2020, public works: https://www.mnb.hu/letoltes/mnb-wp-2020-7-final.pdf (abstract read)
46. KTI labour market study, 2016, on parlament.hu (search for "MTA KRTK KTI tanulmány 2016.05.31"): summary and chapter 11 (read)
47. EU Joint Research Centre, minimum wage simulations: https://joint-research-centre.ec.europa.eu/system/files/2021-05/jrc125191.pdf (read in part)
48. EU Council, 2026 country material on Hungary's taxes: https://data.consilium.europa.eu/doc/document/ST-16481-2026-ADD-13/en/pdf (read in part)
49. Eurostat (`gov_10a_exp`, `nama_10_gdp`, `ilc_peps01n`, `ilc_peps02n`, `ilc_li02`, `ilc_li09`, `ilc_li10`, `ilc_di12`, `ilc_di12b`, `ilc_di12c`, `ilc_lvho07a`–`c`, `ilc_mdsd11`, `une_rt_a`, `crim_just_job`) and KSH tables (`ege0001`, `ege0034`, `okt0046`, `iga0003`, `ele0004`, `ele0009`, `ele0033`, `mun0180`, `mun0191`; police: https://www.ksh.hu/kiadvanyok/fenntarthato-fejlodes-indikatorai/2025/2-19) (read)
