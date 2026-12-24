# Effects

**Status:** the model is decided for phase 1, including units, the meaning of a weight, the share of an effect that arrives at once, the four paths of growth abroad, the curve formulas, the way a phase-in builds up and how a path is spread over the turns. The rows themselves are in four specs: the economy and the spending levers in [economy.md](economy.md), the collected shares, the interest rule and the debt crisis in [budget.md](budget.md), approval in [voters.md](voters.md), and the other two situations in [scenario.md](scenario.md).
**Related:** [design index](README.md), [economy.md](economy.md) (the rows of the economy), [voters.md](voters.md) (the approval rows), [turn.md](turn.md) (calendar units), [budget.md](budget.md) (money and tax revenue), [decision log](../decisions.md), [architecture](../architecture.md) (how the engine does it).

An effect is one push from a source (a policy, a variable or a situation) onto a target variable. The whole game is a network of them.

## Decided

**Units and ranges**
- A variable holds its real figure (unemployment in percent, budget and economy figures in billion forint, amounts per person in thousand forint). It has a `unit`, a `min`, a `max` and a `start`.
- A policy gets the same treatment: a real level with a range, such as a tax rate or a yearly amount. The levels are in [scenario.md](scenario.md).
- The curve sees the source scaled to 0–1 over its range, as with min-max scaling of a feature.
- The weight is in the target's units: how far the target moves when the source crosses its whole range. A weight of `-2` on unemployment reads "moves unemployment by up to 2 points".
- Contributions therefore come out in real units, ready for a list of what moved a number.
- **Caution: changing a range changes effects.** A weight is how far the target moves when the source crosses its whole range, so widening a variable's range weakens every effect that leaves it, even though no weight changed. After a range changes, re-check every row whose source is that variable.
- Every money variable except net earnings has the same proportional range (70% to 150% of its 2025 figure, [scenario.md](scenario.md)). Between two of them, a straight-line row whose weight equals the target's whole range therefore moves the target one percent for every percent of the source; a smaller weight means the target lags behind.

**The world does not hold still**

When the player does nothing, figures still move, for four reasons: growth abroad, the usual pace of growth, changes from before the game that are still arriving, and the yearly spending trend ([budget.md](budget.md)). Growth abroad and the usual pace are phase 1's two outside drivers: their values come from the scenario file, not from the player's policies.

*Growth abroad*
- The first outside driver is "growth abroad": the EU's real growth. It is the EU's and not the world's because Hungary's growth follows the EU's more closely (correlation 0.86 against 0.78, 2005–2025).
- History is from Eurostat. The standard path for 2026–2028 is the European Commission's forecast; 2029 repeats 2028, which is our own stated assumption. The path carries the forecast's edition and date. The Commission's forecast has clear reuse terms.
- The data holds four paths, each with a chance. The seeded generator draws one when a game starts, and the player is not told which.
- The first year is the same on every path, so the draw cannot be read before the second year. Each path is shaped like a real cycle, so the current growth figure and its change let the player guess the coming years. No forecast is shown ([screen.md](screen.md) → Before next turn). The chances are the designer's choice "for now".

| Path | Chance | 2026 | 2027 | 2028 | 2029 | Modelled on |
|---|---|---|---|---|---|---|
| Steady | 40% | 1.4 | 1.4 | 1.5 | 1.5 | The Commission's forecast; 2029 repeats 2028 |
| Upswing | 20% | 1.4 | 2.2 | 2.8 | 2.4 | 2014–2017: 1.6, 2.4, 2.0, 2.9 |
| Slowdown | 25% | 1.4 | 0.4 | 0.0 | 1.2 | 2011–2014: 1.9, −0.8, 0.0, 1.6 |
| Downturn | 15% | 1.4 | −2.5 | 1.5 | 2.0 | A recession year about half as deep as 2009 (−4.3) or 2020 (−5.5), then a recovery |

