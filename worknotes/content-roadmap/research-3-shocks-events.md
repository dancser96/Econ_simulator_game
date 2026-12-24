# Research 3: shocks, crises and recurring episodes

**Status:** research notes for the content roadmap, 2026-12-23; temporary; nothing here is decided.

**Related:** [roadmap](../../docs/roadmap.md) (backlog: "Events and dilemmas"), [Hungary scenario](../../docs/design/scenario.md).

The question: which real episodes could be templates for events, situations and dilemmas in any country's scenario, and how large and long were they? Forty candidates follow in five areas, plus three calendar entries (C1 to C3). Hungary is the worked example, because its scenario exists. Leanings are labelled.

## How to read this

- **Kinds.** *Situation*: a threshold switches it on and off (built). *Event*: happens at a moment and fades (not built). *Dilemma*: an event with a choice of two or three responses (not built).
- **Order inside a candidate.** First the international record: the range, the chance across countries, and "Exposed if", the preconditions a scenario's data would carry. Then Hungary. "Size", "Duration" and "Choices" without a country named are Hungarian.
- **"Scenario-specific"** marks what only some countries can have. The family it belongs to is named, so another version can slot in.
- **Sources** are codes such as [E1], listed with URLs at the end. All were read on 2026-12-23. "Read" means the page or its text was opened. "Extract" means only a search summary was seen, so check the page before a number goes into `data/`.
- **"Own"** marks arithmetic made here. **"From memory"** marks anything without a source.
- **Chances for Hungary** are years with the episode divided by years looked at, mostly 2005–2025. With 1 to 5 cases each they are orders of magnitude. The cross-country chances rest on far more cases; use those where both exist.
- **"Country-years"** pool the 27 EU members over 2006–2025, computed from Eurostat. That is mostly a rich-country sample.
- **"Moves" and "Hits"** are a proposed mapping to game IDs and voter groups. The mapping is judgement, not evidence, unless a figure is given.
- **Money.** 1% of GDP is about 870 bn HUF a year in the Hungary scenario's start values (own).

Yearly chance turned into a chance per term (own, four independent years):

| Per year | Per quarter | At least once in a term |
|---|---|---|
| 5% | 1.3% | 19% |
| 10% | 2.6% | 34% |
| 14% | 3.7% | 45% |
| 19% | 5.1% | 57% |
| 25% | 6.9% | 68% |

## What stands out across the areas

1. **Few shocks move the whole economy.** GDP fell in 19% of EU country-years, and in 4 of Hungary's 21 (2009, 2012, 2020, 2023) [E1]. Most of the rest (floods, strikes, animal disease, one court case) cost well under 0.5% of GDP. Their weight is political, or falls on one service.
2. **Money trouble arrives fast and is paid slowly.** The ten-year yield rose from 4.4% (December 2021) to 10.3% (October 2022) [E6]. Interest paid by the state went from 2.2% of GDP in 2021 to 4.9% in 2024 [E7].
3. **The same shock differs by policy.** The energy shock hit all of Europe, but inflation in 2023 was 17.0% in Hungary against 6.4% in the EU [E3]. Preconditions explain part of that too, which is why each candidate lists them.
4. **Cheap short-term answers have documented delayed costs:** price caps, pension-fund transfers, pre-election giveaways, unpaid hospital bills.
5. **Exposure matters more than luck.** Debt level, foreign-currency debt, a peg or union, one dominant export and bank size recur as the preconditions. They are scenario data, not events.
6. **Rich and emerging economies differ in kind.** Banking crises cost rich countries more output [K1b]; disasters cut growth only in emerging ones [K3]; a currency slide feeds into prices about four times as strongly there [K11].
7. **Good news is scarce in this list.** EU money released, falling yields and a bumper harvest are the documented positive ones.

## Area 1: outside economic shocks

**Verdict.** The strongest area. Sizes are well measured in many countries, and several extend what the game has (`growth_abroad`, `export_slump`, `debt_crisis`). The main gaps are an energy or commodity price, an exchange rate and household debt. Candidates 39 and 40 have no Hungarian case and are there for other scenarios.

### 1. Export markets collapse
**Kind:** event, or a deeper `export_slump`.
- **Range:** GDP in 2009 from −16.0% (Latvia) to +2.6% (Poland) in the EU [E1]. Unemployment peaked at 27.8% in Greece and 26.1% in Spain (2013), but fell in Germany after 2009 [E4].
- **How often across countries:** GDP fell in 19% of EU country-years, and by 3% or more in 10% (104 and 52 of 540, 2006–2025, own, from [E1]).
- **Exposed if:** a large export share, one dominant sector, a credit boom beforehand, or a fixed exchange rate (Baltics).
- **Hungary:** 2008–09 world recession. EU GDP fell 4.3% in 2009, Hungary's 6.7% [E1].
- **How often (Hungary):** EU GDP fell in 3 of 21 years, about 14% a year (own, from [E1]). Trigger: chance; the scenario's drawn path of growth abroad already covers part of it.
- **Size:** quarterly GDP −3.5% and −4.2% in 2008 Q4 and 2009 Q1 [E2]. Manufacturing volume −17.7% in 2009, taking 3.2 points off GDP [E9]. Unemployment 8.9% (2009 Q1) to 10.8% (2010 Q1) [E4]. Household consumption −6.5% in 2009 [E1].
- **Duration:** two quarters of fall; unemployment stayed above 10% until 2013 [E4].
- **Moves:** `growth_abroad`, `gdp`, `profits`, `unemployment`, `corporate_tax_collected`. **Hits:** private employees, business owners, people out of work.
- **Needs:** fits the situation mechanic. A sudden version needs events.
- **Leaning:** early. The base exists; the evidence suggests unemployment should recover much more slowly than output.

### 2. Lenders stop buying: the emergency loan
**Kind:** dilemma, following on from `debt_crisis`.
- **Range:** Greece lost 27% of GDP over 2009–2013 (own, from [E1]), with ten-year yields averaging 22.5% in 2012 [E6]. Latvia lost 16.0% in 2009 and grew again by 2011 [E1]. Portugal's loan was up to €78 bn over 2011–14 [K5, extract]. Ireland's debt went from 24% of GDP (2007) to 119% (2012) [E8].
- **Duration:** 2 to 6 years of falling output.
- **How often across countries:** 75 sovereign debt crises in 1970–2017 [K1], roughly 1% a year per country (own, assuming about 165 countries). Mostly emerging economies; Greece in 2012 was called the first OECD default [K7, extract].
- **Exposed if:** high debt, foreign-currency debt, a monetary union or peg (no own currency to devalue), or banks large against GDP.
- **Hungary:** October 2008. Dealers stopped quoting prices for government bonds, auctions were cancelled, and the state took a joint loan from the IMF, the EU and the World Bank [F1].
- **How often (Hungary):** once in 21 years, about 5% (own). Trigger: `debt_crisis` active, or high debt plus a shock abroad.
- **Size:** up to €20 bn offered, €14.2 bn drawn [F1]. Ten-year yield 7.8% (August 2008) to 11.7% (March 2009), below 8% again by September 2009 [E6].
- **Moves:** `interest_rate`, `balance`, `debt`, `gdp`, `consumption`. **Hits:** public employees and pensioners first, then everyone through VAT.
- **Choices:**
  - *Take the loan with conditions.* The programme brought VAT from 20% to 25%, abolition of the 13th-month pension and public wage, a public wage freeze and a pension age going from 62 to 65 [F1].
  - *Cut hard without a loan.* No Hungarian case. The evaluation's no-programme scenario has output 12–20% below trend, against 8% in fact [F1].
  - *Delay.* No documented Hungarian case.
- **Needs:** the dilemma mechanic; a loan with conditions attached, for example policies locked for some turns.
- **Leaning:** early, as the first follow-up to `debt_crisis`. It ties straight into the budget.

### 3. Household debt in a foreign currency turns sour
**Kind:** dilemma.
- **Range:** such loans were about 7–8% of GDP in Croatia and Poland. Conversion cost Croatian banks about €1 bn; estimates for Poland ran up to 50 bn zloty [K8, extract].
- **How often across countries:** a regional cluster (2008–2015), not a yearly risk.
- **Exposed if:** households borrow in a currency they are not paid in.
- **Hungary:** households had borrowed in francs and euros. The franc went from 1.59 to 1.23 per euro between 2008 and 2011 [E5] while the forint also fell.
- **How often (Hungary):** once. Trigger: a large currency slide, and only if such debt exists.
- **Choices:**
  - *Repayment at a preferential rate (2011–12).* Loans of 1,315 bn HUF were closed with 956 bn [F3, extract], a gap of about 359 bn (own). It helped those with savings; that last point is judgement.
  - *Refunds and forced conversion (2014–15).* Total bank loss about 1 trillion HUF [F4, extract, sentence cut off]. The central bank supplied €9 bn of currency [F5, extract].
  - *Leave it to the borrowers.* Cost not quantified here.
- **Moves:** `consumption`, `housing_costs`, `profits`, `poverty`. **Hits:** middle and low income, business owners.
- **Needs:** dilemma; household foreign-currency debt and an exchange rate.
- **Leaning:** never for a 2026 start, because the debt was converted. Good for a 2008 scenario.

### 4. Energy price shock
**Kind:** event with a long tail.
- **Range:** inflation in 2022 from 5.9% (France) to 19.4% (Estonia) in the EU [E3].
- **How often across countries:** a shared shock, so all importers draw it together. A second European energy shock is being tracked in 2026 [K9].
- **Exposed if:** energy is mostly imported, and a large share of household spending. For an exporter the sign flips: see 39.
- **Hungary:** 2021–23. The energy import bill more than doubled to about 10% of GDP, and the current account reached −8.1% of GDP in 2022 [F7].
- **How often (Hungary):** one large case in 21 years, about 5% (own); 2008 and 2026 were smaller. Trigger: chance.
- **Size:** inflation 7.4% (December 2021) to a peak of 26.2% (January 2023), 5.5% by December 2023 [E10]. EU average 9.2% in 2022 [E3]. GDP −1.2%, −0.9% and −0.2% over three quarters [E2]. Unemployment hardly moved, 3.6% to 4.1% [E4].
- **Duration:** about 13 months up, 11 months down.
- **Moves:** `inflation`, `consumption`, `profits`, `poverty`, `interest_rate`, "other spending". **Hits:** low income and pensioners most.
- **Needs:** event; an energy price driver.
- **Leaning:** early. Largest well-measured price shock, and it feeds candidates 5 and 6.

