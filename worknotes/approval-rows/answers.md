# Approval rows for the new income groups: answers

**Status:** round 1 (questions 155 to 160) was answered on 2026-12-24. Its outcomes are being built; round 2 (161 to 165, the sizes Claude chose inside those answers) was answered the same day: all defaults.
**Related:** [questions and research](questions.md), [voters](../../docs/design/voters.md), [budget](../../docs/design/budget.md).

Temporary file, deleted with its folder when the designer closes the step.

## Round 2, asked 2026-12-24 (questions 161 to 165)

**The designer's answer, word for word:**

> 161-165 all default

**Outcome:** the low group's VAT row is −1.55 points of approval per point (161); the low group gets −0.5 per point of the income tax rate and +0.22 per 1% of pay with its partner row (162); the deficit's hit uses the existing shape that grows with the square of the deficit, the deficit's scale reaches −15% of GDP, and a true exponential shape goes to the backlog (163); the middle strength, with the high group a third more and business owners as the middle group (164); the debt costs the low and middle groups 0.5 points of approval per 10 points of GDP and the high group 3 (165). The exact weights follow from the measurements in `questions.md`.

**The round as it was asked:**

Asked in chat on 2026-12-24, while the measurements run. Your answers to round 1 give the direction; the sizes below are Claude's. A skipped question takes its default, and the defaults are built and marked as Claude's sizes in [voters](../../docs/design/voters.md).

**161. How much weaker is the low group's VAT row?** You said: between today and the mix.
- Today it is −2 points of approval per point of VAT; the mix was −1.1.
- **Default: −1.55, the midpoint.** The other six rows of the low group stay.

**162. How strongly does the low group feel the income tax rate and its pay?** You said: some effect from the rate, and pay scaled so that the two together are sensible.
- **Default: −0.5 points of approval per point of the rate,** half the middle group's −1, and **+0.22 per 1% of pay,** half of what round 1 proposed, with the partner row that cancels ordinary growth.
- Round 1 measured −0.5 with the full pay row: income tax to 20% then cost 7.6 points of vote, against 5.5 today. With half the pay row it should cost about 7 (own estimate; the measurement follows).

**163. Which shape does the deficit's hit get?** You said: non-linear, exponential.
- The game has four shapes, and none is an exponential. The nearest gives a hit that grows with the square of the deficit: each further point of deficit costs more than the one before.
- **A. Use that shape.** Data only, nothing new in the engine.
- **B. Add a true exponential shape.** A small engine change with its own approval; steeper at the far end.
- **Default: A now,** and B noted in the backlog.
- Either way the deficit's scale has to grow from −10% to −15% of GDP. Today everything past 10% costs nothing more, and the best plans end at 11 to 13%. The interest rule keeps its size per point, but it would then also read the deficits between 10 and 15%.

**164. How hard does the deficit hit?** You said: all income groups, slightly more for higher incomes, maybe business owners.
- Three strengths are being measured. **Default: the middle one.** Against today's deficit of 4.7% of GDP, a deficit of 10% costs the low and middle groups about 5 points of approval and one of 13% about 9; the high group a third more; business owners as the middle group. (Own arithmetic; the measured figures follow.)
- The high group's present row (+3 per point of GDP, a straight line) is replaced by the new one.

**165. How hard does the debt hit?** You said: a small general impact, much more on high incomes only.
- **Default:** every 10 points of GDP of debt cost the low and middle groups 0.5 points of approval and the high group 3. The debt crisis keeps its 8 points on everyone.

## Round 1, asked 2026-12-24 (questions 155 to 160)

**The designer's answers, word for word:**