- Figures are % a year. The steady path is the forecast; the other three are designed, on what EU growth has done since 2005. The downturn is there to test whether the budget rules hold under stress. For scale: one point of EU growth has gone with about one point of Hungarian growth (0.86 in the game, [economy.md](economy.md)), and one percent of GDP is about 870 billion forint.
- A path is one growth figure per year. The engine moves in a straight line from one year's figure to the next across the turns, so the growth figure on screen changes a little every turn; this works unchanged at six turns a year. A test checks that every turn of the first year is the same on all four paths.
- Within a year the index below rises in equal steps, so it has grown by exactly the year's figure at the year's end, and a year of zero growth never dips below zero ([architecture](../architecture.md) → Growth and the outside drivers).
- The driver is stored as an index, 2025 = 100, with the range 70 to 150, built from the path: 101.4 after one year at 1.4%. An ordinary effect links the index to GDP, so no new kind of effect is needed. The screen shows the yearly growth rate, read off the index.

*The usual pace*
- The second outside driver stands for ordinary growth. It is an index too, 2025 = 100, with the range 70 to 150. It rises by 1.5% a year, the same on every path, so nothing about it is drawn.
- Its rows cancel what ordinary growth does to unemployment, pay and profits, and give GDP a home-grown part. Quiet years then give 1.5% growth a year, the same as the spending trend. The rows are in [economy.md](economy.md).
- The player need not see it.

*Changes from before the game*
- A policy may carry its earlier level and the date it changed, for example "was 40 until July 2025, then 60". Its effects keep building during the first turns, as if the player had made the change.
- That is how the data says the starting figures and the starting policies are out of step: the figures have not caught up with a policy yet. The engine only starts with a history; there is no new mechanic.
- Only a few policies need it, and each needs a sourced earlier level.

*Counting from the start*
- Each effect counts how far its source has moved since the start, after delays. Every starting figure is therefore exactly the real statistic, and editing a weight never moves it.
- Everything that moves later has a cause that can be named: a change by the player, the path of growth abroad, the usual pace, a change from before the game, or the spending trend.

*Apart from the spending trend, nothing grows by itself*
- GDP is a level that moves only when something pushes it: growth abroad, the usual pace, household consumption and the policies.
- Earnings, the wage bill, household consumption and company profits follow GDP only through effect rows from GDP to each of them ([economy.md](economy.md)).
- Average earnings, the wage bill and unemployment are tied by effect rows, not by arithmetic. Nothing forces the wage bill to equal earnings times the number of people in work, so they can drift a little apart. That is accepted in phase 1 and checked in the balance runs.

*No events in phase 1.* There are no events as a separate mechanic (scope line in [`../../CLAUDE.md`](../../CLAUDE.md)). A driver may set off a situation, as growth abroad does with the export slump. The three situations are listed in [scenario.md](scenario.md).

*Every type of interaction appears at least once*

| # | Type | Example |
|---|---|---|
| 1 | Policy to variable | A job programme lowers unemployment |
| 2 | Variable to variable | Unemployment raises poverty |
| 3 | Variable to a budget line | More consumption brings more VAT |
| 4 | Budget to variable | Debt raises the interest bill |
| 5 | Outside driver to variable | Growth abroad lifts GDP |
| 6 | A change from before the game | Its effects still arriving |
| 7 | Situation to variable | The export slump raises unemployment |
| 8 | Variable to voters | Unemployment lowers a voter group's approval |
| 9 | A loop with a delay | GDP, pay, consumption, back to GDP |

**One random draw in phase 1.** The seeded generator is built, saved and passed through. Its only use in phase 1 is the draw of the path of growth abroad at the start of a game; after that, every change has a visible cause. A random swing on election night and small random noise on variables are in the backlog ([roadmap](../roadmap.md)).

**The effects file**

A CSV edge list: one row per effect. pandas reads it as plain columns.

| Column | Meaning |
|---|---|
| `source` | ID of what pushes |
| `target` | ID of the variable being pushed |
| `weight` | How far the target moves, in its own units, when the source crosses its whole range |
| `curve` | The shape of the push: one name from a short list |
| `threshold` | The level where a threshold curve starts, in the source's own units. Filled only on rows with that curve |
| `lag` | Months during which nothing happens. Empty means none |
| `phase_in` | Months the effect then takes to build up to full strength |
| `instant_share` | Share of the effect, from 0 to 1, that arrives in the turn the source moves; the rest follows `lag` and `phase_in`. Empty means 0 |
| `notes` | Free text for the author |

The columns in order: `source, target, weight, curve, threshold, lag, phase_in, instant_share, notes`.

