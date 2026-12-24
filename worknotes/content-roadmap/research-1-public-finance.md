# Research 1: public finance

Status: research notes for the content roadmap, 2026-12-23; temporary; nothing here is decided.

Related: `../../docs/roadmap.md` (backlog), `../../docs/design/budget.md` (what the budget does today, with its own evidence, which is not repeated here).

## How to read this

- **Scope:** instruments that most countries have, with Hungary as the worked example. A candidate marked **scenario-specific** exists in one country or in the EU only; its general family is named, so another country's version can take its place.
- **Sources** are short tags in square brackets, such as [OECD-HU]. The table at the end gives each tag's URL and how it was read. All were read on 2026-12-23.
- **(read)** means the document or data was read, or a tool's summary of the document itself. **(snippet)** means only a search result or another paper's citation was seen. **(own)** is this file's arithmetic. **(memory)** is unverified. A figure without a mark is (read).
- **Money:** "bn" is billion forint unless a euro sign stands before it. 1% of Hungary's 2025 GDP is about 870 bn (own, from 87,308 bn).
- **"Fits today"** means a policy in YAML plus rows in the effects file. Anything else names the mechanic it needs.
- **"Data / structure"** says what a scenario's files would hold (a number that differs by country) and what stays the same everywhere (the link).
- A **leaning** is this file's opinion, for the designer to accept or drop.

**Verdict.** The biggest gap is on the revenue side: the game's three taxes bring in about half of Hungary's taxes and contributions (own: 14,562 of 30,794 bn in 2025, from [ES-tax]), and in most other countries social contributions would be missed even more. The most distinctive gap is debt: countries with the same debt pay very different interest, because of currency, maturity and trust, and the player can influence none of these today. Most links travel between countries; their strength does not. Three numbers do most of that work: how open the economy is, whether it has its own currency, and how far people trust its central bank.

## Two tables the candidates share

**The tax mix**, % of GDP. EU rows are Eurostat 2024 [ES-tax]. The others are 2022, own arithmetic from tax shares in the OECD's country notes [OECD-notes]. "Contributions" includes payroll taxes. The two sources define taxes slightly differently.

| Country | All taxes | VAT | Personal income | Corporate | Contributions |
|---|---|---|---|---|---|
| Hungary | 35.3 | 9.2 | 5.6 | 1.6 | 11.0 |
| EU average | 40.2 | 7.1 | 9.5 | 3.1 | 13.7 |
| Germany | 40.3 | 6.8 | 9.0 | 2.9 | 16.2 |
| France | 45.1 | 7.1 | 9.4 | 2.9 | 16.7 |
| Denmark | 44.6 | 9.1 | 25.9 | 3.8 | 1.2 |
| Sweden | 41.8 | 8.6 | 13.7 | 3.3 | 12.5 |
| Poland | 37.4 | 7.9 | 5.0 | 2.4 | 14.8 |
| OECD average | 34.0 | 7.1 | 8.2 | 4.1 | 8.5 |
| United Kingdom | 35.4 | 7.4 | 10.3 | 3.2 | 7.1 |
| United States | 27.6 | none | 12.1 | 1.9 | 6.1 |
| Türkiye | 20.9 | 5.0 | 2.3 | 3.3 | 5.0 |
| Chile | 23.8 | 9.3 | 2.6 | 5.7 | 1.0 |

**The debt**, 2025 unless noted. Debt is from [IMF-debt]; interest is 2024, from [IMF-interest]; the rest is from [Fiscal-space].

| Country | Debt, % GDP | Interest, % GDP | In foreign currency, % of debt | Average maturity, years | Due within a year, % GDP |
|---|---|---|---|---|---|
| Hungary | 74.6 | 5.0 | 32 | 5.2 | 14 |
| Germany | 62.7 | 1.1 | no figure | 7.1 | 9 |
| Italy | 137.1 | 3.9 | 0 | 7.0 | 18 |
| Sweden | 34.5 | 0.7 | 4 | 2.6 | 12 |
| Poland | 59.7 | 2.2 | 26 (snippet) | 5.4 | 4 |
| United Kingdom | 102.1 | 2.8 | 1 | 13.6 | 8 |
| United States | 124.4 | 4.0 | 0 | 5.8 | 34 |
| Japan | 204.8 | 1.5 | no figure | 8.5 | 34 |
| Türkiye | 23.7 | 3.0 | 42 | 4.3 | 3 |
| Brazil | 93.3 | 8.3 | 5 | 5.5 | 10 |
| South Africa | 78.4 | 5.3 | 9 | 10.6 | 10 |
| Kenya | 71.3 | 5.7 | 46 | 7.9 | 8 |

In that database the median foreign-currency share in 2024 is 0.3% in 15 advanced economies (range 0 to 7) and 47% in 41 emerging and developing ones (range 1 to 98) (own, from [Fiscal-space]). Hungary's debt agency gives a lower figure, 29.5%, because it counts central debt only [ÁKK-2026].

## 1. Revenue

**Verdict.** Employer payroll tax and a progressive income tax are the strongest additions: large in almost every country, well studied, and in tension with today's levers. Sector taxes make a good temptation (quick money, hidden cost). Property and wealth taxes are small in Hungary but not everywhere, so they are cheap to add now and matter more in later scenarios.

### 1. Employer payroll tax (policy)

- **What:** a tax employers pay on top of gross wages. The decision: make hiring cheaper, or keep one of the state's largest revenues. It extends the backlog item "Net earnings worked out from gross pay".
- **Hungary:** 3,580 bn in 2025 (`../../docs/design/scenario.md`), 4.1% of GDP (own). Employer contributions fell from 5.9% of GDP in 2019 to 4.3% in 2025 [ES-tax]; the rate was cut by 15 points since 2017 [OECD-HU]. The present 13% on wages is (memory).
- **Elsewhere:** employer contributions are 7.1% of GDP in the EU, 10.0 in France, 9.5 in Spain and 0.1 in Denmark, which pays for welfare from income tax [ES-tax].
- **Evidence:** across 52 studies, workers bear about two thirds of labour taxes in the long run in continental and English-speaking countries, and nearly 90% in Nordic ones [Payroll-meta] (snippet). In Sweden, halving the rate for the young left their net wage unchanged and raised their employment by 2 to 3 points [Sweden] (snippet, working-paper version). For Hungary, a model finds that labour tax cuts paid for by higher capital taxes lower GDP by 1.9% in the long run [MNB-2012].
- **Moves:** `unemployment` and `profits` first, `net_earnings` over years, `approval_business`.
- **Data / structure:** rate, yield, and the share that ends up in wages / the path from employer to wage.
- **Needs:** fits today as a tax policy with its own collected share and `wage_bill` as its base. The money must be taken out of "other revenue".
- **Leaning:** early. The largest missing lever that needs no new engine logic.

### 2. Payroll tax relief for the hard to employ (policy)

- **What:** a lower employer tax for the young, the old or the unskilled. The decision: a narrow, cheap job measure against public works.
- **Hungary:** the exemption for working pensioners alone costs 0.4% of GDP (2023) [OECD-HU].
- **Elsewhere:** Sweden cut the rate for workers under 27 from about 31 to 15% [Sweden] (snippet). No cross-country total was found.
- **Evidence:** the Swedish result above. Hungary's 2013 scheme raised employment in the targeted groups by 1.2 points after three years [Svraka] (snippet). Two countries, similar direction and size.
- **Moves:** `unemployment`, `poverty`, `approval_out_of_work`, `approval_business`.
- **Data / structure:** who is covered, cost / the link, with a build-up of about 36 months.
- **Needs:** fits today.
- **Leaning:** early. Size and timing are both known, and it is a natural rival to `public_works`.

### 3. Progressive income tax: a low-earner credit and a top rate (policy)

