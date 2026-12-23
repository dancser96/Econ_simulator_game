# Budget

**Status:** directions decided, including the six budget variables, constant prices, how money is shown, the spending trend with its value, and a collected share for each tax that is a variable and falls ever faster as the rate rises. What the debt crisis does, the interest rule and the other numbers are open.
**Related:** [design index](README.md), [effects.md](effects.md), [scenario.md](scenario.md) (the starting figures and the policy list), [decision log](../decisions.md), [roadmap](../roadmap.md) (the deeper public-finance layer in the backlog).

Public finance is meant to become the game's distinguishing depth. In phase 1 the budget is already central: a constraint the player feels every turn.

## Decided

**A constraint felt every turn**
- Nearly every policy has a cost or a revenue. It moves the moment the policy is adjusted.
- A policy may have neither. The minimum wage is the one phase 1 case ([scenario.md](scenario.md)).
- The balance, the debt and the interest bill are on the main screen.
- Interest eats the room for everything else.
- Costs and revenues are written per year in the data ([turn.md](turn.md)).

**What high debt does**
- The interest rate climbs gently as debt grows.
- Past a visible threshold a debt-crisis situation starts. It stops at a lower threshold, so it does not flicker on and off.
- The debt crisis is one of phase 1's three situations, listed in [scenario.md](scenario.md).
- A debt crisis costs votes but never ends the game early ([voters.md](voters.md)).

**The starting position**
- The player inherits a deficit and sizeable debt, so the first turn already poses a budget problem.
- The figures are Hungary's real ones ([scenario.md](scenario.md)).

**The budget variables**
- Six, on top of the 19 other variables ([scenario.md](scenario.md)) and the driver growth abroad ([effects.md](effects.md)): revenue, spending without interest, the interest bill, the balance, the debt, and GDP.
- The first five are accounting, computed as plain sums, and are never cut off at a range: a debt that stopped at a ceiling would be false accounting. Where one of them feeds an effect, it carries a scale used only for that, set out in the engine plan. GDP is an ordinary network variable and the default tax base; its range is in [scenario.md](scenario.md).

**Money**
- All money is in constant base-year prices, and growth is real growth. There is no inflation mechanic in phase 1, so rising prices do not erode the debt. Money printing and inflation are in the backlog.
- The main figure is forint per year, with the share of GDP next to the balance and the debt.
- Data files store forint amounts.

*Why constant prices already cover inflation*
- A cost that rises exactly with inflation is flat in 2025 prices. "Linked to inflation" and "stays put" are the same thing here.
- The spending trend below is the growth on top of inflation. Public pay follows pay elsewhere, and services cost more as a country gets richer.
- Pensions are the one clear case of pure inflation-linking: Hungarian law raises a granted pension with prices, so it is flat in constant prices. Total pension spending still tends to grow a little, because new pensioners retire on higher pensions than those who die. (own; not looked up)
- Tying spending to the inflation variable itself would mean counting everything in current prices: revenue, GDP and the debt would have to grow with inflation too, and inflation would erode the debt. That is the inflation mechanic in the backlog, and a large change.

**Accounting**
- Money variables are plain sums.
- Tax revenue is the headline rate times the collected share times the tax base. A tax policy names the variable its income scales with.
- The player sets the headline rate. Each tax also has a collected share, which is a variable of its own ([scenario.md](scenario.md)). Its starting value is set so that the 2025 revenue comes out exactly. For VAT it is about 0.7: VAT brought in about 19% of household consumption against a 27% rate. The gap is reduced rates, exemptions and uncollected tax.
- The collected share falls as the headline rate rises, because more people evade a higher tax. A rate rise therefore brings in less than the rate alone suggests.
- An ordinary effect row from the rate to the share does this, with a weight, a curve, a lag and a phase-in like any other row ([effects.md](effects.md)). There is no new mechanic. Later variables, such as enforcement and the hidden economy, only add rows (backlog).
- For every tax, each further point of the rate loses more than the one before: the row uses a curve that steepens.
- The strength starts from what the evidence says (see Evidence). The weights are written in the effects round. The tax's page shows the share, so the loss is visible even where it is small.
- Whatever the policies do not cover is lumped into "other revenue" and "other spending".

**Spending keeps pace with a set trend**
- When the player changes nothing, spending still grows by 1.5% a year on top of inflation. The rate is one number in the scenario data and a starting value for the balance runs. It is added a little every turn, not in one jump each January.
- It applies to every spending line except interest: all eight spending levers, pensions included, and "other spending".
- The level the player sets is in 2025 terms. The cost carries the trend, and the effects read the level. A level left alone therefore costs a little more each year and has the same effect.
- Why: without the trend, growth is a windfall. If revenue follows GDP and spending stays put, each point of growth improves the balance by about 0.4% of GDP. On the steady path that is about 2.4% of GDP by the fourth year, roughly half of the starting deficit, before interest on new debt, with no decision from the player. The downturn year costs about 940 billion forint. (own: Claude's arithmetic, unverified; it assumes that Hungary's GDP moves one-for-one with growth abroad and that all revenue moves with GDP. The effects round sets the real strengths.)
- This is the rule for now. Spending lines that each follow a variable of their own are in the backlog.

**Tuning.** The strengths (how fast interest climbs, where the thresholds sit) are tuned with the balance harness, not set by realism alone. See the last point under Evidence.

## Open

| Question | Decided in |
|---|---|
| What the debt crisis does while it is on | Round 8 |
| The interest rule and its numbers; the two thresholds | Variables round, then the balance harness |
| Whether anything besides interest and the crisis limits borrowing | Variables round |

Parked in the backlog: a yearly budget round, tax brackets, a credit-rating ladder, money printing and inflation, a legislature that must pass the budget, fiscal goals picked at the start, spending lines that each follow a variable of their own, variables that move a tax's collected share.

## Evidence

**Tax rates and evasion** (looked up 2026-12-23)

What a one-point rise loses of its expected gain. This is Claude's own arithmetic on the evidence below, checked by nobody:

| Tax | Lost, at today's rate |
|---|---|
| VAT | about a fifth |
| Corporate tax (9%) | about a tenth |
| Personal income tax | a few percent |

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
- Reported profits and the rate: Heckemeyer and Overesch (0.8), https://www.zew.de/fileadmin/FTP/dp/dp13045.pdf; Beer, de Mooij and Liu (1.5 for the latest year), https://oxfordtax.sbs.ox.ac.uk/files/wp18-15pdf (read)
