# Budget

**Status:** directions decided in stage 0. The budget variables, what the debt crisis does and every number are open.
**Related:** [design index](README.md), [effects.md](effects.md), [scenario.md](scenario.md) (the starting figures), [decision log](../decisions.md), [roadmap](../roadmap.md) (the deeper public-finance layer in the backlog).

Public finance is meant to become the game's distinguishing depth. In phase 1 the budget is already central: a constraint the player feels every turn.

## Decided

**A constraint felt every turn**
- Every policy has a cost or a revenue. It moves the moment the policy is adjusted.
- The balance, the debt and the interest bill are on the main screen.
- Interest eats the room for everything else.
- Costs and revenues are written per year in the data ([turn.md](turn.md)).

**What high debt does**
- The interest rate climbs gently as debt grows.
- Past a visible threshold a debt-crisis situation starts. It stops at a lower threshold, so it does not flicker on and off.
- The debt crisis is one of phase 1's three situations.
- A debt crisis costs votes but never ends the game early ([voters.md](voters.md)).

**The starting position**
- The player inherits a deficit and sizeable debt, so the first turn already poses a budget problem.
- The figures are Hungary's real ones ([scenario.md](scenario.md)).

**Accounting**
- Money variables are plain sums.
- Tax revenue is rate times tax base: a tax policy names the variable its income scales with.
- Whatever the policies do not cover is lumped into "other revenue" and "other spending".

**Tuning.** The strengths (how fast interest climbs, where the thresholds sit) are tuned with the balance harness, not set by realism alone. See the last point under Evidence.

## Open

| Question | Decided in |
|---|---|
| The budget variables. Claude's estimate: about five of the 15–20 variable slots (revenue, spending, balance, debt, interest), plus the size of the economy as a tax base | Variables round |
| What the debt crisis does while it is on | Situations, in the content rounds |
| The interest rule and its numbers; the two thresholds | Variables round, then the balance harness |
| Whether anything besides interest and the crisis limits borrowing | Variables round |

Parked in the backlog: a yearly budget round, tax brackets, a credit-rating ladder, money printing and inflation, a legislature that must pass the budget, fiscal goals picked at the start.

## Evidence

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