### 5. Household energy bills: shield or pass on
**Kind:** dilemma, following 4.
- **Range:** support allocated from September 2021 to January 2023 was 7.4% of GDP in Germany and 5.2% in Italy; one estimate of the European median is about 3% [K9, extract]. Allocated is more than spent.
- **Exposed if:** energy is imported and its price is regulated by the state.
- **Hungary:** August 2022. The regulated household price was kept only up to average use [F6].
- **Trigger:** energy price shock. On its own, a policy.
- **Choices:**
  - *Shield everyone.* The scheme was budgeted at 670 bn HUF for 2023 and 1,340.7 bn, about 2% of GDP, for 2024 [F8, extract].
  - *Shield up to average use.* Added about 3 points to the price index from September 2022 [F6]. About 75% of households stayed inside the limit [F8, extract].
  - *Pass it on and pay the poor.* The usual IMF advice; no Hungarian case, so no measured cost.
- **Moves:** `inflation`, `housing_costs`, `poverty`, `spending`. **Hits:** all income groups; the subsidy also reaches the well-off.
- **Needs:** dilemma; the energy support line split out of "other spending" (about 980 bn HUF in 2024, per the scenario doc).
- **Leaning:** early. A real budget trade-off with measured costs on both sides.

### 6. Price caps on fuel and food
**Kind:** dilemma.
- **Range:** lifting controls or subsidies set off protests and a reversal in Nigeria (2012), Ecuador (2019, a subsidy of $1.3 bn a year) and Kazakhstan (2022) [K10, extract].
- **How often across countries:** protest is not the usual outcome: about 50 countries cut such subsidies in 2015–2018 [K10, extract].
- **Exposed if:** the control has lasted long and is the main visible benefit of the state.
- **Hungary:** fuel capped from 15 November 2021 to 6 December 2022; food caps from February 2022 [F6]. Margin caps on food from March 2025 [F9, extract]. Fuel capped again in March 2026 [F10, extract].
- **How often (Hungary):** in place during at least 5 of the last 6 years (2021–2026), none found before; about once a term (own). Trigger: `inflation` above a threshold.
- **Choices:**
  - *Cap.* Fuel use rose about 25%, imports dried up and pumps ran dry [F11, extract]. Lifting the cap added about 2 points to prices; food caps pushed other prices up [F6].
  - *Cap margins instead.* The central bank put all price measures at −1.5 points of inflation in October 2025 [F9, extract], calling the effect temporary.
  - *Do nothing.* Prices rise at once; no later jump.
- **Moves:** `inflation` down now and up later, `profits`. **Hits:** business owners lose; low income and pensioners gain at first.
- **Needs:** dilemma with a delayed second effect.
- **Leaning:** early. The clearest "pay later" choice in the record, and cheap to build.

### 7. The currency slides
**Kind:** situation or event.
- **Range:** the Argentine peso lost about half its value in 2018, with inflation near 47%. The Turkish lira lost 44% in 2021, and inflation reached 85.5% in October 2022 [K27, extract].
- **Effect on prices:** a 10% fall adds about 0.8% to prices after a year in advanced economies and 3% in emerging ones [K11, extract; scaling own].
- **How often across countries:** 236 currency crises in 1970–2017 [K1], about 3% a year per country (own, same assumption as 2). A 10% slide is far more common than a crisis.
- **Exposed if:** foreign-currency debt, low reserves, a weak outside balance. Does not apply inside a monetary union.
- **Hungary:** euro +31% in forint July 2008 to March 2009, +15% July 2011 to January 2012, +17% February to October 2022 (own, from [E5]).
- **How often (Hungary):** 3 slides of 10% or more in 21 years, about 14% (own). Trigger: chance, raised by a weak balance or debt crisis.
- **Duration:** 6 to 8 months to the bottom. The 2022 slide had mostly reversed by May 2023 [E5].
- **Response on record:** in October 2022 the central bank lifted its overnight rate to 18% [F12, extract].
- **Moves:** `inflation`, `interest_rate`, `debt`, `profits`. **Hits:** low income, pensioners.
- **Needs:** an exchange rate variable. Pass-through to prices was not researched.
- **Leaning:** later, together with the backlog's "Money printing and inflation".

### 8. An energy supply line is cut
**Kind:** event.
- **Range and frequency elsewhere:** not researched; treat as a Hungarian example of a wider family.
- **Exposed if:** one supplier or one route covers most of the need, and there is no coast.
- **Hungary:** from about 27 January 2026 for some three months; 40% of strategic oil reserves were released [F10]. A short halt in August 2022 [F10].
- **How often (Hungary):** 2 in the last 5 years, 2 in 21 overall: 10–40% (own); the recent rate is war-related.
- **Size:** fuel prices at least 5% above baseline, one analyst's estimate [F10, extract]. No GDP effect found.
- **Moves:** `inflation`, `profits`. **Hits:** private employees, business owners.
- **Needs:** event. Fits answer 23's idea of a probability variable (the war example).
- **Leaning:** later. Vivid, but the macro size is small and thinly sourced.

### 9. A big customer raises tariffs
**Kind:** event.
- **Range:** one model of the April 2025 US tariffs gives −2.2% of GDP for Mexico, −1.7% Canada, −1.0% Vietnam and −0.3% Switzerland [K12, extract].
- **Exposed if:** exports to that customer are a large share of GDP, which explains 60–80% of the differences between countries in an IMF model [K12, extract].
- **Hungary:** 2025 US tariffs. Exports to the US were 2.9% of GDP in 2024 [F13].
- **How often (Hungary):** once in 21 years, about 5% (own). Trigger: chance.
- **Size (all forecasts):** the central bank −0.5 points of growth for a full trade war [F14]; BNP Paribas −0.5% of GDP direct, −1.4 to −2.3% with indirect effects [F13]. Actual growth was 0.7% in both 2024 and 2025 [E1], so no visible break.
- **Moves:** `growth_abroad`, `profits`, `unemployment`. **Hits:** private employees, business owners.
- **Needs:** event; can act through `growth_abroad`.
- **Leaning:** later, as a flavour of candidate 1 rather than its own system.

### 10. The subsidised flagship plant lays people off
**Kind:** dilemma.
- **Range and frequency elsewhere:** not researched.
- **Exposed if:** one industry or plant is a large share of output and was courted with subsidies.
- **Hungary:** battery slump 2024–25. Exports in 2024 Q1 were three-quarters of a year earlier [F15]. One plant ran at 30–40% of capacity with up to 800 jobs at risk, after 133 bn HUF of state support [F15, extract].
- **How often (Hungary):** manufacturing output fell in 6 of the 21 years, including each of 2023–25 [E9], about 29% (own). Trigger: `export_slump`, or high business support.
- **Size:** manufacturing took 0.6 to 0.9 points off GDP in each of 2023, 2024 and 2025 [E9].
- **Choices:** more subsidy (133 bn HUF is 0.15% of GDP, own), let it shrink, or claim the money back. Only the first has a documented cost.
- **Moves:** `profits`, `unemployment`, `spending`. **Hits:** private employees, business owners.
- **Needs:** dilemma. Links to `business_support`.
- **Leaning:** early. It gives an existing policy a risk.

### 11. World interest rates jump
**Kind:** event.
- **Range:** the ten-year yield rose between 0.5 and 4.5 points from 2021 to 2022 across the EU, most in Hungary, Poland and Romania [E6].
- **Exposed if:** much debt falls due soon, the rate floats, the currency is weak, or foreigners hold the debt.
- **Hungary:** 2022. Ten-year yields rose everywhere: Czechia 1.9% to 4.3%, Poland 2.0% to 6.1%, Hungary 3.1% to 7.6% (yearly averages, 2021 to 2022) [E6].
- **How often (Hungary):** once in 21 years, about 5% (own). Trigger: chance.
- **Size:** +2.4 to +4.5 points on new borrowing. The rate the state pays follows over years (see "What stands out", point 2).
- **Moves:** `interest_rate`, `interest`. **Hits:** nobody directly; it eats the budget.
- **Needs:** event on `interest_rate`, spread over 8 to 12 quarters.
- **Leaning:** early. Simple, purely fiscal, and teaches why debt matters.

### 39. The main export's price swings
**Kind:** event in both directions, with a dilemma. Has no Hungarian example.
- **Range:** the oil price fell about 70% between mid-2014 and early 2016. Growth slowed in nearly 70% of oil-exporting emerging economies [K25]. The state balance of oil exporters in the Middle East and North Africa went from −0.6% of GDP (2014) to −10.1% (2015) [K25b, extract].
- **Duration:** about 18 months down; prices were still 30% below the earlier average in 2018 [K25].
- **How often across countries:** one of the three largest oil falls in recent history [K25b]; a yearly chance was not computed.
- **Exposed if:** one commodity dominates exports and revenue, the exchange rate is fixed, and there is no savings fund. Countries with a floating currency and more varied exports did better; only a quarter had a fiscal rule for the cycle [K25].
- **Choices:** spend savings (Chile used its copper fund in 2009 [K30, extract]), cut spending, or borrow. In a boom: save or spend.
- **Moves:** `revenue`, `balance`, `gdp`, an exchange rate. **Hits:** public employees, business owners.
- **Needs:** a commodity price driver and a savings fund.
- **Leaning:** later for Hungary, first in line for an exporter scenario.

### 40. The currency peg comes under attack
**Kind:** dilemma. Has no recent Hungarian example.
- **Choices, with their record:**
  - *Give up the peg.* Finland, Norway and Sweden floated in autumn 1992. Finnish unemployment went from about 3% to 18%, and Sweden's deficit peaked near 12% of GDP in 1993; both had surpluses again by 1998 [K6b, extract].
  - *Keep it and cut at home.* Latvia held on: GDP −16.0% in 2009 [E1], unemployment 19.7% in 2010 [E4], budget measures worth 16.6% of GDP over 2008–2011 [K6, extract].
