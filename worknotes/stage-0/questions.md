# Stage 0: design questions

**Status:** all three rounds (questions 11–26) were answered on 2026-12-18. No question is open. Stage 0 closes on the designer's word.
**Related:** `../../docs/roadmap.md` (phases, stages, backlog, question numbering), `../../CLAUDE.md` (scope line, tech rules).

Temporary file. It keeps the answered questions word for word until the decision log and `docs/design/` exist (stage 1). Then each decision moves to its owner doc. The folder is deleted when the designer closes stage 0.

The steps called phases when round 1 was asked are now called stages. The text below uses the new names.

## Round 3: answer

Asked and answered on 2026-12-18. The answer is word for word.

**26. Should each variable get a named response shape in phase 1?**
[Answer 16: each effect has a weight and a named curve. Answer 23: effects should be able to take different shapes, concave or convex.]

Your two examples are two different shapes, and the game needs a place for each:

- **The shape of one effect:** how hard the source pushes at each of its levels. Your social-security example: each further step of the measure reduces homelessness by less. This is the `curve` column, already in phase 1.
- **The shape of the combination:** how the sum of all pushes becomes the variable's value. Your war example: several aggressive policies together raise the probability far more than their separate effects added. This would be one named `response` per variable.

In regression terms: the curve is a transformation of one feature, the sum of pushes is the linear predictor, and the response is the inverse link function.

The responses to start with:

- `linear`: the sum is the value, cut off at the ends of the range.
- `logistic`: the sum is on the log-odds scale. Pushes weaken near both ends. At low values they multiply, which gives the convex build-up of the war example.
- `exponential`: effects multiply over the whole range. Added when a variable needs it.

Money variables are always plain sums, because a budget is accounting.

Options:

- **a. In phase 1.** Every index variable names its response, `linear` or `logistic`. Each weight is authored once, on its final scale. One more choice per variable in the variables round.
- **b. Later.** Phase 1 has `linear` only. Every weight on a variable that later changes its response is authored again.

Default: **a**. This differs from your answer 17 ("for now, they add up"); Claude takes answer 23 as replacing it. Answer b if phase 1 should stay with plain addition.

Claude's reading of "I did mean log odds literally": as written, so log-odds is one of the shapes you want, the `logistic` response. If you meant "didn't", the only change is that `logistic` is available and not required.

Not covered either way: an effect whose strength depends on a third variable. Tax revenue (rate × tax base) is the one such case in phase 1, handled on the policy. The general case stays in the backlog under more flexible formulas. A war probability itself needs events, which are out of phase 1.

Answer: "Option b, for now it can be only linear, but in Phase 2 I want logistic and exponential too"
Outcome: **b**. Phase 1 has the `linear` response only: effects add up and the value is cut off at the ends of its range. The `logistic` and `exponential` responses are assigned to phase 2 in the backlog. Weights on a variable that changes its response in phase 2 are authored again then.

## Round 2: answers

Asked and answered on 2026-12-18. Answers are word for word.

**22. In which unit are lag and phase-in written, and costs and revenues?**
[Answer 14: four turns a year now, six later. Answer 15: lag and phase-in as two columns.]

- **a. Calendar units.** Lag and phase-in in months; costs and revenues per year. The sim converts using the turns-per-year setting. A turn is three months now and two months later, so a value that is a multiple of six months fits both. A value that is not a whole number of turns gets a warning on load. Use when the turn length is expected to change.
- **b. Turns.** Lag and phase-in in turns; costs and revenues per turn. Easiest to read today. Every value has to be rewritten when the turn length changes.

Default: **a**.
Answer: "Default"
Outcome: **a**. Lag and phase-in are in months; costs and revenues are per year. The sim converts with the turns-per-year setting.

**23. Should effects add up on the log-odds scale from the start?**
[Answer 17: effects add up for now; later they should add up the way log-odds do.]

- **a. As you answered.** Plain addition in phase 1, with values cut off at the ends of their range. Log-odds in a later phase.
- **b. Log-odds from the start,** for the 0–100 index variables. Money stays plain sums, because a budget is accounting.

Why Claude raises it: switching later changes the unit of every effect weight, so all phase 1 weights would be written and balanced twice. The code is a few lines either way. On the log-odds scale each further push moves a variable less near the ends of its range, which works against the genre's "solved problem" and against stacking policies on one variable. The cost: weights are less intuitive to author, and a "what moved this number" list has to be converted for display, as when explaining a logistic model's prediction.

Claude read "linear odds" as adding on the odds scale. Log-odds is the symmetric choice around the middle of the range. Say so if you meant something else.

