# Voters and the election

**Status:** decided for phase 1: the eight voter groups in two layers, the fifteen shares, the approval rows with their sizes, what the situations do to approval, where approval starts, the curve from support to votes, and no turnout. All sizes are starting values for the balance runs.
**Related:** [design index](README.md), [effects.md](effects.md), [economy.md](economy.md) (what moves the variables voters react to), [scenario.md](scenario.md) (the situations, no real parties), [budget.md](budget.md) (the debt crisis), [decision log](../decisions.md), [architecture](../architecture.md) (how the engine does it).

## Decided

**Two layers, eight voter groups**
- Every voter belongs to one livelihood group and one income group. There are five of the first and three of the second.
- Each of the eight groups has its own approval.
- The groups are social groups, not party bases.

**The five livelihood groups, by what the household lives on**
1. Pensioners.
2. Employees of private firms.
3. Public-service employees (teachers, nurses, doctors, police, officials). Everyone working in administration, education, health and social care counts, church and foundation schools and private clinics included.
4. Business owners and the self-employed.
5. People out of work: the unemployed (about 217,000), public-works participants (65,000), students aged 18 and over (about 250,000), parents on childcare leave (about 200,000) and other adults without work (about 375,000).

**The three income groups:** low (the lower 60% of adults), middle (the next 30%) and high (the top 10%), by household income per person on Eurostat's equivalised scale, which counts a shared household as cheaper per head. Low pay is the low income group, not a livelihood group.
- **The middle group is the plain middle class, not the rich.** That is the designer's reason for the sizes: a Hungarian earner at the 75th percentile has less than the median EU citizen, in purchasing power. (the designer; not looked up)

**From approval to the vote**
1. The two layers give fifteen combinations, such as pensioners in the low income group.
2. A voter's support is the average of the approval of their two groups.
3. Support translates smoothly into the share of the combination that votes for the player. There is no hard switch at 50%. The curve is S-shaped (support 0 gives no votes, 50 half, 100 all), with one steepness for the whole scenario, a number in the data ([architecture](../architecture.md) → The vote). Hungary's steepness is 1, a gentle curve: one point of support near 50 is worth 1.4 points of vote, so elections are decided by several groups moving, not by one.
4. The election adds up the fifteen combinations by their shares of adults.

**The fifteen shares,** as % of adults, one fixed number each in the data:

| Group | Low | Middle | High | Total |
|---|---|---|---|---|
| Pensioners | 19.6 | 6.4 | 1.3 | 27.3 |
| Employees of private firms | 19.5 | 13.2 | 3.6 | 36.3 |
| Public-service employees | 8.6 | 4.8 | 1.0 | 14.4 |
| Business owners and the self-employed | 2.2 | 2.5 | 2.9 | 7.6 |
| People out of work | 10.1 | 3.1 | 1.2 | 14.4 |
| Total | 60.0 | 30.0 | 10.0 | 100 |

- The five group totals are within about two points.
- **Every cell's split by income is an estimate.** No source publishes this table. It is Claude's fit to official income and labour figures (see Evidence).
- Each livelihood group's split in low / middle / high, %: pensioners 72 / 23 / 5; private employees 54 / 36 / 10; public employees 60 / 33 / 7; business owners 29 / 33 / 38; out of work 70 / 22 / 8.
- Private employees are a little richer than public-service employees. That is the designer's rule (2026-12-24); the size of the gap is Claude's.
- Totals can differ from the sum of the cells by 0.1, through rounding.

**What approval reacts to**
- Each group's approval is an ordinary variable, moved by ordinary effect rows ([effects.md](effects.md)) from the variables and policies the group cares about.
- It runs from 0 to 100, cut off at both ends. 50 is neutral: half of the voters with a support of 50 vote for the player.
- A row counts how far its source has moved since the start of the term. Voters therefore judge what has changed since the player took office.
- The eight approvals come on top of the 20 simulated variables listed in [scenario.md](scenario.md).

**The approval rows.** Fifty-three rows say what each group cares about and how much. The sizes are starting values for the balance runs. A34 is gone; A48 to A51 replaced it.
- **Weight:** how far the group's approval moves when the source crosses its whole range ([effects.md](effects.md) → Units and ranges). "In plain words" says the same for a move you can picture.
- **Weights cannot be compared from row to row,** because the ranges differ. Crime has the second-largest weight for pensioners and one of the smaller effects, since crime moves little in a term.
- **Every row but four is a straight line and symmetrical:** a worsening counts as much as an equal improvement. The deficit rows A48 to A51 are curved ("The deficit and the debt", below).
- **No row has a delay of its own,** except A42 to A44 and A47. The balance and the debt are read one turn late, like every budget figure. Voters read today's value of a variable and today's level of a policy. A variable already moves slowly; a policy change lands in full in the turn it is made.
- **The sizes were set per unit of the source, then turned into weights.** If a range changes, work the weight out again so that the "in plain words" size stays.
- **Thin evidence means a small row, not no row.** The last column says how strong the evidence is; "none" means that only the designer's judgement supports the row.

*By livelihood*

