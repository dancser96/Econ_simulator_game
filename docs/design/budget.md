# Budget

**Status:** decided for phase 1: the six budget variables, constant prices, how money is shown, how inflation wears the debt away, the spending trend, the collected share of each tax with its effect rows, the interest rule and the debt crisis. All sizes are starting values for the balance runs.
**Related:** [design index](README.md), [effects.md](effects.md), [economy.md](economy.md) (what taxes and spending do to the economy), [scenario.md](scenario.md) (the starting figures and the policy list), [decision log](../decisions.md), [roadmap](../roadmap.md) (the deeper public-finance layer in the backlog), [architecture](../architecture.md) (how the engine does it).

Public finance is meant to become the game's distinguishing depth. In phase 1 the budget is already central: a constraint the player feels every turn.

## Decided

**A constraint felt every turn**
- Nearly every policy has a cost or a revenue. It moves the moment the policy is adjusted.
- A policy may have neither. The minimum wage is the one phase 1 case ([scenario.md](scenario.md)).
- The balance, the debt and the interest bill are on the main screen.
- Interest eats the room for everything else.
- Costs and revenues are written per year in the data ([turn.md](turn.md)).

**What high debt does**
- The interest rate climbs gently as the debt grows or prices rise faster, and falls when the deficit shrinks (the interest rule, below).
- The interest rate on the debt is an ordinary variable moved by effect rows, and the interest bill is that rate times the debt at the start of the turn ([architecture](../architecture.md) → The budget).
- Past a visible threshold the debt crisis starts. It is one of phase 1's three situations, listed in [scenario.md](scenario.md).
- Nothing else limits borrowing in phase 1, apart from the voters: a growing deficit costs approval in all three income groups and among business owners, and the debt costs a little everywhere and more in the high income group ([voters.md](voters.md) → The deficit and the debt). The real fiscal rules are in the [backlog](../roadmap.md).

*The interest rule*

| Row | Weight | Lag / phase-in | In plain words |
|---|---|---|---|
| The debt, % of GDP → interest rate | +6.4 points | 0 / 24 | One more point of GDP adds 0.08 points |
| The balance, % of GDP → interest rate | −3.4 points | 0 / 24 | A balance better by one point of GDP takes 0.20 points off |
| Inflation, % → interest rate | +8.1 points | 0 / 24 | One more point of inflation adds 0.3 points |

- The first two sources are shares of GDP that the engine works out. Their scales, for every row that reads them: the debt 40% to 120%, the balance −15% to +2% (today −4.7%).
- **Why −15%:** the best plans found end with deficits of 11 to 14% of GDP, and with a scale that ended at −10% nothing reacted to a deficit beyond that. A point of GDP moves the rate by 0.20 points over the whole scale, so at a deficit of 13% the row adds 1.65 points against today's deficit; with the shorter scale it stopped at 1.05. (engine, 2026-12-24)
- The balance row gives a player who saves an early, visible reward: a deficit cut by 2% of GDP lowers the rate by 0.4 points, worth about 280 billion forint a year (0.4% of a debt of about 70,000 billion), long before the debt share turns.
- The inflation row keeps inflation from being a free way out of debt (E38). What it does in play is under "Inflation wears the debt away" below.
- The debt row is about twice as strong as the evidence, the balance row within it. The inflation row is inside a rough estimate of 0.2 to 0.5 (Evidence → Inflation and the debt).
- The range of the interest rate is in [scenario.md](scenario.md) → Ranges.