Default: **a**, because it is your answer. Claude's recommendation: **b**.
Answer: "Let me rephrase what I meant; You asked before (Q17) whether effects "add up", to which I said that yes (although honestly sometimes they can multiply), but I would like that to not necessarily mean just linear addition, rather being a bit more flexible with the ability to create different shaped "effects" (two examples would be social security measures reduce homelessness in a logarithmic/concave-like way and aggressive international policies combining to war probabilities exponentially/convex), I did mean log odds literally"
Outcome: the designer wants shaped effects: concave, convex, and sometimes multiplying. The per-effect shape is the `curve` column (answer 16). The shape of the combination needs a response per variable; whether that starts in phase 1 is question 26. Neither a nor b was chosen.

**24. How real is Hungary?**
[Answer 21: try to start with Hungary.]

- **a. Real starting figures, simplified structure.** The starting values (size of the economy, revenue and spending by broad line, deficit, debt, interest bill) come from official statistics for one base year, rounded. Each carries its source and year in the data file. The policies are about ten broad real levers. Whatever they do not cover is lumped into "other revenue" and "other spending". Effect weights are designed, not estimated.
- **b. Hungary-like.** Plausible proportions, no sourcing. Quicker; cannot be checked against anything.
- **c. As real as possible.** Real rates, real budget lines, estimated effects. Does not fit the phase 1 limits.

Default: **a**. The base year is chosen in the variables round.
Claude's caution: every real number costs sourcing time and invites "that is wrong" arguments. Ten policies cannot represent a real budget; the lumped lines will be large.
Answer: "Default"
Outcome: **a**. Real starting figures from official statistics for one base year, rounded, each with its source and year. Simplified structure; designed effect weights.

**25. Does the game show real politics?**
[Answer 21: Hungary. The repo is public.]

- **a. No real parties or politicians.** The player is "the government" and the opposition is unnamed. The voter blocs are social groups (by income, age, work), not party bases.
- **b. Real parties and current politics.** Recognisable. Dates quickly, pulls the game toward partisan argument, and puts real people's names in a public repo.

Default: **a**.
Answer: "Default"
Outcome: **a**. No real parties or politicians. Voter blocs are social groups.

## Round 1: answers

Asked and answered on 2026-12-18. Answers are word for word.

### Budget

**11. What should "the budget matters" cover in the first version?**
[Your note: budget decisions should be highlighted early. The scope line parks the deeper public-finance layer.]

- **a. A constraint felt every turn.** Every policy has a cost or a revenue that moves the moment it is adjusted. The balance, the debt and the interest bill are on the main screen. Interest eats the room for everything else. Use when the first version should already be a budget game, inside the 10-policy limit.
- **b. A yearly budget round on top of (a).** Every fourth turn the player sets the year's budget and lives with it. Use when the act of budgeting is itself the fantasy. It is a second game loop and belongs to the deeper layer.
- **c. A scoreboard.** The budget is tracked and voters react to it, but nothing limits the player. Use when the first version should stay a policy game. This is the reference game's approach, where the research says debt does not bite.

Default: **a**, with b parked in the backlog.
Answer: "Default"
Outcome: **a**. The budget is a constraint felt every turn in phase 1. The yearly budget round is in the backlog.

**12. What should high debt do?**

- **a. Rising interest only.** The interest rate climbs as debt grows. Realistic. Risk: too weak to notice within one term, or a death spiral if set strong.
- **b. A visible limit only.** Lenders stop at a debt ceiling, and reaching it starts a debt crisis. Clear. Risk: nothing is felt until the cliff.
- **c. Both, mild.** Interest climbs gently, and a debt-crisis situation starts at a visible threshold and stops at a lower one. Use when you want pressure before the cliff and a clear cliff. It needs no new machinery: one effect and one situation. The debt crisis would be one of the three situations.

Default: **c**. Strengths are tuned later with the balance harness.
Answer: "Default"
Outcome: **c**. The debt crisis is one of the three situations.

**13. Where does the player start?**

- **a. An inherited deficit and sizeable debt.** The first turn already poses a budget problem.
- **b. A balanced budget.** A calm start; the player creates their own problems.
- **c. A surplus.** The research suggests players anchor on it and hand it out.

Default: **a**. The numbers are set when the scenario is authored.
Answer: "Default"
Outcome: **a**. With Hungary as the setting (answer 21), the starting figures follow from question 24.

### Time

**14. How long is a turn, and how long is the term?**

