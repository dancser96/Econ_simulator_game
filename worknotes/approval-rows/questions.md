# Approval rows for the new income groups: questions and research

**Status:** round 1 (questions 155 to 160) was answered on 2026-12-24 (`answers.md`). Round 2 (161 to 165, the sizes Claude chose inside those answers) was answered the same day, all defaults. No question is open. The result (section 9, package P0+M) is in the game's data, and its lasting facts are in [voters](../../docs/design/voters.md) and [budget](../../docs/design/budget.md). The next free number is 166.
**Related:** [voters](../../docs/design/voters.md) (the groups, today's rows, the evidence), [roadmap](../../docs/roadmap.md) (what the balance runs found), [balance runs](../../docs/balance-runs.md) (how a copy is played), [budget](../../docs/design/budget.md) (the debt crisis).

## Round 2: the sizes inside your answers (questions 161 to 165)

Answered on 2026-12-24 with "161-165 all default"; see `answers.md`.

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

## Round 1

Answered on 2026-12-24; see `answers.md`.

## Research

### 1. Today's rows

Points of approval, from `data/hungary/effects.csv`. All 44 weights in `voters.md` match the file (compared by script).

| Figure | Low | Middle | High |
|---|---|---|---|
| Net earnings, per 1% | – | +0.6 | – |
| Income tax, per point | – | −1 | −1 |
| VAT, per point | −2 | – | – |
| Corporate tax, per point | – | – | −0.8 |
| Benefits, per 100 bn | +1.4 | – | – |
| Minimum wage, per point | +1 | – | – |
| Inflation, per point | −1.5 | −0.75 | – |
| Poverty, per point | −1.5 | – | – |
| Inequality, per Gini point | −1.1 | – | – |
| Housing costs, per point | −0.9 | −0.7 | – |
| Good health, per point | – | +1.1 | – |
| PISA score, per point | – | +0.3 | – |
| Crime, per 100 crimes | – | −0.7 | −0.7 |
| Balance, per point of GDP | – | – | +3 |

The middle group also has the partner row that cancels ordinary pay growth (A43). The debt crisis takes 8 from all three.

### 2. Who is in each income group

Own arithmetic from the fifteen shares in `voters.yaml`, % of each income group. The split by income is itself an estimate (`voters.md` → Evidence).

| | Low | Middle | High |
|---|---|---|---|
| Pensioners | 33 | 21 | 13 |
| Private employees | 33 | 44 | 36 |
| Public employees | 14 | 16 | 10 |
| Business owners | 4 | 8 | 29 |
| Out of work | 17 | 10 | 12 |
| *Employees together* | *47* | *60* | *46* |

Of all employees, 55% are in the low group. So the low group holds most employees, but employees are not quite half of it.

### 3. What the evidence says about sizes

From `voters.md` → Evidence; the numbers in brackets are its sources.
- **Pay: strong.** +3.6 points of US vote share per point of yearly growth in real income over a four-year term [7], so about 0.9 per 1% of pay (own reading). The game gives 0.3 (+1.5 for +5%).
- **Income tax: medium, disputed.** A tax package of 1% of GDP costs 2.6 points [8]. In the game it is 2.9 today, and 3.5 with 156 B (own: 2.9 × 6.55 ÷ 5.45). In Hungary, changes in a person's own income tax had no detectable effect [14].
- **VAT: disputed.** Marginal in one study [19], stronger than the income tax in another [20]. Per 1% of GDP the game gives 4.5 in the first year; 155 B makes that about 3.3 (own: scaled by the measured change of VAT to 30%, −4.76 to −3.54).
- **Benefits and minimum wage:** cash is the strongest lever, *among those who receive it* [16, 17]. The minimum wage gained votes *among those affected* in Poland [29]. Both speak for smaller rows in a wider group.
- **Poverty and housing costs:** no evidence. **Inequality:** weak.
- **The balance: disputed.** Rewarded in one study [21], punished in another [20]. Which income groups reward it was listed there as not found.

**Looked up for this round** (2026-12-24)
- Bremer and Bürgisser, survey experiments in Germany, Italy, Spain and the UK: support for cutting the debt is high in principle and falls sharply once people see what it costs. No result by income was found. (snippet; the full text refused the download)
- A German study reports, from earlier surveys, that richer people say they are more open to paying taxes to reduce the debt. (snippet, second-hand)
- An Italian experiment: telling people about the debt raises concern, but not support for reducing it urgently; the effect is larger among people with high incomes. (snippet)
- VAT in Hungary weighs more on poorer households, relative to income. The page gives no VAT figures by income tenth. (read)

Taken together: a small balance row that gets weaker down the income ladder fits. A strong one does not.

### 4. The mix behind 155

Own arithmetic. It assumes that tastes were the same everywhere inside an old third.
- New low (0–60) = old low third (33.3) + 26.7 points of the old middle third: 55.6% and 44.4%.
- New middle (60–90) = 6.7 points of the old middle third + 23.3 of the old high third: 22.2% and 77.8%.
- New high (90–100) = old high third only.
- Check in the game: with the full mix (155 C) one point on the balance is worth 0.68 points and corporate tax to 14% costs 1.33. With thirds, `voters.md` gives 0.7 and 1.3.

### 5. The candidate rows

Format: `source,target,weight,curve,threshold,lag,phase_in,instant_share,notes`. All use existing figures. "Changed" lines replace the row with the same source and target.

**155 B, changed**

```csv
family_benefits,approval_low_income,14,linear,,,,,A22: +0.8 per 100 bn
minimum_wage,approval_low_income,14,linear,,,,,A23: +0.55 per point
vat,approval_low_income,-22,linear,,,,,A24: -1.1 per point of the rate
poverty,approval_low_income,-20,linear,,,,,A25: -0.9 per point
housing_costs,approval_low_income,-18,linear,,,,,A26: -0.8 per point
gini,approval_low_income,-8,linear,,,,,A27: -0.6 per Gini point
inflation,approval_low_income,-31,linear,,,,,A38: -1.15 per point
```

**155 C, changed** (the high group's rows stay)

```csv
family_benefits,approval_low_income,13.9,linear,,,,,A22
minimum_wage,approval_low_income,13.9,linear,,,,,A23
vat,approval_low_income,-22.2,linear,,,,,A24
poverty,approval_low_income,-19.4,linear,,,,,A25
housing_costs,approval_low_income,-17.8,linear,,,,,A26
gini,approval_low_income,-8.3,linear,,,,,A27
inflation,approval_low_income,-31.1,linear,,,,,A38
net_earnings,approval_middle_income,11.1,linear,,,,,A28
pisa,approval_middle_income,4.4,linear,,,,,A29
good_health,approval_middle_income,5.6,linear,,,,,A30
housing_costs,approval_middle_income,-3.3,linear,,,,,A32
inflation,approval_middle_income,-4.4,linear,,,,,A39
usual_pace,approval_middle_income,-10.1,linear,,6,12,,A43
```

**155 C, new** (`income_tax` and `crime` on the middle group keep their sizes)

```csv
net_earnings,approval_low_income,22.2,linear,,,,,new
usual_pace,approval_low_income,-20.1,linear,,6,12,,new
income_tax,approval_low_income,-13.3,linear,,,,,new
crime,approval_low_income,-17.8,linear,,,,,new
pisa,approval_low_income,8.9,linear,,,,,new
good_health,approval_low_income,11.1,linear,,,,,new
balance_share,approval_middle_income,28,linear,,,,,new
corporate_tax,approval_middle_income,-15.6,linear,,,,,new
```

**156 B, new**

```csv
net_earnings,approval_low_income,40,linear,,,,,+0.45 per 1% of pay
usual_pace,approval_low_income,-36.2,linear,,6,12,,ordinary pay growth does not lift approval
```

**156 C, new**

```csv
net_earnings,approval_low_income,50,linear,,,,,+0.55 per 1% of pay
usual_pace,approval_low_income,-45.3,linear,,6,12,,ordinary pay growth does not lift approval
```

**157 B or C, new** (one of the two)

```csv
income_tax,approval_low_income,-15,linear,,,,,-0.5 per point of the rate
income_tax,approval_low_income,-30,linear,,,,,-1 per point of the rate
```

**158 B:** delete the row `housing_costs,approval_middle_income` (measured with its weight at 0). **158 C:** the lines of 155 C whose target is `approval_middle_income`, without `balance_share`.

**159 B or C, new** (one of the two)

```csv
balance_share,approval_middle_income,18,linear,,,,,+1.5 per point of GDP
balance_share,approval_middle_income,28,linear,,,,,+2.3 per point of GDP
```

**159 D:** the first line of 159 B, and:

```csv
balance_share,approval_low_income,12,linear,,,,,+1 per point of GDP
```

**160:** the `start` of all eight approvals in `variables.yaml`: 49.89 today, 47.38 for the package of leanings, 47.56 for 160 C with that package.

### 6. The measurements

**The start and doing nothing.** "Before" is the vote at turn 0 with the old shift, "Shift" the one that brings it back to a tie. The path columns are the vote at the election after doing nothing, with the new shift. "Balance" is what one point of GDP is worth in points of vote.

| Copy | Before | Shift | Steady | Up | Slow | Down | Balance |
|---|---|---|---|---|---|---|---|
| Today | 49.99 | −0.11 | 50.0 | 51.5 | 48.4 | 46.7 | 0.19 |
| 155 B | 53.44 | −2.62 | 50.0 | 51.4 | 48.4 | 46.7 | 0.20 |
| 155 C | 56.33 | −4.73 | 49.6 | 51.6 | 47.5 | 45.2 | 0.68 |
| 156 B | 49.99 | −0.11 | 50.0 | 51.7 | 48.2 | 46.1 | 0.19 |
| 156 C | 49.99 | −0.11 | 50.0 | 51.7 | 48.1 | 45.9 | 0.19 |
| 157 B, with 156 B | 52.06 | −1.62 | 50.0 | 51.7 | 48.1 | 46.0 | 0.19 |
| 157 C, with 156 B | 54.16 | −3.14 | 50.0 | 51.7 | 48.1 | 46.0 | 0.20 |
| 158 B | 49.99 | −0.11 | 50.0 | 51.5 | 48.4 | 46.7 | 0.19 |
| 158 C | 51.05 | −0.89 | 50.0 | 51.4 | 48.5 | 47.0 | 0.19 |
| 159 B | 49.99 | −0.11 | 49.9 | 51.6 | 47.9 | 45.8 | 0.49 |
| 159 C | 49.99 | −0.11 | 49.8 | 51.7 | 47.6 | 45.3 | 0.66 |
| 159 D | 49.99 | −0.11 | 49.6 | 51.8 | 47.2 | 44.7 | 0.90 |
| Rows added only | 49.99 | −0.11 | 49.8 | 51.8 | 47.6 | 45.2 | 0.49 |
| **The leanings** | 53.44 | −2.62 | 49.7 | 51.7 | 47.6 | 45.2 | 0.50 |

Doing nothing ends with a deficit of 5.35% of GDP on the steady path, against 4.75% at the start. That is why a row on the balance pulls it slightly below 50.

**Single moves,** in points of vote against doing nothing, steady path: in turn 1 / at the election.

| Copy | VAT 23% | Income tax 20% | Benefits +300 | Corporate tax 14% |
|---|---|---|---|---|
| Today | +6.6 / +3.5 | −5.5 / −6.5 | +2.4 / +3.0 | −0.7 / −1.3 |
| 155 B | +4.8 / +2.0 | −5.5 / −6.5 | +1.6 / +2.0 | −0.7 / −1.3 |
| 155 C | +4.6 / +1.2 | −6.5 / −6.8 | +1.6 / +1.8 | −1.3 / −1.7 |
| 156 B | +6.6 / +3.6 | −6.6 / −7.8 | +2.4 / +3.0 | −0.7 / −1.4 |
| 156 C | +6.6 / +3.6 | −6.8 / −8.1 | +2.4 / +3.0 | −0.7 / −1.4 |
| 157 B, with 156 B | +6.6 / +3.6 | −7.6 / −8.9 | +2.5 / +3.0 | −0.7 / −1.4 |
| 157 C, with 156 B | +6.6 / +3.6 | −8.7 / −9.9 | +2.5 / +3.0 | −0.7 / −1.4 |
| 158 B | +6.6 / +3.5 | −5.4 / −6.5 | +2.4 / +3.0 | −0.7 / −1.3 |
| 158 C | +6.3 / +3.4 | −4.8 / −5.8 | +2.4 / +2.9 | −1.3 / −1.8 |
| 159 B | +6.6 / +3.0 | −5.5 / −6.1 | +2.4 / +2.9 | −0.7 / −1.1 |
| 159 C | +6.6 / +2.7 | −5.5 / −5.9 | +2.4 / +2.8 | −0.7 / −1.1 |
| 159 D | +6.6 / +2.4 | −5.5 / −5.6 | +2.4 / +2.7 | −0.7 / −1.0 |
| Rows added only | +6.6 / +3.1 | −6.6 / −7.4 | +2.4 / +2.9 | −0.7 / −1.3 |
| **The leanings** | +4.8 / +1.6 | −6.6 / −7.4 | +1.6 / +1.9 | −0.7 / −1.3 |

The "today" figures for turn 1 are the ones in `voters.md` (+6.57, −5.45, +2.44, −0.66).

**The quick balance runs** (seed 1, about 4 minutes each). "Loss without VAT" is the middle result of the free searches less the middle result of the searches that may not touch VAT.

| | Today | Rows added only | The leanings | 155 C |
|---|---|---|---|---|
| Best plan found: steady | 85.7 | 86.6 | 79.6 | 77.7 |
| upswing | 87.2 | 86.4 | 80.1 | 79.0 |
| slowdown | 83.4 | 83.1 | 75.6 | 75.1 |
| downturn | 78.7 | 78.6 | 72.4 | 71.3 |
| Today's best plans, played again: steady | 85.7 | 85.7 | 79.2 | 77.1 |
| upswing | 87.2 | 87.3 | 80.6 | 78.5 |
| slowdown | 83.4 | 83.2 | 77.2 | 75.3 |
| downturn | 78.7 | 78.1 | 72.8 | 71.6 |
| Random plans that win: steady | 53 | 50 | 41 | 36 |
| upswing | 61 | 60 | 55 | 53 |
| slowdown | 38 | 32 | 23 | 20 |
| downturn | 20 | 13 | 8 | 6 |
| Loss without VAT, over the paths | 3.4–6.8 | 4.1–5.7 | 3.0–3.8 | 2.8–4.8 |

- For the round's table the better of "best plan found" and "today's best plan played again" was taken. On some paths today's plan beats the new search, so the search missed a better plan.
- The best plans keep their shape under every option: income tax to 10 to 12%, benefits raised, VAT cut just before the election, a deficit of 11 to 13% of GDP at the end.

**How each number was measured**
- **Copies:** `runs/approval_<name>/`, copied from `data/hungary` on 2026-12-24 and played with the project's own runner. The leanings are `approval_lean_s`, "rows added only" is `approval_add`, 155 C is `approval_mixture`.
- **Shift:** the common start was changed until the real vote at turn 0 was within 0.01 of 50%, with two decimals kept.
- **Doing nothing and the named strategies:** the batch command on all four paths.
- **Single moves:** the batch command, with the opening political capital raised from 4 to 12 for the measurement, so that every move could be made in full in turn 1.
- **One point on the balance:** the approval starts were raised by what one point of GDP gives, and the vote at turn 0 was read. It holds near a tie and inside the scale of −10 to +2%.
- **Quick runs:** `uv run --locked balance/balance_run.py quick --scenario ../runs/approval_<name>`; tables in `runs/runs/approval_<name>-quick/`. "Today" is the existing `runs/balance/hungary-quick`, whose fingerprint matches today's data and code.

### 7. What is unverified

- **The mix in 155 assumes even tastes inside each old third.** Nobody measured that. It probably understates how much people just above the poorest third care about benefits.
- **The quick runs are small:** 12 free searches per path, and 4 per frozen policy. Many frozen searches ended *above* the free ones, by up to 4.5 points, so differences of a few points between two options are noise. The 6-point drop is confirmed by playing the same plans again. No full run was made.
- **That most of the middle group own their home** is a guess, not looked up.
- **Which income groups care about the deficit** still has no source that was read in full.
- **The other combinations of answers** were not measured. The shift must be worked out again for whatever is chosen.

### 8. Sources

The numbered sources are in `voters.md` → Sources. New ones, looked up 2026-12-24:
- Bremer and Bürgisser 2022, Do citizens care about government debt?: https://research.ceu.edu/en/publications/do-citizens-care-about-government-debt-evidence-from-survey-exper/ (snippet)
- Jürgens 2026, on opinions about debt in Germany: https://madoc.bib.uni-mannheim.de/72037/ (snippet; address shortened from the search result, not opened)
- Bordignon, Gatti and Turati 2025, debt information in Italy: https://centridiricerca.unicatt.it/cifrel-cifrel_wp_2025_02.pdf (snippet)
- Budapest Institute, income inequality and taxes in Hungary: https://budapestinstitute.eu/index.php/projects/datasheet/income_inequalities_evaluation/en (read)

### 9. Round 2: the measurements

Measured on 2026-12-24 on copies, with the project's own runner, in the same ways as section 6. "Today" is the game before any of these changes. Nothing under `data/hungary/` was changed for the measurements; P0+M was applied afterwards.

**The findings**
1. **The landslide survives every strength.** The best plans get 77 to 86% with the middle strength M, against 80 to 87% with the base P0.
2. **The hit works against careless play, mostly in bad times.** With M, "cut taxes" on the downturn path falls from 46.3 to 40.8%, and random plans win there 11% of the time in place of 16%.
3. **Repairing the budget is still not rewarded.** "Raise income tax" on the steady path gets 42.0% with M, against 41.8% with P0 and 43.5% today.
4. **The best plans do not simply dodge the hit.** They run deficits of about 5 to 9% in the second and third year and about 10% before the election. They accept the loss, because the gifts bring more.

**The packages**
- **P0:** the low group's weaker VAT row, its new income tax and pay rows, and the shift.
- **P0+S, P0+M, P0+L:** P0 with the deficit rows at three strengths, the debt rows (the same in all three) and the balance's scale down to −15%. The copies are `runs/approval_P0`, `approval_P0S`, `approval_P0M` and `approval_P0L`.

**The weights,** on the scale of −15 to +2%

| Group | S | M | L |
|---|---|---|---|
| Low | 10 | 15 | 22.5 |
| Middle | 10 | 15 | 22.5 |
| High | 13.5 | 20 | 30 |
| Business owners | 10 | 15 | 22.5 |

**Approval lost to the deficit,** against today's 4.75%, for a deficit that stays (the game's own curve code, called with the copies' data). A plus is a gain.

| Deficit, % of GDP | S: low, middle, owners | S: high | M: low, middle, owners | M: high | L: low, middle, owners | L: high |
|---|---|---|---|---|---|---|
| 3 | +0.7 | +1.0 | +1.1 | +1.4 | +1.6 | +2.1 |
| 7 | −1.2 | −1.7 | −1.8 | −2.5 | −2.8 | −3.7 |
| 10 | −3.4 | −4.6 | −5.1 | −6.8 | −7.7 | −10.2 |
| 13 | −6.2 | −8.4 | −9.3 | −12.4 | −14.0 | −18.6 |

- **The shape is confirmed.** With M, the step from 5 to 6% costs the low group 0.8 points and the step from 12 to 13% costs 1.5. From 15% on nothing more is lost.
- **The reward for saving is small near today's deficit.** With M, the high group gains 0.9 points of approval for the first point saved. Its old row gave 3. Counted over all voters the balance still matters more than before (next table).
- **The debt rows** cost, at a debt of 87% of GDP against today's 74%, 0.6 points for the low and middle groups and 3.8 for the high group (own arithmetic).

**The start, doing nothing and one point on the balance.** The shift is −2.58 in all four packages, because only rows from policies change it. Without it the vote would start at 53.4%.

| Vote after doing nothing | Today | P0 | P0+S | P0+M | P0+L |
|---|---|---|---|---|---|
| Steady | 50.0 | 50.0 | 49.8 | 49.7 | 49.5 |
| Upswing | 51.5 | 51.6 | 51.7 | 51.7 | 51.8 |
| Slowdown | 48.4 | 48.3 | 47.6 | 47.3 | 46.8 |
| Downturn | 46.7 | 46.3 | 45.2 | 44.6 | 43.7 |
| Deficit one point smaller, points of vote | +0.19 | +0.20 | +0.33 | +0.49 | +0.74 |
| Deficit one point larger, points of vote | −0.19 | −0.20 | −0.38 | −0.57 | −0.86 |

Doing nothing ends with a deficit of 5.4% (steady), 4.2% (upswing), 6.6% (slowdown) and 7.7% (downturn). Bad times therefore cost votes twice: through jobs and pay, and through the deficit they cause.

**The named strategies,** vote at the election in %: steady / upswing / slowdown / downturn

| Strategy | P0 | P0+S | P0+M | P0+L |
|---|---|---|---|---|
| Cut services | 45.9 / 47.5 / 44.2 / 42.3 | 46.0 / 47.8 / 44.0 / 41.7 | 46.1 / 48.1 / 43.9 / 41.4 | 46.2 / 48.4 / 43.7 / 40.9 |
| Cut taxes | 49.9 / 62.3 / 48.1 / 46.3 | 48.3 / 61.2 / 45.6 / 42.7 | 47.4 / 60.7 / 44.2 / 40.8 | 46.0 / 59.8 / 42.2 / 38.1 |
| Gifts late | 57.3 / 58.9 / 55.5 / 53.5 | 56.7 / 58.7 / 54.5 / 51.9 | 56.3 / 58.5 / 53.8 / 50.9 | 55.7 / 58.2 / 52.8 / 49.4 |
| Help the poor | 57.5 / 59.2 / 55.8 / 53.8 | 57.3 / 59.2 / 55.1 / 52.7 | 57.1 / 59.2 / 54.7 / 52.0 | 56.9 / 59.3 / 54.2 / 51.0 |
| Raise corporate tax | 48.4 / 50.0 / 46.6 / 44.7 | 48.3 / 50.2 / 46.2 / 43.9 | 48.3 / 50.4 / 46.0 / 43.4 | 48.3 / 50.6 / 45.6 / 42.6 |
| Raise income tax | 41.8 / 43.4 / 40.0 / 38.2 | 41.9 / 43.7 / 39.9 / 37.7 | 42.0 / 44.0 / 39.8 / 37.4 | 42.2 / 44.4 / 39.7 / 36.9 |
| Repair, then gifts | 47.3 / 49.0 / 45.5 / 43.7 | 47.4 / 49.3 / 45.2 / 42.9 | 47.3 / 49.4 / 45.0 / 42.4 | 47.3 / 49.6 / 44.6 / 41.6 |
| Shift from VAT | 43.6 / 45.2 / 41.8 / 39.9 | 43.2 / 45.2 / 41.1 / 38.7 | 43.1 / 45.2 / 40.7 / 38.1 | 42.9 / 45.4 / 40.2 / 37.1 |

**Single moves,** in points of vote against doing nothing, steady path. In turn 1 the four packages give the same figures, because the budget is read one turn late.

| Move | Today, turn 1 | All packages, turn 1 | Today, election | P0 | P0+S | P0+M | P0+L |
|---|---|---|---|---|---|---|---|
| VAT to 23% | +6.6 | +5.9 | +3.5 | +2.8 | +2.2 | +1.8 | +1.3 |
| Income tax to 20% | −5.5 | −7.1 | −6.5 | −8.3 | −7.9 | −7.6 | −7.3 |
| Income tax to 10% | +5.2 | +6.9 | +6.2 | +8.0 | +7.5 | +7.2 | +6.7 |
| Benefits +300 bn | +2.4 | +2.5 | +3.0 | +3.0 | +2.9 | +2.8 | +2.7 |
| Corporate tax to 14% | −0.7 | −0.7 | −1.3 | −1.4 | −1.2 | −1.1 | −1.0 |

**The quick balance runs** (seed 1): P0, P0+M and P0+L. L was the third choice, to see whether even the strongest hit stops the landslide.

| | Today | P0 | P0+M | P0+L |
|---|---|---|---|---|
| Best plan found: steady | 85.7 | 86.0 | 83.7 | 82.3 |
| upswing | 87.2 | 87.2 | 85.9 | 84.8 |
| slowdown | 83.4 | 84.1 | 81.8 | 80.2 |
| downturn | 78.7 | 79.6 | 76.6 | 75.0 |
| Random plans that win: steady | 53 | 48 | 45 | 45 |
| upswing | 61 | 57 | 58 | 59 |
| slowdown | 38 | 34 | 28 | 23 |
| downturn | 20 | 16 | 11 | 8 |
| Loss without VAT, over the paths | 3.4–6.8 | 3.6–5.4 | 3.7–5.1 | 3.8–5.8 |

- "Best plan found" is the best of the package's own search and of the best plans of the other three runs, played again on it. So it can be a little above the run's own table. "Today" is that run's own search only.
- S had no search of its own. The best plans of the other runs get 84.6, 86.6, 82.8 and 77.7% on it.
- VAT stays among the costliest policies to lose; the loss without it is within the noise of the quick runs between the packages.

**The shape of the best plans with P0+M** (the run's own best plan on each path)

| Path | Deficit, turn 8 | Turn 12 | Turn 15 | Turn 16 | Debt at the end | Debt crisis |
|---|---|---|---|---|---|---|
| Steady | 7.5% | 9.2% | 10.3% | 12.0% | 87.4% | Turn 16 |
| Upswing | 6.8% | 8.2% | 9.2% | 11.0% | 83.3% | Never |
| Slowdown | 7.7% | 8.4% | 10.4% | 12.4% | 87.7% | Turn 16 |
| Downturn | 6.9% | 8.0% | 10.0% | 12.1% | 87.4% | Turn 16 |

- **Same recipe as before:** income tax to 10%, benefits up, a higher minimum wage, a 14th month of pension on three paths, and VAT down to 16 to 18% in the last four turns.
- **They pay for the deficit, but cheaply.** The election reads the deficit of turn 15, about 10%. That costs the low group 4 to 6 points of approval.
- **The last turn is a partial dodge.** The step up in turn 16, by about 2 points of GDP, is never read. If it were, the low group would lose another 2.3 to 2.9 points of approval (own arithmetic), less than 2 points of vote.
- **The late gifts pay well.** The same plans without their changes in turn 16 get 5 to 7 points less; without any change from turn 13 on, 10 to 16 points less. They still win then, with 61 to 74%.
- **The debt line still steers them.** On three paths the debt stands at 84.7 to 84.9% in turn 15, just under the 85% that starts the crisis.

**What was checked**
- **The interest rate is unchanged.** Doing nothing gives the same interest rate as before in every turn on all four paths; the largest gap is 0.000000000000002 points. No other figure outside approval moves by more than rounding.
- **Past a deficit of 10% the interest rate now does change.** The old scale stopped there. At 13% the balance row adds 1.65 points to the rate, against 1.05 before.
- **Who else reads the balance's share or its scale:**
  - In the data, only the interest rule and the approval rows.
  - On the screen, the small line chart uses the scale: its lowest height grows from 2.4 to 3.4 points of GDP, so small moves look a little flatter. The quarter's news leaves the figure out.
  - In the harness, the loop number reads the scale through the strength of the rows.
  - In the docs, `budget.md` states the scale of −10 to +2% and the weight −2.4.
- **The tests pass.** All 341 tests, the browser ones included, pass on a copy of the repo with P0+M as Hungary's data. The Python tests were not run on it.
- **The pay row's partner works.** Doing nothing on the steady path, the low group's pay and partner rows together stay within 0.07 points of approval; the middle group's stay within 0.18.

**Applying a package**

*P0, in `effects.csv`.* The first line replaces the row with the same source and target; the other three are new.

```csv
vat,approval_low_income,-31,linear,,,,,A24: -1.55 per point of the rate
income_tax,approval_low_income,-15,linear,,,,,-0.5 per point of the rate
net_earnings,approval_low_income,20,linear,,,,,+0.2 per 1% of pay
usual_pace,approval_low_income,-18.1,linear,,6,12,,with the pay row ordinary pay growth does not lift approval
```

*P0, in `variables.yaml`:* `start: 47.42` for all eight approvals (today 49.89), and the comment above them, "50 - 0.11", becomes "50 - 2.58".

*P0+M, on top of P0, in `effects.csv`.* Delete `balance_share,approval_high_income,36,...` (A34). The first line replaces the interest row; the rest are new.

```csv
balance_share,interest_rate,-3.4,linear,,,24,,Interest rule: a balance better by one point of GDP takes 0.20 points off
balance_share,approval_low_income,15,diminishing,,,,,each further point of deficit costs more: -5 at a deficit of 10% and -9 at 13%
balance_share,approval_middle_income,15,diminishing,,,,,as the low group
balance_share,approval_high_income,20,diminishing,,,,,a third more than the low group
balance_share,approval_business,15,diminishing,,,,,as the low group
debt_share,approval_low_income,-4,linear,,,,,-0.05 per point of GDP
debt_share,approval_middle_income,-4,linear,,,,,-0.05 per point of GDP
debt_share,approval_high_income,-24,linear,,,,,-0.3 per point of GDP
```

*P0+M, in `variables.yaml`:* for `balance_share`, `min: -15` (today −10). The shift stays that of P0.

*P0+S and P0+L:* as P0+M, with these four lines in place of its four deficit rows.

```csv
balance_share,approval_low_income,10,diminishing,,,,,S
balance_share,approval_middle_income,10,diminishing,,,,,S
balance_share,approval_high_income,13.5,diminishing,,,,,S
balance_share,approval_business,10,diminishing,,,,,S
```

```csv
balance_share,approval_low_income,22.5,diminishing,,,,,L
balance_share,approval_middle_income,22.5,diminishing,,,,,L
balance_share,approval_high_income,30,diminishing,,,,,L
balance_share,approval_business,22.5,diminishing,,,,,L
```

**What could not be done with today's figures and curves**
- **A true exponential.** The hit grows with the square of the deficit plus two, because the scale ends at a surplus of 2%.
- **A hit for the last turn's deficit.** Budget figures reach approval one turn late.

**Unverified**
- The sizes are Claude's, without a source for how strongly any group reacts to a deficit.
- The quick runs are noisy: differences of 2 or 3 points between two packages are close to that noise. The order of the packages is firmer, because replayed plans also lose votes from P0 to M to L.
- The effect of the debt rows was not measured apart from the deficit rows.