- **What:** two settings beside the main rate. The decision: who pays, not just how much. It extends "Tax brackets".
- **Hungary:** income tax is 5.6% of GDP, at a flat 15%. The move to it in 2010–13 cost 444 bn a year: the bottom seven tenths paid 134 bn more, the top tenth 501 bn less [Tóth]. A credit of 6% of pay up to the minimum wage, fading out at twice that, starts in 2027 [KPMG].
- **Elsewhere:** income tax ranges from 2.3% of GDP in Türkiye to 12.1% in the United States and 25.9% in Denmark (table above). Most OECD countries already have several brackets (memory), so another scenario would start from a different setting.
- **Evidence:** behaviour differs more by income than by country: `budget.md` has the elasticities, and the OECD uses 0.5 at the bottom and 0.25 at the top for Hungary [OECD-HU]. Hungary's reforms raised the modelled Gini from 25.9 to 30.6 and long-run GDP by 1.7% and 4.3% [MNB-2012]. The OECD's example with rates of 9, 16 and 22% leaves 90% of people better off and adds about 1% to potential GDP by 2040 [OECD-HU].
- **Moves:** `gini`, `poverty`, `net_earnings`, `consumption`, `unemployment`, the three income-group approvals.
- **Data / structure:** starting rates, how many people each touches / the links to inequality and work.
- **Needs:** fits today as separate policies with rows straight to `gini`, `poverty` and approvals. Real brackets need earnings by income third, a new mechanic.
- **Leaning:** early as two simple policies; real brackets later, and then worth it for every country.

### 4. Tax reliefs for favoured groups (policy)

- **What:** exemptions for families, the young, homeowners or savers. The decision: popular relief that is hidden from the spending side, hard to take back, and worth least to those with little income.
- **Hungary:** income tax and contribution exemptions cost 1.5% of GDP in 2023, of which the family allowance is 0.5; the mothers' exemption alone reaches 0.6% in 2026 [OECD-HU].
- **Elsewhere:** no comparable international total was found. The favoured group differs: families in Hungary, mortgage holders and employer health plans in the United States (memory).
- **Evidence:** 74% of the gains of the 2010–13 reform went to childless people in the top two tenths [Tóth], so most of the shift upwards came from the flat rate, not from the family allowance. No clean estimate of the employment effect was found.
- **Moves:** `income_tax_collected`, `net_earnings`, `gini`, `approval_middle_income`.
- **Data / structure:** which group, what it costs / a relief costs revenue and helps payers of tax most.
- **Needs:** fits today; the cost can be a spending line until "Variables that move a tax's collected share" exists.
- **Leaning:** early. It splits today's `family_benefits` into cash and tax relief.

### 5. Reduced VAT rates (policy)

- **What:** how much of the shopping basket is taxed below the standard rate. The decision: visible help with prices, at a high and badly aimed cost.
- **Hungary:** rates of 27, 18, 5 and 0%. VAT given up through reliefs that could be ended rose from 15.9% in 2022 to 23.3% in 2024. Ending reduced rates could bring 0.5% of GDP by 2040 [OECD-HU].
- **Elsewhere:** the whole "policy gap", all VAT given up by choice, was 50.5% in the EU in 2023 [VAT-EU] (snippet), against 48.2% in Hungary [OECD-HU]. The United States has no VAT; Chile raises 39% of its taxes from it [OECD-notes].
- **Evidence:** in the euro area, standard-rate changes pass through to prices about 100%, reduced-rate ones about 30%, mostly in the first month [VAT-pass] (snippet). Hungary's 2016–17 cuts reached prices almost fully for pork and chicken, partly for milk and eggs, and not at all in restaurants, while rises there pass through in full [Ván]. The rich gain more in forint from reduced rates [OECD-HU].
- **Moves:** `inflation` (one-off, as with `vat`), `vat_collected`, `poverty`, `approval_low_income`, `approval_pensioners`.
- **Data / structure:** share of the basket, rates / cuts leak, rises do not.
- **Needs:** fits today. An unequal response to rises and cuts needs "More flexible effect formulas".
- **Leaning:** early.

### 6. Fuel, tobacco and alcohol duties (policy)

- **What:** duties set as an amount per unit, so inflation wears them down unless they are raised. The decision: a steady revenue and better health against a price rise that hits the poor hardest.
- **Hungary:** 1,672 bn in 2025, 1.9% of GDP, down from 2.6% in 2019 [ES-tax]. 25% of adults smoke daily against an OECD 15% [OECD-HU].
- **Elsewhere:** 1.6% of GDP in the EU, from 0.8 in Germany to 3.3 in Greece [ES-tax]. All taxes on goods other than VAT are 20% of tax revenue in Türkiye against 11% in the OECD [OECD-notes].
- **Evidence:** a 10% price rise cuts tobacco use by about 4% in rich countries and 5% in poorer ones [Tobacco] (snippet). For petrol it is 0.9% in the short run and 3.1% in the long run, from 202 estimates worldwide [Fuel] (snippet). Illicit cigarettes in Hungary rose from 4.2% to 7.9% of the market by 2023 [Illicit] (snippet).
- **Moves:** `inflation`, `good_health` and `life_expectancy` (slow), `poverty`, `approval_low_income`.
- **Data / structure:** duty level, smoking rate, car dependence / the links and their speed. This is one of the most portable candidates.
- **Needs:** fits today; the slow wearing-down needs a yearly drift on a policy's yield.
- **Leaning:** early. It ties the budget to health, which no tax does now.

### 7. Special taxes on profitable sectors (policy)

- **What:** extra taxes on banks, energy, mining or retail. The decision: quick, popular money whose cost comes back through prices, loans and investment.
- **Hungary:** 2.1% of GDP in 2025, on about a tenth of value added, at effective rates of 30 to 100% [Country]. The OECD puts the windfall part at 0.4% of GDP in 2026 [OECD-HU].
- **Elsewhere:** Spain, Italy, Czechia and Lithuania have taxed bank windfalls since 2022–23 [Bank-tax] (snippet); no comparison as a share of GDP was found. In countries rich in raw materials the same lever is a royalty (memory) and would be far larger.
- **Evidence:** in Spain and Italy, each point of exposure raised lending rates by about 0.08 points and cut lending by 0.5% within five months [Bank-tax] (snippet). Hungary's 2010 bank tax was passed on in full to households: rates on their forint loans rose by 1.08 points [Bank-levy]. The Commission found banks in the Baltic countries stayed stable (snippet). So size and competition decide who pays.
- **Moves:** revenue at once; `inflation`, `housing_costs`, `profits`, `approval_business`. An early lift to other approvals is a guess with no source.
- **Data / structure:** which sector, how large, how concentrated / the cost returns through prices.
- **Needs:** fits today.
- **Leaning:** early. The best temptation with a delayed cost in the list.

### 8. Local business tax (policy; scenario-specific)

- **What:** a tax on firms' turnover, kept mainly by towns. Family: taxes on turnover, and taxes that belong to local government. The decision: cut a harmful tax and leave towns short, or keep it.
- **Hungary:** 1,411 bn in 2025, 1.6% of GDP (`scenario.md`, [ES-main]); 1,590 bn expected in 2026 [MNB-fiscal]. The rate is 2% at most.
- **Elsewhere:** local taxes on business exist in Germany and Italy, mostly on profit or value added rather than turnover (memory). In the United Kingdom the local tax is on property (memory).
- **Evidence:** a turnover tax is charged again at every stage of production; a French study puts the burden downstream at up to three times the marginal rate [OECD-HU]. No estimate of what abolition would do was found.
- **Moves:** `profits`, `inflation`, `gdp` (slow), `approval_business`.
- **Data / structure:** rate and base / the piling-up along the production chain.
- **Needs:** fits today; the loss to towns needs candidate 28.
- **Leaning:** later, with local government.

### 9. Property tax (policy)

- **What:** a yearly tax on homes and land. The decision: the tax economists like best and voters least.
- **Hungary:** 0.3% of GDP; only 30% of municipalities levy the building tax, by floor area rather than value [OECD-HU].
- **Elsewhere:** 0.9% of GDP in the EU, 2.1 in France, 0.4 in Germany [ES-tax]. All property taxes together are 3.9% of GDP in the United Kingdom and 2.8% in the United States, against 0.6% in Türkiye (own, from [OECD-notes]).
- **Evidence:** in OECD-wide work it is among the least harmful taxes for growth, and reforms were phased in over up to 20 years [OECD-HU]. It steadies house prices, but only a little [Property] (snippet). No Hungarian estimate was found.
- **Moves:** `housing_costs`, `gini`, `approval_pensioners` (much property, little income), `approval_middle_income`.
- **Data / structure:** level, ownership rate, whether values are up to date / the links.
- **Needs:** fits today.
- **Leaning:** early. Small in Hungary, large in the English-speaking countries, so it earns its place twice.

### 10. Wealth tax (policy)