> Punishing policies moved back and forth will not help for as long as the game is one election long, but will if it's more, as one has to rebalance after pre-election spending
>
> Note on next steps:
> 1. Done
> 2. Answered below
> 3-4. Both can be closed after saving all important items to docs and roadmap
> 5. After incorporating these answers, wrap up everything in a way that this chat can be closed and a new one opened (any clarifications ask inline during other agents' run), and I will do the GitHub pages as well with the new push
>
> 155. Weaken the VAT a bit (somewhere inbetween A and B), don't change others yet. Let's see how balances will look like when we add some new things
> 156-157. Politically what you recommend just doesn't really click, low-income people would definitely be reactive enough to a proposed tax hike/cut even if other effects would balance out their pay, so I'd say have some effect on 157 and scale 156 to an extent where the two together is sensible
> 158. Option A. The reason I resized the groups is because the 75th percentile of a Hungarian earner is less than median of an average EU citizen as per PPP so 60-90th percentile is nowhere near rich people, they are actually the bang average middle class
> 159. I think what should happen is that the yearly deficit (per GDP) has a non-linear (exponential) hit across all income groups (slightly more for higher income possibly, maybe business owners, later to educated) while the cumulative GDP debt should have a small general impact, much more only on the high-income people
> 160. Default

**The round as it was asked:**


**Why this round.** The income groups were thirds and are now the lower 60%, the next 30% and the top 10% of adults (D-177). The rows that say what each group cares about were written for thirds. You said: change them.

**What a row does.** It says how many points a group's approval moves when a figure moves. The vote then counts each group by its size, so a row on the low group now weighs almost twice as much as before, and a row on the high group less than a third.

**How to read the numbers**
- "Points" are points of the vote, unless the text says points of approval.
- Every measured number comes from the real game, played on copies of Hungary. Unless a line says otherwise, a move is made in turn 1 on the steady path and compared with doing nothing.
- "In turn 1" is the vote right after the move. "At the election" is the vote in turn 16, with the move kept.
- Each option was measured alone, with the other questions left as today. The package of all leanings is at the end of the round.

**Out of this round:** deficit rules, market reactions, costs that grow by themselves, and voters punishing a change of direction. They belong to the later repair of the budget's pressure.

### 155. How strongly should the low group feel the seven things it already cares about?

The seven are family benefits, the minimum wage, VAT, poverty, housing costs, inequality and inflation. Their sizes were meant for the poorest third. Now the group also holds people from the old middle third, who had weaker rows for housing costs and inflation, and none for the other five.

- **A. Keep the sizes.** Choose this if a teacher's household at the 55th percentile should care about benefits and VAT as much as the poorest do.
- **B. Mix the two old groups.** Of the new low group, 56% come from the old low third and 44% from the old middle third. Each row becomes that mix of its two old sizes. Choose this if the same people should keep the same tastes, and only the border has moved.
- **C. Carry every old row across, for all three groups.** The same arithmetic, applied to everything. This also fixes pay, income tax, the middle group and the balance, so the later questions would fall away. Choose this to get back the game as it voted with thirds. The price: 13 rows on the low group instead of 7, and a middle group that hardly cares about pay.

| Points of vote | A (today) | B | C |
|---|---|---|---|
| VAT to 23%, in turn 1 | +6.6 | +4.8 | +4.6 |
| VAT to 23%, at the election | +3.5 | +2.0 | +1.2 |
| Benefits +300 bn, in turn 1 | +2.4 | +1.6 | +1.6 |
| Income tax to 20%, in turn 1 | −5.5 | −5.5 | −6.5 |
| Corporate tax to 14%, in turn 1 | −0.7 | −0.7 | −1.3 |

**Claude's leaning, the proposed default: B.** It rests on simple arithmetic instead of taste, and it is the one change here that clearly weakens VAT and giveaways.

### 156. Should the low group react to pay?

Today it has no row for pay. Yet 47% of the group are employees, against 60% in the middle group, which has a pay row of +0.6 points of approval per 1% of pay. Low-paid employees feel pay today only through their other group (private employees).

A pay row needs a partner row that cancels ordinary growth, as the other pay rows have. Otherwise approval would rise by itself every year.

- **A. No row.** Choose this if feeling pay once, as an employee, is enough.
- **B. +0.45 points of approval per 1% of pay.** The middle group's size, scaled down by the share of employees.
- **C. +0.55 per 1%, the same as the middle group.** Choose this if pay should matter equally to everyone below the top 10%.

| Points of vote | A (today) | B | C |
|---|---|---|---|
| Income tax to 20%, in turn 1 | −5.5 | −6.6 | −6.8 |
| Income tax to 10%, in turn 1 | +5.2 | +6.3 | +6.6 |
| Doing nothing, downturn path | 46.7% | 46.1% | 45.9% |

**Claude's leaning, the proposed default: B.** Pay has strong evidence and is too weak today: 1% of pay is worth about 0.3 points, against about 0.9 in the best US study. B brings it to about 0.5 (own arithmetic). The cost: income tax becomes a stronger lever both ways, so tax cuts pay more and tax rises hurt more.

### 157. Should the low group also react to the income tax rate itself?

A higher rate already lowers take-home pay. So with a pay row, the low group feels the tax through its pay. A row on the rate would come on top. Private employees and the middle group have both.

- **A. No row on the rate.** The tax is felt through pay only.
- **B. −0.5 points of approval per point of the rate,** half the middle group's.
- **C. −1 per point,** the same as the middle and high groups.

| Points of vote, with the pay row 156 B in place | A | B | C |
|---|---|---|---|
| Income tax to 20%, in turn 1 | −6.6 | −7.6 | −8.7 |
| Income tax to 10%, in turn 1 | +6.3 | +7.4 | +8.5 |
| "Cut taxes" strategy, steady path | 50.3% | 51.3% | 52.4% |

**Claude's leaning, the proposed default: A.** With the pay row, raising the income tax by 1% of GDP costs about 3.5 points; the evidence gives about 2.6 for a tax package of that size. B and C move further away from it, and make the tax cut an even better gift. If you want no pay row (156 A), B is the sensible way to let the group feel the tax at all.

### 158. Does the middle group keep its list?

It is now the 60th to 90th percentile: better off than the old middle third. About three quarters of it (78%) come from the old high third. Its list is pay, PISA scores, good health, the income tax, housing costs, crime and inflation.

The high group needs no such question. The top 10% were all in the old high third, so their rows still describe them.

- **A. Keep the list and the sizes.** Choose this if a well-paid employee should still care about pay, schools and health.
- **B. Drop housing costs.** Most people at this level probably own their home, and the evidence even leaves the sign open for owners. It changes almost nothing (at most 0.1 points on every move measured).
- **C. Use the mix from 155 for this group too.** Pay, schools, health, housing and inflation shrink to about a fifth, and a corporate tax row appears. Income tax to 20% then costs 4.8 in turn 1 instead of 5.5, and corporate tax to 14% costs 1.3 instead of 0.7.

**Claude's leaning, the proposed default: A.** C follows the arithmetic, but it copies a gap: the old high third had no pay row, although 60% of today's middle group are employees. B is harmless and also buys nothing.

### 159. Who else should care about the budget balance?

Today only the high group does. [Earlier decisions: the high group is the one group that rewards a smaller deficit (D-085), and besides it only the interest rate and the debt crisis hold borrowing back (D-150).] With thirds, one point of GDP on the balance was worth 0.7 points. Now it is 0.19.

- **A. Only the high group.** Choose this if the budget should press through money and crises, not through voters.
- **B. The middle group too, at half the high group's strength:** +1.5 points of approval per point of GDP.
- **C. The middle group more strongly:** +2.3 per point. This gives back the strength the balance had with thirds.
- **D. All three groups:** high +3, middle +1.5, low +1. Choose this if every voter should mind a deficit. No evidence was found for the low group.

| Measured | A (today) | B | C | D |
|---|---|---|---|---|
| One point of GDP on the balance, points of vote | 0.19 | 0.49 | 0.66 | 0.90 |
| Doing nothing, steady | 50.0% | 49.9% | 49.8% | 49.6% |
| Doing nothing, downturn | 46.7% | 45.8% | 45.3% | 44.7% |
| "Cut taxes", steady | 48.9% | 47.8% | 47.1% | 46.2% |
| "Raise income tax", steady | 43.5% | 43.8% | 43.9% | 44.0% |

- **None of them stops the giveaways.** The balance is read on a scale that ends at −10% of GDP. The best plans end at −11 to −13%, and everything past −10% costs nothing more. The real brake has to come with the later repair.
- **No row for the debt is proposed.** The debt crisis already takes 8 points of approval from every group, and the debt moves slowly. A row on the debt was not measured.

**Claude's leaning, the proposed default: B.** Prudence gets a wider audience. The evidence is weak and disputed, so the row stays small. C is the choice if you want back exactly what the balance was worth before.

### 160. Should the starting point be worked out again, so that the vote still starts at a tie?

Every group starts from what today's policies give it, and then all are shifted by one common amount so that the vote starts at 50%. Smaller rows change that sum: today's 27% VAT annoys the low group less with 155 B, so without a new shift the game would start at 53.4%.

- **A. Work it out again, tie at the start.** The rule as it is today. The shift goes from −0.11 to −2.62 with 155 B. Doing nothing then ends at 49.7% on the steady path, just short of winning.
- **B. Keep −0.11.** The player starts at 53.4%, and doing nothing wins on three of the four paths (53.2, 55.1 and 51.1%; downturn 48.7%).
- **C. Set the tie at the election instead:** doing nothing on the steady path ends at exactly 50.0%. The shift is −2.44 and the vote starts at 50.2%.

(B and C were measured with the whole package below.)

**Claude's leaning, the proposed default: A.** It keeps your rule. It also fits "a bit less easy": doing nothing no longer wins on the steady path. C differs by only 0.2 to 0.3 points.

### All leanings together

155 B, 156 B, 157 A, 158 A, 159 B, 160 A. Compared with two others in quick balance runs:

| Measured | Today | Rows added only | **The leanings** | 155 C |
|---|---|---|---|---|
| Doing nothing: steady | 50.0% | 49.8% | **49.7%** | 49.6% |
| upswing | 51.5% | 51.8% | **51.7%** | 51.6% |
| slowdown | 48.4% | 47.6% | **47.6%** | 47.5% |
| downturn | 46.7% | 45.2% | **45.2%** | 45.2% |
| Best plan found (four paths) | 79–87% | 79–87% | **73–81%** | 72–79% |
| Random plans that win, steady | 53% | 50% | **41%** | 36% |
| Random plans that win, downturn | 20% | 13% | **8%** | 6% |
| "Help the poor", steady | 57.4% | 57.4% | **54.3%** | 53.0% |
| "Gifts late", steady | 57.2% | 56.7% | **55.2%** | 54.8% |
| "Raise income tax", steady | 43.5% | 42.4% | **42.4%** | 42.9% |

- "Rows added only" is 156 B and 159 B with the old sizes kept (155 A).
- **What it does:** the best plans lose about 6 points and careless play wins less often. The fall of the best plans comes from 155 alone; the new rows help only against careless play, mostly on the downturn path.
- **What it does not do:** giving money away still wins by a landslide, and repairing the budget with the income tax gets about one point worse.