| # | Row | Weight | In plain words | Evidence |
|---|---|---|---|---|
| A1 | Pension months → pensioners | +24 | +12 for each extra month | Strong (cash) |
| A2 | Doctors → pensioners | +20 | +0.7 per doctor per 10,000 | Weak |
| A3 | Share in good health → pensioners | +20 | +0.9 per point | Weak |
| A4 | Inflation → pensioners | −54 | −2 per point | Strong for this group |
| A5 | Registered crimes → pensioners | −50 | −0.9 per 100 crimes | Weak |
| A6 | Net earnings → private employees | +70 | +0.8 per 1% of pay | Strong |
| A7 | Unemployment → private employees | −48 | −4 per point | Strong |
| A8 | Income tax rate → private employees | −36 | −1.2 per point of the rate | Medium, disputed |
| A9 | Inflation → private employees | −25 | −0.9 per point | Medium |
| A10 | Health spending → public employees | +30 | +1.25 per 100 bn | Medium |
| A11 | Education spending → public employees | +30 | +1.25 per 100 bn | Medium |
| A12 | Public order spending → public employees | +15 | +1.7 per 100 bn | Medium at most |
| A13 | Teachers' relative pay → public employees | +15 | +0.3 per point | None |
| A40 | Income tax rate → public employees | −36 | −1.2 per point of the rate | The size of A8 |
| A41 | Inflation → public employees | −25 | −0.9 per point | The size of A9 |
| A14 | Company profits → business owners | +40 | +0.5 per 1% of profits | None |
| A15 | Business support → business owners | +20 | +2.5 per 100 bn | None |
| A16 | Corporate tax rate → business owners | −40 | −1.6 per point of the rate | Medium, group not tested |
| A17 | Minimum wage → business owners | −15 | −0.6 per point | Weak |
| A51 | The balance, % of GDP → business owners | +15, curved | As A48 | None; the designer's direction |
| A18 | Family and social benefits → out of work | +35 | +1.9 per 100 bn | Strong (cash) |
| A19 | Public works → out of work | +10 | +0.8 per 25 bn | None |
| A20 | Housing support → out of work | +10 | +0.6 per 25 bn | None |
| A21 | Unemployment → out of work | −48 | −4 per point | Strong |

*By income group*

| # | Row | Weight | In plain words | Evidence |
|---|---|---|---|---|
| A22 | Family and social benefits → low | +25 | +1.4 per 100 bn | Strong (cash) |
| A23 | Minimum wage → low | +25 | +1 per point | Medium, disputed |
| A24 | VAT rate → low | −31 | −1.55 per point of the rate | Medium, disputed |
| A25 | Poverty → low | −35 | −1.5 per point | None |
| A26 | Housing costs too high → low | −20 | −0.9 per point | None |
| A27 | Inequality → low | −15 | −1.1 per Gini point | Weak |
| A38 | Inflation → low | −40 | −1.5 per point | The designer's addition |
| A45 | Income tax rate → low | −15 | −0.5 per point of the rate | Medium, disputed |
| A46 | Net earnings → low | +20 | +0.2 per 1% of pay | Strong |
| A48 | The balance, % of GDP → low | +15, curved | −5 at a deficit of 10%, −9 at 13% | None; the designer's direction |
| A52 | The debt, % of GDP → low | −4 | −0.5 per 10 points of GDP | None; the designer's direction |
| A28 | Net earnings → middle | +50 | +0.6 per 1% of pay | Strong |
| A29 | PISA score → middle | +20 | +0.3 per point | None |
| A30 | Share in good health → middle | +25 | +1.1 per point | Weak |
| A31 | Income tax rate → middle | −30 | −1 per point of the rate | Medium, disputed |
| A32 | Housing costs too high → middle | −15 | −0.7 per point | None; the sign is unsure for owners |
| A33 | Registered crimes → middle | −40 | −0.7 per 100 crimes | Weak |
| A39 | Inflation → middle | −20 | −0.75 per point | The designer's addition |
| A49 | The balance, % of GDP → middle | +15, curved | As A48 | None; the designer's direction |
| A53 | The debt, % of GDP → middle | −4 | −0.5 per 10 points of GDP | None; the designer's direction |
| A50 | The balance, % of GDP → high | +20, curved | −7 at a deficit of 10%, −12 at 13% | Weak to medium, disputed |
| A54 | The debt, % of GDP → high | −24 | −3 per 10 points of GDP | None; the designer's direction |
| A35 | Income tax rate → high | −30 | −1 per point of the rate | Medium |
| A36 | Corporate tax rate → high | −20 | −0.8 per point of the rate | Weak to medium |
| A37 | Registered crimes → high | −40 | −0.7 per 100 crimes | Weak |

*What cancels ordinary growth*

| # | Row | Weight | Lag / phase-in | Balances |
|---|---|---|---|---|
| A42 | The usual pace → private employees | −63.4 | 6 / 12 | A6 |
| A43 | The usual pace → middle | −45.3 | 6 / 12 | A28 |
| A44 | The usual pace → business owners | −40.1 | 0 / 6 | A14 |
| A47 | The usual pace → low | −18.1 | 6 / 12 | A46 |