- **What:** a yearly tax on large fortunes. The decision: a strong signal on fairness, for little money that may leak away.
- **Hungary:** from 2027, 1% above 1 bn forint and 1.5% above 100 bn, from about 15,000 people, for about 200 bn a year [KPMG], [2027-budget], or 0.2% of GDP (own).
- **Elsewhere:** 12 OECD countries had one in 1990 and four in 2017 [Wealth-OECD] (snippet). In 2023 it brought 1.16% of GDP in Switzerland and 0.21% in Spain [Wealth-size] (snippet).
- **Evidence:** in Switzerland, one point less tax raises reported wealth by 43% [Swiss] (snippet); about a quarter of that is people moving and half is reported financial assets [Swiss-column] (snippet). Danish and Swedish estimates are far smaller (snippet). Leakage is largest where moving is easy and reporting is weak.
- **Moves:** `gini` (little), `approval_high_income`, `approval_low_income`, `approval_business`.
- **Data / structure:** threshold, how easily wealth leaves / the collected share falls as the rate rises.
- **Needs:** fits today.
- **Leaning:** early, small. Current, simple, and mostly about voters.

### 11. Tax on capital income and inheritance (policy)

- **What:** the rate on dividends, interest and gains, and whether children pay on inheritances.
- **Hungary:** 15% on capital income; 22% would bring 0.2% of GDP and 25% would bring 0.3%. Direct relatives pay no inheritance tax [OECD-HU].
- **Elsewhere:** the OECD average rate is 22%, and inheritance taxes bring 0.2% of GDP [OECD-HU]. Capital taxes, mostly inheritance, bring 0.7% of GDP in France and 0.0 in Poland [ES-tax].
- **Evidence:** revenue estimates only.
- **Moves:** `gini`, `profits`, `approval_high_income`.
- **Data / structure:** rates / the links.
- **Needs:** fits today.
- **Leaning:** later, perhaps merged with candidate 10 into one "taxes on wealth" lever.

### 12. Higher corporate rate for the largest firms (policy)

- **What:** a second rate for very large companies. The decision: more from multinationals at the risk of losing the next factory.
- **Hungary:** from 2027, 15% for firms with revenue of at least €500m, against 9% [KPMG]. About 20% of 3,000 large multinational firms already pay a top-up to the 15% global minimum [OECD-HU].
- **Elsewhere:** corporate tax brings 1.6% of GDP in Hungary, 3.1 in the EU and 5.7 in Chile (table above). Hungary competes with a low rate; most large economies do not.
- **Evidence:** the corporate elasticities in `budget.md` apply. With a global minimum, part of the rise only moves tax from abroad to Hungary, so behaviour should react less (own reasoning, unverified).
- **Moves:** `profits`, `corporate_tax_collected`, `gdp` (slow), `approval_business`.
- **Data / structure:** rate, share of foreign-owned firms / the links.
- **Needs:** fits today as an ordered choice.
- **Leaning:** later. Close to the existing `corporate_tax`.

### 13. Tax enforcement (policy)

- **What:** money and rules for checking tax: online tills, live invoices, prefilled returns. The decision: spend now, collect later, and annoy small firms. It extends "Variables that move a tax's collected share".
- **Hungary:** the VAT gap fell from 21% to 16% between 2013 and 2015 [MNB-tills]; it was 2.5% in 2022 and 7.4% in 2023 (`budget.md`). Digital VAT reporting becomes mandatory from 2027–28 [KPMG].
- **Elsewhere:** the EU gap was about 9.5% in 2023, and 24.6% in Albania [VAT-EU] (snippet).
- **Evidence:** electronic invoicing raised firms' reported sales in Peru by 5 to 12%, depending on the version of the study [Peru] (snippet). Hungary's online tills raised reported turnover by 23% at small shops, 5.4% at medium and 0.9% at large ones; VAT rose from 9.1 to 9.6% of GDP over the period [MNB-tills]. The gain is large where evasion is large, and small firms react most.
- **Moves:** `vat_collected` with fast-diminishing returns, `approval_business`.
- **Data / structure:** today's gap, share of small firms / diminishing returns towards zero gap.
- **Needs:** fits today: the collected share is already a variable, and the "diminishing" curve suits it.
- **Leaning:** early. Strong evidence from several countries, and it needs nothing new. For a poorer country it could be the main revenue lever.

## 2. Debt

**Verdict.** This is where the game can be unlike others. Japan owes almost three times as much as Hungary and pays a third of the interest (table above). Hungary and Italy have almost the same average rating, 12.7 and 13.0 on a scale of 21 [Fiscal-space], and Hungary pays more on half the debt. The levers behind this are universal; the starting point is what makes each country different. Most of them need the debt split into parts, so that split is the mechanic to build first.

### 14. How long to borrow (policy + mechanic)

- **What:** borrow short and cheap, or long and safe. The decision: a lower bill now against exposure to the next rate rise.
- **Hungary:** 5.2 years on average [Fiscal-space]; 5.5 by the debt agency's count, the floor of its own target [ÁKK-2026].
- **Elsewhere:** 13.6 years in the United Kingdom, 5.8 in the United States, 3.6 in Egypt (table above, [Fiscal-space]).
- **Evidence:** if market rates rise by one point, the first-year cost is about 0.14% of GDP in Hungary, 0.08 in the United Kingdom, 0.34 in the United States and 0.43 in Egypt (own, from debt due within a year). The Commission finds up to 0.3% of GDP by the second year for EU countries with large needs [Debt-monitor].
- **Moves:** `interest_rate`, `interest`.
- **Data / structure:** the starting tranches / the arithmetic, which is the same everywhere.
- **Needs:** new mechanic: debt in tranches, each with its rate and end date. Today one average rate follows its target over 24 months.
- **Leaning:** early among the new mechanics. Four or five tranches are enough, and it is pure accounting, so it travels perfectly.

### 15. How much to borrow in foreign currency (policy + mechanic)

