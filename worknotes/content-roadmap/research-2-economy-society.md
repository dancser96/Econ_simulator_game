# Further policies, variables and links: economy and society

**Status:** research notes for the content roadmap, 2026-12-23; temporary; nothing here is decided.
**Related:** [roadmap](../../docs/roadmap.md), [economy](../../docs/design/economy.md)

## How to read this

- **Hungary is the worked example, not the frame.** Each candidate is a general one. Something that exists in only one country is marked **scenario-specific**, with the general family it belongs to.
- **Per country / Same everywhere:** what a scenario's data files would hold, and what could stay in shared effect rows. Splits are my proposal.
- **Sources** are tags in square brackets; the table at the end has the URLs. Everything was read or searched on 2026-12-23.
- **"Reported"** means I saw only a search result, an abstract or another paper's summary. Open the source before such a number goes into `data/`.
- **"own"** marks my arithmetic. 1% of Hungary's GDP is about 870 bn Ft (2025 GDP 87,308 bn, the game's figure).
- **Who cares** is my reading unless a source is named.
- **Needs: fits** means YAML plus effect rows. A spending lever that fits still has to be carved out of "other spending", so the budget total stays the same.
- **Extends** names the item in the roadmap's backlog.

## What stands out

1. **Many links keep their direction across countries, but not their size.** Childcare raised mothers' employment in Spain and Hungary and did almost nothing in Sweden and Norway, where most mothers already worked.
2. **At least one link changes direction.** Public works raised private wages in India; low-skilled wages were lower where Hungary's scheme was larger. A shared effect file therefore needs weights that a scenario can override, sign included.
3. **The spending functions travel best.** One international classification covers them, and the IMF publishes it for many countries, so a second scenario can be filled from the same table.
4. **The slow links are the valuable ones, and a 16-turn term hides them.** Skills, research, births and the retirement age pay off over 10–45 years. They need growth effects, longer games, or an outlook shown at the election.
5. **Many well-proven social policies barely move national totals within four years.** They need a variable of their own, or the player sees nothing.

## 1. Spending the game lacks

### Sizes, % of GDP

Within the EU, 2024 [E-COFOG]:

| Function | HU | EU | SE | DE | PL | EU range |
|---|---|---|---|---|---|---|
| All spending | 47.1 | 48.8 | 50.0 | 49.4 | 49.4 | IE 22.4 – FI 57.7 |
| Government and tax offices | 3.2 | 1.9 | 1.9 | 2.1 | 2.4 | IE 0.9 – HR 3.4 |
| Basic research | 0.3 | 0.7 | 1.5 | 1.0 | 0.1 | EL 0.0 – SE 1.5 |
| Defence | 2.0 | 1.5 | 1.9 | 1.4 | 2.9 | IE 0.1 – EE 3.7 |
| Economic affairs | 7.7 | 5.3 | 4.8 | 5.4 | 6.1 | IE 2.1 – HU 7.7 |
| – transport | 3.8 | 2.5 | 3.5 | 2.7 | 3.4 | CY 0.8 – LV 4.3 |
| – fuel and energy | 1.5 | 0.6 | 0.1 | 0.7 | 1.0 | BE 0.1 – MT 1.9 |
| – agriculture | 0.4 | 0.3 | 0.1 | 0.2 | 0.7 | BE 0.1 – RO 0.8 |
| Environment | 0.4 | 0.8 | 0.5 | 0.6 | 0.7 | FI 0.2 – NL 1.6 |
| Culture, sport, religion | 2.5 | 1.2 | 1.4 | 1.1 | 1.4 | IE 0.4 – HU 2.5 |
| Higher education | 1.4 | 0.8 | 1.1 | 0.8 | 1.3 | IE 0.4 – FI 1.7 |
| Unemployment | 0.3 | 1.2 | 1.1 | 1.7 | 0.2 | RO 0.0 – FR 1.7 |
| Public investment | 4.3 | 3.6 | 5.5 | 3.1 | 4.8 | IE 2.6 – LV 6.3 |
| Public pay | 10.3 | 10.2 | 12.6 | 8.3 | 11.7 | IE 6.1 – DK 14.3 |

Ireland's shares look low partly because its GDP is swollen by multinationals (from memory, unverified).

Outside the EU, latest year [I-COFOG]:

| Function | US 2024 | UK 2024 | Japan 2024 | Türkiye 2025 |
|---|---|---|---|---|
| All spending | 39.6 | 46.0 | 40.2 | 34.5 |
| Defence | 3.1 | 2.3 | 1.3 | 1.4 |
| Economic affairs | 3.3 | 4.0 | 4.3 | 4.2 |
| Health | 10.3 | 8.8 | 7.9 | 5.6 |
| Education | 5.6 | 4.9 | 3.2 | 3.1 |
| Social protection | 7.8 | 15.9 | 16.4 | 9.6 |

Mexico and Korea returned no data in this table.

**Verdict.** Energy price support and public investment are the strongest additions: large, politically alive, and present in most countries. Childcare and job programmes cost little and have the best evidence. Defence, culture and administration matter mainly as places to cut.

### 1.1 Energy price support for households

- **Kind:** policy. **General family:** energy price subsidies. **Scenario-specific version:** Hungary's price cap up to average use.
- **What:** the state holds prices down and pays the difference. Cheap bills now, against the budget, wasted energy and exposure to world prices.
- **Hungary:** 818.8 bn Ft plus 128.9 bn for district heating in 2025 [BUD25], about 1.1% of GDP (own); close to 2% a year in 2022–24 [OECD26].
- **Elsewhere:** euro-area support was about 1.8% of GDP in 2023 (reported, [ECB23]). Household electricity cost €0.114 per kWh in Hungary, the EU's lowest, €0.300 in Poland, €0.362 in Germany and €0.387 in Ireland (first half of 2026) [E-ENPRICE].
- **Evidence, international:** in developing countries the richest fifth gets about six times as much subsidy as the poorest (reported, [COADY]). Long-run price elasticity of energy use is −0.3 to −0.5 (reported, [CHARAP]): 10% cheaper energy means 3–5% more use.
- **Evidence, Hungary:** the 2013 cuts added 29.4 PJ over 2013–15, over half in the first year, against yearly use of about 260 PJ; better-off households gained most [SZEP]. Limiting the cheap price in 2022 set off insulation and heating investment [OECD26].
- **How it varies:** subsidies burden equality most in middle-income countries and are roughly neutral in rich and poor ones, relative to spending (reported, [COADY]).
- **Would move:** `inflation` at once, `consumption`, `poverty`, `housing_costs`, cold homes (3.12).
- **Who cares:** nearly everyone; low income and pensioners feel it most, high income gains most in money.
- **Per country:** starting level, cost, import dependence. **Same everywhere:** the links and the elasticity.
- **Needs:** fits, as ordered steps. A cost that follows world prices needs a new mechanic. **Extends:** spending lines that follow a variable of their own.
- **Leaning:** early. The clearest case of a popular, costly and badly targeted policy.

### 1.2 Transport and public investment

- **Kind:** policy.
- **What:** roads, rail and public building. The easiest item to cut in a bad year; the bill arrives later.
- **Hungary:** transport 3,076 bn Ft in 2024, 3.8% of GDP (2.4–5.2 since 2005); public investment 4.3% (3.1–6.5) [E-COFOG]. Some is hard to cut, such as 438.8 bn of motorway fees [BUD25].
- **Elsewhere:** see the table; Latvia invests more than twice as much as Ireland.
- **Evidence, international:**
  - 1% of GDP more investment raises GDP by 0.4% in the same year and 1.5% after four years in advanced economies, more where projects are chosen well and paid for by debt [IMF14].
  - Over 578 estimates: 10% more public capital gives about 0.8% more output soon and 1.2% in the long run (reported, [BOM]).
- **Evidence, Hungary:** first-year multipliers of 0.5–0.9, lower for investment because much is imported [MNB52]. The OECD puts moving 1% of GDP into infrastructure, plus halving the efficiency gap, at +1.5% GDP after 10 years [OECD26].
- **How it varies:** by openness, exchange-rate regime, debt and corruption (see "What differs by country").
- **Would move:** `gdp`, `unemployment`, `profits`.
- **Who cares:** business, private employees.
- **Per country:** starting share, efficiency, import share. **Same everywhere:** a part at once, the rest over about four years.
- **Needs:** fits, with a long `phase_in`. **Extends:** a slow systemic rating, if road and rail condition becomes a variable.
- **Leaning:** early. It gives the budget its missing "cut now, pay later" choice.

### 1.3 Outside money with conditions