- **a. A quarter per turn, a four-year term: 16 turns.** A budget year is four turns. The genre standard.
- **b. A year per turn: 4–5 turns.** Too few decisions to learn from.
- **c. A month per turn: 48 turns.** Many turns with nothing worth changing.

Default: **a**.
Answer: "Let's start with 4 turns per year, but with the goal to extend to 6 as soon as the game deepens and we'll introduce multi-turn decisions"
Outcome: four turns a year in phase 1. The four-year term was not contested, so the term is 16 turns. Six turns a year and multi-turn decisions are in the backlog. Claude's engineering consequence: turns per year is a data setting and nothing in `sim/` assumes four; question 22 settles the units so the data survives the change.

**15. What does the delay number on an effect mean?**
[Tech rule: effects are rows of source, target, formula or weight, delay, notes.]

- **a. Phase-in.** The effect builds up gradually and is fully there after N turns. The player gets early, partial feedback.
- **b. Lag.** Nothing happens for N turns, then the full effect arrives at once. Hard to connect to its cause.
- **c. Both, as two columns.** Most expressive; one more number to author and balance per effect.

Default: **a**. With 16 turns, a long phase-in never finishes before the election; the longest allowed value is set in the effects round.
Answer: "Both as two columns"
Outcome: **c**. The `delay` column becomes `lag` and `phase_in`. An empty lag means none.

### How effects work

**16. What may the formula column contain?**
[Tech rule: the effects file has a "formula or weight" column.]

- **a. A weight and a named curve from a short list** (straight line, diminishing returns, accelerating, threshold). No formula language. Every row can be checked on load, and pandas reads it as plain columns. Use unless a real effect cannot be expressed.
- **b. A small formula language of our own**, about as narrow as the reference game's. More freedom. Needs a parser we write and test, and typos are harder to report clearly.
- **c. A third-party formula library.** Most freedom. A new dependency with a poor security record.

Default: **a**. This changes the file format: the column becomes `weight` and `curve`. Tax revenue (rate × tax base) is handled on the policy, which names the variable its income scales with.
Answer: "Option A for now, but with additional flexibility later"
Outcome: **a** in phase 1. The curves are a named list that grows one function at a time. More flexible formulas are in the backlog.

**17. How do several effects on the same variable combine?**

- **a. They add up.** A variable is its base level plus the sum of the incoming effects, kept within its range. Every change can be explained as a list of contributions.
- **b. They multiply.** Effects scale each other. Fits a few cases, is hard to explain and can blow up.

Default: **a**. It also makes a "what moved this number" list nearly free; Claude will propose that list for the UI in stage 3.
Answer: "For now, they add up, but especially with later nonlinear effects, should add up in a way that log-odds add up (or linear odds)"
Outcome: plain addition in phase 1; adding up on the log-odds scale is in the backlog. Question 23 asks whether to bring it forward.

### Voters and the ending

**18. How are voters modelled in the first version?**

- **a. Five separate blocs**, each with a population share and an approval level. Approval translates smoothly into the share of the bloc that votes for the player, with no hard 50% switch. Simple to read and to balance.
- **b. Simulated individual voters, each in several groups.** A voter can be both a pensioner and poor. Richer, and probably what the redistribution layer needs later. More code, and it is harder to explain why an election was lost.

Default: **a** now, with b parked in the backlog as part of the deeper layer.
Answer: "Default"
Outcome: **a**. Simulated voters are in the backlog.

**19. How does the game end?**

- **a. Only the election ends it.** The player wins with more than half the vote. A debt crisis or unrest costs votes but never ends the game early.
- **b. Early endings too.** Default, or a collapse of support, ends the game before the election.
- **c. A score** in place of win or lose.

Default: **a**.
Answer: "For now, option a"
Outcome: **a** in phase 1. Other endings are in the backlog.

### Limits per turn

**20. What limits how much the player can change per turn?**
[Scope line: the UI shows budget and political capital.]

- **a. Political capital, kept simple.** A fixed amount arrives each turn, it can be saved up to a cap, and each change costs capital by its size. Costs are in the data.
- **b. Capital that grows with approval.** Popular governments can do more. The research shows this snowballs.
- **c. No capital: a fixed number of changes per turn.** Simplest. Removes saving up for a big reform.

Default: **a**.
Answer: "Option A for now"
Outcome: **a** in phase 1. A richer version is in the backlog, not scoped yet.

### Setting

**21. Which country, and what do the numbers look like?**

