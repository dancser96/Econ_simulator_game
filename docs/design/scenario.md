# Scenario: Hungary

**Status:** decided for phase 1: the base year, the sources, the variable list, the starting figures, the ranges, the twelve policies with their steps, the three situations with their thresholds and sizes, and the language. The effect rows are in [economy.md](economy.md). The sizes are starting values for the balance runs.
**Related:** [design index](README.md), [budget.md](budget.md) (the starting position, how taxes and spending work), [economy.md](economy.md) (the effect rows between these variables and policies), [turn.md](turn.md) (policy steps and what a change costs), [voters.md](voters.md), [decision log](../decisions.md), [architecture](../architecture.md) (how the engine does it).

A scenario is one country's data: starting figures, policies, variables, voter groups, situations and effects.

## Decided

**Hungary is data, not code**
- Phase 1 has one scenario, Hungary.
- Nothing about a country goes into code. Another country is another set of data files (backlog).

**How real it is**
- Starting figures are real: official statistics for one base year, stored as published; the screen rounds for display. This covers the size of the economy, revenue and spending by broad line, the deficit, the debt and the interest bill.
- Each figure carries its source and year in the data file.
- The structure is simplified: twelve broad real levers as policies (listed below). Whatever they do not cover is lumped into "other revenue" and "other spending".
- Effect weights are designed, not estimated.

**Base year: 2025**
- The figures are for 2025. The split of spending by function stops at 2024, so the seven spending levers taken from it keep their 2024 figures as starting levels, an exception to the scaling rule (D-158). Revenue, total spending, interest, the balance and the debt are 2025's, and the difference sits in "other spending".
- The game starts in January 2026, the first month after the base year. Its term is not a real one: the real election was on 12 April 2026.

**Sources**
- The Hungarian statistical office (KSH) first; its terms are CC BY 4.0. Eurostat for what KSH lacks.
- No source whose reuse terms could not be confirmed.
- KSH's government accounts are on the national-accounts basis and equal Eurostat's figures to the unit (checked 2026-12-19), so the source order changes no starting figure.
- KSH asks for the credit "Source: HCSO / ksh.hu", with a working link when shown online. The credit heads `data/hungary/variables.yaml` and stands in the footer under every page ([screen](screen.md) → What the screen must explain).
- Two figures come from Eurostat although KSH quotes them. The debt: the central bank compiles it, and its terms allow reuse only of unmodified figures, which rounding breaks; Eurostat shows the same number (64,923 billion forint). The split of spending by function: KSH's table covers under half of spending.
- Every figure in the data carries its table code and the date it was read.
- Not used: IMF figures (commercial reuse needs permission), World Bank figures (terms unclear), central-bank tables (must not be modified), cash-basis budget figures, with one accepted exception: the public works scheme, for which no other figure exists.
- Year labels: KSH labels a living-standards figure by the year the income was earned, Eurostat by the survey year, one year later. The data uses KSH's label, so 2025 means 18.3% for poverty or exclusion and 29.4 for the Gini index.

**Designed indexes**
- Where no official series reacts within a term, a variable may be a designed index, such as "health services, 0–100". There is no fixed number of them.
- The designer is asked about each one. It is marked as designed in the data file, and explained on screen with what its lowest and highest values mean.
- Money and the economy are always real figures.
- Phase 1 uses none: each theme has a real yearly series that moves within a term.

**Themes of the variables**
- Next to the budget variables ([budget.md](budget.md)), the variables cover work and pay, spending power, living standards, health, education and public order.
- Environment, demography and business climate wait for a later phase.
- A variable earns its slot when it is a tax base, a spending driver or something a voter group clearly cares about.

**The variable list.** Twenty variables (16, the collected share of each tax and the interest rate on the debt), next to the six budget variables and the two outside drivers, growth abroad and the usual pace ([effects.md](effects.md)). Amounts per person are in thousand forint, budget and economy figures in billion forint. The approvals of the eight voter groups are ordinary variables on top of these ([voters.md](voters.md)).