- **Kind:** mechanic. **General family:** transfers or loans tied to reforms, such as EU funds, IMF programmes and aid. **Scenario-specific version:** EU funds.
- **What:** money arrives only if conditions on procurement and courts are met. Control against cash.
- **Hungary:** the EU ended its curbs in October 2026 and released €4.2 bn of a suspended €6.3 bn (reported, [EUFUNDS]).
- **Elsewhere:** any EU net receiver, or a country in an IMF programme. No sizes gathered.
- **Evidence:** one institute puts the added growth at 1.2–2.7 points in peak years and 0.1–0.2 in 2026–27 (reported, [GKI]).
- **Would move:** `revenue`, `gdp`, `profits`. Business cares most.
- **Per country:** whether it exists, the amount, the condition. **Same everywhere:** the gate.
- **Needs:** revenue gated by a variable. **Extends:** deeper public-finance layer.
- **Leaning:** later, with integrity (3.14).

### 1.4 Childcare places for under-threes

- **Kind:** policy.
- **What:** places against cash paid to families; the game offers only cash.
- **Size:** share in formal childcare, 2025: Hungary 21.1% (9.2 in 2010), EU 40.6, Denmark 67.2, Sweden 59.7, Germany 26.2, Slovakia 1.8 [E-CARE].
- **Evidence, international:** Spain, about two mothers into work per ten added places; Norway, Sweden and France, little or nothing; the Netherlands, small [IZACARE].
- **Evidence, Hungary:** going from no coverage to full raises mothers' employment by about 7 points (6.2–7.3) [KRTK22]. Ten points more coverage therefore adds about 0.7 points among these mothers, on the order of 2,000 people (own, rough).
- **How it varies:** strongest where few mothers work and places are scarce; weakest where childcare is already common or grandparents are replaced [IZACARE].
- **Would move:** births (3.1), labour shortage (3.4), a little `gdp`.
- **Who cares:** private and public employees, middle income.
- **Per country:** starting coverage and the weight on employment. **Same everywhere:** the direction, and a curve that flattens as coverage grows (`diminishing`).
- **Needs:** fits. **Extends:** more content.
- **Leaning:** early, paired with births.

### 1.5 Unemployment benefit

- **Kind:** policy.
- **What:** how long and how well the jobless are paid. Protection against pressure to take any job.
- **Size:** 0.3% of GDP in Hungary, 1.7 in France and Germany, 0.0 in Romania [E-COFOG]. Hungary pays for three months, while the average search took over 12 in 2025 [COM26].
- **Evidence, international:** a meta-analysis finds that 10% longer benefits lengthen unemployment by about 1.4–2.3%, depending on the version; about a third of the raw effect was publication bias (reported, [COHEN]; conversion own).
- **How it varies:** the effect is larger where benefits are already generous (reported, [COHEN]). No Hungarian estimate was found.
- **Would move:** `poverty`, `gini`, `consumption`, slightly `unemployment`.
- **Who cares:** out-of-work, low income.
- **Per country:** months, replacement rate. **Same everywhere:** the links, on an `accelerating` curve for unemployment.
- **Needs:** fits; its cost should follow `unemployment`. **Extends:** spending lines that follow a variable of their own.
- **Leaning:** early. It also softens recessions by itself, which every country's budget does to some degree.

### 1.6 Training and hiring support

- **Kind:** policy.
- **What:** active help into ordinary jobs, the rival to public works for the same money.
- **Size:** Hungary's 2025 accounts show 14.6 bn Ft of employment supports [BUD25], against 134 bn for public works; EU-funded programmes come on top, not sized. Denmark spends about 1.5% of GDP on active programmes, the US and Mexico under 0.1 (2023; reported, [OECDALMP]).
- **Evidence, international:** over 200 studies: near zero in the short run, clearly better after 2–3 years; larger for training, for the long-term unemployed and in recessions (reported, [CARD]). An earlier round found public-sector jobs least effective (reported, [CARD]).
- **Evidence, Hungary:** the odds of an open job were 1.8–2 times higher after training and 0.27 times after public works [HLM12].
- **How it varies:** by the state of the economy more than by type of country, on this evidence.
- **Would move:** `unemployment` after 1–3 years, `net_earnings` a little.
- **Who cares:** out-of-work, low income, business.
- **Per country:** starting spending. **Same everywhere:** delay, direction and ranking of programme types.
- **Needs:** fits. **Extends:** more content.
- **Leaning:** early. The evidence is strong and it travels.

### 1.7 Targeted help for the poorest

- **Kind:** policy.
- **What:** means-tested income, against universal or work-linked benefits.
- **Size:** 0.53% of GDP in Hungary in 2024, 1.41 in 1999 [E-MEANS]. All public social spending averages about 21% of GDP in the OECD: over 30 in Austria, Finland and France, 15 or less in Korea, Mexico and Türkiye (reported, [SOCX]).
- **Evidence:** the poverty reduction from Hungary's transfers halved between 2018 and 2025 [COM26]. No cross-country effect size was gathered.
- **Would move:** `poverty`, `gini`, `consumption` quickly, `crime` through `poverty`.
- **Who cares:** low income, out-of-work.
- **Per country:** starting level, share of the poor reached. **Same everywhere:** the links.
- **Needs:** fits. **Extends:** spending out of income by income group.
- **Leaning:** early. In poorer countries this is the main cash programme.

### 1.8 Care for the elderly

- **Kind:** policy.
- **What:** home care and care homes. Otherwise families, mostly women, do it unpaid.
- **Size:** 1.8% of GDP on average in the OECD in 2023 (reported, [HAAG25]), 2.8 in Sweden and 0.25 in Hungary [OECD26]. The Commission says 0.6 for Hungary and 1.7 for the EU [COM26].
- **Evidence:** the OECD projects spending to reach 2.8% of GDP by 2050 (reported, [LTC50]). In Hungary it counts only as part of a package with childcare and leave, +1.4% GDP after 10 years [OECD26].
- **How it varies:** by age structure and by whether families are expected to provide care.
- **Would move:** `good_health` a little, hospital pressure, older women's employment.
- **Who cares:** pensioners, middle income.
- **Per country:** starting level, share of old people. **Same everywhere:** cost follows ageing (4.11).
- **Needs:** fits. **Extends:** spending lines that follow a variable of their own.
- **Leaning:** later; early for a Japan- or Germany-like scenario.

### 1.9 Higher education

- **Kind:** policy, split from education.
- **What:** graduates and prestige, or basic skills for everyone.
- **Size:** spending in the table. Degree holders aged 25–34 in 2025: Hungary 32.6%, EU 44.8, Ireland 66.8, Romania 23.0 [E-TERT].
- **Evidence:** more graduates in Hungary, especially in science: +0.2% GDP after 10 years, +1.1% after 25 [OECD26]. No cross-country effect gathered.
- **Would move:** `gdp` very slowly, emigration (3.5).
- **Who cares:** middle and high income.
- **Per country:** share of graduates, fees. **Same everywhere:** the slow link.
- **Needs:** splitting an existing lever. **Extends:** growth effects.
- **Leaning:** later.

### 1.10 Research

- **Kind:** policy.
- **What:** public research and support for firms' research. It costs now and pays after the election.
- **Size:** all research, % of GDP: Korea 5.11, US 3.44 (2024); Sweden 3.52, Germany 3.07, EU 2.23, Hungary 1.31, Romania 0.52 (2025) [E-RD].
- **Evidence, international:** a 10% larger stock of a country's own basic research raises productivity by 0.3%, and of foreign research by 0.6%. Public support 0.5% of GDP higher could raise GDP by up to 2% (both reported, [IMFRD]).
- **Evidence, Hungary:** better-aimed support: +0.4% GDP after 10 years, +1.9% after 25 [OECD26].
- **How it varies:** small countries live more off foreign research (the 0.6 above), so home spending matters less there (my reading).
- **Would move:** productivity (3.6), then `gdp`.
- **Who cares:** business, high income; weakly.
- **Per country:** starting share, distance from the technology leaders. **Same everywhere:** the long delay.
- **Needs / extends:** growth effects.
- **Leaning:** later. Within one term it is a pure cost.

### 1.11 Home insulation support

- **Kind:** policy.
- **What:** pay once for insulation instead of every year for cheap energy.
- **Hungary:** 12% of buildings rated B or better in 2022 [OECD26]. No cross-country figure gathered.
- **Evidence:** general renovation subsidies waste a good deal, partly on a US study, and cheap energy weakens their pull [OECD26].
- **Would move:** cold homes, `housing_costs`, the cost of 1.1.
- **Who cares:** pensioners, middle income, builders.
- **Per country:** climate, building stock; meaningless in a warm country unless it covers cooling. **Same everywhere:** the trade against 1.1.
- **Needs / extends:** spending lines that follow a variable of their own.
- **Leaning:** later, as the partner of 1.1.

### 1.12 Environment and air quality