- **a. A fictional country.** Money in a named currency with realistic proportions (shares of GDP). Other variables as 0–100 indexes. Nothing to source, nothing to get "wrong", nothing copied.
- **b. A real country with real figures.** Recognisable. Needs sourcing and invites accuracy arguments.
- **c. Abstract points for everything, money included.** Simplest. Suzerain's budget points show players cannot judge what a point is worth.

Default: **a**.
Answer: "Try to start with Hungary"
Outcome: **b**, with Hungary. Questions 24 and 25 settle how real. The country is one scenario's data; nothing about Hungary goes into code.

## The designer's notes

Word for word, with what was done.

- "I'd like budgetary decisions' importance to be highlighted early." Confirmed by answer 11: the budget is central from phase 1 on.
- "I have copied the actual (purchased) game in the reference folder now" Recorded in `CLAUDE.md` (Reference material). The folder is still git-ignored with nothing tracked, and the same data files are present (checked 2026-12-18). The structure study below was made on the earlier copy and was not re-run.
- "Change what's currently a "Phase" to "Stage" and let's call phases the "longest" refresh windows, with the current one being Phase 1; this is important as you'll have to keep a lot of backlog "wishlist" for later phases and they have to be scoped out" Applied in `CLAUDE.md` and `docs/roadmap.md`. The backlog now lists each idea with a line of scope and its origin.
- "If you maintain a questions (and answers) markdown where you add all your results from the last prompt, only provide a summary in the chat and point me there" Recorded as a rule in `CLAUDE.md` (Consulting the designer).

## What the research found

Marks: **read** = the page was opened. **snippet** = search-result text only. **seen** = seen in the local reference files. **own** = Claude's reasoning.

### The reference game's structure

Structure only; nothing copied.