*The debt crisis*
- It switches on when the debt is above 85% of GDP and off when the debt is back below 80%. The gap keeps it from flickering. The debt starts at 74.4% of GDP (64,923 over 87,308; Claude's arithmetic).
- While it is on, the interest rate on the debt steps up by 1 point over 12 months, on top of the interest rule. A point costs 1% of the debt a year: about 790 billion forint when the debt stands at 85% of a fourth-year GDP of about 92,700. (own)
  - **Why 1 point and not 2 (E55):** the game charges a new rate on the whole debt at once, while real debt is in long-dated bonds and takes the new rate slowly. The designer's words: it "shouldn't be more than 1 percent increase in interest rate", and then: "exactly one point and in 12 months".
  - **Measured against a step of 2 points** (quick balance runs, 2026-12-24, seed 1): on a copy, no search ended with another plan or vote, and where the crisis lasts several turns the rate ends 0.3 to 1.0 points lower. The run on the changed game agreed: all 240 searches ended the same, and no random or hand-written game moved by more than 0.14 points of the vote.
- Every voter group's approval falls too, by the size in [voters.md](voters.md).
- It does not push on GDP. A lower GDP would raise the debt share and keep the crisis on, which is a trap. The push can be added later if the crisis proves too mild. The first balance runs found that a crisis costs votes when it starts before turn 16 but does not stop the best plans found ([roadmap](../roadmap.md) → "Observations for stage 5 and the playtests"); whether that is too mild is the designer's call.
- It costs votes but never ends the game early ([voters.md](voters.md)).
- **Caution:** a player who changes nothing no longer reaches the debt crisis on any path; the figures are in the table under "Inflation wears the debt away" below. Extra spending seldom brings it on either: with 1,200 billion forint a year more for health, added over the first three or four turns, it comes on the downturn path only, in turn 14. (engine, 2026-12-23; no other lever tried)
- **Caution:** once on, the crisis very likely lasts to the election, because the debt share would have to fall by five points. (own; judged before inflation wore the debt away and not re-measured since, so it may now end sooner)

**Inflation wears the debt away**
- **The rule:** each year inflation takes its own percentage off the real value of the debt, a turn's part at a time. Closing debt = opening debt − balance ÷ turns per year − (inflation ÷ 100 × opening debt) ÷ turns per year. Falling prices make the debt grow.
- **Why:** all other money in the game is in constant prices, but the debt is owed in the money of the day. Without the rule the debt share rose even with a small deficit and inflation above 5%, which the designer met in the first play and called wrong. The European Commission's split of the debt has the same term (Evidence → Inflation and the debt).
- That turn's balance and interest bill do not change; later interest is charged on the smaller debt.
- A scenario switches the rule on by naming the variable that does it ([architecture](../architecture.md) → `scenario.yaml`). Hungary names inflation, which is consumer prices. Toyland names none, so nothing erodes its debt.

*What it is not*
- It is not money printing: the central bank does not finance the deficit.
- It is not a free way out of debt: the interest rate follows inflation, slowly (the interest rule, above). Higher inflation still lowers the debt share on balance.
- It makes no difference between kinds of debt: all of it is eroded, although about 29% of Hungary's is in foreign currency and about 6% is linked to inflation. One rule with no extra number was preferred to eroding a share (E39).

*What it does to the game.* The game is much easier than before: a player who does nothing no longer walks into the debt crisis. Hungary with no policy change:

| Path (seed) | Debt crisis, before | Debt crisis, now | Debt after 16 turns, % of GDP | Interest rate at the end, % | Vote, before | Vote, now |
|---|---|---|---|---|---|---|
| Steady (1) | turn 10 | never | 77.4 | 5.39 | 36.4% | 49.7% |
| Upswing (14) | turn 11 | never | 74.6 | 5.17 | 38.5% | 51.7% |
| Slowdown (3) | turn 9 | never | 80.5 | 5.65 | 34.4% | 47.3% |
| Downturn (2) | turn 8 | never | 83.5 | 6.04 | 33.0% | 44.6% |

- "Before" is without the rule. On the steady path the debt then ended at 95.2% of GDP and the rate at 8.64%. (engine, 2026-12-23; the "now" figures are from after the inflation row of the interest rule)
- The "before" votes were measured with the income groups as thirds of adults, the "now" votes with 60 / 30 / 10 and the approval rows of 2026-12-24, so the two columns differ by more than this rule.
- On the steady path the debt share now stands at 75.2, 76.0, 76.7 and 77.4% after turns 4, 8, 12 and 16. It rises by about 0.9 points in the first year, as in reality in 2025, and by 0.7 to 0.8 a year after that. (engine)
- The inflation row changes none of these figures, because inflation stays at 4.4% on all four paths. In phase 1 only VAT and the minimum wage move it, and each push fades again.
- Doing nothing now wins the election on the upswing path only; on the steady path it just loses.
- The thresholds of the debt crisis stay for now (E40). The budget does not press enough yet: the first balance runs found that giving money away wins by a landslide, with 84 to 92% of the vote for the best plans found, and the approval rows that now punish deficits lower that only a little ([roadmap](../roadmap.md) → "Observations for stage 5 and the playtests"). The repair comes after phase 1 ([content roadmap](../content-roadmap.md)).

*What the inflation row does.* VAT raised from 27% to 29% in turn 1 on the steady path, nothing else changed; inflation is 5.5% for four turns, then 4.4% again (engine, 2026-12-23):

| After turn | Interest rate, %: without the row | With it | Debt, % of GDP: without | With it |
|---|---|---|---|---|
| 4 | 5.06 | 5.23 | 74.0 | 74.1 |
| 8 | 5.04 | 5.23 | 74.4 | 74.6 |
| 12 | 5.08 | 5.12 | 74.6 | 74.9 |
| 16 | 5.10 | 5.14 | 74.8 | 75.1 |

- Most of the fall against doing nothing is the tax's own revenue. The year of higher inflation alone takes 0.6 points of GDP off the debt by the election, against 0.9 without the row: about a third less. (engine, the same game with VAT's push on inflation taken out)