- **What:** foreign loans cost less but grow when the home currency falls.
- **Hungary:** 29.5% of central debt, against a target of 30% plus or minus 3 [ÁKK-2026].
- **Elsewhere:** almost nothing in rich countries; 42% in Türkiye, 45% in Romania, 46% in Kenya [Fiscal-space]. A euro country borrows in a currency it does not control but that it earns in.
- **Evidence:** when foreign currency becomes 10% dearer, debt rises at once by about 2.2% of GDP in Hungary, 3.3 in Kenya, 1.0 in Türkiye, 0.4 in Brazil and 0.1 in the United Kingdom (own, from the debt table; Hungary at the agency's share).
- **Moves:** `debt`, `debt_share`, `interest_rate`.
- **Data / structure:** the share / the revaluation.
- **Needs:** the exchange rate (candidate 24) and a rule that revalues debt.
- **Leaning:** later, straight after the exchange rate. Alone it is a free lunch. For an emerging-economy scenario it is essential.

### 16. Savings bonds for households (policy)

- **What:** sell debt to citizens at a premium. The decision: loyal lenders and grateful savers, at a higher price.
- **Hungary:** households hold 21.9% of the debt; the target is 20 to 25% [ÁKK-2026]. Redemptions in 2027 are 3,717 bn, with net sales planned at only 675 bn after rates were cut to market level [ÁKK-2027].
- **Elsewhere:** more than 10% in Italy, about 5% in Belgium, close to zero in Germany and France [Retail] (snippet).
- **Evidence:** the Commission calls Hungary's bonds expensive [Country]. In emerging markets, a shock to world markets moves yields more where foreigners hold more: 0.23 points instead of 0.19 when their share is 34% instead of 22% [EM-debt]. That supports the calming effect of lenders at home, but the size is small.
- **Moves:** `interest_rate` (up a little), `approval_high_income`, `approval_pensioners`; a weaker `debt_crisis`.
- **Data / structure:** household share, premium / the trade-off.
- **Needs:** a simple version fits today; a full one belongs with the tranches.
- **Leaning:** early, simple version. Easy to grasp.

### 17. Credit rating (variable + mechanic)

- **What:** a visible grade that moves in steps, with an outlook that warns first. It extends "A credit-rating ladder".
- **Hungary:** BBB−, Baa2 and BBB in January 2026, all with a negative outlook [ÁKK-2026]. The lowest is one step above "junk".
- **Elsewhere:** on the 21-step scale: Germany, Sweden and Denmark 21, the United States 20, the United Kingdom 18, Japan 17, Poland 15, Brazil 10, Türkiye 9, Kenya 6, Argentina 4 (2025, rounded) [Fiscal-space].
- **Evidence:** in 35 emerging markets, investment grade cuts spreads by 36% beyond what the fundamentals explain; a step within that class is worth 5 to 10%, and one within junk nothing [Rating] (snippet). Falling to junk raised short-term yields by 1.38 points in one study [WB-junk] (snippet) and yields by 0.3 in a newer one [Yang] (snippet). The cliff matters to countries near the border and hardly at all to the top group.
- **Moves:** `interest_rate`, with a jump at one border; `approval_business`.
- **Data / structure:** starting grade / the ladder and the jump.
- **Needs:** a variable with named steps that looks at several figures and changes with a delay. A cheap version is one more situation, "junk rating", with an on and an off threshold.
- **Leaning:** early, as a situation first. It gives a second, earlier cliff before `debt_crisis` at 85%. That 85% is itself scenario data: Japan lives at 205%.

### 18. The refinancing wave (event)

- **What:** a year in which unusually much debt falls due, known in advance. The decision: pay to exchange it early, or gamble on the market.
- **Hungary:** 12,414 bn falls due in 2027, about 19% of the debt (own); 1,506 bn is to be exchanged early [ÁKK-2027].
- **Elsewhere:** almost 45% of OECD debt was due within the three years to 2027 [OECD-debt] (snippet). In Egypt, debt worth 43% of GDP falls due within a year [Fiscal-space].
- **Evidence:** as for candidate 14.
- **Moves:** `interest_rate`, `interest`.
- **Data / structure:** the repayment calendar / the event.
- **Needs:** tranches and events.
- **Leaning:** later. It comes almost free once both exist.

### 19. Cash buffer (policy)

- **What:** borrow more than needed while it is cheap, and hold the cash.
- **Hungary and elsewhere:** the size of states' cash buffers was not found.
- **Evidence:** none found on effect size.
- **Moves:** `debt`, `interest`; delays `debt_crisis`.
- **Needs:** a second balance next to `debt`.
- **Leaning:** never as its own lever; a budget reserve (candidate 29) teaches the same lesson.

## 3. Rules and outside money

**Verdict.** Nearly every country has a fiscal rule and many break it, so the general mechanic is "a rule, a check, a price for breaking it", with the EU's as one version. The same goes for outside money with conditions: EU funds in one scenario, a federal grant or a lender's programme in another.

### 20. The EU deficit procedure (situation; scenario-specific)

- **What:** above a 3% deficit, Brussels sets a yearly limit on spending growth and reports publicly on it. Family: a numerical fiscal rule watched from outside. The decision: obey and cut, or ignore it and pay in reputation. It extends "Fiscal rules".
- **Hungary:** the path allowed net spending to grow by 4.3% in 2025 and 4.0% in 2026; it grew by 9.4% and 11.5%. In December 2026 a draft Council decision found "no effective action" [EDP]. Press reports say it was adopted, with no sanction so far (snippet).
- **Elsewhere:** 122 of 123 economies in the IMF's database have at least one rule, 2.8 on average, and 55 are under a rule set above the country [Rules-data]. Euro countries can in addition be fined (memory). The United States has a debt ceiling set by its legislature (memory).
- **Evidence:** EU countries in the procedure pay 0.5 to 1.5 points more on their debt; the main estimate is 0.62, and 1.14 for repeat offenders. Breaking 3% alone has no clear effect. An episode lasts 5 to 5½ years [EDP-spreads]. Part of this may reflect weak finances rather than the procedure. Worldwide, countries exceeded their deficit limits 47% of the time in 2004–2024 [Rules-data].
- **Moves:** `interest_rate`, `approval_business`.
- **Data / structure:** limit, who checks, penalty / rule, check, price.
- **Needs:** fits today as a situation on `balance_share`: on above 3%, off below it. Hungary's 4.7% deficit would start the game inside it. The spending path needs a new mechanic. Its interest effect overlaps the existing row from the deficit, so the two must be set together.
- **Leaning:** early. A real, dated constraint for the price of one situation.

### 21. A national rule with teeth (policy)

- **What:** the player binds their own hands with a debt or deficit rule. The decision: lower interest for less freedom.
- **Hungary:** the constitution's debt rule was missed in 2024 and 2025 and is set to be missed in 2026; the country's fiscal governance is ranked second weakest in the EU [Country].
- **Elsewhere:** Germany limited federal borrowing to 0.35% of GDP, then in 2025 exempted defence above 1% of GDP and a €500bn fund [Debt-brake] (snippet). In 2009–2019 about 60% of advanced and 40% of emerging economies with a debt rule did not comply [Rules-data].
- **Evidence:** rules with a strong correction mechanism cut spreads by about a quarter within a year, 0.75 points for a country starting at 3; checks give 0.3 to 0.6. Ordinary rules show about 7 to 15%, less surely [Fiscal-rules]. The gain is a share of the spread, so a country the markets already trust gains almost nothing.
- **Moves:** `interest_rate`; a large loss of political capital when broken.
- **Data / structure:** the limit, whether one exists at the start / the bargain.
- **Needs:** new mechanic: a check at the year's end, and a penalty.
- **Leaning:** later, together with "Yearly budget round". A promise the player can break is good drama in any country.

### 22. EU funds (variable + policy; scenario-specific)

- **What:** outside money for investment that arrives only if the state adds its own share. Family: grants from a higher level of government or from abroad. The decision: spend scarce money to unlock more.
- **Hungary:** cohesion money for 2021–27 is €19.6bn, or €24.3bn with the national share, 9.5% of 2024 GDP; 58.8% was allocated to projects by March 2026 [Country]. The 2026 budget planned 1,929 bn of EU revenue against 2,763 bn of EU-funded spending and a 789 bn payment to the EU [MNB-fiscal].
- **Elsewhere:** in a federal country the same mechanic runs the other way: the player is the giver. In a low-income country it is foreign aid. Neither was sized here.
- **Evidence:** across the EU, 1% of GDP in funds raises GDP by 1.2% at once and 1.8% after a year; for central and eastern Europe 1.3 and 1.6% [EU-funds-IMF]. A World Bank reassessment finds little support for large short-term regional effects [EU-funds-WB] (snippet). In the United States, studies across states give about 1.8 for spending paid from outside [US-grants] (snippet), while federal health grants gave well below 1 (snippet).
- **Moves:** `gdp`, `unemployment`, `revenue`, `spending`.
- **Data / structure:** yearly sum, own share, conditions / matching money.
- **Needs:** the national share fits today as a spending policy. The inflow needs a revenue line that depends on a variable.
- **Leaning:** early for Hungary. Build it as "matching grants" and it serves other scenarios.

### 23. Money withheld until conditions are met (situation or event; scenario-specific)

- **What:** an outside payer holds money back and releases it for reforms. Family: conditional finance, such as EU money or an emergency loan from the IMF. The decision: which concessions to make, and which deadline to let pass.
- **Hungary:** €16bn was blocked, 7.3% of 2025 GDP; a May 2026 deal made most of it available on conditions. About €9.1bn of recovery money was due in one payment in December 2026 [OECD-HU]. €1.04bn was lost for good at the end of 2024, and over €1bn more a year later [Telex] (snippet).
- **Elsewhere:** an IMF programme is the version for a country shut out of markets, and belongs after a `debt_crisis`. It was not researched here.
- **Evidence:** the effect on GDP follows candidate 22. The effect on spreads was not found.
- **Moves:** `gdp`, `interest_rate`, `balance`.
- **Data / structure:** who pays, how much, which conditions / the bargain and its deadline.
- **Needs:** "Events and dilemmas", with named choices and a deadline. Institutions can be named; no party or politician is needed.
- **Leaning:** later, but the first big dilemma to write once events exist.

## 4. Money and the exchange rate

**Verdict.** The exchange rate is the missing link: it carries trouble from the budget to prices and to foreign debt. This is also the area that differs most between countries. A euro member has none of these levers or shocks; Türkiye has all of them, amplified. The engine must therefore cope with a scenario that leaves the whole block out.

### 24. Exchange rate (variable)

- **What:** the home currency's value, which the player moves only indirectly.
- **Hungary:** about 368 forint to the euro in December 2026 (snippet).
- **Elsewhere:** euro countries share one rate they cannot move alone. Pegged currencies do not move until they break.
- **Evidence:** in 46 economies, a 10% weaker currency raises prices by 0.8% after a year in advanced economies and 3% in emerging ones. The effect grows when inflation is already above about 3.8%, when the central bank is less trusted, and when the fall is large [Pass-through]. Hungary: 1 to 2% over two years, and about 3% before 2008 [MNB-pass]. How strongly a deficit moves a currency was not found.
- **Moves:** `inflation` (12 to 24 months), `debt`, `profits` of exporters, `housing_costs`; pushed by `balance_share`, `debt_crisis` and `growth_abroad`.
- **Data / structure:** whether it exists, strength of the price link / the links. The strength varies about fourfold between rich and emerging economies.
- **Needs:** a variable with effect rows fits today, and so does its effect on prices. Revaluing the debt is a new mechanic.
- **Leaning:** early. It opens the most new links per variable.

### 25. Central bank rate (variable)

- **What:** the policy rate, set by an independent bank through a rule, not by the player. The player feels it as an opponent: spend into inflation, and rates rise.
- **Hungary:** 6.5% from September 2024, 6.25% in February 2026 and 5.5% by August 2026 (snippet).
- **Elsewhere:** in a euro country the rate is an outside driver, like `growth_abroad`. Where the bank is not independent, it is close to a player's lever.
- **Evidence:** across 67 studies, one point more lowers prices by up to 0.9%, after 29 months on average; 25 to 50 months in developed economies and 10 to 20 in post-communist ones [Rates] (snippet). The effect on output was not collected.
- **Moves:** `interest_rate`, `housing_costs`, `consumption`, `inflation`, the exchange rate.
- **Data / structure:** own bank or not, target, speed / the rule and the links.
- **Needs:** fits today if effect rows drive it from `inflation`. It overlaps the existing row from inflation to the interest rate and would replace it.
- **Leaning:** later, after the exchange rate.

### 26. Central bank pays for the deficit (policy + situation)

- **What:** borrow from the central bank instead of the market. The decision: no interest today, a weaker currency and higher prices tomorrow. It extends "Money printing and inflation".
- **Hungary:** none today. EU law forbids it (memory: Article 123 of the EU Treaty), so using it should also set off candidates 20 and 23.
- **Elsewhere:** legal limits differ, and countries with strict ones borrow less this way [Africa]. Bond buying in the market by large central banks is a milder relative.
- **Evidence:** in 45 African countries, 1% of GDP lent to the state weakened the currency by 1% at once and raised inflation by 0.5 points a year later [Africa]. Across countries, 10% more base money adds about 1.5 points of inflation. There is no clear link while the deficit is under 3% of GDP. The effect is about three times as strong where the central bank has little independence, and about ten times as strong when inflation is 100% instead of 2% [Money]. Bond buying in emerging markets during Covid lowered yields by 0.2 to 0.3 points without destabilising them (snippet).
- **Moves:** `inflation`, the exchange rate, `interest_rate`, `debt`.
- **Data / structure:** legal limit, central bank independence, starting inflation / harm rises with the deficit and with past inflation.
- **Needs:** new mechanic: a financing choice, and an effect whose strength depends on another variable ("More flexible effect formulas").
- **Leaning:** later. Important, but it needs candidate 24 to work properly.

### 27. Central bank losses (event)

- **What:** the central bank loses money paying interest to banks, and the bill reaches the budget.
- **Hungary:** about 2% of GDP in accumulated losses, to be covered by the budget only gradually after a change in the law [Country]; 554 bn in 2025 alone (snippet).
- **Elsewhere:** other central banks made losses after rates rose in 2022 (memory); who pays depends on each country's law.
- **Evidence:** a size, not an effect.
- **Moves:** `spending`, `debt`.
- **Data / structure:** sum, who pays / the event.
- **Needs:** events.
- **Leaning:** later, minor. A good surprise bill, but hard to explain.

## 5. The budget as a process

**Verdict.** Budgets are not set once: Hungary's 2025 budget was changed 46 times and ended with a 4.7% deficit against a target of 3.7% [Country]. Hidden bills are the most universal idea here: on average they cost countries about half a percent of GDP a year. All of this works best with the backlog item "Yearly budget round".

### 28. Local government money (variable + policy)

- **What:** how much the centre takes from, or gives to, towns or regions. The decision: balance the budget at their expense, and see local services suffer later.
- **Hungary:** local spending was 5.8% of GDP in 2024 [ES-main]. The "solidarity" payment from richer towns grew from 58 bn in 2020 to 396 bn planned for 2026 (snippet). The state took over local debts in 2011–14, in steps of 80, 612 and about 420 bn (snippet).
- **Elsewhere:** local spending is 30.5% of GDP in Denmark, 25.6 in Sweden, 14.5 in Poland and 4.0 in Greece; Spain's regions add 16.7 and Germany's states 14.1 [ES-main]. Across the OECD, lower levels do about 32% of public spending and raise 15% of taxes [OECD-local] (snippet).
- **Evidence:** sizes and history; no estimate of the effect on services was found. Rescues of lower levels are one of the regular hidden bills in candidate 33.
- **Moves:** `balance`, then slowly `crime`, `housing_costs`, `teachers_pay` and approvals; the links are guesses.
- **Data / structure:** share of spending, federal or not / cuts passed down come back later.
- **Needs:** a simple lever fits today; local debt and a rescue need a second balance.
- **Leaning:** later for Hungary; essential for a federal or Nordic scenario.

### 29. Budget reserve (policy)

- **What:** money set aside at the start of the year. The decision: promise less now to be able to answer a shock.
- **Hungary:** 1,171 bn of central reserves in 2026, of which 192 bn is free to use, raised from a planned 50 bn after the Fiscal Council's opinion [MNB-fiscal]. The free part is about 0.5% of spending (own).
- **Elsewhere:** most OECD countries keep a reserve; an international scoring standard gives its top mark when less than 3% of the budget is spent from it [Reserve] (snippet).
- **Evidence:** none on effect size; it is a rule of the game, not a cause.
- **Moves:** `spending`; softens events.
- **Data / structure:** usual size / the rule.
- **Needs:** new mechanic, and events that make it worthwhile.
- **Leaning:** later, in the same step as events.

### 30. Mid-year freeze (policy)

- **What:** an emergency cut across all departments. The decision: hit the target now and pay in service quality and trust.
- **Hungary:** the 2026 supplementary budget planned about 300 bn of savings beside a 500 bn emergency fund (snippet). A 2025 decree told most state firms to cut staff costs by 5% [SOE] (snippet).
- **Elsewhere:** the tool is universal; no comparison was found.
- **Evidence:** in 17 OECD countries, a planned cut of 1% of GDP lowers domestic demand by about 1% [Austerity] (snippet).
- **Moves:** `spending`, `doctors`, `teachers_pay`, `approval_public`.
- **Data / structure:** little / all of it.
- **Needs:** a one-press action touching several policies. Today the player can cut each slider by hand.
- **Leaning:** later, with "Yearly budget round". Without a yearly plan there is nothing to freeze.

### 31. Unpaid bills (variable + situation)

- **What:** when money is short, hospitals and offices stop paying suppliers. The bill is hidden until the state pays it. The decision: fund properly, or bail out later.
- **Hungary:** hospitals owed 124 bn at the end of January 2025 [Hospitals], 0.14% of GDP (own); about 10 bn after the 2022 rescue, and over 100 bn of new arrears a year (snippets).
- **Elsewhere:** 3.3% of GDP on average in sub-Saharan Africa in 2018, and 8.5% among its oil exporters [Arrears] (snippet). So it is a nuisance in Hungary and a crisis elsewhere.
- **Evidence:** the yearly cycle in Hungary is well documented. The effect on care or growth was not found in numbers.
- **Moves:** from `health` funding and `inflation` to arrears; from arrears to `doctors`, `good_health` and `balance`.
- **Data / structure:** starting stock, which sector / underfunding becomes debt.
- **Needs:** a stock that grows while funding is below need, plus a one-off payment: a small new mechanic. As a plain situation on low health spending it fits today.
- **Leaning:** early, as a situation. It shows that a cut can be a delay.

### 32. Pensions that grow by themselves (mechanic)

- **What:** pension spending rises with prices or wages and with the number of pensioners, unless the player acts. The decision: a cost that needs no decision to grow. It extends "Spending lines that follow a variable of their own".
- **Hungary:** 6,552 bn in 2025 and 7,173 bn in 2027, 7.7% of GDP; about 91 to 99 bn a year comes from new pensioners replacing older ones on lower pensions [Fiscal-Council].
- **Elsewhere:** 8.8% of GDP on average in 32 OECD countries in 2023–24, rising to 10.0 by 2050; around 16% in Italy and Greece [Pensions] (snippet).
- **Evidence:** Hungary's bill grows by 4.4 points of GDP by 2070 [OECD-HU], or 4.1 [Country], well above the OECD's average rise. The rule for yearly increases decides the speed.
- **Moves:** `spending`, `poverty`, `approval_pensioners`.
- **Data / structure:** level, increase rule, ageing / drift.
- **Needs:** new mechanic: a spending line tied to a variable, and drift over time.
- **Leaning:** early among the new mechanics. Over one term the drift is small but steady; it matters more in longer games and older countries.

### 33. State firms, guarantees and other hidden bills (variable + event)

- **What:** promises that cost nothing until they are called in: guarantees, state firms, banks, towns. The decision: support without showing it in the deficit.
- **Hungary:** guarantees that would add to deficit and debt if called reached 13% of GDP in 2025, far above the EU average; over 5% of GDP of public money sits in private equity and similar funds [Country].
- **Elsewhere:** across 80 countries in 1990–2014, such a bill cost 6% of GDP on average and up to 40% for a banking crisis [Hidden-bills]. One came every 12 years on average; Brazil's came every five to six years at 8.3% of GDP. Strong institutions cut the cost by about 30% [Hidden-column] (snippet).
- **Evidence:** the bills cluster in downturns [Hidden-bills], which is when they hurt most.
- **Moves:** `gdp` a little now; `debt` in a jump later.
- **Data / structure:** stock of promises, yearly chance / the jump, and its link to slumps.
- **Needs:** a hidden stock, and events with a probability.
- **Leaning:** later, but high on the list for the events step: a yearly chance and a size are known, and it fits every country.

One more case is a dilemma rather than a lever: **using up private pension savings**. In 2010–11 Hungary moved savings worth about 10% of GDP to the state [Pension-funds] (snippet); sources differ on the effect on the 2011 balance, from 1.9 to 7% of GDP. The general form is a one-off windfall, such as a sale of state property, against a lasting cost. It needs events.

## 6. Size and speed of effects

**Verdict.** The game's present spending effects, 0.45 to 0.55, are a fair middle value for an ordinary year. The IMF gives a simple recipe for setting them per country, which suits a data-driven game very well. Two things are well supported and missing: spending works better in a slump, and money given to the poor is spent sooner.

### 34. How strongly the budget moves the economy (interaction)

- **What:** the same money raises GDP more in some countries than in others, and more in a slump. The decision: when to spend, not only on what. It extends "More flexible effect formulas".
- **A recipe for scenarios** [IMF-recipe]: one point for each of six traits: imports under 30% of demand, a rigid labour market, public spending under 40% of GDP, a fixed exchange rate or shared currency, safe debt (under about 100% of GDP in advanced and 40% in emerging economies), and sound administration. The first-year effect of 1% of GDP is then:

| Points | Effect on GDP, % |
|---|---|
| 0 to 3 | 0.1–0.3 |
| 3 to 4 | 0.4–0.6 |
| 4 to 6 | 0.7–1.0 |

- **The cycle** [IMF-recipe]: add up to 60% at the bottom of a slump, take off up to 40% at the peak, and add up to 30% when the central bank cannot cut rates. Most emerging economies fall in the lowest group; the IMF puts the United States in the highest.
- **Hungary:** by this recipe it would score low: very open, floating currency, large state (own reading). Estimates made for Hungary are higher and range widely: 1.42 at the peak and 1.14 after five years [V4]; 0.5 to 0.9 in the first year [MNB-2006]; 0.1 to 0.6 and 0.5 to 1 in others (cited in [V4]).
- **Evidence:** in 44 countries, the long-run effect is above 1 with a fixed exchange rate and zero or below with a floating one; it is also weak in open and in highly indebted economies, and in developing ones [Multipliers] (snippet; versions of the paper differ on the sign). A review of studies finds spending effects 0.7 to 0.9 higher in downturns, while tax effects hardly change [Meta] (snippet).
- **Moves:** every spending row to `gdp` and `unemployment`.
- **Data / structure:** one multiplier per scenario / the boost in a slump.
- **Needs:** a per-scenario weight fits today. The slump boost needs a new mechanic: an effect whose strength depends on another variable. Candidate 26 needs the same one.
- **Leaning:** early among the new mechanics. It pays off in `export_slump`, which exists already.

### 35. Who gets the money matters (interaction)

- **What:** transfers to low incomes raise `consumption` more than tax cuts at the top. It extends "Spending out of income by income group".
- **Hungary:** VAT takes a larger share of low incomes than of high ones [VAT-who], which fits low earners saving less. No Hungarian figure for spending out of extra income by group was found.
- **Elsewhere:** across fifteen European countries, households together spend 10 to 40% of a passing income gain, more where wealth is less equal [Spending-share] (snippet).
- **Evidence:** taxes and benefits absorb 38% of an income shock in the EU and 32% in the United States; for a rise in unemployment 47 and 34%. Eastern and southern Europe absorb much less than the north [Stabilisers] (snippet). So the same slump hits demand harder in Hungary than in Denmark.
- **Moves:** `consumption`, `vat_collected`, `gdp`.
- **Data / structure:** spending share by group, generosity of benefits / poorer households spend more of an extra unit.
- **Needs:** a rough version fits today: different weights per policy. A full one needs income by group.
- **Leaning:** early in the rough version, as a check on the weights of new policies.

## What differs by country

Six differences change how public finance plays. Each could be a setting or a starting number in a scenario folder.

- **Own currency or a shared one.** Hungary, Sweden and Poland have their own; Germany, Italy and Greece share the euro. Sharing removes candidates 24 to 27 as shocks and levers. It also makes the budget stronger on GDP: a fixed rate counts as one of the six traits [IMF-recipe]. **Scenario:** leave the block out, and make the policy rate an outside driver.
- **Debt in foreign currency.** Near zero in the United States and the United Kingdom, 32% in Hungary, 42% in Türkiye, 46% in Kenya [Fiscal-space]. It decides whether a weak currency is a relief for exporters or a debt crisis. **Scenario:** one share.
- **Federal or unitary.** German states and Spanish regions spend 14 and 17% of GDP beside the centre; in Denmark, a unitary state, local government spends 31%; in Hungary and Greece 6 and 4% [ES-main]. So what counts is who spends, not the constitution's label. **Scenario:** how much of each spending line the player controls directly.
- **Size of the state.** Public revenue in 2024 was 51% of GDP in France, 42% in Hungary, 30% in the United States and 17% in Kenya [IMF-revenue]. Interest takes 32% of revenue in Kenya, 21% in Brazil, 12% in Hungary and 2% in Germany (own, from [IMF-interest] and [IMF-revenue]). A debt share that is safe in one country is not in another. **Scenario:** starting levels, and the thresholds of `debt_crisis`.
- **Which rules bind, and who enforces them.** The EU's in Hungary and Italy, the country's own in Germany, a programme's conditions in a country that borrows from the IMF (memory). 90% of advanced, 61% of emerging and 48% of low-income countries have a rule in one count [Rules-count] (snippet), nearly all in another [Rules-data]. **Scenario:** limit, judge, penalty.
- **The tax mix.** Denmark lives from income tax, Germany and France from contributions, Chile from VAT and company tax, and the United States has no VAT (table above). **Scenario:** which tax policies exist, with their yields. A policy that a country lacks should be possible to introduce.

**How well do the candidates travel?** Of the 35, four are scenario-specific as written (8, 20, 22, 23), each with a general family. Candidates 24 to 27 disappear or change in a currency union. The remaining 27 work almost anywhere with different numbers. The most portable are the ones that are arithmetic (14, 15) and those with evidence from many countries (6, 13, 33, 34).

## Where sources disagree

- **VAT gap in Hungary, 2022–23:** the OECD says 2% in 2022; the Commission's series gives 2.5% for 2022 and 7.4% for 2023.
- **Multipliers:** Hungarian estimates run from 0.1 to 1.4, and the IMF's recipe suggests a lower value than most of them.
- **Outside grants:** the IMF finds 1.2 to 1.8 for EU funds, the World Bank little evidence of large effects; studies in the United States range from below 1 to about 1.8.
- **Downgrade to junk:** 0.3 to 1.38 points on yields, for different countries, periods and types of debt.
- **Wealth tax:** the Swiss response is large, the Danish and Swedish ones small.
- **Exchange rate and prices:** 3% per 10% in emerging economies in one year, against 1 to 2% in two years for Hungary alone.
- **Hungary's sector taxes:** 2.1% of GDP (Commission, all), 0.4% (OECD, windfall part), about 1.8% (`scenario.md`). These are different definitions.
- **Hungary's foreign-currency debt:** 29.5% (central debt) or about 32% (all government).
- **Countries with a fiscal rule:** 90, 61 and 48% by group, or 122 of 123. The second count probably includes rules set above the country (own guess).

## What is unverified

- Everything marked (snippet) or (memory), above all the rating effects, the review of multipliers, the payroll studies, the central bank rate, the wealth tax responses and arrears outside Hungary.
- Whether the Council formally adopted the December 2026 decision on Hungary, and whether the December recovery payment arrived.
- Hungary's ratings after January 2026.
- The 13% employer rate on wages, and the EU ban on central bank financing.
- The 2027 Hungarian tax measures come from advisers' summaries, not from the law.
- The OECD's web pages refused access. The tax mix outside the EU therefore comes from its 2024 country notes, for 2022, a year of high raw-material prices that lifts Chile's corporate share.
- **Not found anywhere:** the effect of a deficit on the currency, of a rate rise on output, of arrears on services, and any international comparison of tax reliefs or sector taxes.
- **Not found for Hungary:** the response of fuel demand, the effect of a property tax on house prices, spending out of income by income group.
- **Not researched:** IMF programmes, royalties on raw materials, tariffs. Each would matter for an emerging-economy scenario.
- **Model results, not observations:** the long-run effects in [MNB-2012] and the OECD's reform example. They play out over decades, so within one term only part should appear.

## Ten to look at first (a leaning)

Ordered so that the first seven need no new engine logic, or have a version that does not.

1. **Tax enforcement** (13): strong evidence from several countries, and it uses the collected share that already exists.
2. **Employer payroll tax** (1): the largest missing tax, in Hungary and in most of Europe.
3. **Low-earner credit and a top rate** (3): makes "who pays" a decision.
4. **Special taxes on profitable sectors** (7): easy money with a delayed cost.
5. **Deficit rule watched from outside** (20): the EU's version first, as one situation.
6. **Junk rating** (17): an earlier cliff than the debt crisis, first as a situation.
7. **Exchange rate** (24): the link that money and foreign debt both need.
8. **Matching grants** (22): EU funds in Hungary; leads to the first big dilemma.
9. **Debt in tranches, with a choice of maturity** (14): the core of a deep debt game, and the same arithmetic everywhere.
10. **Effects that depend on the state of the economy** (34): one mechanic that serves slumps and money printing alike, with a recipe for each country.

## Sources

| Tag | What and where | How read |
|---|---|---|
| ES-tax | Eurostat, taxes by type; Hungary 2019–2025, EU and nine countries 2024: https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_taxag?geo=HU&sector=S13&unit=PC_GDP | read |
| ES-main | Eurostat, government accounts, state (S1312) and local (S1313) level: https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_main?geo=HU&sector=S1313&unit=PC_GDP | read |
| OECD-notes | OECD Revenue Statistics 2024, country notes: https://www.oecd.org/content/dam/oecd/en/topics/policy-sub-issues/global-tax-revenues/revenue-statistics-united-states.pdf (same address with united-kingdom, turkiye, chile, denmark, hungary) | read |
| IMF-debt | IMF DataMapper, government debt: https://www.imf.org/external/datamapper/api/v1/GGXWDG_NGDP | read |
| IMF-interest | IMF DataMapper, interest paid: https://www.imf.org/external/datamapper/api/v1/ie | read |
| IMF-revenue | IMF DataMapper, revenue: https://www.imf.org/external/datamapper/api/v1/rev | read |
| Fiscal-space | World Bank, database of fiscal space, 2026: https://www.worldbank.org/content/dam/theworldbankgroupasset/document/2026/fiscal-space-database/Fiscal-space-data.xlsx ; Poland's share: https://www.oenb.at/dam/jcr:4f243db3-b541-430f-aa4f-33ecd9f394fb/report-2026-19-CESEE-8-government-debt.pdf | read; Poland snippet |
| OECD-HU | OECD Economic Survey of Hungary 2026: https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/07/oecd-economic-surveys-hungary-2026_ce78a709/1d93d51d-en.pdf | read |
| Country | European Commission, 2026 country report on Hungary: https://data.consilium.europa.eu/doc/document/ST-10133-2026-ADD-1/en/pdf | read |
| IMF-recipe | Batini, Eyraud, Forni, Weber 2014, size of multipliers: https://www.imf.org/external/pubs/ft/tnm/2014/tnm1404.pdf | read |
| Multipliers | Ilzetzki, Mendoza, Végh: https://www.nber.org/papers/w16479.pdf | snippet |
| Meta | Gechert, Rannenberg 2018: https://econpapers.repec.org/RePEc:bla:jecsur:v:32:y:2018:i:4:p:1160-1182 | snippet |
| V4 | Multipliers in the Visegrád countries, 1999–2019: https://arxiv.org/pdf/2509.21397 | read |
| MNB-2006 | Hungarian central bank, multipliers: https://www.mnb.hu/letoltes/op-52.pdf | read |
| Austerity | Guajardo, Leigh 2010 draft: https://conference.nber.org/confer/2010/MEf10/Guajardo_Leigh.pdf | snippet |
| Stabilisers | Dolls, Fuest, Peichl: https://www.nber.org/papers/w16275.pdf | snippet |
| Spending-share | Carroll, Slacalek, Tokuoka: https://ECB.eu/pub/pdf/scpwps/ecbwp1648.pdf | snippet |
| Payroll-meta | Melguizo, González-Páramo 2013: https://link.springer.com/article/10.1007%2Fs13209-012-0091-x | snippet |
| Sweden | Saez, Schoefer, Seim: https://www.nber.org/papers/w23976 | snippet |
| Svraka | Hungary's job protection scheme, 2019: https://unipub.lib.uni-corvinus.hu/8703/1/A_Svraka_2019_1.pdf | snippet |
| MNB-2012 | Benczúr, Kátay, Kiss 2012: https://www.mnb.hu/letoltes/wp-2012-7-final.pdf | read |
| Tóth | Tóth, Virovácz 2013, flat tax: https://unipub.lib.uni-corvinus.hu/8938/1/a_toth_virovacz_2013_4.pdf | read |
| KPMG | Hungary's 2027 tax changes: https://kpmg.com/hu/en/insights/2026/11/taxalert-2026-11-02.html | read (summary) |
| 2027-budget | https://regfollower.com/hungary-parliament-approves-2027-budget-with-higher-corporate-wealth-sectoral-taxes/ | read (summary) |
| VAT-EU | Commission, VAT gap: https://taxation-customs.ec.europa.eu/taxation/vat/fight-against-vat-fraud/vat-gap_en | snippet |
| VAT-pass | Benedek and others 2015, IMF: https://www.imf.org/en/Publications/WP/Issues/2016/12/31/Estimating-VAT-Pass-Through-43322 | snippet |
| VAT-who | Benedek, Lelkes 2007: https://mpra.ub.uni-muenchen.de/7304/1/MPRA_paper_7304.pdf | read |
| Ván | Ván, Oláh 2018, VAT cuts: https://mpra.ub.uni-muenchen.de/89687/1/MPRA_paper_88165.pdf | read (abstract) |
| MNB-tills | Lovics and others 2019, online cash registers: https://www.mnb.hu/letoltes/mnb-op-137-final.pdf | read |
| Peru | Bellon and others, IMF WP/19/231: https://www.imf.org/-/media/files/publications/wp/2019/wpiea2019231-print-pdf.pdf.md | snippet |
| Tobacco | US National Cancer Institute, Monograph 21: https://cancercontrol.cancer.gov/brp/tcrb/monographs/21/docs/m21_4.pdf | snippet |
| Fuel | Havránek, Iršová, Janda 2012: https://econpapers.repec.org/RePEc:eee:eneeco:v:34:y:2012:i:1:p:201-207 | snippet |
| Illicit | portfolio.hu, 3 Dec 2024 (page address not recorded) | snippet |
| Bank-tax | https://dlib.si/stream/URN:NBN:SI:DOC-8SLWS9AU/8bddbbc4-d205-4eb2-98ac-c2eacf265d78/TEXT ; Baltic countries: https://economy-finance.ec.europa.eu/publications/taxing-bank-windfall-profits-lessons-baltics_en ; IMF: https://www.imf.org/-/media/files/publications/wp/2024/english/wpiea2024142-print-pdf.pdf.md | snippet |
| Bank-levy | Capelle-Blancard, Havrylchyk 2013: https://www.cepii.fr/PDF_PUB/wp/2013/wp2013-21.pdf | read |
| Property | OECD, stabilising effect of property taxes: https://www.oecd.org/en/publications/the-stabilisation-properties-of-immovable-property-taxation_5js0cqq93djg-en.html | snippet |
| Wealth-OECD | OECD 2018, net wealth taxes: https://www.oecd.org/en/publications/the-role-and-design-of-net-wealth-taxes-in-the-oecd_9789264290303-en.html | snippet |
| Wealth-size | https://www.euronews.com/business/2025/09/29/wealth-taxes-in-europe-who-collects-them-and-how-much-do-they-raise | snippet |
| Swiss | Brülhart and others: https://edoc.unibas.ch/90165/1/pol.20200258.pdf | snippet |
| Swiss-column | https://cepr.org/voxeu/columns/wealth-taxation-swiss-experience | snippet |
| ÁKK-2026 | Hungary's debt agency, investor presentation, Jan 2026: https://documents.akk.hu/media/61dcd395-55e6-42a0-8221-be528cb11e54.pdf | read |
| ÁKK-2027 | Hungary's debt agency, outlook for 2027: https://documents.akk.hu/media/7eeb544e-b805-48b0-9909-39b0792fe0f0.pdf | read |
| OECD-debt | OECD Global Debt Report 2025: https://www.oecd.org/en/publications/global-debt-report-2025_8ee42b13-en/full-report/executive-summary_4faecbea.html | snippet |
| EM-debt | IMF Global Financial Stability Report, Oct 2025, ch. 3: https://www.imf.org/-/media/files/publications/gfsr/2025/october/english/ch3.pdf.md | read (summary) |
| Debt-monitor | Commission paper with debt projections: https://data.consilium.europa.eu/doc/document/ST-16347-2026-INIT/en/pdf | read |
| Retail | OECD: https://www.oecd.org/en/blogs/2025/05/retail-investors-and-sovereign-debt-why-now-and-what-next.html ; Belgium, Germany and France from an undated press report whose address was not recorded | snippet |
| Rating | Jaramillo, Tejada 2011, IMF WP/11/44 (the file could not be opened) | snippet |
| WB-junk | World Bank 2016: https://documents1.worldbank.org/curated/en/241491467703596379/pdf/106667-NWP-MFM-Discussion-Paper-13-SARB-CreditRating-28-Jun-2016-PUBLIC.pdf | snippet |
| Yang | Yang 2024: https://conference.nber.org/conf_papers/f198791/f198791.pdf | snippet |
| EDP | Draft Council decision, 4 Dec 2026: https://data.consilium.europa.eu/doc/document/ST-16562-2026-INIT/en/pdf ; adoption: https://dailynewshungary.com/eu-hungary-fail-deficit-finance-minister/ | read; adoption snippet |
| EDP-spreads | Diaz Kalan, Popescu, Reynaud 2018: https://www.imf.org/-/media/files/publications/wp/2018/wp1887.pdf.md | read (summary) |
| Fiscal-rules | Acalin, Martinez, Roch 2025: https://www.imf.org/-/media/files/publications/wp/2025/english/wpiea2025195-source-pdf.pdf.md | read (summary) |
| Rules-data | IMF WP/25/198, fiscal rules worldwide: https://www.imf.org/-/media/files/publications/wp/2025/english/wpiea2025198-source-pdf.pdf.md | read (summary) |
| Rules-count | IMF evaluation office, 2025: https://ieo.imf.org/-/media/ieo/files/evaluations/completed/12-16-2025-imf-advice-on-fiscal-policy/fp-bp4-chapter-2-the-imfs-advice-on-fiscal-rules-and-institutions.pdf | snippet |
| Debt-brake | Bruegel 2025: https://www.bruegel.org/analysis/germanys-fiscal-rules-dilemma | snippet |
| EU-funds-IMF | Durand, Espinoza 2021: https://www.imf.org/-/media/files/publications/wp/2021/english/wpiea2021118-print-pdf.pdf.md | read (summary) |
| EU-funds-WB | World Bank WP 10658: https://documents1.worldbank.org/curated/en/099454401092494983/pdf/IDU18f59eeba1cf4714b7a190091fb9ef0cc9001.pdf | snippet |
| US-grants | Chodorow-Reich: https://www.nber.org/papers/w23577.pdf ; health grants: https://doi.org/10.1007/s10797-023-09792-y | snippet |
| Telex | Lost EU money, telex.hu, 2 Jan 2026 (page address not recorded) | snippet |
| Pass-through | IMF WP/23/86: https://www.imf.org/-/media/files/publications/wp/2023/english/wpiea2023086-print-pdf.pdf.md | read (summary) |
| MNB-pass | Hungarian central bank, 2015: https://www.mnb.hu/letoltes/mnb-op-121-final.pdf | read (abstract) |
| Rates | Havránek, Rusnák 2013: https://www.cnb.cz/export/sites/cnb/en/economic-research/.galleries/research_publications/cnb_wp/cnbwp_2012_10.pdf | snippet |
| Africa | IMF WP/21/17: https://www.imf.org/-/media/files/publications/wp/2021/english/wpiea2021017-print-pdf.pdf.md | read (summary) |
| Money | IMF 2022, money growth and inflation: https://www.imf.org/-/media/files/publications/dp/2022/english/mfdnthcea.pdf.md | read (summary) |
| MNB-fiscal | Hungarian central bank, public finance report 2025: https://www.mnb.hu/letoltes/ko-ltse-gvete-si-jelente-s-2025-eng.pdf | read |
| OECD-local | OECD network on fiscal relations: https://www.oecd.org/tax/federalism/about-the-fiscal-network.pdf | snippet |
| Reserve | PEFA: https://www.pefa.org/node/4766 ; the OECD part from a search summary | snippet |
| SOE | https://www.intellinews.com/hungary-imposes-mid-year-austerity-on-state-owned-companies-388721/ | snippet |
| Hospitals | https://www.portfolio.hu/en/economy/20250226/hospitals-debt-remains-sky-high-and-growing-government-lags-in-addressing-it-743869 | read (summary) |
| Arrears | Brookings, on IMF figures: https://www.brookings.edu/articles/figure-of-the-week-government-domestic-arrears-rise-for-oil-exporters-in-sub-saharan-africa/ | snippet |
| Pensions | OECD Pensions at a Glance 2025: https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/long-term-projections-of-public-pension-expenditure_af4ed734.html | snippet |
| Fiscal-Council | Hungary's Fiscal Council, three-year outlook, 2025: https://www.parlament.hu/documents/d/koltsegvetesi-tanacs/three-year-outlook-of-the-fiscal-council-on-the-macroeconomic-and-budgetary-developments-2025 | read |
| Hidden-bills | Bova and others 2016, IMF: https://www.imf.org/en/publications/wp/issues/2016/12/31/the-fiscal-costs-of-contingent-liabilities-a-new-dataset-43685/index.md | read (summary) |
| Hidden-column | https://cepr.org/voxeu/columns/budgetary-surprises-fiscal-costs-contingent-liabilities | snippet |
| Pension-funds | https://bbj.hu/politics/government-spent-private-pension-funds-on-state-debt_105434 ; https://gki.hu/?p=2404 | snippet |

Figures marked "snippet" with no tag (the policy rate, the forint's rate, central bank losses in 2025, payments and debt takeover of Hungarian towns, arrears before 2025, the 2026 supplementary budget, Covid bond buying, Danish and Swedish wealth tax responses) came from search summaries whose page addresses were not all recorded. Find a source for each before using it.