| Theme | Variable | 2025 | Source |
|---|---|---|---|
| Work and pay | Unemployment rate | 4.4% | KSH |
| Work and pay | Average net earnings | 486.8 thousand forint a month | KSH |
| Work and pay | The wage bill | 35,419 billion forint | KSH |
| Spending power | Household consumption | 43,511 billion forint | KSH |
| Spending power | Inflation | 4.4% | KSH |
| Living standards | Poverty or social exclusion rate | 18.3% | KSH |
| Living standards | Income inequality (Gini index) | 29.4 | KSH |
| Living standards | Housing costs too high for the household | 5.3% | Eurostat |
| Health | Working doctors per 10,000 people | 44.4 | KSH |
| Health | Share rating their health good or very good | 64.4% | KSH |
| Health | Life expectancy | 77.1 years | KSH |
| Education | Teachers' pay as a share of other graduates' pay | 78.8% | KSH |
| Education | Average PISA score | 463.7 | OECD |
| Public order | Registered crimes per 100,000 aged 14+ | 2,267 | KSH |
| Public order | Police officers per 100,000 people | 378 | KSH |
| Tax base | Company profits | 16,654 billion forint | Eurostat |
| Collected share | VAT | 0.71 | own |
| Collected share | Personal income tax | 0.92 | own |
| Collected share | Corporate tax | 0.76 | own |
| Debt | Interest rate on the debt, a year | 5.09% | own |