- **Kind:** policy.
- **What:** waste, water, clean heating. Real health gains, slow and nearly invisible.
- **Size:** spending in the table. Recycling in 2024: Germany 69.0%, EU 49.4, Hungary 33.6, Poland 31.1, Cyprus 15.8 [E-RECYCLE].
- **Evidence:** fine-dust deaths per 100,000 in 2023: Bulgaria 104, Hungary 71, EU 41, Finland 1 [E-AIR]. No estimate of what spending achieves was found.
- **Would move:** air quality (3.13), then `life_expectancy`, `good_health`.
- **Who cares:** middle and high income (opinion).
- **Per country:** starting pollution. **Same everywhere:** dirty air to health.
- **Needs:** fits. **Extends:** more content.
- **Leaning:** later. The design notes already place environment in a later phase.

### 1.13 Defence

- **Kind:** policy.
- **What:** standing abroad against services at home.
- **Size:** military spending in 2025, % of GDP: Poland 4.50, US 3.12, Sweden 2.47, Hungary 2.04, Japan 1.41, Mexico 0.74 [WB].
- **Evidence, international:** in the EU, 1% of GDP more lifts output by 1.4–1.6% in the first two years and fades to nothing. It is zero or negative where arms are imported and public finances are tight [BBVA].
- **How it varies:** a country that makes its own arms gains demand; one that imports them mostly pays.
- **Would move:** `gdp` weakly.
- **Per country:** share, home-made share, alliance target. **Same everywhere:** the fading demand effect.
- **Needs:** fits, but it is only a place to save until something punishes low spending. **Extends:** events and dilemmas.
- **Leaning:** later for Hungary; early for a scenario near a conflict.

### 1.14 Culture and sport

- **Kind:** policy.
- **Hungary:** 1,998 bn Ft, 2.5% of GDP, the highest in the EU [E-COFOG]; the US spends 0.3 and Türkiye 0.7 [I-COFOG].
- **Evidence:** none obtained on economic or approval effects.
- **Per country:** almost everything. **Same everywhere:** little beyond a small demand effect.
- **Needs:** fits, but the approval weights would be invented. **Extends:** more content.
- **Leaning:** later. A tempting pot to cut in Hungary, trivial elsewhere.

### 1.15 Government offices and public pay

- **Kind:** policy.
- **What:** staffing and pay across the public sector. It buys services and one group's votes.
- **Size:** public pay is 10.3% of GDP in Hungary, 14.3 in Denmark, 8.3 in Germany [E-COFOG]. A 10% rise in Hungary costs about 840 bn Ft before tax flows back (own).
- **Would move:** `teachers_pay`, `doctors`, `wage_bill`, `consumption`.
- **Who cares:** public employees strongly.
- **Per country:** share of workers in public jobs. **Same everywhere:** pay to staffing to services.
- **Needs:** care against double counting: most of this pay already sits inside health, education and public order. **Extends:** more content.
- **Leaning:** the office part later; a general pay lever never, because it would pull `teachers_pay` twice.

### 1.16 Social and rental housing

- **Kind:** policy.
- **What:** homes for rent, against loans and grants for buyers. **Scenario-specific version:** Hungary's subsidised loans for families and first-time buyers.
- **Size:** over 20% of homes in the Netherlands, Austria and Denmark, under 5% in two-thirds of OECD countries (reported, [OECDHOUSE]). Hungary's stock is small and shrinking [COM26]; the exact share was not found.
- **Evidence, Hungary:** untargeted loans in 2025 pushed prices up further [COM26]; the central bank's worst case was +15–20% by the end of 2026 (reported, [HOMESTART]). No international effect size for building social homes was gathered.
- **How it varies:** where building is slow, buyer support turns into higher prices (standard reasoning, not sourced here).
- **Would move:** `housing_costs`, `poverty`. Building takes years; buyer support raises prices within months.
- **Who cares:** low income and private employees; owners gain from the opposite.
- **Per country:** social share, owner share, how fast building responds. **Same everywhere:** both links.
- **Needs:** fits. **Extends:** more content.
- **Leaning:** early, as the second choice beside `housing_support`.

### 1.17 Farm support

- **Kind:** policy.
- **Size:** 0.4% of GDP in Hungary (1.3 in 2005), 0.8 in Romania, 1.0 in Türkiye [E-COFOG] [I-COFOG]. EU payments come on top.
- **Evidence:** none sought beyond size.
- **Per country:** the share of voters on farms. **Same everywhere:** farm income to that group's approval.
- **Needs:** a rural or farming voter group. **Extends:** more content.
- **Leaning:** never for Hungary as it stands; worth having where many people farm.

## 2. Rules that cost the budget little

**Verdict.** The retirement age is the outstanding candidate: large fiscal effect, sharp conflict, present everywhere. Price caps are a good temptation, since relief is short. For rent and dismissal rules the direction is known from many countries but sizes for the game's variables are not.

### 2.1 Retirement age

- **Kind:** policy.
- **What:** later retirement saves money, adds workers, and angers those close to it.
- **Size:** normal age for men in 2024: OECD average 64.7, 67 in Denmark, Iceland and Norway, 62 in Slovenia and Luxembourg, 52 in Türkiye (reported, [PAG25]). Hungary: 65, not linked to life expectancy [OECD26].
- **Evidence, international:** across countries, one year more on the statutory age raises actual retirement by only about two months. Single-country studies find much more, and cross-country ones may understate it (reported, [RETIRE]).
- **Evidence, Hungary:** a higher early-retirement age lifted women's employment at that age by 5–7 points; raising the normal age was largely offset by disability claims (reported, [CSERES]). Linking the age to life expectancy would save 1.4% of GDP a year by 2040 [OECD26].
- **How it varies:** most where few older people work and side exits are closed.
- **Would move:** `pensions` spending, `gdp`, `unemployment` briefly.
- **Who cares:** workers near the age. No group in the game matches this well.
- **Per country:** age, side exits, age structure. **Same everywhere:** saving, leakage, resistance.
- **Needs:** a gradual rise and a cost that follows it. **Extends:** six turns and multi-turn decisions; changes already in law.
- **Leaning:** the first to take among those needing new mechanics.

### 2.2 Early-retirement routes

- **Kind:** policy. **Scenario-specific version:** Hungary lets women retire after 40 years of work.
- **What:** a popular exit; keep, tighten or widen it.
- **Hungary:** nearly half of women use it, at 60 on average with no penalty [OECD26].
- **Evidence:** only the size of its use; no cost or cross-country figure obtained.
- **Would move:** `pensions` spending, employment.
- **Per country:** which route exists (women, heavy work, long careers). **Same everywhere:** more exits, fewer workers.
- **Needs:** fits, as three ordered steps. **Extends:** more content.
- **Leaning:** later, folded into 2.1.

### 2.3 Food price or margin caps

- **Kind:** policy. **General family:** price controls.
- **What:** limits on prices or shop margins. Quick relief, then a rebound.
- **Evidence, international:** controls are widespread in emerging economies, for food above all. A World Bank paper finds they can dampen investment and growth, worsen poverty and burden budgets; targeted aid does better (reported, [WBPRICE]).
- **Evidence, Hungary:**
  - 2025 margin caps on food: −0.5 points of inflation; all measures together −0.8 on average and −1.6 at the peak, with a similar rise expected on removal [MNB25]. A year later only about a quarter was expected to come back (reported, [MNBIR26]).
  - 2022–23 price freezes: no slowing, because shops raised other prices (reported, [IMF23]).
- **How it varies:** food weighs more in poorer countries' spending, so both the temptation and the harm are larger (standard reasoning, not sourced here).
- **Would move:** `inflation` (at once, then reversing), `profits`.
- **Who cares:** pensioners and low income for, business against.
- **Per country:** food's weight in spending. **Same everywhere:** relief, then rebound.
- **Needs:** an effect that fades while the policy stays; two opposite rows with different lags can imitate it. **Extends:** more flexible effect formulas.
- **Leaning:** early. A tempting short fix is good play before an election.

### 2.4 School-leaving age

- **Kind:** policy.
- **What:** free to change, slow to show.
- **Size:** early leavers in 2025: Hungary 9.3%, EU 9.1, Romania 15.5, Germany 13.1, Croatia 2.1 [E-LEAVERS].
- **Evidence, international:** across 16 European countries a year more school raises earnings by 5–9%, but other studies of continental Europe find no gain (both reported, [SCHOOL]).
- **Evidence, Hungary:** cutting the age from 18 to 16 raised dropout and inactivity, without an employment gain, and hurt poorer pupils most [IZA17844] (abstract; sizes not obtained).
- **How it varies:** strongest where many leave early.
- **Would move:** early leavers, then `unemployment`, `poverty`, `crime`.
- **Who cares:** low income.
- **Per country:** age, early-leaver share. **Same everywhere:** the direction for dropout; not the pay gain.
- **Needs:** fits, with a new variable. **Extends:** growth effects.
- **Leaning:** later.

### 2.5 Foreign worker rules