- **How often across countries:** part of the 3% a year in 7. **Exposed if:** a peg, a credit boom and foreign borrowing.
- **Moves:** `interest_rate`, `unemployment`, `inflation`, `gdp`. **Hits:** everyone; public employees most when the peg is kept.
- **Needs:** an exchange rate and a peg setting in the scenario.
- **Leaning:** later. A superb choice, but only for scenarios with a peg.

## Area 2: fiscal and financial episodes

**Verdict.** The best fit for the game's focus. Most candidates have a natural trigger in the budget figures. The banking-crisis record is the best cross-country evidence in this file; the effect of ratings on interest is the weak spot. Three candidates (17, 18, 19) are scenario-specific.

### 12. A rating agency cuts the outlook
**Kind:** event, a warning shot.
- **Range:** see 13. **Exposed if:** debt is high and rising. Emerging economies sit nearer the junk line: 59% are rated below it [K13, extract].
- **Hungary:** outlooks went negative in November 2024 and April 2025 [G1]; a November 2026 stabilisation is reported [G1, extract].
- **How often (Hungary):** negative rating or outlook moves found in 2011, 2012, 2024 and 2025: at least 4 of 21 years, 19% (own, a lower bound).
- **Trigger:** `balance_share` below a level for several turns, or `debt_share` rising.
- **Size:** no measured effect of an outlook change found. A full one-step cut added about 10 basis points over two days in a study of EU states [G2, extract].
- **Moves:** `interest_rate` slightly. **Hits:** business owners, high income (judgement).
- **Needs:** event, conditional. Backlog: "A credit-rating ladder".
- **Leaning:** early, as a fair warning before `debt_crisis`.

### 13. Downgraded to junk
**Kind:** situation.
- **Range:** moving into junk adds from about 0.3 points [G2, K13] to 1.4 points on short-term bills [G4] (extracts).
- **How often across countries:** not computed. For most emerging economies it is the normal state, not an event.
- **Exposed if:** the rating is one or two steps above the line.
- **Hungary:** all three agencies cut Hungary below investment grade between November 2011 and early 2012; all had restored it by November 2016 [G3].
- **How often (Hungary):** entered once in 21 years, about 5%; lasted about 5 years, longer than a term.
- **Trigger:** high `debt_share` plus a poor balance; off only at a clearly better level.
- **Size:** yield 7.5% (August 2011) to 9.5% (January 2012), back to 7.6% by July 2012 [E6]; the euro crisis is mixed in. Studies: about 30–36 basis points [G2] or +138 on short-term bills [G4] (both extracts).
- **Moves:** `interest_rate`. **Hits:** all, through the budget.
- **Needs:** fits the situation mechanic, with a rating variable.
- **Leaning:** early, as the first rung below `debt_crisis`; that +2 point step looks in line with 2011.