- This table says what each figure measures. On screen a figure has a short name, such as "Crime" or "Housing burden", with the measure in its description ([screen.md](screen.md) → Key figures); both are in `data/hungary/variables.yaml`.
- The data file holds net earnings unrounded, as 486.801 thousand forint.
- The three collected shares are, for each tax, the part of the headline rate that is really collected ([budget.md](budget.md)). Their starting values are Claude's arithmetic from KSH's revenue figures. They show on the tax's own page, not among the key figures.
- The interest rate is Claude's arithmetic: the 2025 interest bill, 3,306.6 billion forint (Eurostat D41PAY, the same in KSH table 21.1.1.17), over the debt at the end of 2025, 64,923 ([budget.md](budget.md)). The data file holds it unrounded (5.0931%), so that the starting interest bill comes out as published: the loader warns when it is off by more than 0.1%.
- Household consumption is KSH's households-only figure, not Eurostat's wider one (45,502 billion forint).
- Inflation is an indicator: it reacts to policies and voters dislike it. It changes the real value of one thing only, the debt, which it wears away ([budget.md](budget.md) → Inflation wears the debt away); all other money is in constant prices. The screen must say so.
- The average PISA score is the mean of science (480), reading (452) and maths (459) in the 2025 round, from the OECD's report. The OECD's terms allow reuse under CC BY 4.0 with the citation "OECD (2026), PISA 2025 Results (Volume I)" and its address. Both were read through archived copies of the OECD's pages (checked 2026-12-19). Hungary's earlier averages, computed from the subject scores in the Hungarian Education Office's PISA reports (read 2026-12-23): 492.3 in 2006, 495.7 in 2009, 486.3 in 2012, 474.7 in 2015, 479.3 in 2018 and 477.3 in 2022.
- The police series is KSH's sustainable-development indicator 2.19, confirmed on its page (checked 2026-12-19). Its jump in 2008 is the border guard joining the police.
- Eurostat's terms allow commercial reuse if the source is acknowledged, read from its own copyright notice (checked 2026-12-19).
- Health, education and public order each pair a capacity variable that money moves quickly (doctors, teachers' pay, police) with an outcome variable that follows with a delay and is what voters judge (health, PISA score, crime). This is Claude's design suggestion, accepted through the defaults; in education the designer chose the PISA average as the outcome.

**Ranges.** Each variable's lowest and highest value, where the value is cut off. They are the phase 1 starting point and will be revisited in later phases. Changing one changes the effects that leave it ([effects.md](effects.md) → Units and ranges).

The rule:
1. Take the lowest and highest value seen since 2005, or since the series began (labour series are consistent only from 2009, the poverty series from 2015).
2. Widen by a quarter of that width on each side, staying within what is logically possible, and round.
3. A variable that starts within a tenth of the seen width from one end gets the whole seen width as its margin on that side.
4. Money variables have no such history in constant prices, so they run from 70% to 150% of the 2025 figure. Net earnings are the one exception: their range starts at 300 thousand forint (62%), because the income tax can push this one variable to its floor directly.

Six variables started close to one end: poverty or social exclusion, doctors, good health, life expectancy, teachers' relative pay and the PISA score. They were widened so that today's figure sits in the middle third of the range. That was a guide for those six, not a rule for the others.

| Variable | Seen | Range |
|---|---|---|
| Unemployment rate, % | 3.3–10.8 | 1–13 |
| Average net earnings, thousand forint a month | | 300–730 |
| The wage bill, billion forint | | 24,800–53,100 |
| Household consumption, billion forint | | 30,500–65,300 |
| Inflation, % | −0.2–17.6 | −5–22 |
| Poverty or social exclusion rate, % | 18.3–28.6 | 8–31 |
| Income inequality, Gini index | 24.1–33.3 | 22–36 |
| Housing costs too high, % | 2.7–18.1 | 0–22 |
| Working doctors per 10,000 people | 32.1–45.2 | 29–58 |
| Share in good health, % | 55.2–65.2 | 52–75 |
| Life expectancy, years | 72.8–77.1 | 71.5–81.5 |
| Teachers' relative pay, % | 58.8–78.8 | 54–99 |
| Average PISA score | 463.7–495.7 | 435–500 |
| Registered crimes per 100,000 aged 14+ | 1,834–5,501 | 900–6,400 |
| Police officers per 100,000 people | 275–407 | 240–440 |
| Company profits, billion forint | | 11,700–25,000 |
| GDP, billion forint (a budget variable; 87,308 in 2025) | | 61,100–131,000 |
| Collected share, VAT | | 0.55–0.80 |
| Collected share, personal income tax | | 0.65–0.98 |
| Collected share, corporate tax | | 0.45–0.85 |
| Interest rate on the debt, % a year | 2.94–6.70 | 2–10 |

- Step 3 applies to the same six variables.
- The PISA range stays 435–500 by the designer's choice. The highest average seen is 495.7, in 2009.
- The three collected shares do not follow the rule. Their ranges are Claude's choice: from a little below the share at the highest rate to a little above the share at the lowest ([budget.md](budget.md)). No effect row reads these ranges; they stop a runaway and scale the figure's chart.
- The interest rate runs wider than the range rule, which gives 2.0% to 7.6%: the debt crisis needs room on top of the gentle climb ([budget.md](budget.md)). No effect row reads this range; it cuts the rate off and scales its chart.
- The two odd ends, inflation down to −5% and housing costs down to 0%, come from the rule and do no harm.

**The policy list.** Twelve policies: three taxes, eight spending levers and the minimum wage. Money is in billion forint a year; one percent of GDP is about 870. Each policy also has a neutral level in the data, used only to set where approval starts ([voters.md](voters.md) → Where approval starts).

*Three taxes*

| Tax | Rate today | Revenue, 2025 | Tax base | One point is worth | Collected share at the start |
|---|---|---|---|---|---|
| VAT | 27% | 8,329 | Household consumption | about 310 | 0.71 |
| Personal income tax | 15% | 4,882 | The wage bill | about 325 | 0.92 |
| Corporate tax | 9% | 1,139 | Company profits | about 125 | 0.76 |

- The revenue figures are KSH's. The last two columns are Claude's own arithmetic: revenue divided by the rate, and revenue divided by the rate times the base. "One point is worth" holds the collected share still; the share falls as the rate rises ([budget.md](budget.md)), so a real rise brings in less.
- Left in "other revenue": employees' own contributions (5,398), the employers' payroll tax, officially the social contribution tax (3,580), excise duties (1,672), the special sector taxes on banks, retail and energy (about 1,600, Claude's own sum of nine items) and the local business tax (1,411).

The rates the player can set, in steps of one point:

| Tax | Lowest | Highest | Seen since 2005 |
|---|---|---|---|
| VAT | 15% | 35% | 20–27% |
| Personal income tax | 10% | 40% | 15–16% flat since 2011; two bands before, with a top rate near 40% |
| Corporate tax | 5% | 30% | 9–19%, or 20% in 2006–2009 with the solidarity tax counted |

- The ranges are deliberately much wider than history. How far they go beyond the evidence on evasion is in [budget.md](budget.md) → Evidence.
- For scale: 27% is the highest standard VAT rate in the EU, and EU law sets a floor of 15%. 9% is the lowest corporate rate in the EU; the highest is Malta's 35%. (read 2026-12-23)

*Eight spending levers*

What each is made of:

| Lever | Made of (Eurostat function code) | Size, 2024 |
|---|---|---|
| Health | The whole function (GF07) | 3,845 |
| Education | The whole function (GF09) | 4,010 |
| Public order | The whole function (GF03) | 1,434 |
| Pensions | Old age (GF1002, 5,608) and survivors (GF1003, 571) | 6,178 |
| Family and social benefits | Family and children (GF1004, 1,334) and social exclusion (GF1007, 650) | 1,984 |
| Housing support | Housing development (GF0601, 116) and housing benefits (GF1006, 80) | 196 |
| Business support | Inside economic affairs (GF04): subsidies outside fuel and energy (402) and investment grants (368) | 770 |
| Public works scheme | The budget's own line, 2025, about 65,000 people | 134 |

How far each can move, and what it moves first:

| Lever | Step | Lowest | Highest | Moves first |
|---|---|---|---|---|
| Health | 100 | 2,645 | 5,045 | Doctors, then good health and life expectancy |
| Education | 100 | 2,810 | 5,210 | Teachers' relative pay, then the PISA score |
| Public order | 50 | 984 | 1,884 | Police officers, then registered crimes |
| Pensions | named choices, below | | | Poverty, inequality, consumption |
| Family and social benefits | 100 | 1,084 | 2,884 | Poverty, inequality, consumption, GDP |
| Housing support | 25 | 96 | 496 | Housing costs too high |
| Business support | 50 | 370 | 1,170 | GDP and company profits; jobs only through GDP |
| Public works scheme | 25 | 34 | 334 | Unemployment, at a low wage; poverty through it |

- Sizes are Eurostat's split of spending by function for 2024 (table `gov_10a_exp`, read 2026-12-23), the latest there is; the data file uses them unscaled (D-158). Public works is already a 2025 figure.
- How strongly and how fast each lever works is in [economy.md](economy.md).
- The first six levers cover the capacity variables and the social side. Business support and public works are there so that something other than taxes acts directly on jobs and company profits.
- Where a capacity variable exists, the lever is the whole spending function (health, education, public order), not a narrower line such as doctors' pay.
- A numeric spending lever's level is a yearly amount in forint, in 2025 terms. Its cost also carries the spending trend ([budget.md](budget.md)).
- **Business support is Claude's own sum and the roughest figure here.** Eurostat does not say who receives a subsidy. Subsidies under fuel and energy (1,040) are left out, because most of that is very likely the household energy price support. The investment grants do include 135 under fuel and energy.
- **Housing support is small.** The household energy price support cost about 980 in 2024 (cash basis), five times this lever, and it sits in "other spending". 100 billion forint more lowers "housing costs too high" by about half a point ([economy.md](economy.md)).
- **Public works is on a cash basis,** the outturn in the budget's final accounts for 2025: the one accepted exception to the source rule. At its peak in 2016 about 340 was budgeted, for over 200,000 people.

*Pensions.* The one policy with named choices. Each month above the 12th costs one twelfth of the twelve-month cost, about 475.

| Choice | Cost a year |
|---|---|
| Twelve months | about 5,703 |
| A 13th month (the start) | 6,178 |
| A 13th and a 14th month | about 6,653 |

- The amounts are Claude's arithmetic: 6,178 is read as thirteen months, so twelve months are 12/13 of it. The rule fits the real figure: the budget's accounts put the 13th month at 472 in 2024.
- The 13th month pension was abolished in 2009, came back in steps from 2021 and has been paid in full since 2022. It cost 501.5 in 2025.
- A 14th month is in law only as a quarter of a month for 2026. The game leaves that quarter out, because it is a "what if" from the 2025 figures. A quarter for 2027 was read in a bill; its final text was not checked. No official cost of a full 14th month was found.

*The minimum wage.* The one lever with no cost and no revenue. It lifts pay at the bottom and lowers poverty, and it risks jobs and profits.
- The level is a share of the average wage, from 35% to 60% in steps of one point. The minimum wage therefore follows earnings by itself.
- It starts at 43%: Eurostat's 42.8% for 2025, rounded to the step. The minimum wage was 290.8 thousand forint a month before tax. Other sources give 39% (OECD) and 41.2% (Claude's sum from KSH figures), because they count the average wage differently.
- Since 2005 the share has run from 38.5% (2008) to 45.9% (2017), so the upper part of the range is outside anything seen.
- By law the public works wage is half the minimum wage, so in reality a rise costs the budget something. Phase 1 leaves that link out.

*Everything else.* What the levers do not cover stays in "other revenue" and "other spending", set so that the 2025 totals come out exactly. Among what stays in "other spending":
- sickness and disability benefits (GF1001, 1,439);
- unemployment benefits (GF1005, 219), kept out of the benefits lever because it could not be confirmed whether the public works money is counted there;
- the household energy price support (about 980, cash basis).

**The situation list.** Three situations.

| Situation | Reads | On | Off | Comes from |
|---|---|---|---|---|
| Debt crisis | The debt as a share of GDP | in [budget.md](budget.md) | in [budget.md](budget.md) | The budget |
| Doctor shortage | Working doctors per 10,000 people | below 42 | above 43 | A public service |
| Export slump | Growth abroad, % a year | below 0 | above 1 | Outside the country |

- Each switches on at one threshold and off at another, so it does not flicker. Both live in the data.
- The debt as a share of GDP and the yearly growth rate abroad are figures the engine works out, from the debt, GDP and the driver's index. A third one, the balance as a share of GDP, is read only by effect rows ([budget.md](budget.md) → The interest rule). They are not extra variables.

*What each does while it is on.* Everything here comes on top of the ordinary effect rows. What a situation does to approval is in [voters.md](voters.md).
- **Debt crisis:** the interest rate steps up and every group's approval falls ([budget.md](budget.md)).
- **Doctor shortage:** the share in good health falls by 1.0 point over 12 months, on top of the ordinary row from doctors to health. The approval of pensioners and of public-service employees falls. A cut to health of 600 billion forint or more (six steps, 16%) brings it after about two years, the deepest cut after about a year and a half; it ends once the cut is back to 300 or less (Claude's arithmetic from the rows in [economy.md](economy.md)).
- **Export slump:** unemployment rises by 1.0 point and company profits fall by 500 billion forint, each over 6 months, on top of the ordinary rows. There is no direct approval row: voters feel it through jobs and pay.

*More on the export slump*
- It is the one situation the player cannot prevent, only prepare for. It happens on the downturn path ([effects.md](effects.md)), where it is on for about six turns, from mid-2027 to the end of 2028. (own)
- With the ordinary rows, that downturn costs about 1.8 points of unemployment at its worst: half of 2009, for a recession half as deep. (own)
- The slowdown path touches 0.0% in 2028 and does not set the slump off: the way yearly figures are spread over the turns never takes it below zero there ([effects.md](effects.md)).

**Language.** Game text is in English and lives in the data files, so a translation later is a data task.

**No real politics**
- No real parties and no real politicians. The repo is public.
- The player is "the government" and the opposition is unnamed.
- The voter groups are social groups, not party bases.

## Open

Nothing for phase 1.

## Cautions

Claude's, recorded when the decision was made:
- Every real number costs sourcing time and invites "that is wrong" arguments.
- Every lever needs about four or more effect rows, so twelve policies mean fifty or more rows to write and balance.
- Twelve policies cannot represent a real budget, so the lumped lines will be large. Hungary's special sector taxes and widening income-tax exemptions land there.
- A variable that barely moves in 16 turns is simulation the player cannot perceive (design principle 3).
- The 2025 figures are provisional and were already revised once (deficit from 4,059 to 4,145 billion forint). Each figure in the data carries the date it was read.
- Eurostat figures are on the accrual basis of the national accounts, not the cash basis of Hungarian budget news: the 2025 deficit is 4,145 billion forint on the first and 5,739 billion on the second. The game uses the first and says so; the public works line is the one exception.
- Real quarters are uneven (the 2025 balance ran from +0.3% to −8.0% of GDP by quarter). The game spreads yearly amounts evenly over the turns.
- The real world has moved since the start date: 2026 brought a new government and a deficit near 7% of GDP. The game is a "what if" from January 2026, and players will compare.
- For comparison, the Commission's autumn 2026 forecast has the 2026 deficit at 7.3% of GDP and the debt at 77.3% (source in [effects.md](effects.md)), and the real minimum wage of 2026 is 322.8 thousand forint a month. (read)
- Registered crime and life expectancy carry one-off moves (the 2024 crime jump to 2,820, the rebound after the pandemic); their ranges are set with that in mind.
- The housing cost series jumps from year to year: 2.7, 8.1, 7.3, 9.0 and 5.3% in 2021–2025. The cause was not established. (read)
- Some facts were seen only in search results; each is confirmed before its figure enters a data file.

## Evidence

- Abstract budget points fail: critics and players of Suzerain say nobody can tell what one point is worth. Real money amounts avoid that. (snippet)
- **Not found:** how much of the housing line goes to households, a yearly series of waiting lists.
- **Export recessions in Hungary** (looked up 2026-12-23). For each 1% of GDP lost against the year before (own, from Eurostat's figures, read):

| Year | GDP | Unemployment, points | Real profits |
|---|---|---|---|
| 2009 | −6.7% | +0.33, or +0.51 at the peak a year later | −1.3% |
| 2012 | −1.3% | 0 | −2.9% |
| 2020 | −4.3% | +0.19 | −1.3% |

- In 2012 public works probably held unemployment down, and in 2020 wage subsidies did. (from memory, not confirmed) Real profits are approximate: they use the GDP deflator.
- **Doctor shortages: the evidence is thin.** A study of all Hungarian general practices in 2006–2014 finds the effect of vacant practices on early deaths "hardly detectable" once other causes are counted. (read) No poll evidence on a shortage and no European study with a size for doctor numbers was found.
- For scale: doctors per 10,000 people stood at 38.2 in 2020 and 40.2 in 2021, below the game's threshold; the cause of the 2020 drop was not checked. (read) 12.8% of general-practice districts were vacant in January 2024 (read), about 16% in 2026 (snippet; lists differ). 1.4% of people went without a needed examination in 2025 because of cost, distance or waiting (read), and 41% are satisfied with the availability of good care, against 64% across the OECD (read).
- A fictional country would need no sourcing and could not be "wrong"; the designer chose recognisability over that. (stage 0: design questions, question 21)

Sources
- Suzerain budget criticism: https://steamcommunity.com/app/1207650/discussions/0/4358995119363747661 (snippet)
- Reuse terms (read): KSH https://www.ksh.hu/copyright_eng (data files made on request are non-commercial, and the logo is not covered); Eurostat https://ec.europa.eu/eurostat/web/main/help/copyright-notice (not for data it marks as another source's, nor commercially for countries outside the EU, EFTA and the candidates); OECD https://www.oecd.org/en/about/terms-conditions.html (from 1 July 2024); central bank statistics https://statisztika.mnb.hu/nyito/a-kber-altal-osszeallitott-statisztikak-tovabbi-felhasznalasaval-kapcsolatos-iranyelvek; IMF https://www.imf.org/en/about/copyright-and-terms
- Spending by function, Eurostat `gov_10a_exp`: https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_exp?geo=HU&sector=S13&unit=MIO_NAC (read 2026-12-23)
- Budget final accounts, for the public works outturn, the 13th month pension and the energy price support: 2024 https://www.parlament.hu/irom42/12679/12679.pdf and its audit report https://www.parlament.hu/irom42/12679/12679-0001.pdf, 2025 https://www.parlament.hu/irom43/01019/01019.pdf (read 2026-12-23; the final vote on the 2025 accounts was not checked)
- Public works: headcount https://www.ksh.hu/stadat_files/mun/hu/mun0180.html, the wage rule https://net.jogtar.hu/jogszabaly?docid=a1100170.kor (read 2026-12-23); the 2016 figures are from the government's public works yearbook 2011–2016 (read)
- 13th month pension, history: OECD, Pensions at a Glance 2023, Hungary note, https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/10/pensions-at-a-glance-2023-country-notes_2e11a061/hungary_606f6906/91bb0bca-en.pdf (read)
- 14th month pension: Act CXII of 2025, https://magyarkozlony.hu/dokumentumok/070b4d50e34a576a362c27179fddd98e9ec7d120/letoltes; the bill for 2027, https://www.parlament.hu/irom43/01018/01018.pdf (read)
- Public works, 2016 budget and headcount: https://kozfoglalkoztatas.kormany.hu/download/f/ea/c2000/K%C3%B6foglalkoztat%C3%A1si%20%C3%A9vk%C3%B6nyv%202011-2016.pdf (read)
- Minimum wage: the 2025 amount https://njt.jog.gov.hu/jogszabaly/2024-394-20-22, the share of the average wage from Eurostat `earn_mw_avgr2` (`earn_mw_avgr1` for 2005–2007, an older classification) (read 2026-12-23)
- Minimum wage in 2026: https://njt.jog.gov.hu/jogszabaly/2025-426-20-22 (read)
- Minimum wage, other measures: OECD Economic Survey of Hungary 2026, https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/07/oecd-economic-surveys-hungary-2026_ce78a709/1d93d51d-en.pdf; KSH average earnings, https://www.ksh.hu/stadat_files/mun/en/mun0143.html (read)
- Earlier PISA scores: Hungarian Education Office, https://www.oktatas.hu/pub_bin/dload/kozoktatas/nemzetkozi_meresek/pisa/PISA2022.pdf and, for 2006, https://www.oktatas.hu/pub_bin/dload/kozoktatas/nemzetkozi_meresek/pisa/pisa2006_jelentes.pdf (read)
- VAT rates: https://taxation-customs.ec.europa.eu/system/files/2021-06/vat_rates_en.pdf; EU floor and highest rate https://europa.eu/youreurope/business/taxation/vat/vat-rules-rates/index_en.htm (read)
- Income and corporate tax rates: the Hungarian finance ministry's review, https://ngmszakmaiteruletek.kormany.hu/download/e/f9/23000/Restoring%20the%20Competitiveness%20of%20the%20Hungarian%20Tax%20System%20in%20the%202010s.pdf (read); parts of 2005–2010 rest on weaker sources (some snippet only)
- Export recessions, Eurostat (read 2026-12-23): `nama_10_gdp`, `lfsa_urgan`, `une_rt_a` and `nasa_10_nf_tr`; unmet need for care: `hlth_silc_08`; all under https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/
- Doctors and general practitioners, KSH: https://www.ksh.hu/stadat_files/ege/hu/ege0005.html and https://www.ksh.hu/stadat_files/ege/hu/ege0007.html (read)
- Vacant practices: the study, Sándor and others 2018, https://pmc.ncbi.nlm.nih.gov/articles/PMC6068803/ (read); press, January 2024, https://www.penzcentrum.hu/egeszseg/20240105/mi-folyik-a-magyar-rendelokben-kritikus-a-helyzet-tobb-mint-880-ezer-magyar-egeszsege-a-tet-1145448/amp (read), and January 2026, https://www.penzcentrum.hu/egeszseg/20260108/kritikus-a-helyzet-a-magyar-rendelokben-szabalyosan-menekulnek-az-orvosok-ezekbol-a-megyekbol-1191516 (snippet)
- Satisfaction with care: OECD, Health at a Glance 2025, Hungary note, https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/11/health-at-a-glance-2025-country-notes_2f94481e/hungary_f459ed52/da09a524-en.pdf (read)
- Corporate rates across the EU: https://taxfoundation.org/data/all/eu/corporate-income-tax-rates-europe/ (read)