- **Kind:** policy.
- **What:** a quota or points system. Relief for firms, a possible stir among voters.
- **Size:** migrants as a share of people in 2024: Sweden 21.4%, Germany 19.8, UK 17.1, US 15.2, Hungary 7.1, Japan 2.8, Mexico 1.3 [WB]. Hungary's quota for 2026 is 35,000 (reported, [GUEST]).
- **Evidence, international:** 88 studies: the effect on native wages is negligible on average, larger in the US and in recent years (reported, [WAGEMETA]). No Hungarian estimate was found.
- **Would move:** labour shortage (3.4), `gdp`, `profits`; `net_earnings` close to zero.
- **Who cares:** business for; others according to attitudes, which the evidence on wages does not explain.
- **Per country:** migrant share, quota, voter attitudes. **Same everywhere:** the near-zero wage row.
- **Needs:** fits, with the shortage variable. **Extends:** more content.
- **Leaning:** later for Hungary; early for an immigration country.

### 2.6 Dismissal protection

- **Kind:** policy.
- **What:** job security against flexible hiring.
- **Size:** OECD index for regular workers, 0–6, 2019: average 2.22, US 1.30, Portugal 2.85 (reported, [EPLINDEX]). Hungary's value was not obtained.
- **Evidence, international:** stricter rules slow productivity growth. Loosening them first causes layoffs, worse in a recession, and later lowers labour's share by 0.6–0.8 points (reported, [EPL]). No study of Hungary was found.
- **Would move:** `unemployment` (sign changes over time), productivity, `profits`.
- **Who cares:** private employees for, business against.
- **Per country:** starting index, share of temporary jobs. **Same everywhere:** pain first, gain later.
- **Needs:** fits, as ordered steps. **Extends:** growth effects.
- **Leaning:** later for Hungary; early for a southern European scenario.

### 2.7 Working time

- **Kind:** policy.
- **Size:** 39.5 usual hours a week in Hungary, 37.3 in the EU [E-HOURS].
- **Evidence:** none gathered on effects.
- **Per country:** legal week. **Same everywhere:** unknown.
- **Leaning:** never for now; nothing here to set a weight.

### 2.8 Rent rules

- **Kind:** policy.
- **What:** limits on rent rises. Sitting tenants win, people still searching lose.
- **Evidence, international:** controlled rents do rise more slowly. Of 12 studies on uncontrolled rents, 10 find they go up; supply and moving suffer (reported, [KHOLO]).
- **Hungary:** the rental market is unregulated [COM26].
- **How it varies:** it matters where many people rent. Owner and tenant shares were not gathered.
- **Would move:** `housing_costs` down first, up later.
- **Per country:** share of tenants, starting rules. **Same everywhere:** relief, then scarcity.
- **Needs:** two opposite rows, as in 2.3. **Extends:** more flexible effect formulas.
- **Leaning:** later for Hungary; early for a country of tenants.

### 2.9 Red tape and sudden rule changes

- **Kind:** policy or variable.
- **What:** how predictable the state is for firms. Sudden levies raise money fast and cost trust.
- **Evidence:** the Commission says rules, caps and taxes imposed at short notice discourage investment in Hungary [COM26]. No size and no cross-country estimate obtained.
- **Would move:** investment (3.7), `profits`.
- **Per country:** starting reputation. **Same everywhere:** zig-zagging costs trust.
- **Needs:** a memory of how often taxes changed, a new mechanic. **Extends:** a cost for major policies.
- **Leaning:** later. Appealing, but unmeasured.

## 3. Outcome variables

**Verdict.** Add a variable only if a policy moves it and a group or the budget responds. Births, waiting times, labour shortage and integrity pass in most countries. The exchange rate and current account matter far more in an emerging economy with its own currency than in Hungary's first version.

### Variables with worldwide data

Latest value, World Bank [WB]. "HU range" is 2005 to the latest year.

| Variable, code | HU | HU range | OECD | Contrasts |
|---|---|---|---|---|
| Births per woman `SP.DYN.TFRT.IN` | 1.41 | 1.23–1.63 | 1.48 | KR 0.75, SE 1.43, MX 1.89 |
| Old-age ratio `SP.POP.DPND.OL` | 32.8 | 22.5–32.8 | 29.5 | JP 51.0, DE 38.0, MX 12.7 |
| Investment, % GDP `NE.GDI.FTOT.ZS` | 21.9 | 19.2–27.6 | 22.3 | TR 30.7, UK 18.8, PL 17.3 |
| Trade, % GDP `NE.TRD.GNFS.ZS` | 141 | 128–185 | 57 | DE 78, TR 50, US 25 |
| Current account, % GDP `BN.CAB.XOKA.GD.ZS` | 2.3 | −9.9 to 4.4 | – | SE 6.5, TR −1.9, US −3.8 |
| Output per worker, 000 $ `SL.GDP.PCAP.EM.KD` | 83 | 68–83 | 114 | US 157, SE 130, MX 48 |
| Energy imports, % `EG.IMP.CONS.ZS` | 49 | 49–70 | 12 | JP 87, DE 70, US −10 |
| Greenhouse gas, t `EN.GHG.ALL.PC.CE.AR5` | 6.3 | 6.3–8.1 | 10.2 | US 17.4, SE 5.0, MX 5.2 |
| Fine dust, µg `EN.ATM.PM25.MC.M3` | 13.7 | 13.5–23.6 | 12.0 | TR 26.4, SE 5.3, US 7.0 |
| Paid by patients, % `SH.XPD.OOPC.CH.ZS` | 23.1 | 23.1–29.4 | 13.4 | MX 41.2, KR 33.7, DE 10.7 |
| Corruption control `GOV_WGI_CC.EST` | 0.00 | 0.00–0.61 | – | SE 1.96, US 0.87, MX −0.94 |
| Rule of law `GOV_WGI_RL.EST` | 0.22 | 0.20–0.97 | – | SE 1.74, PL 0.57, TR −0.81 |
| Women in labour force, % `SL.TLF.CACT.FE.ZS` | 54.3 | 45.9–54.4 | 53.3 | SE 61.5, MX 47.5, TR 37.2 |

The last two scores run from about −2.5 to +2.5.

### Variables with European data

Latest year, 2025 unless stated.

| Variable, Eurostat code | HU | HU range | EU | EU spread |
|---|---|---|---|---|
| Productivity per hour, EU = 100 `tesem160` | 70.6 | 63.0–70.8 | 100 | EL 54 – IE 207 |
| Job vacancies, % `jvs_a_rate_r2` | 2.1 | 0.9–2.8 | 2.1 | RO 0.6, DE 2.6, BE 3.8 |
| Cannot keep home warm, % `sdg_07_60` | 5.8 | 4.1–17.7 | 8.8 | FI 2.6 – EL 18.1 |
| Household debt, % GDP `tipspd22` | 18.1 | 16.9–39.7 | 49.2 | RO 12.4 – NL 93.5 |
| Unmet care, waiting, % `hlth_silc_08` | 1.1 | 0.2–1.1 | 1.2 | BG 0.0 – FI 7.3 |
| Corruption Perceptions `sdg_16_50` | 40 | 40–55 | 62 | BG, HU 40 – DK 89 |
| Courts seen as independent, % `sdg_16_40` | 38 | 35–49 | 54 | PL 24 – FI 89 |
| Life satisfaction, 0–10 `ilc_pw01` | 7.1 | from 6.1 | 7.2 | BG 6.3 – FI, RO 7.8 |

The Corruption Perceptions range is since 2012 and it covers countries outside Europe too: UK 70, US 64. Hungary and Bulgaria share the lowest score in the EU.

### 3.1 Births

- **Kind:** variable. **What:** children per woman; an aim of policy in some countries, a private matter in others.
- **Value:** see the table. Hungary's statistics office puts 2025 at 1.31 (reported, [KSH]); births fell from 94,003 in 2021 to 73,264 in 2025 [E-MAIN].
- **Moved by:** family cash, childcare, housing (4.6). It pays back only after 20 years.
- **Who cares:** middle income, pensioners (opinion).
- **Per country:** start, trend, whether voters care. **Same everywhere:** small, slow policy effects.
- **Needs:** fits. **Extends:** more content.
- **Leaning:** early. It gives `family_benefits` a second goal.

### 3.2 Share of older people

- **Kind:** variable, close to an outside driver.
- **What:** the slow pressure under pensions and health.
- **Value:** Hungary gained about 10 points in 20 years; Japan is at 51, Mexico at 13 [WB].
- **Moves:** `pensions` and `health` cost.
- **Per country:** start and yearly drift. **Same everywhere:** the cost link.
- **Needs / extends:** spending lines that follow a variable of their own.
- **Leaning:** later: a couple of points in one term, decisive over several.

### 3.3 Women's employment