- Effects are written inside each entity's row: a target, a formula and an optional number of turns. The formula is narrow: a constant plus a coefficient times the source's own value, sometimes with a power or one other variable multiplied in. (seen; operators confirmed on the developer's public modding page, read)
- That number of turns is a smoothing window: the effect reaches full strength after that many turns. It is not a lag. The developer warns that long windows make players think the game is random. (read)
- Every policy has a cost and an income that scale with its intensity. Either can be multiplied by a simulated variable, such as a tax base. (seen)
- The budget arithmetic is not in the data. Totals, deficit, debt, interest and credit rating are computed in the program. (seen that it is absent; the rest inferred)
- Situations switch on at one level and off at a lower one. (seen)
- One turn is a quarter. (read)
- Size: about 270 policies, 76 variables, 21 voter groups, 79 situations. Phase 1 is about a twentieth of that. (seen)
- Voters are simulated individuals, each in several groups. A voter backs the player above 50% happiness; the developer says this threshold makes results swing hard. (read)

### What goes wrong in the genre

- Too forgiving: a PC Gamer review of Democracy 3 won on high difficulty with over 90% of the vote. (read)
- The developer's own list for Democracy 4: late game too easy, problems stay solved, voters judge levels rather than changes. (read)
- Debt does not bite. There is no default; players report quadrupling the debt with no effect, and that a surplus brings nothing. (snippet)
- Suzerain uses abstract budget points; critics and players say nobody can tell what one point is worth. (snippet)
- Victoria 3's designers reportedly tried interest rates that rise near the debt limit and dropped them because of death spirals. They kept low interest and a hard ceiling that means default. (snippet; a second search agreed, but the wording and who said it are not confirmed)

### Design guidance

- Sid Meier: an interesting decision has a trade-off, depends on the situation and gets visible feedback. (read)
- Soren Johnson: when rules drive the game, the player must be able to see why a number changed. (read)
- Tynan Sylvester: simulation the player cannot perceive is pure cost. Use the smallest model that supports the intended stories. (read)

### Budget games

- The Fiscal Ship, Budget Hero and the Debt Fixer share one pattern: a goal or values choice, a hard debt target, and each option's cost shown next to a running debt path. (read)
- A designers' article argues that budget games fail when consequences hide behind many moves, and that feedback should arrive within the turn. (read; their reasoning, not a test)
- In an experiment with a municipal budget tool, players who started in deficit changed more on both the spending and the tax side. Players who started in surplus anchored on it. (snippet)

### A small fiscal model

- Debt ratio: change = (interest rate − growth rate) ÷ (1 + growth rate) × last ratio − primary balance. (snippet; standard identity)
- Interest: about 25 basis points per point of projected deficit to GDP, and 3–4 per point of debt to GDP (US estimate, Laubach 2009). Debt crises are a tipping point, not a slope. (snippet)
- Automatic stabilisers: the balance moves about 0.5% of GDP per point of output gap. (snippet)
- Multipliers and tax-response elasticities: wide, disputed ranges. No single number is "right". (snippet)
- Official "ready reckoner" tables model each tax or spending line as a straight-line sensitivity to its base. (read)
- At these realistic sizes debt barely bites within one four-year term: 20 points more debt would add well under one point to the interest rate. Pressure in a one-term game has to come from the starting position, a visible limit, or sensitivities set stronger than reality. (own)

### Formulas in data files

- `expr-eval`, the usual JavaScript formula evaluator, has three critical code-execution advisories from 2025–2026. (snippet, from official advisory databases)

## Left for later rounds

- Policy intensity, slider or steps: the policies round.
- The language of the game text (default: English): the first content round.
- The base year for Hungary's figures: the variables round.
- The variable list, the policy list, the voter groups, the three situations and every number: the content rounds, group by group.
- The seeded generator, the smoothing method, the save format: the stage 2 plan. Engineering choices, reported.
- The "what moved this number" list: the stage 3 plan.

## Sources

Reference structure and genre
- Modding pages of the reference game: https://positech.co.uk/democracy4/modding.html and https://www.positech.co.uk/democracy4/mod_simulation.html (read)
- Developer blog on inertia: https://www.positech.co.uk/cliffsblog/?p=6436 (read)
- Developer blog on voter happiness: https://positech.co.uk/cliffsblog/2020/10/21/modelling-voter-happiness-in-a-video-game-is-interesting-but-also-horrendous (read)
- Developer blog on balancing longer games: https://positech.co.uk/cliffsblog/2022/02/24/an-update-on-balancing-democracy-4-for-longer-games (read)
- PC Gamer review of Democracy 3: https://www.pcgamer.com/democracy-3-review/ (read)
- Player reports on debt: https://forums.positech.co.uk/t/debt-crisis-balancing-is-completly-broken/16248 and https://forums.positech.co.uk/t/surplus-cash-question/15970 (snippet)
- Victoria 3 developer diary 12: https://forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-12-treasury.1488588/ (snippet)
- Suzerain budget criticism: https://steamcommunity.com/app/1207650/discussions/0/4358995119363747661 (snippet)

Design guidance
- Sid Meier, GDC 2012: https://gamedeveloper.com/design/gdc-2012-sid-meier-on-how-to-see-games-as-sets-of-interesting-decisions (read)
- Soren Johnson, GDC 2014: https://docs.google.com/presentation/d/1Uvt--rtLY2lcPGh3NUpOfJNVevr3G4G26p_HRsEM4h4/htmlpresent (read)
- Tynan Sylvester, "The Simulation Dream": https://gamedeveloper.com/design/the-simulation-dream (read)

Budget games
- The Fiscal Ship: https://www.brookings.edu/articles/why-we-made-a-computer-game-about-the-federal-budget/ (read)
- Budget Hero analysis: https://web.cs.wpi.edu/~rich/courses/imgd4600-c13/analyses/Budget-Hero/index.html (read)
- Debt Fixer results: https://www.crfb.org/papers/americans-show-they-can-make-tough-federal-budget-decisions-and-reduce-national-debt (read)
- "Building better budget games": https://www.gamedeveloper.com/game-platforms/sgs-feature-building-better-budget-games- (read)
- Starting-position experiment (Afonso and Mohr; follow-up doi 10.1017/bpp.2024.38) (snippet)

Fiscal model
- Debt dynamics, IMF WP/21/229: https://www.imf.org/-/media/files/publications/wp/2021/english/wpiea2021229-print-pdf.pdf.md (snippet)
- Interest and debt, Laubach: https://www.federalreserve.gov/econres/feds/new-evidence-on-the-interest-rate-effects-of-budget-deficits-and-debt.htm (snippet)
- Tipping points, Lorenzoni and Werning: https://www.nber.org/papers/w19228 (snippet)
- Automatic stabilisers, OBR working paper 3: https://obr.uk/working-paper-no-3-cyclically-adjusting-the-public-finances/ (snippet)
- Multipliers, Ramey 2019: https://www.nber.org/papers/w25531 (snippet)
- OBR ready reckoner: https://articles.obr.uk/the-obr-ready-reckoner/index.html (read)
- Open tax-benefit models, for later: https://github.com/PolicyEngine/policyengine-core and https://github.com/PSLmodels/Tax-Calculator (read)

Formula libraries
- https://nvd.nist.gov/vuln/detail/CVE-2025-12735, https://nvd.nist.gov/vuln/detail/CVE-2025-13204, https://osv.dev/vulnerability/CVE-2026-12866 (snippet)