- **Ordinary growth does not lift approval.** On the steady path pay and profits rise with the player doing nothing; A42 to A44 and A47 take that out, so only pay and profits above or below the usual pace count ([economy.md](economy.md) → The two outside drivers). They carry the delays of the pay and profit rows they balance.
- Their sizes are Claude's arithmetic: on the steady path pay and profits each rise 1% per index point of the usual pace, so a weight is that of the balanced row × 1% of the variable's start × 80 ÷ the variable's range. Confirmed in the engine: on the steady path, private employees' approval drifts by at most about 0.7 points over the whole term, and the low group's pay row and its partner together by less than 0.1 (re-run on 2026-12-24).
- **Public employees feel the income tax and inflation like private employees.** Net earnings stay out for them: their pay is their three spending rows and teachers' relative pay.

*The rows of the low group, after the change to 60 / 30 / 10*
- **Changed** (questions 155 to 157, 161 and 162): the VAT row is weaker, and the group now feels the income tax rate and its pay. The designer's reason: people on low incomes react to a tax rise or cut even if other effects balance out their pay.
- **Left as they were on purpose:** its rows for benefits, the minimum wage, poverty, housing costs, inequality and inflation. They were written for the poorest third. The designer's words: "don't change others yet".
- **The middle and high groups keep their lists** (question 158), apart from the rows on the deficit and the debt.

*The deficit and the debt* (questions 159 and 163 to 165)
- **The yearly deficit hits all three income groups and business owners.** Each further point of deficit costs more than the one before, and the high group feels it a third more. The designer wants educated people to react too, once such a group exists.
- **The debt hits a little everywhere and much more in the high group.** The debt crisis comes on top.
- **The shape** is the curve `diminishing` ([architecture](../architecture.md) → Curves), read from the deficit's end of the scale: the loss grows with the square of the deficit plus two, because the scale ends at a surplus of 2%. Beyond a deficit of 15% nothing more is lost. The scale is in [budget.md](budget.md) → The interest rule.
- **Approval lost against today's deficit of 4.75% of GDP** (a plus is a gain; the engine's curve on the game's data):

| Deficit, % of GDP | Low, middle, business owners | High |
|---|---|---|
| 3 | +1.1 | +1.4 |
| 7 | −1.8 | −2.5 |
| 10 | −5.1 | −6.8 |
| 13 | −9.3 | −12.4 |

- Near today's deficit, one point of GDP less is worth +0.5 points of vote and one point more −0.6. Ten points of GDP more debt cost 0.5, without the crisis. (engine)
- **Whose sizes these are.** The directions are the designer's. The sizes of A24, A45 to A54 and the choice of the curve are Claude's, offered as defaults and accepted (questions 161 to 165, "all default"). No source gives a size for any group's reaction to a deficit.

- No group cares directly about life expectancy, police numbers, the wage bill, household consumption, GDP or the collected shares. The last five do their work as tax bases and capacities; life expectancy barely moves in a term.

**What the situations do to approval,** at once and for as long as the situation is on:

| Situation | Groups | Approval |
|---|---|---|
| Debt crisis | All eight | −8 |
| Doctor shortage | Pensioners, public employees | −4 |
| Export slump | None directly | 0 |

- A situation is read one turn late, so the fall comes in the turn after it switches on.
- The crisis is worth about 10.9 points of vote: an election with it on is very hard to win, but not impossible. The shortage is worth about 1.1. (engine, from a tie)
- When each switches on, and what else it does: [budget.md](budget.md) for the debt crisis, [scenario.md](scenario.md) for the other two.

**What single moves do to the vote,** in points of vote against doing nothing (engine, steady path, one change made in turn 1 and kept):

| Move | In turn 1 | At the election |
|---|---|---|
| VAT 27% → 23% | +5.9 | +1.8 |
| VAT 27% → 30% | −4.3 | −1.6 |
| Income tax 15% → 20% | −7.1 | −7.6 |
| Income tax 15% → 10% | +6.9 | +7.2 |
| Corporate tax 9% → 14% | −0.7 | −1.1 |
| Family and social benefits +300 bn | +2.5 | +2.8 |
| A 14th month of pension | +2.4 | +2.7 |
| Health +300 bn | +0.4 | +0.7 |

- VAT is strongest in its first year, because it moves inflation for four turns.
- Moves that cost money lose a little by the election, because the deficit and the debt now count.
- The moves were made with the opening political capital raised, so that each fits into turn 1.
- What a change in a plain figure is worth, from a tie: unemployment +1 point −1.4, inflation +1 point −1.5, net pay +5% +2.0. (engine)
- Before the rows of 2026-12-24, in turn 1: VAT to 23% +6.6, income tax to 20% −5.5.

**Where approval starts**
- A group starts at 50, plus what its own approval rows give when each policy moves from its neutral level to today's level. Only policies count, not variables.
- Every group is then shifted by the same amount, −2.58, so that the vote starts at a tie, 50.0% (question 160). It is a neutral point: over the term, doing nothing then ends at 49.7% on the steady path, 51.7% on the upswing, 47.3% on the slowdown and 44.6% on the downturn (engine, 2026-12-24). How hard the game should be is tuned in wave A: the designer wants it "a bit less easy", not hard yet ([content roadmap](../content-roadmap.md) → Wave A).
- Without the shift the vote would start at 53.4%, because the low group's rows now count today's low income tax in the player's favour and today's high VAT less against them.
- The same rows carry on from there during the game, so the start and the play use one set of weights. The engine works the start out from the rows when a game loads.
- Of a policy changed shortly before the game starts, only the part of the change that has arrived by then counts in the start; the effect rows deliver the rest ([architecture](../architecture.md) → Where approval starts).
- A policy's neutral level is the middle of its range. VAT is the exception: its neutral level is 20%, the designer's choice. The data holds one number per policy.