- **Kind:** variable. **What:** the visible result of childcare and leave rules.
- **Value:** use women's labour-force participation, which exists worldwide [WB]. Hungary's series for mothers jumps from 40.1% to 73.0% in 2021, and the OECD notes that women on paid leave count as employed [E-MAIN] [OECD26].
- **Per country:** start, room to grow. **Same everywhere:** more workers, more `gdp`.
- **Needs:** fits. **Extends:** more content.
- **Leaning:** later for Hungary, where little room is left; early for a country like Türkiye or Mexico.

### 3.4 Labour shortage

- **Kind:** variable.
- **What:** unfilled jobs. It turns very low unemployment into a cost for firms and a push on wages.
- **Value:** see the table; quarterly data exist. Vacancy data outside Europe were not checked.
- **Moved by:** `unemployment`, emigration, 1.4, 1.6, 2.1, 2.5. **Moves:** `net_earnings`, `profits`, `gdp`.
- **Who cares:** business.
- **Per country:** start and range. **Same everywhere:** all links.
- **Needs:** fits. **Extends:** more content.
- **Leaning:** early. It gives several policies a common result.

### 3.5 Emigration or immigration

- **Kind:** variable. **What:** net movement of people, with skilled leavers as the painful part.
- **Value:** 41,294 Hungarians left in 2024, the most in the series [E-MAIN]. Net migration in 2025: US +1.2 million, UK +390,000, Poland −331,000, Mexico −108,000 [WB].
- **Moved by:** `net_earnings`, `growth_abroad`.
- **Per country:** direction and size. **Same everywhere:** people move towards higher pay.
- **Needs:** fits. **Extends:** more content.
- **Leaning:** later as a full variable (4.8).

### 3.6 Productivity

- **Kind:** variable. **What:** output per hour, the source of lasting wage growth.
- **Moved by:** skills, research, investment, public works.
- **Per country:** start and distance from the leaders; those behind can catch up faster (standard theory, not sourced here). **Same everywhere:** productivity to wages.
- **Needs / extends:** growth effects; public works lower productivity over time.
- **Leaning:** early once growth effects exist. Without them it is a second name for `gdp`.

### 3.7 Investment rate

- **Kind:** variable. **What:** what firms, households and the state build for the future.
- **Moved by:** `corporate_tax`, `business_support`, `interest_rate`, 1.2, integrity.
- **Evidence:** a fall from the middle to the lower quarter in corruption control goes with 1.6 points less investment (reported, [IMFGOV]).
- **Per country:** start. **Same everywhere:** the links.
- **Needs:** fits, but rows that now run from those levers to `gdp` must be rerouted. **Extends:** growth effects.
- **Leaning:** later, with productivity.

### 3.8 Foreign investment

- **Kind:** variable.
- **Value:** Hungary's yearly inflow has swung between −40% and +106% of GDP since 2005; the OECD's between 0.3 and 5.3 [WB].
- **Evidence:** foreign-owned firms in Hungary pay about 15–29% more (reported, [EARLE]).
- **Per country:** usable in most (Mexico 1.5–3.8, Poland 0.3–6.2), useless where holding companies dominate. **Same everywhere:** higher pay in foreign firms.
- **Extends:** more content.
- **Leaning:** never for Hungary; later for others.

### 3.9 Exchange rate and current account

- **Kind:** variables. **What:** the country's outside balance and the price of its money.
- **Value:** forints per dollar went from 172 to 353 between the low and 2025; Turkish lira from 1.3 to 39 [WB].
- **Evidence, international:** a weaker currency feeds into prices more in emerging than in advanced economies, and less where the central bank is trusted (reported, [PASSTHRU]).
- **Evidence, Hungary:** a 10% weaker forint adds 1–2 points to prices over two years (own, from [MNB121], reported).
- **Per country:** own currency or shared, pass-through. **Same everywhere:** direction.
- **Needs / extends:** money printing and inflation.
- **Leaning:** later for Hungary; essential for a Türkiye-like scenario; absent as a lever in the euro area.

### 3.10 Household debt

- **Kind:** variable.
- **Value:** see the table: Hungary low, the Netherlands and Sweden (82.4) high.
- **Moved by:** `housing_support`, `interest_rate`. **Moves:** `consumption` when rates rise.
- **Per country:** start; above all the strength of the interest-rate link. **Same everywhere:** the structure.
- **Needs:** fits. **Extends:** more content.
- **Leaning:** later for Hungary; early for a Nordic or Dutch scenario.

### 3.11 Waiting times for operations

- **Kind:** variable. **What:** a result of health spending that voters feel sooner than life expectancy.
- **Value:** median wait for a hip replacement in 2024, days: Sweden and Spain 67, Hungary 209, Poland 343, Slovenia 667 (reported, [HAAGWAIT]). Hungarians waiting over 60 days for the three longest-queue operations: 27,270 in January 2025, about 39,000 in September 2026 (reported, [WAIT]).
- **Moved by:** `doctors`, `health` (4.7).
- **Who cares:** pensioners first.
- **Per country:** start, and whether queues or bills ration care. **Same everywhere:** more capacity, shorter waits.
- **Needs:** fits. Use the median wait, which compares across countries. **Extends:** a slow systemic rating under health.
- **Leaning:** early. In a US-like scenario, what patients pay themselves would take its place.

### 3.12 Cold homes

- **Kind:** variable. **What:** people who cannot afford to heat their home.
- **Value:** see the table; 16.8% among Hungary's poor [E-WARM].
- **Moved by:** 1.1, 1.11, `poverty`. **Who cares:** low income, pensioners.
- **Per country:** start; replace with access to cooling or electricity elsewhere. **Same everywhere:** the links.
- **Needs:** fits. **Extends:** more content.
- **Leaning:** early, with 1.1.

### 3.13 Air quality and emissions

- **Kind:** variable. **Value:** see the table; fine dust exists for every country.
- **Moves:** `life_expectancy`, `good_health`, slowly.
- **Per country:** start. **Same everywhere:** the health link.
- **Needs:** fits. **Extends:** more content.
- **Leaning:** later, with 1.12. Prefer fine dust to greenhouse gas: voters breathe it.

### 3.14 Public integrity

- **Kind:** variable. **What:** how clean the state is thought to be. It decides how much of each unit of public investment turns into something useful.
- **Value:** see both tables. World Bank scores cover nearly every country, so prefer them.
- **Caution:** these are perceptions. In Hungary 83% of firms call corruption widespread, about 5% report being asked for a bribe [COM26].
- **Per country:** start. **Same everywhere:** the links in 4.9.
- **Needs:** fits as a variable. **Extends:** more flexible effect formulas, to weaken another effect.
- **Leaning:** early.

### 3.15 Regional gap

- **Kind:** variable. **Value:** in 2024 Budapest stood at 168% of the EU's GDP per head, the other regions at 47–66% [E-REGION]. Other countries were not gathered.
- **Per country:** almost everything. **Same everywhere:** investment helps where it lands.
- **Needs:** levers aimed at a region and voters who live somewhere. **Extends:** simulated individual voters.
- **Leaning:** later.

### 3.16 Hidden economy

- **Kind:** variable; the lever is enforcement.
- **Value:** about 15% of GDP in advanced and 35% in emerging economies (reported, [INFORMAL]). Hungary 25.4% in 2022 (reported, [HIDDEN]), though its VAT gap was only 2% that year [OECD26].
- **Evidence:** Hungary's online cash registers raised reported turnover by 0–9.5% by trade (reported, [MNB137]).
- **Moves:** `vat_collected`, `income_tax_collected`.
- **Per country:** size. **Same everywhere:** enforcement raises the collected share, less as the gap closes.
- **Needs / extends:** variables that move a tax's collected share.
- **Leaning:** later for Hungary; central in an emerging economy.

### 3.17 Trust and life satisfaction

- **Kind:** variables.
- **Value:** across the OECD 40% trust their national government and 43% do not (2025; reported, [TRUST]). No figure for Hungary was obtained.
- **Per country:** start. **Same everywhere:** hard to say; it overlaps with approval.
- **Extends:** full election analysis.
- **Leaning:** never as network variables; approval already does this job. A line on the election screen is enough.

## 4. Links

**Verdict.** Best supported in general: training beats public jobs, childcare works where few mothers work, energy subsidies help the better-off most in money, and corruption wastes public investment. The links that matter most over decades, skills and research into growth, rest on comparisons between countries.

### 4.1 Skills to growth

- **Kind:** interaction with new engine logic. **Link:** `pisa` → productivity → `net_earnings`, `gdp`.
- **Evidence, international:** about 47 points on the maths scale goes with 1 point more yearly growth in the long run (reported, [HANUSHEK]). The authors argue it is causal, but it rests on comparisons between countries, and new pupils take decades to fill the workforce.
- **Size (own):** 10 points would be about 0.2 points of yearly growth once the whole workforce has changed: almost nothing in 16 turns.
- **How it varies:** the PISA average is 472 in the OECD and 575 in Singapore (reported, [PISA22]). A poor country with low scores has more to gain, but fewer children in the test.
- **Per country:** start, age structure. **Same everywhere:** the weight.
- **Needs / extends:** growth effects.
- **Leaning:** the first growth effect to build, with an honest delay and an outlook shown at the end.