### 14. The bond market revolts against the budget
**Kind:** dilemma, triggered by the player's own budget.
- **Range:** United Kingdom, September 2022: 30-year yields rose about 1.2 points in three days after unfunded tax cuts [K4, extract]. Hungary, October 2008: yields on traded bonds rose 3 to 6 points and auctions were cancelled [F1, F2].
- **Duration:** about three weeks in the UK, where the plan was dropped; about a year in Hungary, where the shock came from outside.
- **How often across countries:** no database found. Ten-year yields rose by 2 points or more in a year in 4% of EU country-years, 2006–2025 (22 of 525, own, from [E6]).
- **Exposed if:** a large balance worsening without financing, high debt, many foreign holders, or leveraged domestic funds (the UK's pension funds).
- **Trigger:** `balance_share` worsened by the player by more than some step in one turn.
- **Choices:**
  - *Withdraw the budget.* The UK scrapped nearly all of it, and yields fell back [K4].
  - *Let the central bank buy.* £19.3 bn used of a £65 bn limit [K4]. It bought time only.
  - *Hold the line.* No clean case found; candidate 2 is where it leads.
- **Moves:** `interest_rate`, political capital. **Hits:** all, through the budget; high income first (judgement).
- **Needs:** dilemma that reads the size of the player's change.
- **Leaning:** early. It punishes a reckless budget at once, in any country.

### 15. A bank fails
**Kind:** dilemma.
- **Range (systemic crises):** gross cost to the state, median 6.7% of GDP in rich countries and 7.5–10% elsewhere [K1, K1b]. Ireland and Iceland 37.6%, Greece 28.7%, Cyprus 18.0%, Latvia 8.1%, Spain 5.4%, Sweden (1991) 3.6%. Sweden's net cost ended near zero; Finland's was 5.3% [K6b, extract].
- **Output:** cumulative loss, median 32% of a year's GDP in rich countries and 11% elsewhere [K1b].
- **Public debt:** up 21 points (rich) and 16 (others) from one year before to three years after [K1].
- **Duration:** over half the rich-country cases last five years or more; most others four or less [K1].
- **How often across countries:** 164 systemic crises in 1970–2025 [K1b], about 1.8% a year per country (own, assuming 165 countries).
- **Exposed if:** banks are large against GDP (Iceland, Ireland, Cyprus), after a house price boom, or with foreign-currency funding.
- **Hungary:** March 2022, a foreign-owned bank closed; insured clients got 146.8 bn HUF, and banks' special contribution of 73.5 bn was refunded within a year [G5, extract]. A large bank was put under resolution in December 2014 [G6, extract].
- **How often (Hungary):** 2 banks and a brokerage wave (candidate 16) in 21 years, about 14% (own).
- **Choices:** pay insured savers and close it (above); rescue and restructure (2014, cost not found); lend to the sector (one large bank borrowed €1.4 bn in 2009 and repaid by 2010 [F1]).
- **Moves:** `spending`, `profits`, `consumption`. **Hits:** business owners, middle and high income.
- **Needs:** dilemma; a one-off budget line.
- **Leaning:** later. Recent cases cost the budget little in the end.

### 16. Savers lose money at fraudulent brokers
**Kind:** dilemma.
- **Range and frequency elsewhere:** not researched.
- **Exposed if:** supervision is weak and savers chase yield.
- **Hungary:** 2015, three brokerages; one had issued over 150 bn HUF of fake bonds [G7].
- **How often (Hungary):** once in 21 years, about 5% (own).
- **Choices:** compensate up to 30 m HUF each, paid by the finance industry at about 30 bn a year for ten years [G7]; or keep to the normal, lower limit. Part of the compensation law was struck down in November 2015 [G7].
- **Moves:** `profits`. **Hits:** high income, pensioners.
- **Needs:** dilemma.
- **Leaning:** later. Good story, tiny macro effect.

### 17. Conditional outside money is frozen
**Kind:** situation, with a dilemma attached.
- **Label:** scenario-specific (EU member). **Family:** conditional outside money, which another country meets as IMF loan tranches, donor aid or federal transfers.
- **Range:** Poland had up to €137 bn unlocked in February 2024, €59.8 bn of it recovery money [K3b]. Ecuador's 2019 fuel price reform was a condition of an IMF loan and was withdrawn after protests [K10, extract].
- **Exposed if:** a large share of public investment is paid from outside.
- **Hungary:** December 2022, €6.3 bn of commitments suspended, 55% of three programmes [G8, extract]. €10.2 bn unblocked in December 2023 [G9]. About €19 bn, 9% of GDP, was still blocked in mid-2025 [F13, extract]. Also March to June 2012, €495 m, for the deficit [G10].
- **How often (Hungary):** two spells in 21 years, about 10% to start (own). The second has run four years.
- **Trigger:** policy choices, or the deficit (2012). No current variable stands for rule-of-law conditions.
- **Size:** EU funds added 1.4 points a year to growth on average since accession, one institute's figure seen second-hand [G11, extract]. Public investment fell from 6.2% to 4.1% of GDP, 2021 to 2025 [E7]; other causes are mixed in.
- **Choices:** meet the conditions (political cost), pay for projects from the budget (deficit), or drop them (growth).
- **Moves:** `gdp`, `revenue`, `balance`, `interest_rate`. **Hits:** business owners, public employees.
- **Needs:** an EU funds variable; situation plus dilemma.
- **Leaning:** early. Large, long, specific to Hungary and central to the budget.

### 18. Conditional outside money is released
**Kind:** event, good news.
- **Label:** scenario-specific, same family as 17. Poland in 2024 is the second case [K3b].
- **Hungary:** a €16.4 bn deal in May 2026 with 27 key milestones [G12]; €4.2 bn released in autumn 2026 [G12, extract].
- **How often (Hungary):** 2012, 2023 and 2026: 3 in 22 years, 14% (own). Trigger: conditions met.
- **Size:** +0.5% of GDP on the 2026 balance [G13]. The ten-year yield fell from 7.1% (March) to 5.3% (June 2026) [E6]; how much is due to the deal is unverified.
- **Moves:** `revenue`, `gdp`, `interest_rate`. **Hits (gains):** business owners, public employees.
- **Needs:** as 17.
- **Leaning:** early, as the way out of 17.

### 19. Under an outside fiscal watchdog
**Kind:** situation.
- **Label:** scenario-specific (EU member). **Family:** an outside or legal fiscal watchdog: a lender's targets, a national debt rule, a fiscal council.
- **Range:** 123 economies had fiscal rules in 1985–2024. Over two-thirds of the rules have an escape clause, and compliance is "often weak" [K14, extract].
- **How often across countries:** the deficit was above 3% of GDP in 39% of EU country-years (211 of 540, 2006–2025, own, from [E8]).
- **Exposed if:** the country is in a union with rules, has a rule in its constitution, or has a lender.
- **Hungary:** 2004 to June 2013, and again since July 2024 [G14].
- **How often (Hungary):** in force in about 11 of 21 years (own). The deficit was above 3% of GDP in 14 of 22 years [E8].
- **Trigger:** `balance_share` below −3. The game starts at −4.7, so it would be on from turn 1, which matches reality.
- **Size:** a spending path (+4.3% in 2025, +4.0% in 2026) [G14]. A December 2026 draft finds +9.4% and +11.5% and "no effective action" [G15]; adoption not confirmed. The direct cost so far is the brief 2012 suspension.
- **Moves:** little by itself; it raises the chance of 12 and 17. **Hits:** none directly.
- **Needs:** fits the situation mechanic. Backlog: "Fiscal rules".
- **Leaning:** early. Cheapest candidate to build, and true at the start date.

### 20. A hole in the budget at mid-year
**Kind:** dilemma.
- **Range:** the balance worsened by 3 points of GDP or more in one year in 11.5% of EU country-years (62 of 540, own, from [E8]). Those are mostly 2008–09 and 2020, so larger than an ordinary mid-year hole.
- **Exposed if:** revenue leans on one source, or the budget was built on a hopeful growth forecast.
- **Hungary:** 2026. The deficit target went from 3.7% to 7.5% of GDP, 8.3% without measures, as the growth assumption fell from 4.1% to 2% [G13]. Also 2006, when a planned 8% deficit was to be cut to 5% [G16, extract].
- **How often (Hungary):** two well-documented cases in 21 years, 10% (own); smaller overruns are more common but were not counted.
- **Trigger:** calendar (third quarter) plus `balance` worse than the player's plan.
- **Choices:**
  - *Accept the deficit.* Debt forecast 74.6% to 77.5% of GDP [G13].
  - *Cut in the year.* About 700 bn HUF in 2026 [G13], 0.8% of GDP (own).
  - *Special taxes on sectors.* Used in 2022, up to 95% on energy windfalls; investment was postponed [F7].
- **Moves:** `balance`, `debt`, `profits`. **Hits:** depends on the choice.
- **Needs:** dilemma, plus a forecast to miss. Backlog: "Yearly budget round".
- **Leaning:** early. It makes the budget a recurring moment.

### 21. A state company needs rescue
**Kind:** dilemma.
- **Range:** South Africa took on R254 bn of its power company's debt over three years from 2023 [K15, extract].
- **How often across countries:** hidden liabilities of all kinds (banks, state firms, regions, courts) hit a country about once in 12 years at an average 6% of GDP, over 200 cases in 80 countries, 1990–2014 [K2, extract]. That is about 8% a year (own).
- **Exposed if:** state firms are large, loss-making and borrow under a state guarantee.
- **Hungary:** the national airline collapsed on 3 February 2012, weeks after the EU ordered 38 bn HUF of aid repaid; 2,060 jobs went [G17, extract]. The railway was allowed up to 300 bn HUF of debt relief in 2011 [G18, extract], about 1% of GDP (own, approximate).
- **How often (Hungary):** 2 in 21 years, about 10% (own).
- **Choices:** take over the debt (above; 50 bn assumed saved the railway 3.5 bn of interest a year [G18]); let it fail (jobs, 1.5 m transfer passengers lost [G17]); or subsidise each year (21 bn rising to 67 bn, 2011–12 [G18]).
- **Moves:** `debt`, `spending`, `unemployment`. **Hits:** public employees, low income.
- **Needs:** dilemma; one-off budget line.
- **Leaning:** early. All three options have a real cost.

### 22. Hospitals stop paying their suppliers
**Kind:** recurring event or dilemma.
- **Range and frequency elsewhere:** not researched. The family is arrears: the state pays late instead of borrowing.
- **Hungary:** unpaid bills were 95.5 bn HUF at the end of 2025; an 80 bn bailout in February 2026 brought them to 46.5 bn [G19].
- **How often (Hungary):** close to yearly (about 90 bn at the end of 2024 too [G19, extract]). Trigger: `health` below its neutral level for several turns.
- **Size:** about 0.1% of GDP a year (own).
- **Choices:** pay off (debts return), raise the base budget, or refuse. The effect of refusing was not found.
- **Moves:** `balance`, `good_health`, `profits`. **Hits:** pensioners, public employees.
- **Needs:** event with a policy trigger. Backlog: "A slow systemic rating under health".
- **Leaning:** early. Small, frequent, and answers "I'll underfund health quietly".

### 23. A court orders money back
**Kind:** event.
- **Range:** Germany, November 2023: the constitutional court voided €60 bn of borrowing room [K16, extract], about 1.4% of GDP (GDP from memory).
- **How often across countries:** part of the once-in-12-years family in 21.
- **Exposed if:** courts are strong, there is a debt rule, and the budget uses special funds or unusual taxes.
- **Hungary:** April 2026, a levy on carbon allowances found contrary to EU law and later repealed; one company group claims 126 bn HUF with interest [G20, extract]. June 2024, a €200 m fine plus €1 m a day [G21, extract].
- **How often (Hungary):** 2 in 21 years found, 10% (own); surely an undercount.
- **Trigger:** some turns after a sector tax or another legally risky choice.
- **Size:** 126 bn is 0.14% of GDP (own). The total repaid in 2026 was not found.
- **Moves:** `balance`. **Hits (gains):** business owners.
- **Needs:** event with a memory of an earlier choice.
- **Leaning:** later, as the delayed cost of the special taxes in 20.

### 24. The pension savings are within reach
**Kind:** dilemma, a temptation.
- **Range:** Poland in 2014 cut its reported debt from about 57% to 49.9% of GDP this way. Argentina took over about $30 bn in 2008 [K17, extract].
- **Exposed if:** the country has a compulsory private pension pillar.
- **Hungary:** 2010–11, about 3 trillion HUF of compulsory private pension savings, some 10% of GDP, moved to the state [G22, extract].
- **How often (Hungary):** once; cannot repeat at that size from 2026.
- **Choices:** take it (debt fell only from 80.5% in 2011 to 78.4% in 2012 [E8], well short of the 10 points claimed), or leave it.
- **Moves:** `debt`, `interest_rate`. **Hits:** middle and high income.
- **Needs:** dilemma; a private pension stock.
- **Leaning:** never for 2026; good for a 2010 scenario.

## Area 3: social and public-service episodes

**Verdict.** Small in GDP, large in politics. The game already holds the trigger variables (`teachers_pay`, `doctors`, `housing_costs`). Evidence on effects on approval is missing: nobody publishes "a strike costs 2 points".

### 25. Public workers strike
**Kind:** dilemma.
- **Range:** South Africa 2010: 1.3 m public workers for 20 days, put at about R1 bn a day [K28, extract]. United Kingdom: 5.05 m working days lost from June 2022 to December 2023, with estimates for the health service from £1.7 bn to £3 bn [K29, extract].
- **Exposed if:** public pay has fallen behind private pay or inflation, and unions are strong. After an inflation spike the risk rises everywhere (judgement).
- **Hungary:** 2022–23. A strike in January 2022, a decree the next month widening the minimum service, then civil disobedience and dismissals [H1, extract].
- **How often (Hungary):** strikes with over 15,000 people in 7 of 21 years (2006, 2007, 2016, 2018, 2019, 2022, 2023), all sectors: 33% (own, from [H2]). Four other years are confidential.
- **Trigger:** `teachers_pay` below a threshold. It was 58.8% of graduate pay at the low and 78.8% in 2025 (scenario doc).
- **Size:** at most 416,000 working hours lost in a year since 2005 [H2]; negligible for GDP.
- **Choices:**
  - *Raise pay.* 2024: +32.2% on average, 340 bn HUF set aside at home and 184 bn from the EU [H3, extract]; 340 bn is 0.4% of GDP (own).
  - *Restrict the strike.* No direct cost; protests went on into 2023.
  - *Wait for EU money.* The rise came about two years after the strike.
- **Moves:** `teachers_pay`, `spending`, `pisa` later. **Hits:** public employees; parents have no group.
- **Needs:** dilemma with a threshold trigger.
- **Leaning:** early. Every piece exists except the dilemma itself.

### 26. Doctors threaten to leave
**Kind:** dilemma, extending `doctor_shortage`.
- **Range:** restoring junior doctors' pay in England was priced at about £1.8 bn a year [K29, extract].
- **Exposed if:** richer countries with the same language or free movement recruit there.
- **Hungary:** October 2020. A new pay scale phased in to 2023, informal payments made a crime; 3–5% of doctors did not sign the new contract [H4, extract].
- **How often (Hungary):** one large case in 21 years found, 5% (own). Trigger: `doctors` near the threshold of 42.
- **Choices:** pay up (health workers' rises 540 bn HUF over several years [H5, extract]; the doctors' share is unknown); a one-off bonus; or refuse. Nurses were left out of the 2020 deal [H4].
- **Moves:** `doctors`, `good_health`, `spending`. **Hits:** public employees, pensioners.
- **Needs:** dilemma. Number of nurses is a missing variable.
- **Leaning:** early. A warning before the situation fires.

### 27. The young leave for work abroad
**Kind:** situation.
- **Range, people leaving in the peak year as a share of the population (own, from [E11]):** Lithuania 2.6% (2010), Latvia 1.9% (2010), Ireland 1.8% (2011), Greece 1.2% (2012), Hungary 0.9% (2024), Portugal 0.5% (2012). All citizenships; counting methods differ.
- **Exposed if:** free movement, a wide wage gap, and a deep slump at home.
- **Hungary:** citizens emigrating rose from 7,300 (2010) to 32,900 (2015), dipped to 19,300 (2020), and reached 41,300 in 2024 [E11].
- **How often (Hungary):** two waves in 17 years. Trigger: low `net_earnings` or high `unemployment` (2011–15). The 2022–24 wave came with low unemployment, so one threshold will not explain both.
- **Size:** 41,300 is 0.43% of the population in a year (own, from [E11]). Emigration took a cumulative 7 points off growth in the wider region, 1995–2012 [H6, extract]; no Hungarian figure found.
- **Moves:** `gdp`, `doctors`, `revenue`, `unemployment` (down). **Hits:** pensioners, business owners.
- **Needs:** fits the situation mechanic; a population or emigration variable.
- **Leaning:** later, with a population variable.

### 28. The hospital infection figures come out
**Kind:** event.
- **Range and frequency elsewhere:** not researched. Any withheld public-service statistic would do.
- **Hungary:** data long withheld are now public: 6,772 severe cases of one infection in 2025 and 103 outbreaks, against 24 in 2021 [H7].
- **How often (Hungary):** once found, 5% (own). Trigger: `good_health` or `health` spending low.
- **Size:** 20–30% of infections are preventable [H7]. No approval effect found.
- **Moves:** approvals, `good_health`. **Hits:** pensioners.
- **Needs:** event; a public trust variable would suit it.
- **Leaning:** later. One of the few scandals that needs no person in it.

### 29. House prices run away
**Kind:** situation, with a dilemma.
- **Range:** yearly rises up to 36% (Latvia, 2007), then −37% in 2009. Irish prices fell 53% in all over 2008–2012 (own, from [E12]).
- **How often across countries:** a rise of 10% or more in 16% of EU country-years, a fall of 5% or more in 9% (75 and 43 of 482, own).
- **Exposed if:** easy credit, low rates, subsidised loans, little building. The bust leads to 15.
- **Hungary:** prices rose 10% or more in 9 of 18 years; 22.3% in 2022 and 18.3% in 2025 (EU 5.5%) [E12].
- **How often (Hungary):** 50% of years (own). Trigger: house price growth over about 10%.
- **Choices:**
  - *Subsidise loans.* An institute forecast the 2025 programme would add 10% to prices in six months [H8, extract]. Subsidised loans went from 23% to 81% of housing loans [H9, extract].
  - *Build or tax.* No measured Hungarian case found.
- **Moves:** `housing_costs`, `consumption`, `gini`. **Hits:** low and middle income lose; owners gain.
- **Needs:** fits the situation mechanic; a house price variable, since `housing_costs` measures something else.
- **Leaning:** early. It gives `housing_support` its documented side effect.

### 30. The pension age or indexation dispute
**Kind:** dilemma.
- **Range:** France raised the age from 62 to 64 in 2023 after months of protest, then suspended it in late 2025, at a cost put at €0.4 bn in 2026 and €1.8 bn in 2027 [K18, extract].
- **Exposed if:** the population is ageing and pensions are paid from the budget.
- **Hungary:** 2009. Age from 62 to 65, phased in to 2022; indexation cut to prices only; 13th month ended [F1, H10]. The 13th month came back later, and part of a 14th in 2026 [G15].
- **How often (Hungary):** two major turns in 21 years, 10% (own). Trigger: `balance_share` low, or `inflation` high.
- **Size:** in game terms a 13th month is 475 bn HUF a year (from `policies.yaml`), 0.5% of GDP (own).
- **Choices:** raise the age (slow saving), index to prices only (fast, silent), or keep and borrow.
- **Moves:** `spending`, `poverty`. **Hits:** pensioners, public and private employees near retirement.
- **Needs:** largely the existing `pensions` policy; an age lever is missing.
- **Leaning:** later, as a policy rather than an event.

### 31. Street protest against a new tax
**Kind:** dilemma.
- **Range:** France, 2018: a fuel tax rise was dropped, with €8–10 bn of concessions and 0.1–0.2 points off growth by the ministry's estimate [K19, extract].
- **Effect on output:** a large wave of unrest lowers GDP by about 1 point after six quarters; more if the cause is economic, less with strong institutions [K19b, extract].
- **Exposed if:** the tax falls on something people cannot avoid, such as fuel, food or bank transfers.
- **Hungary:** October 2014, a tax on internet data: about 100,000 protesters, dropped within days [H11, extract]. July 2022, a small-business tax narrowed: several thousand protesters, bridges blocked, passed anyway [H12, extract].
- **How often (Hungary):** 2 in 21 years, 10% (own). Trigger: a tax rise larger than some step in one turn.
- **Choices:**
  - *Withdraw.* The 2014 revenue forgone was about US$80 m a year [H11]; the political capital is lost too (judgement).
  - *Push through.* 2022: the old tax was due to raise 237 bn HUF, with around 450,000 payers [H12]; the net gain was not found.
- **Moves:** `revenue`, approvals. **Hits:** business owners, middle income.
- **Needs:** dilemma triggered by the player's own move. Backlog: "Losses weigh more than gains", "A cost for major policies".
- **Leaning:** early. It reacts to the player and works for any tax.

### 32. A referendum overturns a reform
**Kind:** event.
- **Range and frequency elsewhere:** not researched. **Exposed if:** the constitution lets voters force a vote on policy.
- **Hungary:** 9 March 2008, visit fees of 300 HUF and tuition fees abolished; hospitals got 10 bn HUF instead, and the governing coalition broke up [H13, extract].
- **How often (Hungary):** once in 21 years, 5% (own). Trigger: an unpopular reform plus low approval.
- **Size:** 10 bn HUF; small. The political cost was the point.
- **Moves:** political capital, `spending`. **Hits:** pensioners, low income.
- **Needs:** event; a user-fee policy. Backlog: "Richer political capital".
- **Leaning:** later.

### 33. Refugees arrive from a war next door
**Kind:** dilemma.
- **Exposed if:** the country borders the conflict or lies on the route.
- **Hungary:** 2022, and in another form 2015. EU-wide cost about 0.2% of GDP, about 1% for the most exposed countries [H14, extract]; another estimate gives 4–6% for the region.
- **How often (Hungary):** 2 in 21 years, 10% (own). Trigger: chance.
- **Choices:** host, pass through, or close the border. Closing was followed by the 2024 fine in candidate 23.
- **Moves:** `spending`, `unemployment`. **Hits:** low income (judgement).
- **Needs:** dilemma.
- **Leaning:** later. Thin and contradictory cost data, and a sensitive topic that needs the designer's view.

## Area 4: natural and health events

**Verdict.** Drought and pandemic are large and well measured. Flood, heat and animal disease are small for the economy; they matter as frequent, visible news.

### 34. Drought
**Kind:** event.
- **Range:** the worst single-year hit from farming was 2.2 points of GDP in Romania and 1.7 in Bulgaria [E9]. Each of Australia's five big droughts in 30 years took 0.7–1.1 points off growth [K20, extract].
- **How often across countries:** farm output fell 10% or more in 14% of EU country-years (74 of 540, own, from [E9]); near zero in the Netherlands, Italy or Austria, a quarter to a third in Romania, Estonia and Hungary.
- **Exposed if:** farming is a large share of GDP and little land is irrigated.
- **Hungary:** 2022. Crop volume −27%, maize −57%, farm prices +42% [I1]. Again in 2026, with a government damage claim above 800 bn HUF [I2, extract].
- **How often (Hungary):** farm output fell 13% or more in 5 of 21 years: 24% (own, from [E9]). Trigger: chance, summer quarter.
- **Size:** farming took 0.9 points off GDP in 2022 and gave back 1.25 in 2023 [E9].
- **Duration:** one harvest; the rebound is part of the shape.
- **Choices (if a dilemma):** aid to farmers (205 bn HUF of advances in 2026 [I2, extract]), or none.
- **Moves:** `gdp`, `inflation`, `spending`. **Hits:** business owners, low income (food prices).
- **Needs:** event with a rebound. No farm variable needed at first.
- **Leaning:** early. Frequent, measured, and includes good news a year later.

### 35. Flood or earthquake
**Kind:** event.
- **Range:** Spain's 2024 floods led to €16.6 bn of aid, about 1% of GDP (GDP from memory) [K21, extract]. Japan put recovery from 2011 at about 5% of GDP [K22, extract]. Türkiye's 2023 earthquakes cost about 9% of GDP [K21b, extract].
- **Effect on growth:** −1.1 points in the year in emerging economies, −1.5 in small islands with a rebound the next year; not significant in advanced ones, where public spending fills the gap [K3].
- **How often across countries:** 190 disasters costing over 1% of GDP in 1980–2019: 18 in advanced economies, 116 in emerging ones and 56 on small islands [K3]. About 1%, 3% and 4% a year per country (own, with assumed country counts).
- **Exposed if:** small territory, a fault line or a coast, little insurance.
- **Hungary:** June 2013, direct damage €28 m [I3, extract]; defence 19.6 bn HUF [I4, extract]. September 2024, defence about 5 bn, after 150 bn spent on defences [I4, extract].
- **How often (Hungary):** 2 large in 21 years found, 10% (own); 2006 and 2010 floods are from memory, which would make about 19%.
- **Size:** under 0.1% of GDP (own).
- **Moves:** `spending`, approvals. **Hits:** no group in particular.
- **Needs:** event. The link from earlier investment to lower cost is the interesting part.
- **Leaning:** later, unless a prevention policy exists.

### 36. Heat wave
**Kind:** event.
- **Range:** Hungary had 150 heat deaths per million in 2024, against 117 for Europe [I5]. **Exposed if:** old population, little cooling.
- **Hungary:** heat deaths estimated at 1,013 (2022), 555 (2023) and 1,443 (2024) [I5].
- **How often (Hungary):** every recent summer in some degree; strong ones 2 of 3 years. Trigger: chance, summer quarter.
- **Size:** 1,443 is 1.1% of the year's deaths (own, from [E11]).
- **Moves:** `good_health`, `life_expectancy`, slightly. **Hits:** pensioners.
- **Needs:** event.
- **Leaning:** later, perhaps only as a news line.

### 37. Animal disease
**Kind:** event.
- **Range:** the UK's 2001 outbreak cost about $9.2 bn and roughly 0.2% of GDP. China's pig disease of 2018–2021 is put at 1–2% of GDP [K23, extract].
- **Exposed if:** livestock is a big export or a staple food.
- **Hungary:** foot-and-mouth, March to April 2025, five outbreaks, first in about 50 years; zones lifted in June [I6]. Bird flu 2016–17, over 3 m birds, 33 bn HUF spent [I7, extract].
- **How often (Hungary):** 2 in 21 years, 10% (own).
- **Size:** 2025 estimates run from over 10 bn to over 22 bn HUF, with over 5 bn compensation [I8, extract]. Under 0.05% of GDP (own).
- **Moves:** `profits`, `spending`. **Hits:** business owners.
- **Needs:** event.
- **Leaning:** never as a mechanic; fine as a news text.

### 38. Pandemic wave
**Kind:** event, then a dilemma.
- **Range:** GDP in 2020 from −10.9% (Spain) to +7.0% (Ireland, inflated by multinationals; that reason is from memory) [E1]. Deaths in 2021 from 1% (Sweden) to 37% (Slovakia, Bulgaria) above the 2015–19 average (own, from [E11]).
- **How often across countries:** worldwide by nature. An epidemic as intense as 1918's has a yearly chance of 0.3–1.9% [K24, extract].
- **Exposed if:** tourism is large (Spain, Greece, Croatia), health care is thin, or trust is low (last two are judgement).
- **Hungary:** 2020–21. GDP −14.2% in 2020 Q2, +11.8% in Q3 [E2]; −4.3% for the year [E1].
- **How often (Hungary):** once in 21 years, 5% (own); real odds are probably lower.
- **Size:** unemployment 3.5% to 4.5% in one quarter, then back within about seven [E4]. Balance −2.0% to −7.5% of GDP, debt 65.0% to 78.7% [E8]. Deaths in 2021 were 20% above the 2015–19 average (own), life expectancy 76.3 (2019) to 74.1 (2021), recovered by 2023 [E11].
- **Choices:** close down (output), stay open (deaths), spend to protect jobs. The government put support at 12% of GDP; IMF staff put net new measures at about 5% [I9, extract]. The separate effect of closing was not isolated.
- **Moves:** nearly everything. **Hits:** everyone.
- **Needs:** event plus dilemma; short spikes test quarterly turns.
- **Leaning:** later. Too dominant for a first set; one draw would decide the game.

## Area 5: the political calendar

**Verdict.** Cheap, because dates are known. The cross-country evidence for election spending is good; Hungary's own series is noisy. The pattern travels; the dates are scenario data.

### Election-year evidence
- Across the EU, 2000–2024, primary spending rises about 0.49% of GDP in election years, with no significant effect on revenue [J1].
- In post-communist members, 1995–2015, spending per head rises 1.9% before elections, with no such effect in older members [J2].
- An IMF paper also finds the deficit rising in Central European election years and returning afterwards [J3].
- Hungary's balance in election years: −9.3 (2006), −4.4 (2010), −2.8 (2014), −2.0 (2018), −6.2 (2022) [E8]. Only 2006 is clearly worse than both neighbouring years.

Three calendar entries follow. They are not counted in the forty, because they are dates rather than shocks.

### C1. The giveaway before the election
**Kind:** dilemma.
- **Range:** spending rises about 0.5 points of GDP in election years, both in the EU [J1] and across 104 emerging economies, where the deficit widens by 0.6 [K26, extract].
- **Exposed if:** the democracy is young: older studies find the effect mostly there [K26, extract].
- **Hungary:** early 2022. Family tax refund of about 600 bn HUF, an extra pension month and bonuses for uniformed staff; total 1.8 trillion, 3–4% of GDP [J4, extract]. February 2022 alone had a 1,585 bn deficit [J5]. Repeated in smaller form in 2026 [G15].
- **How often (Hungary):** once a term by calendar. Trigger: four quarters before the vote.
- **Choices:** a one-off transfer (deficit now, energy support cut and new sector taxes by summer 2022 [F6, F7]); a targeted one; or none.
- **Moves:** `balance`, `consumption`, `inflation`, approvals. **Hits (gains):** pensioners, families, public employees.
- **Needs:** dilemma. The game ends at the vote, so the bill never arrives. A final score on debt, or a second term, would be needed.
- **Leaning:** early, but only with that hole closed.

### C2. Another vote inside the term
**Kind:** event.
- **Label:** scenario-specific date. **Family:** any vote that is not about the government: regional, local, European, or a mid-term for parliament.
- **Hungary:** local and European elections were held together on 9 June 2024, and the constitution now ties them [J6, extract].
- **When:** every five years; the next should be mid-2029, late in the game's term. No official date found.
- **Moves:** political capital. **Needs:** event. Backlog: "Richer political capital".
- **Leaning:** later. A dress rehearsal two or three turns before the end is useful feedback; no effect size found.

### C3. The yearly budget
**Kind:** recurring event.
- **Hungary:** every year; the 2026 budget was amended in the year [G13].
- **Trigger:** calendar, fourth quarter. **Moves:** nothing itself; it frames 19 and 20.
- **Needs:** backlog "Yearly budget round", and possibly "A legislature that must pass the budget".
- **Leaning:** early, as the frame for the fiscal candidates.

## Variables the game lacks

| Missing | Wanted by |
|---|---|
| One-off budget line | 15, 21, 22, 23, C1 |
| Conditional outside money received | 17, 18 |
| Energy or commodity price | 4, 5, 8, 39 |
| Credit rating | 12, 13 |
| House prices | 29 |
| Exchange rate, with a peg setting | 3, 7, 40 |
| Bank size and health | 15 |
| Savings fund | 39 |
| Population or emigration | 27 |
| Memory of an earlier choice | 6, 23, 31 |

**Preconditions that could be fixed scenario settings rather than variables:** foreign-currency share of the debt, monetary union or peg, share of the top export, share of imported energy, bank assets against GDP, share of farming.

Fits the situation mechanic with little or no new engine work: 1, 13, 19, 27, 29, and the frozen state of 17.

## Where sources disagree

- **Drought 2022:** 0.9 points off GDP by Eurostat's accounts [E9]; 0.6–0.8 by the central bank [I10]; 1.6 in a press report [I11, extract]. Eurostat is used.
- **House prices 2025:** +18.3% yearly average [E12]; +23.5% by the central bank [H9, extract], probably a different period.
- **Inflation peak, January 2023:** 26.2% on the EU measure [E10]; 25.7% on the national one [F16, extract].
- **Pandemic support:** 12% of GDP or about 5% [I9]. Balance for 2020: −7.5% now [E8], −8.1% when first reported [I9].
- **Refugee cost:** 0.2–1% of GDP against 4–6% [H14].
- **Tariffs:** forecasts run from −0.2 to −2.3% of GDP.
- **Frozen EU money:** €19 bn [F13] to about €35 bn [G11], at different dates and definitions.
- **Banking crisis costs:** the 2018 and 2026 editions differ. The median for poorer countries is 10% or 7.5% of GDP [K1, K1b]. Ireland, Iceland, Spain and Greece appear as net cost in one reading and gross in the other, and Argentina 2001 as 55.1% or 9.6%, so Argentina is left out of candidate 15.
- **Argentina's inflation in 2018:** about 47% in press reports, 27.0% in an IMF staff report table that may be a projection [K27].
- **Tariff losses for Canada and Mexico:** vary by model and by which tariffs are assumed [K12].
- **Effect of a downgrade:** 10 to 138 basis points, for different events and markets.
- **Animal disease 2025:** 10 to 22 bn HUF and more [I8].

## Not verified

- Everything marked "extract".
- **Not found:** cost of the 2014 bank resolution; total court repayments in 2026; the doctors' share of health pay; the effect of an outlook change; any measured effect of a strike, scandal or protest on approval.
- The pass-through of a currency slide is a group average, not a Hungarian estimate.
- **Cross-country chances** for crises assume about 165 countries, and those for disasters about 36 advanced, 110 emerging and 33 small-island ones. These counts are assumptions. No split of crisis frequency by income was found.
- The IMF papers [K1, K1b, K3] were read through a page-reading tool that summarises, not line by line.
- Candidates 8, 10, 16, 22, 28 and 32 have no international record here.
- No emerging-economy episode was checked in national statistics; those figures come from extracts.
- The bank loss from the 2014–15 loan conversion comes from a sentence that was cut off.
- The month of the third downgrade in early 2012, and a further cut reported for January 2023.
- Whether the December 2026 Council draft was adopted.
- Figures from ministers (drought 2026, flood 2024, energy support) are claims by an interested party.
- Chances assume the past 21 years are typical. They included three rare crises.

## What differs by country

Which templates fit which kind of country. The grouping is judgement; the examples carry the sources.

- **Small open economy** (Hungary, Ireland, the Baltics): 1, 9, 10, 27, 29.
  - Latvia's GDP fell 16.0% in 2009 against 4.3% for the EU [E1].
- **Large, more closed economy** (United States, Japan, and in part the United Kingdom): 14, 15, 23, 38. Shocks from trade are smaller; home-made ones in banks and bonds matter more.
  - The US banking crisis of 2007–2011 cost 30% of a year's GDP in output and 4.5% in public money [K1b].
  - The UK bond revolt of 2022 needed no outside shock [K4].
- **Commodity exporter** (oil states, Chile): 39 first, then 7. An energy price rise (4) is good news here.
  - The balance of Middle Eastern and North African oil exporters worsened by about 9.5 points of GDP in one year (own, from [K25b]).
- **Member of a monetary union** (Greece, Portugal, Ireland, Spain, Cyprus): 2, 15, 17, 19. No 7 and no 40; the adjustment runs through wages, jobs and emigration.
  - Greek unemployment reached 27.8% in 2013 [E4].
- **Emerging economy with foreign-currency debt** (Argentina, Türkiye): 2, 3, 7, 13. A slide raises the debt itself.
  - About 80% of Argentina's public debt was in dollars in 2018 [K27, extract].
- **Poor or disaster-prone country, small islands:** 35, 34, 6. A 1%-of-GDP disaster is roughly two to three times as likely as in a rich country (own, from [K3]).
- **Fits almost everywhere:** 5, 6, 20, 21, 25, 26, 30, 31, 34, C1, C3.

## Ten to look at first (a leaning)

Ranked for the Hungary scenario, with a preference for templates that travel.

1. **The bond market revolts against the budget (14):** punishes a reckless budget; travels to any country that borrows.
2. **Energy bills: shield or pass on (5), set off by the price shock (4):** measured cost on both sides; travels to every importer.
3. **Conditional outside money frozen and released (17, 18):** big and long; scenario-specific, but the family is wide.
4. **A hole in the budget at mid-year (20):** makes the budget a recurring moment; travels.
5. **Price caps (6):** the clearest relief now, cost later; travels.
6. **Public workers strike (25):** the trigger variable and the policy already exist; travels.
7. **Rating outlook cut, then junk (12, 13):** a warning ladder below `debt_crisis`; travels, with a different starting rung.
8. **Drought (34):** frequent, measured, with a rebound; travels where farming matters.
9. **Street protest against a new tax (31):** reacts to what the player just did; travels.
10. **A state company needs rescue (21):** a pure budget dilemma with three real prices; travels.

Close behind: the fiscal watchdog (19; cheapest to build and true on day one in Hungary, but scenario-specific), world interest rates jump (11), house prices (29), a bank fails (15; first choice for a country with large banks).

**Two cautions (leaning).** Shocks should be drawn from the seeded generator in a way that caps how many large ones one term can hold, or luck decides the election. Dilemmas need the delayed cost shown up front, or they read as a trick.

## Sources

All read 2026-12-23. Status: R = read, X = extract only.

**Eurostat** (R), base `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/` plus the table name:
- [E1] `nama_10_gdp`, real growth, 2005–2025
- [E2] `namq_10_gdp`, quarterly growth, to 2026 Q3
- [E3] `prc_hicp_aind`, yearly inflation
- [E4] `une_rt_a` and `une_rt_q`, unemployment
- [E5] `ert_bil_eur_m` and yearly averages, exchange rates
- [E6] `irt_lt_mcby_m` and `irt_lt_mcby_a`, ten-year yields, to November 2026
- [E7] `gov_10a_main`, interest paid and public investment
- [E8] `gov_10dd_edpt1`, balance and debt, 2004–2025
- [E9] `nama_10_a10`, output by sector
- [E10] `prc_hicp_manr`, monthly inflation
- [E11] `migr_emi1ctz` (2024), `demo_gind`, `demo_mlexpec`
- [E12] `prc_hpi_a`, house prices, 2008–2025

**Outside shocks**
- [F1] R, evaluation of the 2008–10 EU loan: https://ec.europa.eu/dgs/economy_finance/evaluation/pdf/final_evaluation_bop_hungary_en.pdf
- [F2] R, IMF report 11/145 (2011): https://www.imf.org/external/pubs/ft/scr/2011/cr11145.pdf
- [F3] X, central bank annual report 2011: https://www.mnb.hu/letoltes/eves-jelentes-2011-en.pdf
- [F4] X, Deloitte project summary, quoted in a search result; its own URL was not captured
- [F5] X, central bank stability report, May 2015: https://www.mnb.hu/en/pressroom/press-releases/press-releases-2015/financial-stability-report-may-2015
- [F6] R, IMF selected issues 2023: https://www.imf.org/-/media/files/publications/selected-issues-papers/2023/english/sipea2023004.pdf.md
- [F7] R, IMF country report, February 2023: https://www.imf.org/-/media/files/publications/cr/2023/english/1hunea2023001.pdf.md
- [F8] X, press reports of the 2023 and 2024 budgets (hungarytoday.hu, dailynewshungary.com); exact pages not kept
- [F9] X, margin caps: https://www.portfolio.hu/en/economy/20251008/hungarian-central-bank-reveals-how-much-inflation-would-be-without-margin-caps-791738 and https://www.portfolio.hu/en/economy/20250626/hungarian-central-bank-analyses-the-impact-of-margin-caps-770827
- [F10] X, oil supply 2026: https://www.portfolio.hu/en/economy/20260220/hungary-releases-40-percent-of-its-strategic-oil-reserves-819266 ; price estimate: https://www.portfolio.hu/en/economy/20260217/analyst-estimates-possible-fuel-price-increase-linked-to-druzhba-pipeline-shutdown-818488 ; 2022 halt: https://www.portfolio.hu/en/economy/20220809/breaking-news-oil-flows-to-hungary-suspended-560375 ; the March 2026 fuel cap: ksat.com, 2026-03-09
- [F11] X, end of the fuel cap: https://telex.hu/english/2022/12/07/the-end-of-the-fuel-price-cap
- [F12] X, October 2022 rate rise: https://www.portfolio.hu/en/economy/20221014/hungary-central-bank-announces-17-18-rate-hike-572899
- [F13] X, BNP Paribas, June 2025: https://economic-research.bnpparibas.com/html/en-US/Hungary-Tariff-headwinds-manageable-6/26/2025,51682
- [F14] X, central bank tariff estimate, March 2025: https://www.intellinews.com/hungary-s-national-bank-warns-full-scale-trade-war-could-knock-0-5pp-from-2025-growth-373979/
- [F15] X, battery industry: https://www.portfolio.hu/en/economy/20240712/dramatic-decline-in-hungarys-battery-production-698109 ; losses: https://www.intellinews.com/hungary-s-flagship-battery-sector-racks-up-112mn-losses-amid-demand-slump-384625 ; the capacity, jobs and subsidy figures come from a search summary whose page was not kept
- [F16] X, inflation peak: https://think.ing.com/snaps/hungarys-inflation-likely-peaked-in-january/

**Fiscal and financial**
- [G1] R, ING on the November 2025 rating review: https://think.ing.com/snaps/sovereign-rating-review-note-hungary-dodged-the-moodys-downgrade-bullet/ ; X, April 2025 outlook: https://www.intellinews.com/sandp-revises-hungary-s-outlook-to-negative-citing-stagflation-risks-and-fiscal-slippage-376394/ ; X, November 2026: morningstar.com item 202611208959
- [G2] X, Croatian central bank study of EU states: https://www.hnb.hr/repec/hnb/wpaper/pdf/w-047.pdf
- [G3] X, downgrades: https://www.portfolio.hu/en/economy/20111125/moodys-cuts-hungary-to-junk-grade-373327 and https://www.portfolio.hu/en/economy/20111222/hungary-gets-junk-rating-from-sp-for-christmas-373491 ; the 2016 upgrades from search summaries
- [G4] X, World Bank paper 2016: https://documents1.worldbank.org/curated/en/241491467703596379/pdf/106667-NWP-MFM-Discussion-Paper-13-SARB-CreditRating-28-Jun-2016-PUBLIC.pdf
- [G5] X, 2022 bank failure: https://www.portfolio.hu/en/business/20230314/hungarian-banks-will-get-all-their-money-back-from-the-liquidation-of-sberbank-mnb-602726
- [G6] X, 2014 resolution: https://newbagehot.yale.edu/docs/hungary-magyar-kulkereskedelmi-bank-restructuring-2014
- [G7] R, brokerages: https://www.intellinews.com/hungary-to-amend-brokerage-compensation-legislation-85527/ ; X, court ruling: https://www.portfolio.hu/en/economy/20151117/hungary-constitutional-court-throws-out-parts-of-brokerage-compensation-law-380485
- [G8] X, 2022 suspension: https://eucrim.eu/news/council-adopted-historic-decision-on-budget-protection-vis-a-vis-hungary-conditions-also-for-rrf-payments/
- [G9] X, 2023 release: https://www.portfolio.hu/en/eu-funds/20231214/european-commission-unblocks-eur102-billion-of-cohesion-funds-for-hungary-657663
- [G10] X, 2012 suspension and its end: https://eur-lex.europa.eu/eli/dec_impl/2012/156/oj/eng and https://www.portfolio.hu/en/economy/20120622/eu-finance-ministers-lift-cohesion-fund-suspension-for-hungary-374429
- [G11] X, second-hand report of the GKI institute's estimate: https://euromaidanpress.com/2026/04/14/hungary-frozen-eu-funds-35-billion-explained-2026/
- [G12] X, Euronews, 2026-05-29, on the EU funds deal; exact page not kept
- [G13] R, 2026 budget amendment: https://www.intellinews.com/hungarian-government-unveils-amendments-to-2026-budget-463238/
- [G14] X, end of the first procedure (2013): https://ec.europa.eu/economy_finance/economic_governance/sgp/pdf/30_edps/126-12_council/2013-06-21_hu_126-12_council_en.pdf ; start of the second (2024): https://eur-lex.europa.eu/eli/dec/2024/2123/oj/eng/pdf
- [G15] R, Council draft, December 2026: https://data.consilium.europa.eu/doc/document/ST-16562-2026-INIT/en/pdf
- [G16] X, 2006 package: https://data.wiiw.ac.at/hungary-beginning-of-budget-consolidation-dlp-390.pdf
- [G17] X, airline: https://www.eurofound.europa.eu/en/publications/all/job-losses-hungarian-airline-collapses
- [G18] X, railway: https://www.parlament.hu/irom39/05413/05413-0001.pdf and https://ec.europa.eu/eurostat/documents/1015035/3991227/Final-findings-EDP-dialogue-visit-HU-10-11-July-2012.pdf
- [G19] R for the end-2025 debt, X for the rest: https://www.economx.hu/magyar-gazdasag/2026/01/27/egeszsegugy-korhazi-adossag-2025-konszolidacio-955-milliard-tartozas-rasky-laszlo-orvostechnikai-szovetseg-822951/
- [G20] X, carbon levy: https://curia.europa.eu/site/upload/docs/application/pdf/2026-04/cp260052en.pdf ; repeal: https://carbon-pulse.com/537877/ ; the 126 bn claim from a search summary
- [G21] X, daily fine: https://www.portfolio.hu/en/eu-funds/20250225/hungarian-govt-continues-to-lose-eu-funds-with-little-room-left-for-tenders-743597
- [G22] X, pension savings: https://bbj.hu/politics/government-spent-private-pension-funds-on-state-debt_105434

**Social**
- [H1] X, teachers 2022: https://www.euronews.com/2022/12/09/strikes-sackings-and-soaring-prices-teacher-anger-rages-in-hungary
- [H2] R, statistical office strike table, 1991–2025: https://www.ksh.hu/stadat_files/mun/en/mun0073.html
- [H3] X, teachers' pay 2024, search summary citing: https://telex.hu/gazdasag/2024/01/05/tanarberek-beremeles-oktatas and the EU's Hungarian office: https://hungary.representation.ec.europa.eu/hirek-es-esemenyek/hirek/kozel-700-milliard-forinttal-tamogatja-az-eu-magyar-pedagogusok-beremeleset-2024-02-07_hu
- [H4] X, Health Policy 2021: https://econpapers.repec.org/RePEc:eee:hepoli:v:125:y:2021:i:7:p:833-840
- [H5] X, health pay: https://www.vg.hu/vilaggazdasag-magyar-gazdasag/2025/02/orvos-atlagber-halapenz
- [H6] X, IMF on emigration, 2016: https://www.imf.org/en/blogs/articles/2016/07/20/emigration-slows-eastern-europes-catch-up-with-the-west
- [H7] R, hospital infections, September 2026: https://telex.hu/direkt36/2026/09/04/itt-vannak-a-korhazi-fertozesek-reszletes-adatai
- [H8] X, housing programme forecast: https://www.portfolio.hu/en/property/20250722/home-start-programme-may-backfire-on-young-first-time-buyers-gki-says-775723
- [H9] X, central bank housing report, May 2026 press release (mnb.hu); exact page not kept
- [H10] X, EU pension sheet 2021: https://economy-finance.ec.europa.eu/system/files/2021-05/hu_-_ar_2021_final_pension_fiche.pdf
- [H11] X, internet tax: https://www.npr.org/sections/thetwo-way/2014/10/31/360452546/after-mass-protests-hungary-gives-up-on-internet-tax
- [H12] X, small-business tax: https://www.portfolio.hu/en/economy/20220712/hungarian-protesters-block-budapest-bridges-over-planned-tax-hike-555815 and https://cms.law/en/hun/legal-updates/hungary-reshapes-kata-small-business-tax-making-many-ineligible
- [H13] X, 2008 referendum: https://www.eurofound.europa.eu/en/publications/all/majority-vote-yes-referendum-abolish-medical-and-higher-education-fees
- [H14] X, IMF note 2022: https://imf.org/-/media/Files/Publications/IMF-Notes/2022/English/INSEA2022003.ashx ; the 4–6% is the European Investment Bank's, from a search summary

**Natural and health**
- [I1] R, statistical office, farm accounts 2022: https://www.ksh.hu/s/publications/performance-of-agriculture-economic-accounts-for-agriculture-2022-second-estimate/index.html
- [I2] X, drought 2026: vg.hu, October 2026; exact page not kept
- [I3] X, flood 2013 damage: https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1382638
- [I4] X, flood defence costs 2013 and 2024: government statements in a search summary; page not kept
- [I5] R, ISGlobal: https://www.isglobal.org/en/-/62.700-muertes-asociadas-con-el-calor-del-verano-de-2024
- [I6] R, UK government report, July 2025: https://assets.publishing.service.gov.uk/media/6880b6e62b6fd60b7c160f08/Foot_and_Mouth_Disease__FMD__in_Hungary_and_Slovakia_18_July_2025.pdf
- [I7] X, bird flu: https://bbj.hu/economy/hungary-spends-huf-33-bln-against-bird-flu_127041
- [I8] X, foot-and-mouth cost, search summary citing hvg.hu (14 April 2025) and infostart.hu (November 2025): https://infostart.hu/gazdasag/2025/11/14/mentoov-erkezik-a-videkre
- [I9] X, IMF country report 2021: https://www.imf.org/-/media/files/publications/cr/2021/english/1hunea2021001.pdf.md
- [I10] R, central bank on the drought: https://www.portfolio.hu/en/economy/20221017/hungarian-growth-also-hit-by-extreme-drought-573233
- [I11] X, press report on the drought: intellinews.com item 389995

**Political calendar**
- [J1] R, working paper 0405-2026: https://rem.rc.iseg.ulisboa.pt/wps/pdf/REM_WP_0405_2026.pdf
- [J2] R, post-communist members, 2018: https://aspe.sggw.edu.pl/article/download/275/241/327
- [J3] R, IMF working paper 04/62, copy held by the Croatian central bank (hnb.hr); exact page not kept. Its size for Hungary was not used because the units need checking
- [J4] X, 2022 transfers: Euronews, 2022-03-26, and intellinews.com item 258252
- [J5] R, ING, February 2022 budget: https://think.ing.com/snaps/hungarian-budget-deficit-balloons-february-2022/
- [J6] X, election office: https://www.valasztas.hu/en/ep-alt-taj

**International**
- [K1] R, IMF working paper 18/206, banking, currency and debt crises 1970–2017: https://www.imf.org/-/media/files/publications/wp/2018/wp18206.pdf.md
- [K1b] R, IMF working paper 26/94, the same database to 2025: https://www.imf.org/-/media/files/publications/wp/2026/english/wpiea2026094-source-pdf.pdf.md
- [K2] X, IMF working paper 16/14, hidden liabilities 1990–2014: https://www.imf.org/en/publications/wp/issues/2016/12/31/the-fiscal-costs-of-contingent-liabilities-a-new-dataset-43685
- [K3] R, IMF working paper 25/46, large disasters 1980–2019: https://www.imf.org/-/media/files/publications/wp/2025/english/wpiea2025046-print-pdf.pdf.md
- [K3b] X, European Commission on Poland, 29 February 2024: https://ec.europa.eu/regional_policy/whats-new/newsroom/29-02-2024-poland-s-efforts-to-restore-rule-of-law-pave-the-way-for-accessing-up-to-eur137-billion-in-eu-funds_en
- [K4] X, UK bond market 2022: https://www.bankofengland.co.uk/quarterly-bulletin/2023/2023/financial-stability-buy-sell-tools-a-gilt-market-case-study and https://www.efginternational.com/insights/2022/uk-mini-budget-sparks-gilt-market-mayhem.html
- [K5] X, IMF case study of Portugal: https://www.imf.org/en/countries/prt/portugal-lending-case-study/index.md
- [K6] X, Latvia's programme, search summary citing: https://ec.europa.eu/economy_finance/publications/occasional_paper/2012/pdf/ocp120_en.pdf
- [K6b] X, Nordic crises, search summary citing: https://ec.europa.eu/economy_finance/publications/pages/publication13551_en.pdf and https://cepr.org/article/how-fix-banks-lessons-sweden
- [K7] X, NBER survey of defaults: https://www.nber.org/system/files/working_papers/w28598/revisions/w28598.rev0.pdf ; which result carried the Greek statement was not checked
- [K8] X, franc loans: https://www.swissinfo.ch/eng/banks-in-croatia-face-hit-as-court-to-rule-on-swiss-franc-loans/91482167 and https://www.intellinews.com/banks-fear-another-bashing-in-central-europe-84152
- [K9] X, energy support: https://www.bruegel.org/dataset/national-policies-shield-consumers-rising-energy-prices ; the 2026 tracker: https://www.bruegel.org/dataset/2026-european-energy-crisis-fiscal-response-tracker ; median: https://www.allianz-trade.com/en_global/news-insights/economic-insights/europe-fiscal-response-energy-crisis.html
- [K10] X, fuel subsidies: https://www.iisd.org/articles/lesson-ecuador-fossil-fuel-subsidies and https://www.aljazeera.com/economy/2022/1/13/kazahstan-unrest-highlights-tricky-terrain-of-fuel-subsidy-cuts and https://www.ifpri.org/blog/nigerias-lesson-how-scrap-fuel-subsidies
- [K11] X, IMF working paper 23/86, exchange rates and prices: https://www.imf.org/-/media/files/publications/wp/2023/english/wpiea2023086-print-pdf.pdf.md
- [K12] X, tariff models, search summary; the IMF one: https://www.imf.org/-/media/files/publications/wp/2026/english/wpiea2026125-source-pdf.pdf.md ; the page behind the country figures was not identified
- [K13] X, S&P default study 2024: https://www.spglobal.com/ratings/en/research/articles/250324-default-transition-and-recovery-2024-annual-global-sovereign-default-and-rating-transition-study-13448189 ; junk step: https://conference.nber.org/conf_papers/f198791/f198791.pdf
- [K14] X, IMF working paper 25/198, fiscal rules: https://www.imf.org/-/media/files/publications/wp/2025/english/wpiea2025198-source-pdf.pdf.md
- [K15] X, South Africa's power company: https://mg.co.za/business/2023-02-22-eskom-to-get-a-r254-billion-lifeline/
- [K16] X, German ruling: https://think.ing.com/snaps/germany-all-of-a-sudden-has-a-60bn-hole-in-its-budget
- [K17] X, Poland: https://pensionsandsavings.com/?p=464 ; Argentina: https://www.ssa.gov/policy/docs/progdesc/intl_update/2008-12/index.html (the $30 bn is from a commentary)
- [K18] X, France's pension age: https://www.euronews.com/my-europe/2025/11/12/frances-national-assembly-overwhelmingly-votes-to-suspend-controversial-pension-reform
- [K19] X, France 2018: https://www.publicfinancefocus.org/node/34497 and https://newsinfo.inquirer.net/1062160/france-counts-costs-of-protests-new-fiscal-measures
- [K19b] X, IMF working paper 21/135, unrest and output: https://www.imf.org/en/publications/wp/issues/2021/05/07/the-macroeconomic-impact-of-social-unrest-50338
- [K20] X, Australian droughts: https://bluenotes.anz.com/posts/2018/08/tougher-times--how-the-drought-is-impacting-gdp
- [K21] X, Spain's floods: https://lamoncloa.gob.es/lang/en/gobierno/news/Paginas/2024/20241216-dana-financing-fund.aspx
- [K21b] X, Türkiye's earthquakes: https://www.preventionweb.net/publication/turkiye-recovery-and-reconstruction-assessment
- [K22] X, Japan 2011: https://www.piie.com/blogs/realtime-economic-issues-watch/japanese-earthquake-recovery-estimates
- [K23] X, animal disease: https://www.fao.org/4/y6975e/y6975e.htm ; China's figure from a search summary, page not identified
- [K24] X, epidemics since 1600: https://pmc.ncbi.nlm.nih.gov/articles/PMC8536331
- [K25] R, World Bank on oil exporters: https://blogs.worldbank.org/en/developmenttalk/oil-exporters-after-2014-16-price-collapse-need-deeper-reforms
- [K25b] X, IMF regional table, October 2016: https://www.imf.org/-/media/files/publications/reo/mcd-cca/2016/october/mreo0416st.pdf.md ; the ranking of the fall: https://blogs.worldbank.org/en/developmenttalk/what-triggered-oil-price-plunge-2014-2016-and-why-it-failed-deliver-economic-impetus-eight-charts
- [K26] X, elections in 104 emerging economies, working paper: https://www.cesifo.org/DocDL/cesifo1_wp10868.pdf ; young democracies: https://www.nber.org/system/files/working_papers/w10539/w10539.pdf
- [K27] X, Argentina: https://www.imf.org/-/media/files/publications/cr/2018/cr18219.pdf.md and press reports; Türkiye: https://think.ing.com/snaps/turkey-inflation-likely-peaked-in-october and https://www.rte.ie/news/business/2022/1103/1332934-turkeys-inflation-rate
- [K28] X, South Africa 2010, search summary citing: https://www.gov.za/sites/default/files/gcis_document/201409/industrial-action-report-2011revised0.pdf
- [K29] X, UK strikes: https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/workplacedisputesandworkingconditions/articles/theimpactofstrikesintheuk/june2022tofebruary2023 and https://fullfact.org/health/dhsc-nhs-strikes-1-7-billion/ and https://fullfact.org/health/junior-doctors-pay-restoration/
- [K30] X, Chile's fund: https://www.wider.unu.edu/publication/copper-sector-fiscal-rules-and-stabilization-funds-chile