How `instant_share` is read:
- A value outside 0–1 is a load error.
- A share on a row with no lag and no phase-in gets a warning, because there is nothing to split.
- Two rows for one source and target stay allowed, because effects add up: a quick push followed by a slower pull the other way needs two rows. Two identical rows get a warning.

**Curves**
- The list starts with four shapes: `linear`, `diminishing` (returns), `accelerating` and `threshold`. Only `threshold` takes a number besides the weight ([architecture](../architecture.md) → Curves).
- There is no formula language in phase 1. A new shape is added as one named function.
- A third-party formula library needs its own decision; the usual one has a poor security record (see Evidence).

**How a phase-in builds up**
- A straight ramp, in equal parts each turn ([architecture](../architecture.md) → One effect row).
- There is no limit on a row's delay. With 16 turns a slow row may not finish before the election; the slowest so far, corporate tax to GDP, is complete after three years.

**How effects on one variable combine**
- A variable's value is its base level plus the sum of its incoming effects.
- The value is cut off at the ends of the variable's range.
- Because it is a sum, every change can be explained as a list of contributions.
- Money variables are always plain sums, in every phase, because a budget is accounting.

**Tax revenue** is the headline rate times the collected share times the tax base. It is handled on the policy, which names the variable its income scales with. The collected share is a variable, moved by ordinary rows: one from the rate, and later others ([budget.md](budget.md)). Tax revenue therefore multiplies a rate, a variable and a base. It is the only phase 1 case where variables are multiplied instead of added.

**Phase 2 adds a response per variable.** After the incoming effects are added up, the variable passes the sum through a named shape:
- `linear`: the sum is the value. This is phase 1's behaviour.
- `logistic`: the sum is on the log-odds scale. Pushes weaken near both ends of the range.
- `exponential`: effects multiply.

Weights on a variable that changes its response are authored again then. The other cost of `logistic`: weights are less intuitive to author, and a list of contributions has to be converted for display, as when explaining a logistic model's prediction.

In regression terms: the curve is a transformation of one feature, the sum is the linear predictor, and the response is the inverse link function.

## Open

Nothing for phase 1.

## Evidence

- In the reference game, effects are written inside each entity's row: a target, a formula and an optional number of turns. The formula is narrow: a constant plus a coefficient times the source's own value, sometimes with a power or one other variable multiplied in. (seen; operators confirmed on the developer's public modding page, read)
- That number of turns is a smoothing window: the effect reaches full strength after that many turns. It is not a lag. The developer warns that long windows make players think the game is random. (read)
- Situations there switch on at one level and off at a lower one. (seen)
- Stacking pushes on one variable until it is "solved" is a known weakness of the genre. Plain addition does not prevent it; the phase 2 `logistic` response does, because each further push moves a variable less near the ends of its range. (own)
- `expr-eval`, the usual JavaScript formula evaluator, has three critical code-execution advisories from 2025–2026. (snippet, from official advisory databases)
- **Growth abroad.** Hungary's yearly growth follows the EU's (0.86) more closely than the world's (0.78) over 2005–2025, and still does without 2009 and 2020: 0.70 against 0.46. Exports were 72.8% of Hungary's GDP in 2025. (own, from Eurostat's figures)
- The forecast's row for the EU was matched by its inflation figures, because the row labels had shifted when the PDF was turned into text. No published forecast reaches 2029; the IMF gives only a world average for 2028–2031 (3.2). (read)

Sources
- Modding pages of the reference game: https://positech.co.uk/democracy4/modding.html and https://www.positech.co.uk/democracy4/mod_simulation.html (read)
- Developer blog on inertia: https://www.positech.co.uk/cliffsblog/?p=6436 (read)
- Formula library advisories: https://nvd.nist.gov/vuln/detail/CVE-2025-12735, https://nvd.nist.gov/vuln/detail/CVE-2025-13204, https://osv.dev/vulnerability/CVE-2026-12866 (snippet)
- The forecast: European Commission, European Economic Forecast, Autumn 2026, Institutional Paper 348, https://economy-finance.ec.europa.eu/document/download/e6bb4d2e-5c46-44e6-a716-6624a57494f3_en?filename=ip348_en.pdf (read); its terms, CC BY 4.0, https://commission.europa.eu/legal-notice_en (read)
- Growth since 2005, Eurostat: https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_gdp (read)