### 4.2 Research to productivity

- **Link:** 1.10 → 3.6; evidence, split by country and mechanic as in 1.10. **Leaning:** later.

### 4.3 Public investment to GDP

- **Link:** 1.2 → `gdp`: a part at once, the rest over about four years.
- **Evidence:** 0.4 then 1.5 in advanced economies [IMF14]; 0.5–0.9 in the first year for Hungary, from 2006 [MNB52]. In a study of 44 countries, government consumption lifts output in closed economies and under fixed exchange rates, and does little or harm in open, indebted ones or those with floating rates (reported, [ILZETZKI]).
- **Caution:** the game's loops multiply a push by 1.43, so the direct row must be smaller than the published figure.
- **Per country:** the weight. **Same everywhere:** the timing.
- **Needs:** fits, with `instant_share` and `phase_in`. **Extends:** a slow systemic rating.
- **Leaning:** early.

### 4.4 Public works to private wages

- **Link:** `public_works` → `net_earnings`.
- **Evidence, India:** casual wages rose 4.5% where the job guarantee started first, and private low-skill work fell 1.6% (reported, [INDIA]).
- **Evidence, Hungary:** private low-skilled wages were 9% lower in 2013–17 in districts with more public works, and private employment was higher [SZABO20]. Only 5% of participants were in open jobs afterwards [HLM12].
- **How it varies:** in sign. A guaranteed job at a decent wage strengthens workers; a place that is rationed and pays below the minimum wage does not (my reading, partly from the World Bank's comment on rationing, [INDIA]).
- **Caution:** 9% is for low-skilled workers in the most affected districts, not a national average.
- **Who cares:** low income, out-of-work, business.
- **Per country:** the weight and its sign. **Same everywhere:** only that a link exists.
- **Needs:** fits today. **Extends:** public works lower productivity over time.
- **Leaning:** early. One or two rows, no new variable.

### 4.5 Childcare to mothers' work

- **Link:** 1.4 → 3.3, 3.4. Evidence and split as in 1.4. **Leaning:** early, with a weight that shrinks as coverage grows.

### 4.6 Family money and housing to births

- **Link:** `family_benefits`, `housing_support`, 1.4 → 3.1. **General family:** pro-birth policy. **Scenario-specific versions:** Hungary's income-tax exemptions for mothers and its housing grants.
- **Evidence, international:** across 18 OECD countries, 1982–2007, leave, childcare and cash all go with more births, with childcare for under-threes and cash through childhood ahead of birth grants (reported, [LUCI]). Cash lifts births by about 5% on average, for a while [OECD26].
- **Evidence, Hungary:** doubling family benefits: about +0.25 children per woman [OECD26]. A 10% higher tax credit: 2.5% more births [OECD26]. Cash works more for less-educated parents, tax relief for the highly educated (reported, [SPEDER]). No clean estimate exists for housing grants; the rate fell from 1.63 to 1.41 while they ran.
- **How it varies:** the effect depends on the policy context (reported, [LUCI]).
- **Timing:** one to two years to start (my reading); a French reform took 5–10 years [OECD26].
- **Per country:** start, trend, mix of tools. **Same everywhere:** small positive weights, cash fading.
- **Needs:** fits. **Extends:** more content.
- **Leaning:** early, with small weights.

### 4.7 Health capacity to waiting times

- **Link:** `doctors` → 3.11.
- **Evidence, international:** in England 1% more supply cuts waits by roughly 0.1% (reported, [BRINDLEY]). Poland's large cuts are credited to extra money since 2019; waiting-time guarantees work only if enforced (reported, [HAAGWAIT]). Nothing for Hungary.
- **Caution:** run it through `doctors`, not the lever as well (the "never lever twice" rule).
- **Per country:** start, share of private care. **Same everywhere:** direction; new supply also draws new patients.
- **Needs:** fits. **Extends:** a slow systemic rating under health.
- **Leaning:** early, with the weight marked as a guess.

### 4.8 Pay, migration and shortage

- **Link:** `net_earnings`, `growth_abroad` → 3.5 → 3.4 → `net_earnings`; also 3.5 → `doctors`.
- **Evidence:** for eastern Europe the IMF finds that emigration raised wages but slowed productivity growth (reported, [IMF16]). In 2004–09 it added about 0.7% to Hungarian wages and 2.7% to Polish ones (reported, [HOLLAND]). For receiving countries see 2.5.
- **How it varies:** in direction, by whether people leave or arrive.
- **Per country:** direction, wage gap with neighbours. **Same everywhere:** the structure.
- **Needs:** fits; it is a loop, so check its strength. **Extends:** more content.
- **Leaning:** later, after labour shortage.

### 4.9 Integrity to public investment and tax

- **Link:** 3.14 → what 1.2 delivers; 3.14 → tax collected.
- **Evidence, international:**
  - One step better in corruption control (a standard deviation) cuts the efficiency gap of public investment from 34 to 20 points [IMF19].
  - The cleanest quarter of countries collects more revenue than the most corrupt: 4½% of GDP in advanced, 2¾ in emerging and 4 in low-income economies [IMF19].
  - In EU regions, local road building pays off only where government is good (reported, [LSE]).
- **Evidence, Hungary:** single-bidder contracts cost about 10% more across the EU [OECD26]; 32.9% of Hungary's large tenders had one bidder in 2022 (reported, [OECDPP]). A study rates 13–15% of contracts in 2019–25 as possibly dysfunctional, 3,993 bn Ft in all [REZM].
- **Caution:** comparisons between countries, not proof of cause.
- **Per country:** start only. **Same everywhere:** both links; this one travels best.
- **Needs:** an effect whose strength depends on a third variable; a plain row on `gdp` is a stopgap. **Extends:** more flexible effect formulas.
- **Leaning:** early for the simple version.

### 4.10 Procurement and audit rules

- **Kind:** policy, the lever behind 3.14.
- **What:** open tenders, an audit office, published contracts. Nearly free in money, costly in political capital, slow to show.
- **Evidence:** worth 0.1% of GDP a year by 2040 to Hungary's budget [OECD26]. How fast perceptions recover was not found.
- **Who cares:** business.
- **Per country:** start. **Same everywhere:** the lever and its slowness.
- **Needs:** fits. **Extends:** a cost for major policies.
- **Leaning:** early, with 3.14.

### 4.11 Ageing to pensions, health and care

- **Link:** 3.2 → cost of `pensions` and `health`.
- **Evidence:** ageing-related spending 2025–2070: Hungary +5.2 points of GDP, EU average +1.3 [COM26]; the OECD says +5.5 for Hungary [OECD26].
- **How it varies:** by age structure and by how the pension formula is indexed.
- **Per country:** drift, pension formula. **Same everywhere:** the link.
- **Needs / extends:** spending lines that follow a variable of their own.
- **Leaning:** later, before any multi-term game.

## 5. Who gains and who loses

Evidence exists only where a source is named; the rest is my reading. The pattern should hold in most countries, but the size of each group differs.

| Policy | Gains | Loses |
|---|---|---|
| Energy price support | all; high income most in money [COADY] | none directly |
| Public investment | business, private | none directly |
| Childcare places | private, public, middle | none directly |
| Jobless benefit | out-of-work, low | business, slightly |
| Training | out-of-work, business | none directly |
| Targeted aid | low, out-of-work | middle (envy) |
| Rental homes | low, private | owners |
| Later retirement | business | low, private, public |
| Food caps | pensioners, low | business |
| Foreign workers | business | others, by attitude |
| Dismissal rules | private | business, out-of-work |
| Clean tenders | business, all | favoured firms |

**Gap in the voter groups:** many of these split owners from tenants, parents from others, or people near retirement from the rest. None of the eight groups captures that. In other countries farmers, migrants or informal workers would be missing too.

## What differs by country

Six differences that change how the economy and society side plays.

1. **Demography.** Old: Japan (51 people aged 65+ per 100 of working age), Germany (38). Young: Mexico (13), Türkiye (15) [WB]. In an old country pensions and care squeeze every budget; in a young one schools and jobs do.
2. **Openness.** Trade is 141% of GDP in Hungary, 97 in Poland and 25 in the US [WB]. In an open economy more of a spending push leaks abroad and `growth_abroad` rules. High debt and a floating currency weaken it further (reported, [ILZETZKI]).
3. **Labour-market model.** Easy dismissal: the US (index 1.30). Strict: Portugal (2.85) (reported, [EPLINDEX]). Large active programmes: Denmark (1.5% of GDP) (reported, [OECDALMP]). Many self-employed: Mexico (31% of workers) and Türkiye (29), against 6 in the US [WB]; there, wages, minimum wage and income tax reach fewer people.
4. **Welfare-state type.** One common grouping is Nordic, continental, Anglo-Saxon and Mediterranean (reported, [SAPIR]); it leaves out central Europe and emerging economies. Social protection takes 19.0% of GDP in Sweden and 23.7 in France [E-COFOG], but 7.8 in the US and 9.6 in Türkiye [I-COFOG].
5. **Energy dependence.** Importers: Japan (87% of use), Germany (70). Net exporter: the US (−10) [WB]. A world price shock hurts the first and partly helps the second, so its row can change sign.
6. **People leaving or arriving.** Leaving: Mexico, Poland in 2025. Arriving: the US, the UK, Sweden [WB]. Money sent home is 3.5% of GDP in Mexico and 2.4 in Hungary [WB].

**What this asks of the data files (my suggestion):**

- Shared rows for structure and timing, with a scenario able to override any weight, sign included.
- Starting values and ranges always per scenario.
- Policies that a scenario can leave out, rename or give other steps.
- Voter groups and their sizes per scenario.
- Whether today's format can share rows between scenario folders was not checked.

**How well the candidates travel:**

- **Well, with new starting values:** public investment, training, unemployment benefit, integrity, waiting times, births, ageing, research, skills.
- **With new weights:** childcare, energy support, food caps, hidden economy, exchange rate, dismissal rules, housing.
- **Only with a new sign or design:** public works, migration, energy price shocks, foreign investment.
- **Country-specific in form:** outside money with conditions, early-retirement routes, culture and sport.

## Where sources conflict

- **Hidden economy in Hungary, 2022:** 25.4% of GDP [HIDDEN] against a VAT gap of 2% [OECD26]. They measure different things; do not derive one from the other.
- **Air pollution deaths in Hungary:** 6,767 from fine dust in 2023 [E-AIR] against about 9,300 [COM26], perhaps for more pollutants (not checked).
- **Elder care in Hungary:** 0.25% [OECD26] against 0.6% of GDP [COM26].
- **Public contracts in Hungary:** about a third of government spending [OECD26] against 10.3% [REZM], which probably counts only published procedures.
- **Higher education:** Hungary 1.3 points of GDP above the EU [OECD26] against 0.6 [E-COFOG].
- **Active job programmes, OECD average:** 0.41% of GDP or 0.98%, by definition used (reported, [OECDALMP]).
- **Retirement age:** small effects in cross-country studies, large ones in single countries [RETIRE].
- **Migration and wages:** an older review of 18 papers finds −0.6% per point of migrants, the newer one near zero [WAGEMETA].
- **More school, more pay:** 5–9% a year or nothing [SCHOOL].
- **Multipliers:** the closed-economy figure is about 1.0 or 1.6 depending on the version of the paper [ILZETZKI].
- **Defence and growth:** 1.4–1.6 in one EU study [BBVA]; the ECB notes effects in Europe are often much smaller than in the US (reported, [ECBDEF]).
- **Births per woman, Hungary 2024:** 1.41 [WB] against 1.39 [KSH].

## Not verified or not found

- **No estimate found for any country:** what environment, culture or insulation spending achieves; how fast integrity recovers; short-notice rules and investment.
- **No estimate found for Hungary:** health capacity to waiting times, foreign workers to wages, housing grants to births, rent rules, dismissal protection, benefit length.
- **Blocked or unavailable:** the OECD data service and several OECD, NBER and EUI pages refused automated access. Most OECD averages here are therefore "reported". The IMF, World Bank and Eurostat services worked.
- **Not gathered:** Mexico and Korea by spending function, owner and tenant shares, vacancy data outside Europe, regional gaps elsewhere, trust in government in Hungary, doctors leaving Hungary after 2021.
- **The 2027 budget in Hungary** is reported to double the family allowance and keep energy support unchanged [BUD27]. The allowance cost 301.7 bn Ft in 2025 [BUD25], so doubling adds about 300 bn (own). It would suit "changes already in law"; check it against the law first.
- **One paper asks not to be cited** without permission (family tax breaks and births), so its numbers are left out.

## Ten candidates to look at first (a leaning)

1. **Public investment** (1.2, 4.3): present everywhere, "cut now, pay later".
2. **Energy price support** (1.1), with cold homes (3.12).
3. **Training and hiring support** (1.6), as the rival to public works.
4. **Public works to private wages** (4.4): rows only, ready today, and the first test of weights per scenario.
5. **Labour shortage** (3.4): the common result of several policies.
6. **Births** (3.1, 4.6), with **childcare places** (1.4).
7. **Waiting times** (3.11, 4.7): a quick, visible result for health.
8. **Clean tenders and integrity** (3.14, 4.9, 4.10): the link that travels best.
9. **Food price caps** (2.3): the tempting short-term fix.
10. **Retirement age** (2.1): the first to need new mechanics, and worth them.

Unemployment benefit (1.5) and skills to growth (4.1) come next; the second should arrive with the growth-effects mechanic. Items 1–9 can start in today's formats, though some have a fuller version that needs more.

## Sources

All read or searched on 2026-12-23. Eurostat tables are at `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/<table>`.

| Tag | Source | How read |
|---|---|---|
| E-COFOG | Eurostat `gov_10a_exp`, share of GDP, general government | read |
| I-COFOG | IMF, same classification, many countries: https://api.imf.org/external/sdmx/2.1/data/GFS_COFOG/USA+GBR+JPN+TUR.....A?startPeriod=2022 | read |
| WB | World Bank: `https://api.worldbank.org/v2/country/<codes>/indicator/<code>?format=json`; codes in section 3, plus `MS.MIL.XPND.GD.ZS`, `SM.POP.TOTL.ZS`, `SM.POP.NETM`, `SL.EMP.SELF.ZS`, `BX.TRF.PWKR.DT.GD.ZS`, `BX.KLT.DINV.WD.GD.ZS`, `PA.NUS.FCRF` | read |
| E-ENPRICE | Eurostat `nrg_pc_204` | read |
| E-CARE | Eurostat `ilc_caindformal` (100 minus the share without) | read |
| E-MEANS | Eurostat `spr_exp_ftm` | read |
| E-TERT | Eurostat `edat_lfse_03` | read |
| E-RD | Eurostat `rd_e_gerdtot` | read |
| E-RECYCLE | Eurostat `sdg_11_60` | read |
| E-AIR | Eurostat `sdg_11_52` | read |
| E-LEAVERS | Eurostat `edat_lfse_14` | read |
| E-HOURS | Eurostat, usual weekly hours (table code not kept) | read |
| E-WARM | Eurostat `sdg_07_60` | read |
| E-REGION | Eurostat `nama_10r_2gdp` | read |
| E-MAIN | Eurostat `demo_gind`, `migr_emi1ctz`, `lfst_hheredch` | read |
| BUD25 | Hungary's 2025 final accounts: https://www.parlament.hu/irom43/01019/01019.pdf | read in part |
| OECD26 | OECD Economic Survey of Hungary 2026: https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/07/oecd-economic-surveys-hungary-2026_ce78a709/1d93d51d-en.pdf | read in part |
| COM26 | Commission country report 2026: https://data.consilium.europa.eu/doc/document/ST-10133-2026-ADD-1/en/pdf | read in part |
| IMF14 | https://www.imf.org/external/pubs/ft/survey/so/2014/res093014a.htm | read |
| IMF19 | IMF Fiscal Monitor, April 2019: https://www.imf.org/-/media/files/publications/fiscal-monitor/2019/april/english/ch2.pdf.md | read through a summariser |
| IMFGOV | https://www.imf.org/-/media/files/publications/pp/2018/pp030918govpaper.pdf.md | reported |
| IMFRD | https://www.imf.org/en/Blogs/Articles/2021/10/06/blog-ch3-weo-why-basic-science-matters-for-economic-growth ; https://www.imf.org/-/media/files/publications/fiscal-monitor/2024/april/english/ch2.pdf.md | reported |
| BOM | Bom and Ligthart 2014: https://econpapers.repec.org/RePEc:bla:jecsur:v:28:y:2014:i:5:p:889-916 | reported |
| ILZETZKI | https://www.nber.org/papers/w16479.pdf | reported |
| CARD | Card, Kluve and Weber: https://nber.org/papers/w21431 ; earlier round: https://www.nber.org/papers/W16173 | reported |
| COHEN | Cohen and Ganong: https://www.nber.org/papers/w32832 | reported |
| IZACARE | https://wol.iza.org/articles/do-childcare-policies-increase-maternal-employment/long | read through a summariser |
| COADY | https://www.imf.org/external/pubs/cat/longres.aspx?sk=43422 ; https://www.imf.org/external/pubs/cat/longres.aspx?sk=24184.0 ; https://www.imf.org/en/Topics/climate-change/energy-subsidies | reported |
| CHARAP | https://www.imf.org/en/publications/wp/issues/2016/12/31/energy-subsidies-and-energy-consumption-a-cross-country-analysis-40544 | reported |
| ECB23 | https://www.ecb.europa.eu/press/economic-bulletin/focus/2023/html/ecb.ebbox202302_09~37755e445d.en.html | reported |
| ECBDEF | https://www.ecb.europa.eu/press/economic-bulletin/focus/2025/html/ecb.ebbox202505_07~d1ab88c6b1.en.html | reported |
| BBVA | https://www.suerf.org/publications/suerf-policy-notes-and-briefs/buy-guns-or-buy-roses-eu-defence-spending-fiscal-multipliers/ | read through a summariser |
| OECDALMP | https://www.oecd.org/en/blogs/2025/11/active-labour-market-policies-in-oecd-countries-why-renewed-investment-matters.html | reported |
| SOCX | https://www.oecd.org/en/data/datasets/social-expenditure-database-socx.html | reported |
| HAAG25 | https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/long-term-care-spending-and-unit-costs_59f07562.html | reported |
| HAAGWAIT | https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/waiting-times_3a1021fa.html | reported |
| LTC50 | https://www.oecd-ilibrary.org/en/publications/future-long-term-care-expenditure-trajectories-across-oecd-countries_800aba3e-en.html | reported |
| OECDHOUSE | https://www.oecd.org/en/publications/tackling-the-affordability-gap-through-increased-supply-of-affordable-and-social-housing_60b5a398-en/full-report.html | reported |
| PAG25 | https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/current-retirement-ages_0f63b747 | reported |
| RETIRE | https://www.oecd.org/en/publications/is-it-worth-raising-the-normal-retirement-age_5f2a3b40-en.html ; https://www.oecd.org/en/publications/revisiting-the-effect-of-statutory-pension-ages-on-the-participation-rate_3f430e2b-en.html | reported |
| WBPRICE | https://openknowledge.worldbank.org/entities/publication/48221ad1-9caf-58f2-a02f-14e6c42f2f20 | reported |
| SCHOOL | https://docs.iza.org/dp18859.pdf ; https://www.cpb.nl/sites/default/files/publicaties/download/dp293-zero-returns-compulsory-schooling.pdf | reported |
| WAGEMETA | 88 studies: https://ideas.repec.org/p/zbw/kcgwps/281775.html ; 18 papers: https://www.iser.essex.ac.uk/research/publications/publication-519381 | reported |
| EPLINDEX | https://fgeerolf.com/data/oecd/EPL_R.html (a copy of the OECD index) | reported |
| EPL | https://repec.iza.org/dp3555.pdf ; https://www.imf.org/-/media/files/publications/wp/2017/wp17277.pdf.md ; https://www.imf.org/-/media/files/publications/wp/2018/wp18186.pdf.md | reported |
| KHOLO | https://ideas.repec.org/a/eee/jhouse/v63y2024ics1051137724000020.html | reported |
| PASSTHRU | https://documents1.worldbank.org/curated/ar/880231552490402888/pdf/WPS8780.pdf ; https://www.imf.org/en/Publications/WP/Issues/2016/12/31/Monetary-Policy-Credibility-and-Exchange-Rate-Pass-Through-44458 | reported |
| INFORMAL | https://imf.org/-/media/Files/Conferences/2019/7th-statistics-forum/session-ii-yu.ashx | reported |
| TRUST | https://www.oecd.org/en/publications/2026/06/results-of-the-2025-oecd-survey-on-drivers-of-trust-in-public-institutions_96323a65/full-report/drivers-of-trust-over-time-lessons-from-the-third-wave-of-the-oecd-trust-survey_440749ab.html | reported |
| PISA22 | https://www.oecd.org/en/publications/pisa-2022-results-volume-i_53f23881-en/full-report | reported |
| HANUSHEK | https://hanushek.stanford.edu/sites/default/files/publications/Hanushek+Woessmann%202020%20Edu%2028(3).pdf | reported |
| LUCI | https://link.springer.com/doi/10.1007/s10680-013-9295-4 | reported |
| INDIA | Reviews: https://blogs.worldbank.org/en/impactevaluations/what-can-or-should-we-expect-public-works ; https://archive.fordham.edu/ECONOMICS_RESEARCH/PAPERS/dp2023_07_baggaetal.pdf | reported |
| SAPIR | https://ideas.repec.org/a/bla/jcmkts/v44y2006i2p369-390.html | reported |
| LSE | https://blogs.lse.ac.uk/europpblog/2017/03/06/improving-transport-infrastructure-not-silver-bullet | reported |
| BRINDLEY | Brindley et al. 2023: https://eprints.whiterose.ac.uk/201069/ | reported |
| HOLLAND, IMF16 | Holland et al. 2011 and IMF note 16/07, both second-hand; overview: https://wol.iza.org/articles/post-enlargement-emigration-and-new-eu-members-labor-markets/long | reported |
| SZEP | Szép and Weiner: https://real.mtak.hu/108270/1/WP_259_Szep-Weiner.pdf | read in part |
| MNB52 | https://www.mnb.hu/letoltes/op-52.pdf | read |
| MNB121 | https://www.mnb.hu/letoltes/mnb-op-121-final.pdf | reported |
| MNB137 | https://www.mnb.hu/letoltes/mnb-op-137-final.pdf | reported |
| MNB25 | https://www.portfolio.hu/en/economy/20250626/hungarian-central-bank-analyses-the-impact-of-margin-caps-770827 | press on the central bank, read through a summariser |
| MNBIR26 | https://www.mnb.hu/letoltes/eng-ir-20.pdf | reported |
| IMF23 | https://www.imf.org/-/media/files/publications/cr/2023/english/1hunea2023002.pdf ; https://www.mnb.hu/letoltes/mnb100-factors-underlying-domestic-food-inflation.pdf | reported |
| KRTK22 | https://kti.krtk.hu/wp-content/uploads/2022/10/CERSIEWP202220.pdf | read |
| HLM12 | Csoba and Nagy, pp. 96–122: https://kti.krtk.hu/file/download/HLM2012/TheHungarianLabourMarket_2012_onefile.pdf | read |
| SZABO20 | https://www.mnb.hu/letoltes/mnb-wp-2020-7-final.pdf | read |
| CSERES | https://ideas.repec.org/p/has/bworkp/1403.html | reported |
| IZA17844 | https://www.iza.org/publications/dp/17844/ | abstract read |
| SPEDER | https://www.niussp.org/family-and-households/how-cash-support-and-tax-relief-may-matter-for-third-births-in-hungary-importance-du-soutien-en-especes-et-des-allegements-fiscaux-pour-les-troisiemes-naissances-en-hongrie/ | reported |
| REZM | https://real.mtak.hu/251365/7/25_EN_Rezmovits_et_al_Composite_Indicator_3353-3381.pdf | read in part |
| OECDPP | https://www.oecd.org/en/publications/improving-competitive-practices-in-hungary-s-public-procurement_5d1c1ec1-en/full-report/component-6.html | reported |
| GKI | https://research.gki.hu/en/2025/05/08/without-eu-funds-hungarys-economy-would-struggle-to-stay-afloat/ ; https://research.gki.hu/en/2026/10/13/eu-funds-a-solution-for-everything/ | reported |
| EUFUNDS | https://www.euronews.com/2026/10/13/eu-ends-anti-corruption-funding-curbs-on-hungary-freeing-42bn | reported |
| EARLE | https://docs.iza.org/dp13040.pdf | reported |
| HOMESTART | https://www.portfolio.hu/en/economy/20250918/hungarys-home-start-could-boost-house-prices-15-20-in-worst-case-scenario-central-bank-787112 | reported |
| GUEST | https://www.portfolio.hu/en/economy/20251203/this-is-how-many-guest-workers-will-be-allowed-in-hungary-in-2026-803740 | reported |
| WAIT | https://www.economx.hu/gazdasag/2026/06/09/varolista-neak-egeszsegugy-csipo-es-terdprotezis-szemmutet-emelkedtek-a-betegszam/ ; https://telex.hu/belfold/2026/09/13/varolista-csokkentes-egeszsegugy-szakemberhiany-szakpolitika-miniszterium | reported |
| HIDDEN | https://data.consilium.europa.eu/doc/document/ST-16481-2026-ADD-13/en/pdf | reported |
| KSH | https://www.portfolio.hu/en/economy/20260130/dramatic-demographic-data-see-daylight-in-hungary-814510 | reported |
| BUD27 | https://bbj.hu/politics/domestic/government/hungarys-2027-budget-combines-tax-relief-spending-rises-and-cost-cuts/ | reported |