| Policy | Neutral | Today | Today is |
|---|---|---|---|
| VAT | 20% | 27% | above |
| Personal income tax | 25% | 15% | far below |
| Corporate tax | 17.5% | 9% | far below |
| Minimum wage, share of the average wage | 47.5% | 43% | below |
| Housing support, billion forint | 296 | 196 | below |
| Public works, billion forint | 184 | 134 | below |
| Health, education, public order, benefits, business support, pensions | as today | | at neutral |

- The middles are Claude's arithmetic from the ranges in [scenario.md](scenario.md).

| Group | From the rows | Start, after the shift |
|---|---|---|
| Pensioners | 50.0 | 47.4 |
| Employees of private firms | 62.0 | 59.4 |
| Public-service employees | 62.0 | 59.4 |
| Business owners and the self-employed | 66.3 | 63.7 |
| People out of work | 45.8 | 43.3 |
| Low income group | 39.7 | 37.1 |
| Middle income group | 60.0 | 57.4 |
| High income group | 66.8 | 64.2 |

- The first column is Claude's arithmetic; the shift was found with the engine; in the engine the vote at turn 0 is 49.995%. If a row from a policy changes, the shift is worked out again.
- For scale: since 2006 Hungary's main governing party went into its terms with 43% to 54% of the list vote.
- **Caution:** the ranges were drawn for other reasons, so the middle is not a judgement of what is normal.

**Turnout**
- Turnout is not modelled. A combination's weight is its share of adults, with no adjustment for who votes.
- An adjustment comes only with modelled turnout (backlog).

**The election and the ending**
- The term ends in an election after 16 turns ([turn.md](turn.md)).
- The player wins with more than half the vote.
- Only the election ends the game. A debt crisis or unrest costs votes but never ends it early.

In the backlog: simulated individual voters, household types for redistribution, modelled turnout, voters who get used to an improvement, early endings and a score.

## Open

Nothing for phase 1.

## Cautions

- **The new rows do not stop the giveaways.** The best plans found still get 77 to 84% of the vote, against 79 to 87% before (quick balance runs, seed 1, 2026-12-24). They accept a deficit of about 10% of GDP before the election, which costs the low group 4 to 6 points of approval, because the gifts bring more. What the rows do punish is careless borrowing in bad times: cutting taxes on the downturn path gets 40.8% in place of 45.7%, and random plans win there 11% of the time in place of 20%.
- **The repair of the budget is still not rewarded.** Raising the income tax over the term gets 42.0% on the steady path, against 43.5% before the new rows: the low group's new tax and pay rows cost more than the smaller deficit gives back.
- **The high group's reward for saving fell.** The first point of GDP saved gives it 0.9 points of approval; its old straight row gave 3. Counted over all voters the balance weighs more than before: 0.5 points of vote in place of 0.2.
- **Bad times cost votes twice:** through jobs and pay, and through the deficit they cause.
- **A true exponential shape is not in the engine.** The designer asked for an "exponential" hit; the square is the nearest of the four curves, and the exponential is in the [backlog](../roadmap.md).
- **Six rows of the low group are still sized for the poorest third** (above). Shrinking all seven, VAT included, to a mix of the old low and middle thirds was measured and lowered the best plans found by about 6 points of vote (Evidence → Rows for the new income groups). It is the measured lever if the gifts are to weigh less.
- **A VAT cut is strong, but paying for it with corporate tax was not dominant** in the first balance runs ([roadmap](../roadmap.md) → "Observations for stage 5 and the playtests"), which were played before the new rows. Only the low income group has a VAT row, but that group is 60% of adults.
- **The last turn is nearly free.** A gift made in it counts in full and costs one quarter of its yearly price, and its deficit reaches no row before the election, because budget figures are read one turn late. The best plans raise the deficit by about 2 points of GDP in turn 16; if voters saw it, it would cost less than 2 points of vote. (own arithmetic) Political capital is the only brake. The first balance runs found that lateness itself pays for a VAT cut in the last four turns, but not for a 14th month of pension, and that the best plans found start the debt crisis in turn 16, too late to cost a vote ([roadmap](../roadmap.md) → "Observations for stage 5 and the playtests"). A spree in the last turn alone was not measured.

## Evidence