**The starting position**
- The player inherits a deficit and sizeable debt, so the first turn already poses a budget problem.
- The figures are Hungary's real ones ([scenario.md](scenario.md)).

**The budget variables**
- Six, on top of the 20 other variables ([scenario.md](scenario.md)) and the two outside drivers ([effects.md](effects.md)): revenue, spending without interest, the interest bill, the balance, the debt, and GDP. They do not count against phase 1's limit of 15 to 20 other variables.
- The first five are accounting, computed as plain sums, and are never cut off at a range: a debt that stopped at a ceiling would be false accounting. Where one of them feeds an effect, it carries a scale used only for that ([architecture](../architecture.md) → `variables.yaml`). GDP is an ordinary network variable and the default tax base; its range is in [scenario.md](scenario.md).

**Money**
- All money is in constant base-year prices, and growth is real growth.
- The debt is the one exception ("Inflation wears the debt away", above).
- Money printing and amounts counted in current prices are in the backlog.
- The main figure is forint per year, and it is the unit of a policy step. The share of GDP stands next to it as a second, smaller figure: on the balance and the debt, on every spending lever, on every tax's revenue and on the two totals. The layout is in [screen.md](screen.md).
- A share moves when GDP moves, even if the player touches nothing, so the screen must make clear that the player sets the forint amount.
- Data files store forint amounts.

*Why constant prices already cover inflation*
- A cost that rises exactly with inflation is flat in 2025 prices. "Linked to inflation" and "stays put" are the same thing here.
- The spending trend below is the growth on top of inflation. Public pay follows pay elsewhere, and services cost more as a country gets richer.
- Pensions are the one clear case of pure inflation-linking: Hungarian law raises a granted pension with prices, so it is flat in constant prices. Total pension spending still tends to grow a little, because new pensioners retire on higher pensions than those who die. (own; not looked up)
- Tying spending to the inflation variable itself would mean counting everything in current prices: revenue and GDP would have to grow with inflation too. That, with money printing, is the inflation mechanic in the backlog, and a large change. Eroding the debt does not need it: in constant prices, wearing down a debt fixed in forint is exact accounting.

**Accounting**
- Money variables are plain sums.
- Tax revenue is the headline rate times the collected share times the tax base. A tax policy names the variable its income scales with.
- The player sets the headline rate. Each tax also has a collected share, which is a variable of its own ([scenario.md](scenario.md)). Its starting value is set so that the 2025 revenue comes out exactly. For VAT it is about 0.7: VAT brought in about 19% of household consumption against a 27% rate. The gap is reduced rates, exemptions and uncollected tax.
- The collected share falls as the headline rate rises, because more people evade a higher tax. A rate rise therefore brings in less than the rate alone suggests.
- An ordinary effect row from the rate to the share does this, with a weight, a curve, a lag and a phase-in like any other row ([effects.md](effects.md)). There is no new mechanic. Later variables, such as enforcement and the hidden economy, only add rows (backlog).
- For every tax, each further point of the rate loses more than the one before, through a curve that steepens.
- The tax's page shows the share, so the loss is visible even where it is small.
- Whatever the policies do not cover is lumped into "other revenue" and "other spending".

**How far the collected share falls**

The designer's three points per tax, as starting values for the balance runs:

| Tax | Lowest rate | Today | Highest rate |
|---|---|---|---|
| VAT | 0.74 at 15% | 0.71 at 27% | 0.65 at 35% |
| Personal income tax | 0.925 at 10% | 0.92 at 15% | 0.75 at 40% |
| Corporate tax | 0.79 at 5% | 0.76 at 9% | 0.55 at 30% |