**The shares** (looked up 2026-12-23; figures for 2025 unless noted)
- **Group sizes.** They come from KSH and Eurostat labour, pension and benefit figures, over about 7.68 million adults in private households. Administration, education, health and social care employ about 1.13 million people. Students aged 18 and over, parents on leave and other adults without work are Claude's estimates from those figures. (read; the sums are own)
- **Income split.** For each group a curve was fitted to its median income and its share of people on low incomes, from Eurostat's 2025 income survey (EU-SILC) by activity. The cells were then scaled until rows and columns added up. This gave, for each livelihood group, the share of its people below the 33rd and the 67th percentile of all adults. (own)
- **From those cut-offs to 60 / 30 / 10.** A second step on top of the fit, not a new look at the survey: for each group a straight line on the normal-distribution scale was drawn through its two points and read at the 60th and the 90th percentile. The cells were then scaled until rows and columns added up; before the scaling the columns already summed to 59.9, 29.9 and 10.2. (own: Claude's estimate)
- **Two corrections by the designer** (2026-12-24). The estimate put 13% of people out of work in the top 10%, more than of employees; 0.7 points of adults moved from there to business owners in the high income group. And private employees were made a little richer than public ones, who had the same split until then. Each time the same amounts moved back through the low and middle groups, so that every total stayed. (the directions are the designer's, the amounts Claude's; neither result is checked against a source)
- **Conflict on pensioners.** KSH's 2020 table, by income per head, puts 19% of pensioners in the low third of adults. The 2025 fit put 44% there (after scaling), and puts 72% in the low income group, the lower 60% (19.6 of 27.3). Pensions have fallen behind pay since 2020, and the two measures differ. (read; the fit is own)
- **Public against private.** No figures on household income by employer were found. One figure points against the designer's rule: median gross pay for full-time staff was 660 thousand forint a month in budgetary institutions, without public-works participants, and 548.76 thousand in firms. That is one person's pay in a narrower count, not household income. (read)
- **Public employees, the narrow count.** Staff of state and municipal institutions alone are about 650,000 people, 8% of adults. The game uses the wide count. (own, from KSH's figures)

**Who is in each income group,** % of the group (own arithmetic from the fifteen shares)

| | Low | Middle | High |
|---|---|---|---|
| Pensioners | 33 | 21 | 13 |
| Private employees | 33 | 44 | 36 |
| Public employees | 14 | 16 | 10 |
| Business owners | 4 | 8 | 29 |
| Out of work | 17 | 10 | 12 |

- Employees are 47% of the low group, 60% of the middle and 46% of the high. The low group holds 55% of all employees.

**Rows for the new income groups** (2026-12-24)
- **The mix.** By size, the low group is 55.6% old low third and 44.4% old middle third; the middle group is 22.2% old middle and 77.8% old high third; the high group is all old high third. This assumes even tastes inside each old third, which nobody measured. (own)
- **What the mix would give the low group's rows,** as weights: benefits 14, minimum wage 14, VAT −22, poverty −20, housing costs −18, inequality −8, inflation −31. The designer chose to weaken only VAT, to between −40 and −22: −31 is the midpoint.
- **The low group's income tax row** is half the middle group's. Its pay row is about 40% of the middle group's, so that the two together stay near the evidence. (Claude's sizes)
- **The other strengths tried for the deficit:** two thirds and one and a half times today's rows. Even the stronger one left the best plans found at 75 to 85% of the vote. (quick balance run on a copy, seed 1)
- **The middle group's housing row** does almost nothing: without it no single move changes by more than 0.1 points of vote. (engine)

**Who minds a deficit** (looked up 2026-12-24)
- In Germany, Italy, Spain and the UK, support for cutting the debt is high in principle and falls sharply once people see what it costs. No result by income was found. [46] (snippet; the full text could not be opened)
- Richer Germans say they are more open to paying taxes to reduce the debt. [47] (snippet, quoting earlier surveys)
- Telling Italians about the debt raises concern but not support for reducing it urgently; the effect is larger among people with high incomes. [48] (snippet)
- VAT weighs more on poorer Hungarian households, relative to income; the page has no VAT figures by income tenth. [49] (read)

**Turnout**
- No turnout figures by livelihood or by income were found, for any election. Turnout among voters living in Hungary was 79.6% in April 2026 (preliminary). (read)
- The nearest thing found: before the April 2026 vote, 90% of graduates and 76% of people with basic schooling said they would certainly vote. That is an intention, not turnout. (read, press report: https://www.economx.hu/belfold/2026/03/25/21-kutatokozpont-valasztas-reszveteli-arany/)

**From approval to votes** (looked up 2026-12-23, like every block down to the genre)
- Real votes move 0.26 to 0.36 points per point of a government's approval in polls, in UK elections. [1] (read) For vote intention a table gives 0.37 to 0.83. [2] (snippet)
- The curve's slope at support 50 is √(1 + k²) ÷ 100 of the vote per point, with k the steepness: 1.4 points at 1, 2.2 at 2, 4.1 at 4, and never below 1.0. The game's approval therefore behaves like voting intention, not like a poll rating, and a low steepness is nearest to the evidence. (own)
- To turn a finding in vote points into an approval move: vote points × 2 ÷ slope, because support averages two groups. (own)
- The average government loses about 2¼ points per term in 19 established democracies, with a standard deviation of about 4½ in parliamentary systems; the loss grew to about 5 points in the 1990s. [3] (read) No average was found for Central and Eastern Europe.
- Hungary swings harder: about 9.5 points per term for the main governing party over seven elections, and it gained in four of them. [4] (own, from Wikipedia's results tables, not checked against the election office)

**The economy**
- Spain, quarterly: one point of unemployment costs 2.6 points of vote intention after three quarters, one point of inflation 0.6 after two. The model uses the change in their pace, not the level. [5] (read) That is where "jobs count about four times as much as inflation" comes from.
- Inflation costs 0.6 to 0.9 points of vote per point in UK elections. [1] (read) It may work mostly through real pay. [6] (snippet)
- Real income: +3.6 points of US vote share per point of yearly growth kept up for a whole term. [7] (read) GDP: +1.0 point per point of growth in advanced economies. [8] (read)
- These links are real but unstable across countries and over time. [9] [10] (snippet)
- Hungary: voters react most to unemployment. [11] (snippet) Real pay over the term goes with the governing list's vote, except in 2002 and 2010; a correlation only. [12] (read) Economic voting was found there in 2004 and 2009. [13] (read) Satisfaction with the economy was the strongest predictor of support in 2010–2020. [14] (read)
- Groups differ the way the rows assume: pensioners react to inflation, the low-skilled to unemployment and cuts, public employees to cuts. [15] (snippet: only an abstract and a press summary; the paper should hold sizes per group)

**Money, taxes and deficits**
- Cash is the strongest lever: 6 to 15 points among those who receive it, in Uruguay, Brazil and Mexico [16] (read, as quoted there) and 15.5 in Romania [17] (read).
- A tax-based package of 1% of GDP costs the leader's party 2.6 points of vote; spending-based packages cost nothing significant. [8] (read) In survey experiments voters object most to spending cuts. [18] (snippet)
- For scale: per 1% of GDP the rows give about 3.8 points for income tax and about 1 for corporate tax. For VAT they give about 1.8 for good and 4.1 in the first year. (own; scaled by how much each move's effect on the vote changed. Before the rows of 2026-12-24: 2.9, 1, 2.3 and 4.5.) The income tax is now further above the evidence of 2.6. That follows from the designer's direction that people on low incomes react to the tax itself.
- Income tax rises cost votes in 30 OECD countries, and the evidence on VAT is marginal. [19] (snippet) An IMF study finds the opposite order: per 1% of GDP, re-election chances fall by 12 points for indirect taxes, 6 for direct ones and 20 for corporate tax. [20] (read as a text summary of the paper, not its tables)
- In Hungary, changes in a person's own income tax had no detectable effect. [14] (read)
- A better balance is rewarded in one study, +3 to 4.5 points of re-election chance per 1% of GDP [21] (read), and punished in another [20] (read).

**Services, crime and living standards**
- Views of health care and schools raise support, clearly less than views of the economy. [14] (read) UK voters in 1997 gave public services as much weight as the economy, and planned hospital cuts in England had no detectable effect. [22] (read)
- Actual crime rates had no significant effect on votes for the US Congress; public concern about crime did. [23] (snippet)
- Rising inequality costs incumbents votes in developing democracies [24] and in rich countries [25] (snippet). Growth of the incomes of the rich counts for more than overall growth, which speaks against a strong inequality row. [26] (read)
- Rising house prices help incumbents, so the sign of housing costs is unsure where most people own. [27] [28] (snippet)
- Minimum wage: a gain among those affected in Poland [29] (read), none in US states [16] (read), a loss in Germany [30] (snippet). US business owners' polls contradict each other. [31] (snippet)

**Losses, gains and timing**
- The best-known figure has a worsening count about three times as much as an improvement. [3] (read) [32] (snippet) A German study finds no significant difference. [33] (read) Hence symmetrical rows; an asymmetric reaction is in the [backlog](../roadmap.md).
- A shock to support fades in reality: about 9% is left after a year at the pace found in Spain before 1993. [5] (read; the 9% is own) Gratitude for flood aid in Germany fell from 7.1 points to about 2 in three years. [34] (read) In the game a change that stays keeps its full effect.
- Voters weigh the last year most [26] (read) [35] (snippet), the whole term with fading weights [7] (read), or the whole term evenly [21] (read). The sources disagree.

**What crises cost**
- Hungary, governing party, % of all adults: 39 in spring 2006 [36], 30 in June after the austerity announcements [37], 21 in December [38], 13 in January 2008 [39]. (read) The first drop came before the leaked speech of September 2006; the later fall mixes austerity and scandal.
- Ireland, June to November 2008: satisfaction with the government fell by 28 points and support for the main party by 15. [40] (read) Over a term, the governing parties of Ireland and Greece lost 24 and 31 points and Portugal's lost 9. [41] [42] [43] (read) Latvia's prime minister won after the austerity. [44] (vote share read; the rest from memory)
- These figures include the cuts, taxes and job losses that the game counts through other rows, so the crisis's own effect is set well below them. (own)
- A model of 2002–2009 gives the 2008 loan and the 2006 riots a positive sign for the governing party, against the raw polls. [45] (snippet)

**Not found:** any study of pension rises and pensioners' votes, Hungary's 13th month included; how business owners' votes react to taxes, subsidies or profits; the size of public employees' reaction to cuts or to their own pay; anything on PISA scores, poverty, housing costs of the poor or public works; a poll series that isolates a doctor shortage; which income groups reward a smaller deficit.

**Approval in the genre**
- The reference game simulates individual voters, each in several groups. A voter backs the player above 50% happiness; the developer says this threshold makes results swing hard. (read)
- It has no steepness: the switch at one half is hard, and the smooth result comes from the spread of single voters. Its settings add turnout effects for complacency, cynicism and party loyalty. (seen)
- The developer lists "voters judge levels rather than changes" among the reasons the late game gets too easy. (read)
- Approval per group is simple to read and to balance, and an election result can be explained group by group. Individual voters are richer and probably what the redistribution layer needs later, at the price of more code and less clarity about why an election was lost. (own)

Sources
- Developer blog on voter happiness: https://positech.co.uk/cliffsblog/2020/10/21/modelling-voter-happiness-in-a-video-game-is-interesting-but-also-horrendous (read)
- Developer blog on balancing longer games: https://positech.co.uk/cliffsblog/2022/02/24/an-update-on-balancing-democracy-4-for-longer-games (read)
- Income by activity, Eurostat (read 2026-12-23): `ilc_li04` https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_li04?geo=HU&age=Y_GE18&sex=T, `ilc_di05` https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_di05?geo=HU&age=Y_GE18&sex=T&unit=EUR, and the income cut-offs `ilc_di01` https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_di01?geo=HU
- Population and work, Eurostat (read 2026-12-23): `demo_pjan` https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/demo_pjan?geo=HU, `lfsa_pganws` https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfsa_pganws?geo=HU, `lfsa_egaps` https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfsa_egaps?geo=HU, `lfsa_egan2` https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfsa_egan2?geo=HU
- Pay and staff, KSH (read 2026-12-23): budgetary institutions https://www.ksh.hu/stadat_files/mun/hu/mun0146.html, firms https://www.ksh.hu/stadat_files/mun/hu/mun0194.html, public-works participants https://www.ksh.hu/stadat_files/mun/hu/mun0196.html
- Pensions and family benefits, KSH (read 2026-12-23): https://www.ksh.hu/stadat_files/szo/hu/szo0034.html, https://www.ksh.hu/stadat_files/szo/hu/szo0006.html
- Adults outside work, KSH, third quarter of 2026 (read 2026-12-23): https://www.ksh.hu/stadat_files/melleklet/munkaero-evkozi-15-74-eves-nepesseg-statusza.pdf
- Activity by income tenth, KSH, 2020, archived (read 2026-12-23): https://www.ksh.hu/stadat_files/jov/hu/jov0022.html
- Turnout in April 2026, KSH chart (read 2026-12-23): https://www.ksh.hu/infografika/2026/ogyv-reszveteli-arany_2026_hu.pdf

Sources: what moves votes (looked up 2026-12-23; the marks are in the text above)
1. Kenny and Lewis-Beck 2025, UK: https://ueaeprints.uea.ac.uk/id/eprint/99049/1/1-s2.0-S0261379425000393-main.pdf
2. Approval and vote, supplementary tables: https://static.cambridge.org/content/id/urn:cambridge.org:id:article:S2049847019000244/resource/name/S2049847019000244sup001.pdf
3. Nannestad and Paldam 1999, the cost of ruling: https://repec.econ.au.dk/repec/afn/wp/99/wp99_9.pdf
4. Hungarian elections, results tables: https://en.wikipedia.org/wiki/2002_Hungarian_parliamentary_election and the same page for 1998, 2006, 2010, 2014, 2018, 2022 and 2026
5. Bosch and Riba 1999, Spain: https://ddd.uab.cat/pub/worpap/1999/hdl_2072_1291/ICPS173.pdf
6. Inflation or pay cuts, US: https://www.nber.org/papers/w35301 and https://cepr.org/publications/DP21563
7. Hibbs, Bread and Peace: https://mpra.ub.uni-muenchen.de/15910/1/MPRA_paper_15910.pdf
8. Alesina, Ciminelli, Furceri and Saponaro 2021: https://www.imf.org/-/media/files/publications/wp/2021/english/wpiea2021121-print-pdf.pdf
9. Lewis-Beck and Stegmaier 2013, vote and popularity functions: https://ideas.repec.org/a/kap/pubcho/v157y2013i3p367-385.html ; Lewis-Beck and Paldam 2000: https://www.academia.edu/1010592/Economic_Voting_An_Introduction
10. Berlemann and Enkelmann 2014: https://econpapers.repec.org/RePEc:eee:poleco:v:36:y:2014:i:c:p:41-54
11. Stegmaier and Lewis-Beck, Hungarian forecasts: https://iro.uiowa.edu/esploro/outputs/journalArticle/Learning-the-Economic-Vote-Hungarian-Forecasts/9984025544202771
12. Plesz 2020, Hungary: https://www.uni-corvinus.hu/contents/uploads/2021/01/PoltudOnline%202020_2%20-%20Plesz%20Bendeg%C3%BAz.762.pdf
13. Svačinová 2013, Central Europe: https://journals.muni.cz/cepsr/article/download/4510/3576/6193
14. Hajnal 2024: https://unipub.lib.uni-corvinus.hu/10221/1/s11127-024-01175-z.pdf
15. Bojar and Vlandas 2021, group-specific responses: https://journals.sagepub.com/doi/10.1177/0032329221989150 ; press summary: https://ox.ac.uk/node/5522975
16. IZA DP 16416, minimum wage and votes, US: https://docs.iza.org/dp16416.pdf
17. Pop-Eleches and Pop-Eleches: https://www.columbia.edu/~cp2124/papers/voting.pdf
18. Hübscher, Sattler and Wagner 2021: https://ideas.repec.org/a/cup/bjposi/v51y2021i4p1751-1760_24.html
19. Ahrens and Bandau: https://fis.uni-bamberg.de/entities/publication/450dfd12-b3ce-4d11-b953-e6ae8ee85732
20. IMF Working Paper 19/298, tax reforms and re-election: https://www.imf.org/-/media/files/publications/wp/2019/wpiea2019298-print-pdf.pdf.md
21. Brender and Drazen, working paper of the 2008 article: https://en-econ.tau.ac.il/sites/economy_en.tau.ac.il/files/media_server/Economics/foerder/papers/13-2006.pdf
22. Durham thesis on the NHS and voters, with its literature review: https://etheses.durham.ac.uk/id/eprint/15566/1/How-voters-evaluate-public-services--the-case-of-the-National-Health-Service-in-England-1.pdf
23. Crime and US Congress: https://blogs.lse.ac.uk/usappblog/2017/11/09/how-playing-on-public-concerns-about-crime-became-republicans-electoral-trump-card
24. Inequality and incumbents, 2024: https://econpapers.repec.org/RePEc:bla:ecopol:v:36:y:2024:i:1:p:245-274
25. Redistribution preferences and incumbents, 2021: https://link.springer.com/10.1057/s41295-021-00249-2
26. Bartels 2007, chapter draft: https://www.princeton.edu/~piirs/events/Bartels_paper.pdf
27. Han 2021, housing prices, Canadian Journal of Political Science: https://www.cambridge.org/core/product/D972C4A7504D25A37A4B455516AC7F8F/core-reader (link matched from the search list)
28. House prices, UK: https://www.sussex.ac.uk/research/full-news-list?id=48432
29. Roy 2024, Poland: https://ps.stat.gov.pl/PS/2024/4/gus_ps_2024_04_sebastian_a._roy_when_public_policy_matters_public_intervention.pdf
30. Laub and Kalweit 2021, Germany: https://ideas.repec.org/p/zbw/vfsc21/242440.html
31. US owner polls: https://www.cnbc.com/2024/02/22/a-majority-of-americas-business-owners-support-minimum-wage-increase.html/ and https://news.gallup.com/poll/165995/small-business-owners-split-raising-minimum-wage.aspx
32. Nannestad and Paldam 1997: https://ideas.repec.org/a/eee/poleco/v13y1997i1p81-99.html
33. Enkelmann 2013, Germany: https://pubdata.leuphana.de/bitstreams/2976f1d3-2fd0-44b0-acf4-ffdb3e14b8ab/download
34. Bechtel and Hainmueller 2011: https://www.mit.edu/~jhainm/Paper/elbe.pdf
35. Healy and Lenz 2014: https://blogs.lse.ac.uk/usappblog/2014/02/06/a-psychological-bias-helps-to-explain-why-voters-focus-on-the-election-year-economy
36. Századvég and Tárki, May 2006: https://infostart.hu/belfold/2006/05/12/a-szazadvegnel-tarol-az-mszp
37. June 2006 poll: https://infostart.hu/belfold/2006/07/06/csokkent-a-kormanypartok-tamogatottsaga-55923/amp
38. Tárki, January 2007: https://infostart.hu/belfold/2007/01/24/tarki-nyilik-az-ollo-az-mszp-es-a-fidesz-kozott-100605
39. Tárki, January 2008: https://infostart.hu/belfold/2008/01/30/hanyat-szamolnak-meg-az-mszp-re-177550
40. Irish Times, November 2008: https://www.irishtimes.com/news/collapse-in-support-for-government-1.909769 and https://www.irishtimes.com/news/satisfaction-with-government-drops-to-18-1.831534
41. Irish general election 2011: https://en.wikipedia.org/wiki/2011_Irish_general_election
42. Greek election, May 2012: https://en.wikipedia.org/wiki/May_2012_Greek_parliamentary_election
43. Portuguese election 2011: https://en.wikipedia.org/wiki/2011_Portuguese_legislative_election
44. Latvian election 2010: https://en.wikipedia.org/wiki/2010_Latvian_parliamentary_election
45. Stegmaier and Lewis-Beck 2011, Shocks and oscillations: https://iro.uiowa.edu/esploro/outputs/journalArticle/Shocks-and-oscillations-The-political-economy/9984025663702771
46. Bremer and Bürgisser 2022, Do citizens care about government debt?: https://research.ceu.edu/en/publications/do-citizens-care-about-government-debt-evidence-from-survey-exper/
47. Jürgens 2026, opinions about debt in Germany: https://madoc.bib.uni-mannheim.de/72037/ (address shortened from the search result)
48. Bordignon, Gatti and Turati 2025, debt information in Italy: https://centridiricerca.unicatt.it/cifrel-cifrel_wp_2025_02.pdf
49. Budapest Institute, income inequality and taxes in Hungary: https://budapestinstitute.eu/index.php/projects/datasheet/income_inequalities_evaluation/en