What that means for revenue, with the tax base held still (Claude's arithmetic):

| Tax | Revenue at the highest rate | Without the fall in the share | One more point loses, today | One more point loses, at the top |
|---|---|---|---|---|
| VAT | 19% more than today | 30% more | 21% | 51% |
| Personal income tax | 2.2 times today | 2.7 times | 3% | 62% |
| Corporate tax | 2.4 times today | 3.3 times | 9% | 66% |

- "Loses" is the part of the point's expected gain that melts away. At 100% a higher rate would bring in less; no tax gets there.
- Today's losses match the evidence, except that income tax is a little harsher. The top end is a design choice (the caution under Evidence); the designer wanted the income tax harsher there.

The effect rows, each from a tax's rate to its own collected share:

| Tax | Weight | Curve | Lag | Phase-in |
|---|---|---|---|---|
| VAT | −0.094 | accelerating | 0 | 12 months |
| Personal income tax | −0.175 | accelerating | 0 | 12 months |
| Corporate tax | −0.178 | linear | 0 | 24 months |
| Corporate tax | −0.063 | accelerating | 0 | 24 months |

- The weights are Claude's fit to the three points, on the engine's curve ([architecture](../architecture.md) → Curves): accelerating is x², with x the rate scaled from 0 to 1 over its range. If that formula changes, the rows are refitted.
- VAT and income tax need only one row: the straight part of their exact fit came out near zero and is dropped. VAT then gives 0.744 at 15%.

*How quickly it reacts*
- Over a year for VAT and income tax, over two years for corporate tax. It starts at once, and no part arrives instantly. Moving profits abroad takes longer than leaving a sale off the books.
- A rise therefore first brings in its full expected gain, and part of it then melts away.
- A cut works the same way in reverse: the share recovers over the same time.

**Spending keeps pace with a set trend**
- When the player changes nothing, spending still grows by 1.5% a year on top of inflation. The rate is one number in the scenario data and a starting value for the balance runs. It is added a little every turn, not in one jump each January.
- It applies to every spending line except interest: all eight spending levers, pensions included, and "other spending".
- The level the player sets is in 2025 terms. The cost carries the trend, and the effects read the level. A level left alone therefore costs a little more each year and has the same effect.
- Why: without the trend, growth is a windfall. If revenue follows GDP and spending stays put, each point of growth improves the balance by about 0.4% of GDP. On the steady path that is about 2.4% of GDP by the fourth year, roughly half of the starting deficit, before interest on new debt, with no decision from the player. (own: Claude's arithmetic; it assumes that all revenue moves with GDP)
- Growth and the trend are matched by construction: quiet years give 1.5% growth a year, and GDP moves 0.86% for each 1% of growth abroad ([economy.md](economy.md)).
- This is the rule for now. Spending lines that each follow a variable of their own are in the backlog.

**Tuning.** The strengths (how fast interest climbs, where the thresholds sit) are tuned with the balance harness, not set by realism alone. See the last point under Evidence.

## Open

No question is open. The balance runs found that the budget does not stop a giveaway (E40, above); how it feels is still to be watched in the designer's own games.

Parked in the backlog: a yearly budget round, tax brackets, a credit-rating ladder, money printing and inflation, a legislature that must pass the budget, fiscal goals picked at the start, spending lines that each follow a variable of their own, variables that move a tax's collected share, fiscal rules.

## Evidence

**Tax rates and evasion** (looked up 2026-12-23)

What a one-point rise loses of its expected gain. This is Claude's own arithmetic on the evidence below, checked by nobody:

| Tax | Lost, at today's rate |
|---|---|
| VAT | about a fifth |
| Corporate tax (9%) | about a tenth |
| Personal income tax | about 1% for most filers, a few percent for high earners |

- **VAT and its rate.** Across 26 EU countries in 2000–2011, each point of the standard rate went with 0.7 points less compliance. The link shows only where institutions are weak. (read) Later studies disagree on whether the rate matters. (snippet)
- **VAT over time.** The compliance gap is the share of VAT owed that is not collected. In Hungary (read):

| Year | Gap, % |
|---|---|
| 2005 | 22.7 |
| 2009 | 22.0 |
| 2013 | 21.7 |
| 2015 | 16.5 |
| 2018 | 10.2 |
| 2021 | 4.1 |
| 2022 | 2.5 |
| 2023 | 7.4 |

- Figures up to 2018 come from the 2024 report and later ones from the 2025 report, so the two parts do not join exactly.
- The gap fell while online cash registers (2014) and real-time invoice reporting (2018) came in, and the rate stayed at 27%. That is an association; no estimate that isolates the effect of either was found. The 2025 report links the rise in 2023 to falling GDP and bankruptcies.
- **Most of the uncollected VAT is not evasion.** Reduced rates and exemptions (the policy gap) were 48.2% of the VAT an all-standard-rate system would bring in 2023. (read)
- **Personal income tax.** The measure is how many percent reported income changes when the share a person keeps of an extra forint changes by 1%. In Hungary it is about 0.06 for most filers and 0.2 to 0.3 for high earners. (read) A rise in the top rate alone loses far more than a rise for everyone: about 60% of its expected gain, in one study of the 2010 system. (read)
- **Corporate tax.** Each point of the rate goes with 0.8% to 1.5% less reported profit. This is measured on multinationals, not on all firms. (read) No independent study of Hungary's 2017 cut to 9% was found.
- **Caution: the top rates go far beyond this evidence.** VAT at 35% is above every rate in the EU today. Corporate tax at 30% is well above Hungary's highest since 2005 (20%). A 40% income tax was seen here only as a top rate for high earners, never as one rate for everyone. The strength up there is a design choice. (own)

**Budget games**
- The Fiscal Ship, Budget Hero and the Debt Fixer share one pattern: a goal or values choice, a hard debt target, and each option's cost shown next to a running debt path. (read)
- In an experiment with a municipal budget tool, players who started in deficit changed more on both the spending and the tax side. Players who started in surplus anchored on it. (snippet)
- In the reference game every policy has a cost and an income that scale with its intensity, and either can be multiplied by a simulated variable such as a tax base. The budget arithmetic itself (totals, deficit, debt, interest) is not in its data files. (seen; that it is computed in the program is inferred)
- Victoria 3's designers reportedly tried interest rates that rise near the debt limit and dropped them because of death spirals. They kept low interest and a hard ceiling that means default. (snippet; a second search agreed, but the wording and who said it are not confirmed)

**Debt and interest in Hungary** (looked up 2026-12-23)

Interest over the debt at the end of the same year. The game takes its starting rate from this figure but charges it on the debt at the start of each turn ("Which rate is 'the' rate", below):

| Year | Debt, % of GDP | Balance, % of GDP | Rate, % |
|---|---|---|---|
| 2005 | 60.6 | −7.8 | 6.70 |
| 2009 | 78.2 | −4.8 | 5.77 |
| 2012 | 78.4 | −2.3 | 5.82 |
| 2015 | 75.7 | −2.0 | 4.54 |
| 2019 | 65.0 | −2.0 | 3.40 |
| 2021 | 76.2 | −7.1 | 2.94 |
| 2022 | 74.1 | −6.2 | 3.83 |
| 2023 | 73.2 | −7.0 | 6.41 |
| 2024 | 73.5 | −5.1 | 6.63 |
| 2025 | 74.4 | −4.7 | 5.09 |

- The debt and the balance are Eurostat's (read), the rate is own arithmetic. The lowest rate since 2005 is 2.94% (2020 and 2021), the highest 6.70% (2005). These are nominal rates, while the game works in constant prices; real rates were not worked out.
- **What a point does to market rates,** in hundredths of a point. 31 countries, 1980–2008: 17 per point of deficit and 3 to 5 per point of debt, more when the deficit starts above 2% or the debt above 60% of GDP. 26 emerging countries, 2005–2011: 30 and 6, but only while investors are nervous. (read) 16 rich countries: about 10 per point of deficit at first, and a debt effect only when debt is above average. (snippet)
- **How fast it reaches the debt.** About 17% of the central government's debt fell due in 2026 and 26.6% was floating or indexed at the end of 2025. (read; the 17% is own) About 40% of a lasting change in market rates then reaches the average rate within a year, about half in two years and 60% in four. (own, a rough model; no official figure was found) In 2022–23 it went faster: about 0.2 of the rise in the first year and 0.8 in the second. (own)
- **Crisis peaks.** Hungary's ten-year rate peaked at 11.65% in March 2009, 9.51% in January 2012 and 10.25% in October 2022, 7.7 to 8.6 points above Germany's. (read; the gaps are own) The average rate on the debt moved far less in 2009 and 2012, when international loans of about 20 billion euro (announced in October 2008, snippet) replaced the market, and rose by 2.6 points in 2023.
- **Crisis peaks elsewhere,** the gap to Germany in points: Greece 27.4, Portugal 12.0, Ireland 9.7, Spain 5.6, Italy 5.2, between 2011 and 2012. Debt then ran from about 90% of GDP (Spain) to 175% (Greece). (read; the gaps are own)
- **Ratings.** All three agencies took Hungary below investment grade between November 2011 and January 2012 and back in 2016. (snippet)

**Inflation and the debt** (looked up 2026-12-23)

The erosion is standard accounting. In 2022–2025 it explains most of why Hungary's debt share did not climb with its deficits, but the share still did worse than deficit, inflation and growth alone predict.

- **The identity.** The Commission splits the change in the debt share into the primary balance, interest, real growth, inflation, the exchange rate and a stock-flow adjustment (changes in debt that bypass the deficit). Its inflation is the GDP deflator, the price of everything the country produces. (read)
- **What the game's rule leaves out:**
  - the stock-flow adjustment: cash reserves, loans granted, reclassifications;
  - the exchange rate: forint inflation erodes foreign-currency debt only if the forint weakens by less than prices rise;
  - the deflator: the game uses consumer prices, and the two differed by up to 4 points in a year.

Hungary's central government debt at the end of 2025:

| Kind | Share, % |
|---|---|
| Foreign currency | 29.4 (own, from the stocks) |
| Inflation-linked retail bonds (PMÁP) | 6.1 (own, from the stocks) |
| Not at a fixed rate, all kinds | 26.6 (read) |

- The average maturity is 5.5 years and the average time until a rate is reset 4.8 years. (read) Inflation-linked bonds were 13% of the debt in 2023. (read)
- PMÁP pays the previous year's inflation plus a premium, reset once a year. (read) Inflation erodes it too, but comes back as interest up to a year later. (own)

The accounting against what happened, in points of GDP. The inputs are Eurostat's (read), the arithmetic is own:

| | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|
| Consumer prices, % | 15.3 | 17.0 | 3.7 | 4.4 |
| GDP deflator, % | 14.0 | 15.1 | 7.5 | 6.4 |
| Deficit | +6.2 | +7.0 | +5.1 | +4.7 |
| Inflation (deflator) | −9.4 | −9.7 | −5.1 | −4.4 |
| Real growth | −2.6 | +0.5 | −0.5 | −0.5 |
| Predicted change | −5.8 | −2.3 | −0.4 | −0.1 |
| Actual change | −2.1 | −0.9 | +0.3 | +0.9 |
| Unexplained rest | +3.7 | +1.4 | +0.7 | +1.0 |

- The rest is the stock-flow adjustment by construction. Exchange-rate changes explain only about 0.4 of its 6.7 points over the four years. (own)
- Eroding 76% of the debt by the deflator, or 82% by consumer prices, would bring the rest to zero over the four years. By year, with the deflator: 61, 86, 87 and 76%. This counts every stock-flow item as missing erosion, so it is probably too low. (own)
- Foreign-currency debt was eroded too in these years: the deflator rose by about 50% in total and the euro by 4.3% in forint. (own, from Eurostat's figures)

The Commission's forecast of autumn 2026 (read):

| | 2026 | 2027 | 2028 |
|---|---|---|---|
| Debt, % of GDP | 77.3 | 77.7 | 78.2 |
| Deficit, % of GDP | 7.3 | 5.2 | 5.3 |
| Consumer prices, % | 2.2 | 3.4 | 3.0 |
| Real growth, % | 1.8 | 2.8 | 2.9 |

*How fast inflation reaches the interest rate*
- No study with a size for Hungary was found. The ECB says the effect of inflation on the debt share depends crucially on this link, and that short debt passes it on faster. It gives no size. (read)
- In November 2023 the central bank expected interest to rise by 1,170 billion forint that year. About 560 billion came from inflation-linked bonds, partly because there were more of them, 270 from bills and floating-rate bonds, 260 from fixed-rate forint debt and 130 from foreign-currency debt. (read)
- Against 2021, inflation was about 11 points higher in 2022–2023. The rate on the debt was higher by 0.9 points in 2022, 3.5 in 2023, 3.7 in 2024 and 2.2 in 2025. That is about 0.3 per point of inflation at the peak, one to two years later. Real interest rates rose too, and more of the debt was inflation-linked than today. (own)
- Two rough estimates for today's debt, in points of the rate per lasting point of inflation (own, a repricing model checked by nobody). They leave foreign-currency debt out, which is one reason they are lower than the figures under "How fast it reaches the debt" above:

| If forint market rates follow inflation | After 1 year | 2 years | 4 years |
|---|---|---|---|
| in full | 0.35 | 0.4 | 0.5 |
| by half | 0.2 | 0.25 | 0.3 |

*A one-off price jump, and expected inflation*
- **A one-year jump does erode debt.** In simulations for 19 advanced economies, one extra point of inflation for one year lowers the debt share by about 0.7 points on average, mostly in the first year, because the interest on existing long debt is already fixed. (read, through a page summary)
- **Only a surprise counts.** Where debt is above 50% of GDP, a surprise point of inflation lowers it by 0.6 points of GDP for several years; expected inflation goes with no fall. (read, through a page summary) The effect is small or absent where much of the debt is in foreign currency. (snippet)
- For US debt, a temporary rise in inflation takes 0.6% of GDP off its real value, a permanent one 2.3%, and one that investors adjust to after a year 0.4%. (read)
- No study was found of how bond yields react to a VAT rise. A Hungarian central bank paper says monetary policy disregards one-off jumps in the price level and fights only their second-round effects. (snippet)

*Which rate is "the" rate.* Sources divide the same interest by different debts. For 2024 the table above has 6.63%, the IMF 6.9% and Hungary's Fiscal Council 7.2%. (read) The interest of 2025 is 5.09% of the year-end debt, 5.30% of the average debt and 5.52% of the opening debt. (own) The game applies its rate to the debt at the start of each turn, so 5.09% slightly understates the bill. (own)

**Unverified:** the Commission's deflator for 2026–2028, what the unexplained rest consists of beyond exchange rates, and how the floating-rate debt splits between forint and foreign currency.

**Rules that limit borrowing in reality** (looked up 2026-12-23)
- Hungary's constitution allows only a budget that lowers the debt share while it is above half of GDP, with an exception for a lasting recession. (read) The share still rose in 2020, 2024 and 2025.
- The EU's reference values are a deficit of 3% and a debt of 60% of GDP. (from memory; the treaty text was not opened) Hungary has been in the deficit procedure since 26 July 2024, and was in it before from 2004 to 2013. (read) Sources conflict on where the procedure stands at the end of 2026.
- No country was found ever to have been fined. In 2012 the Council suspended 495 million euro of funds for Hungary and lifted that before any money was lost. (snippet)

**A small fiscal model**
- Debt ratio: change = (interest rate − growth rate) ÷ (1 + growth rate) × last ratio − primary balance. (snippet; standard identity)
- Interest: about 25 basis points per point of projected deficit to GDP, and 3–4 per point of debt to GDP (US estimate, Laubach 2009). Debt crises are a tipping point, not a slope. (snippet)
- Automatic stabilisers: the balance moves about 0.5% of GDP per point of output gap. (snippet)
- Multipliers and tax-response elasticities: wide, disputed ranges. No single number is "right". (snippet)
- Official "ready reckoner" tables model each tax or spending line as a straight-line sensitivity to its base. (read)
- The two simpler designs each have a known risk. Rising interest alone is too weak to notice within one term, or a death spiral if set strong. A debt limit alone means nothing is felt until the cliff. (own, from the stage 0 options)
- At these realistic sizes debt barely bites within one four-year term: 20 points more debt would add well under one point to the interest rate. Pressure in a one-term game has to come from the starting position, a visible limit, or sensitivities set stronger than reality. (own)

Sources
- The Fiscal Ship: https://www.brookings.edu/articles/why-we-made-a-computer-game-about-the-federal-budget/ (read)
- Budget Hero analysis: https://web.cs.wpi.edu/~rich/courses/imgd4600-c13/analyses/Budget-Hero/index.html (read)
- Debt Fixer results: https://www.crfb.org/papers/americans-show-they-can-make-tough-federal-budget-decisions-and-reduce-national-debt (read)
- Starting-position experiment (Afonso and Mohr; follow-up doi 10.1017/bpp.2024.38) (snippet)
- Victoria 3 developer diary 12: https://forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-12-treasury.1488588/ (snippet)
- Debt dynamics, IMF WP/21/229: https://www.imf.org/-/media/files/publications/wp/2021/english/wpiea2021229-print-pdf.pdf.md (snippet)
- Interest and debt, Laubach: https://www.federalreserve.gov/econres/feds/new-evidence-on-the-interest-rate-effects-of-budget-deficits-and-debt.htm (snippet)
- Tipping points, Lorenzoni and Werning: https://www.nber.org/papers/w19228 (snippet)
- Automatic stabilisers, OBR working paper 3: https://obr.uk/working-paper-no-3-cyclically-adjusting-the-public-finances/ (snippet)
- Multipliers, Ramey 2019: https://www.nber.org/papers/w25531 (snippet)
- OBR ready reckoner: https://articles.obr.uk/the-obr-ready-reckoner/index.html (read)
- Open tax-benefit models, for the deeper layer later: https://github.com/PolicyEngine/policyengine-core and https://github.com/PSLmodels/Tax-Calculator (read)
- VAT gap reports for the European Commission: 2025 https://case-research.eu/app/uploads/2025/12/vat-gap-in-europe-KP0125054ENN-1.pdf, 2024 https://case-research.eu/app/uploads/2025/01/vat-gap-in-the-eu-KP0124001ENN.pdf (read)
- VAT rate and compliance, study for the Commission, 2013: https://taxation-customs.ec.europa.eu/document/download/f1bc2196-a1d6-4529-b9a1-755036999c0a_en?filename=vat-gap.pdf (read)
- Taxable income in Hungary: Bakos, Benczúr and Benedek 2008, https://www.mnb.hu/letoltes/wp-2008-7.pdf; Kiss and Mosberger 2011, https://www.mnb.hu/letoltes/wp-2011-11-1.pdf (read)
- Hungary's debt, interest, balance and market rates, Eurostat (read 2026-12-23): `gov_10dd_edpt1`, `gov_10a_main`, `irt_lt_mcby_a` and `irt_lt_mcby_m`, under https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/
- The make-up of the debt, debt management agency (ÁKK): investor presentation, January 2026, https://documents.akk.hu/media/61dcd395-55e6-42a0-8221-be528cb11e54.pdf; monthly report, December 2025, https://documents.akk.hu/media/6e0b1ffe-ec20-49dd-8dbe-aade9e4c2f5c.pdf; outlook for 2026, https://documents.akk.hu/media/57e1cd62-588c-47c8-9340-ad18679d632b.pdf; outlook for 2027, https://documents.akk.hu/media/7eeb544e-b805-48b0-9909-39b0792fe0f0.pdf (read)
- Inflation and the debt, the identity: Debt Sustainability Monitor 2022, annex A3, https://economy-finance.ec.europa.eu/system/files/2023-06/ip199_en_UPD.pdf; what the stock-flow adjustment covers, https://data.consilium.europa.eu/doc/document/ST-16347-2026-INIT/en/pdf (read)
- Inflation and the debt, the yearly comparison, Eurostat (read 2026-12-23): `gov_10dd_edpt1`, `nama_10_gdp`, `prc_hicp_aind` and `ert_bil_eur_a`, under https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/
- The Commission's autumn 2026 forecast for Hungary: https://economy-finance.ec.europa.eu/economic-surveillance-eu-member-states/country-pages/hungary/economic-forecast-hungary_en (read)
- Inflation and the interest bill: central bank, November 2023, section 5.1, https://www.mnb.hu/letoltes/ko-ltse-gvete-si-jelente-s-2023-ii-hun.pdf; ECB, 2023, https://www.ecb.europa.eu/press/economic-bulletin/articles/2023/html/ecb.ebart202302_01~2bd46eff8f.en.html; how PMÁP pays, https://www.allamkincstar.gov.hu/en/government-securities/distributed-government-securities/dematerialized-government-securitie/premium-hungarian-government-securities (read)
- The average rate on the debt: Fiscal Council, 2025, https://www.parlament.hu/documents/d/koltsegvetesi-tanacs/three-year-outlook-of-the-fiscal-council-on-the-macroeconomic-and-budgetary-developments-2025; IMF, 2025, https://meetings.imf.org/-/media/Files/Publications/CR/2025/English/1hunea2025001-source-pdf.ashx (read)
- One-off and surprise inflation: IMF WP/19/297, https://www.imf.org/-/media/files/publications/wp/2019/wpiea2019297-print-pdf.pdf.md, and Fiscal Monitor, April 2023, chapter 2, https://www.imf.org/-/media/files/publications/fiscal-monitor/2023/april/english/ch2.pdf.md (read, through a page summary); Hilscher, Raviv and Reis, https://personal.lse.ac.uk/reisr/papers/22-HilscherRavivReisdebt.pdf (read); central bank paper on price-level shocks, https://www.mnb.hu/letoltes/felcser.pdf (snippet)
- Market rates against debt and deficit: Baldacci and Kumar 2010, https://www.imf.org/external/pubs/ft/wp/2010/wp10184.pdf; Jaramillo and Weber 2012, https://www.imf.org/external/pubs/ft/wp/2012/wp12198.pdf (read); Ardagna, Caselli and Lane, https://www.nber.org/papers/w10788 (snippet)
- The 2008 loan: https://www.imf.org/external/np/sec/pr/2008/pr08261.htm and https://mnb.hu/en/the-central-bank/international-relations/imf-eu-financial-assistance-archive (snippet)
- Ratings: https://www.portfolio.hu/en/economy/20111125/moodys-cuts-hungary-to-junk-grade-373327, https://www.portfolio.hu/en/economy/20111222/hungary-gets-junk-rating-from-sp-for-christmas-373491, https://www.portfolio.hu/en/economy/20120106/fitch-cuts-hungary-credit-rating-to-junk-grade-373581 and https://www.portfolio.hu/en/economy/20160919/sp-raises-hungarys-credit-ratings-back-to-investment-grade-381839 (snippet)
- Fiscal rules: the Fundamental Law, articles 36 and 37, https://njt.jog.gov.hu/jogszabaly/en/2011-4301-02-00; the Stability Act, https://net.jogtar.hu/jogszabaly?docid=A1100194.TV; the EU's page on Hungary's deficit procedure, https://economy-finance.ec.europa.eu/economic-governance-framework/stability-and-growth-pact/corrective-arm-excessive-deficit-procedure/excessive-deficit-procedures-overview/hungary_en (read)
- The 2012 suspension: https://eur-lex.europa.eu/eli/dec_impl/2012/156/oj/eng and https://www.portfolio.hu/en/eu-funds/20120622/eu-finance-ministers-lift-cohesion-fund-suspension-for-hungary-374429; fines: https://brusselssignal.eu/2026/12/bulgaria-risks-first-ever-eu-deficit-fine-as-hungary-is-also-found-in-breach/ (snippet)
- Reported profits and the rate: Heckemeyer and Overesch (0.8), https://www.zew.de/fileadmin/FTP/dp/dp13045.pdf; Beer, de Mooij and Liu (1.5 for the latest year), https://oxfordtax.sbs.ox.ac.uk/files/wp18-15pdf (read)
