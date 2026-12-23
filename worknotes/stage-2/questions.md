# Stage 2: questions

**Status:** round 8 is being written on 2026-12-23. Rounds 1 to 7 (questions 31–89) are settled and live in `answers.md`.
**Related:** `answers.md` (the settled rounds, word for word), `../../docs/roadmap.md` (stages, open decisions, question numbering), `../../docs/design/README.md` (the specs the answers go into), `../handovers/stage-2.md`.

Temporary file. It holds the open questions, newest on top, then the choices Claude takes without asking, the cautions and the research. A round moves to `answers.md` when it is answered. The folder is deleted when the designer closes stage 2, after the item-by-item sweep.

How to answer: a number and a letter is enough ("90 a"). A skipped question takes its default.

## Round 8

Asked on 2026-12-23. Seven questions: the voter groups (90, 91 and 96) and the three situations (92 to 95). Everything here is a direction. Strengths and delays come in the effects rounds, and every number is a starting value for the balance runs.

**90. What does each group care about?**
[Decided: eight groups in two layers, five by livelihood and three income thirds. Each group's approval is moved by ordinary effect rows from the variables and policies it cares about, counted since the start of the term.]

My proposal. A policy in the list acts on approval directly, at once; a variable acts when it has moved.

| Group | Approval rises with | Approval falls with |
|---|---|---|
| Pensioners | An extra pension month; doctors; the share in good health | Inflation; registered crimes |
| Employees of private firms | Average net earnings | Unemployment; the income tax rate; inflation |
| Public-service employees | Health, education and public order spending; teachers' relative pay | (cuts to the same) |
| Business owners and the self-employed | Company profits; business support | The corporate tax rate; the minimum wage |
| People out of work | Family and social benefits; the public works scheme; housing support | Unemployment |
| Low income third | Family and social benefits; the minimum wage | The VAT rate; poverty; housing costs too high; inequality |
| Middle income third | Average net earnings; the PISA score; the share in good health | The income tax rate; housing costs too high; registered crimes |
| High income third | The budget balance (a smaller deficit) | The income tax rate; the corporate tax rate; registered crimes |

- About 35 approval rows.
- The high third is the one group that rewards a smaller deficit. That gives prudence a constituency, which suits a game about public finance. It is my idea, not a finding.
- No group cares directly about life expectancy, police numbers, the wage bill, household consumption, GDP or the collected shares. The last five do their work as tax bases and capacities. Life expectancy barely moves in a term; it stays a figure the player sees.
- Every group also reacts to the situations (questions 93 to 95).

- **a. This list** as the starting point for the effects rounds.
- **b. A shorter list:** at most three entries per group, about 24 rows. Easier to balance and to read, less texture.
- **c. Your changes** (say which rows to add, drop or move).

Default: **a**.

**91. Where does approval start?**
[Decided: approval turns smoothly into the share of a group that votes for the player, and more than half the vote wins.]

Approval runs from 0 to 100. At 50, half of a group votes for the player.

- **a. Every group starts at 50.** Neutral. With nothing changed the vote is a tie, and a tie loses, so the player has to earn the win.
- **b. Every group starts at 45.** The player starts a little behind.
- **c. Each group starts at its own value.** It would need real survey figures on satisfaction by group, which brings real party politics into a scenario that has no real parties.

Default: **a**. The start is one number per group in the data, so the balance runs can move it.

**92. What sets off the debt crisis?**
[Decided: the debt crisis starts past a visible threshold and stops at a lower one. The interest rate also climbs gently as debt grows.]

The debt starts at 74.4% of GDP (64,923 over 87,308; my arithmetic).

- **a. Debt as a share of GDP: on above 85%, off below 80%.** If the player changes nothing, the debt reaches 85% in about the third year (my rough arithmetic: a deficit near 4.8% of GDP, growth near 1.4%, and constant prices, so inflation does not shrink the debt). For scale, Hungary's highest figure since 2005 was about 80%; that is from memory and gets checked in the numbers pass.
- **b. The interest bill as a share of revenue.** Closer to what makes a debt hurt, but one more figure the player has to learn.
- **c. Other thresholds** on the debt share (say which).

Default: **a**.

**93. What does the debt crisis do while it is on?**
[Decided: it costs votes and never ends the game early.]

- **a. Interest and votes.** The interest rate on the debt steps up, on top of the gentle climb, and every group's approval falls.
- **b. Interest, votes and the economy.** As a, and GDP is pushed down as firms and lenders hold back. More realistic. The risk is a trap: a lower GDP raises the debt share, which keeps the crisis on.
- **c. Something else** (say what).

Default: **a**. The push on GDP can be added later if the balance runs show the crisis is too mild.

**94. The doctor shortage: when, and what does it do?**
[Decided in round 7: on when working doctors per 10,000 people fall below a threshold. Doctors start at 44.4; the range is 29 to 58; the lowest figure seen since 2005 is 32.1.]

- **a. On below 40, off above 42.** While it is on, the share in good health is pushed down, on top of the ordinary row from doctors to health, and the approval of pensioners and public-service employees falls.
- **b. On below 42, off above 43.5.** The same effects, but a modest cut to health spending is enough to set it off.
- **c. Something else** (say what).

Default: **a**. How fast doctors leave when health spending is cut is set in the effects rounds; the thresholds are re-checked then.

**95. The export slump: when, and what does it do?**
[Decided in round 7: on when growth abroad falls below zero. Of the four paths only the downturn does that, in 2027, with a 15% chance.]

It switches off when growth abroad is back above 1%. On the downturn path it then lasts about a year.

- **a. It hits the economy, not approval.** Unemployment is pushed up and company profits down, on top of the ordinary row from growth abroad to GDP: a recession hurts more than its size suggests. Voters feel it through jobs and pay, with no direct blame.
- **b. As a, plus a small fall in every group's approval.** Voters blame the government for bad times it did not cause, as real voters do.
- **c. A warning only.** The situation shows on screen and adds no effect of its own.

Default: **a**.

ROUND8_SHARES_PLACEHOLDER

### Choices Claude will take in this round

Reported, not asked; object to any of them in your answer.

1. **Approval is cut off at 0 and 100,** like any other variable at the ends of its range.
2. **All eight groups start with the same steepness** in the curve from approval to votes.
3. **The debt as a share of GDP and the yearly growth rate abroad are figures the engine works out** from the debt, GDP and the driver's index, so that a situation can read them. They are not new variables to design. The engine chat is told.

## Choices Claude took in round 7

Reported, not asked; object to any of them in your answer.

1. **A cheaper model looks up the groups' shares** of voters and of votes cast after your answer to question 88.
2. **The capital formula is one small function** whose numbers all come from the data, so the balance runs can tune it without a code change.

## Choices Claude took in round 6

Reported, not asked; object to any of them in your answer.

1. **The minimum wage lever starts at 43%,** Eurostat's 42.8% for 2025 rounded to the one-point step.
2. **The pension policy stores the twelve-month cost;** the three choices multiply it by 12/12, 13/12 and 14/12, as your answer 77 says.
3. **The curve from a tax rate to its collected share is one of the named shapes that steepens.** Its formula comes with the engine plan, like the other curves.
4. **The blocs' shares are looked up on a cheaper model** after your answer to question 84.

## Choices Claude took in round 5

Reported, not asked; object to any of them in your answer.

1. **A lever's level is stored as its starting figure plus or minus whole steps.** The starting figure stays as published; the screen rounds it.
2. **The spending trend is added a little every turn,** not in one jump each January, the same way the path of growth abroad moves.
3. **The PISA range no longer rests on unconfirmed figures.** The docs lose that warning once you answer question 71.
4. **The sizes in question 76 go into the scenario spec with your answer,** each with its Eurostat code and the date it was read.

## Choices Claude took in round 4


Reported, not asked; object to any of them in your answer.

1. **A spending lever's level is a yearly amount in forint,** as the budget spec says data files store. The screen can also show the change from the start; that belongs to stage 3.
2. **Where a capacity variable exists, the lever is the whole spending function** (health, education, public order), not a narrower line such as doctors' pay. Ten levers cannot cover the budget line by line.
3. **Everything the ten levers do not cover stays in "other revenue" and "other spending",** set so that the 2025 totals come out exactly.
4. **A look-up on a cheaper model follows your answers:** the size of each narrower line you pick (pensions, benefits, housing support), and the pension facts in question 69 from a primary source.

## Choices Claude took in round 3

Reported, not asked; object to any of them in your answer.

1. **The five accounting variables are never cut off** (revenue, spending without interest, the interest bill, the balance, the debt). A debt that stopped at a ceiling would be false accounting. Where one of them feeds an effect, it carries a scale used only for that; the engine plan sets it out.
2. **A path is written as one growth figure per year,** and the engine moves in a straight line from one year's figure to the next across the turns. The growth figure on screen then changes a little every turn, which is what lets the player read the trend. It also works unchanged at six turns a year. After answer 63: every turn of the first year is the same on all paths, so the draw cannot be read before the second year; a test checks it. How the line is drawn so that each year still averages its figure comes with the engine plan.
3. **What the player sees of growth abroad** is the current yearly rate and its change, as your answer 45 says. No forecast is shown. The screen itself belongs to stage 3.
4. **Starting figures are stored as published,** not rounded further; the screen rounds for display.
5. **The PISA figure is cited as the OECD asks:** "OECD (2026), PISA 2025 Results (Volume I)" with its address. Hungary's earlier scores are read from a primary source before the range is final.
6. **How `instant_share` is read** (answer 61). A number from 0 to 1; an empty cell means 0. A value outside that is a load error. A share on a row with no lag and no phase-in gets a warning, because there is nothing to split.
7. **Two rows for one source and target stay allowed.** Effects add up, and a quick push followed by a slower pull the other way needs two rows. Two identical rows get a warning.

## Engineering choices Claude will take

Reported, not asked. They go into the build plan; object to any of them in your answer.

1. **Order inside a turn.** Player changes and political capital; the effect network; money flows; balance; debt; situations on or off; approval and the vote estimate; the turn is recorded.
2. **Variables are computed in dependency order within the turn,** as a spreadsheet does. A loop is allowed only if one of its effects has a lag of at least one turn, or it passes through the debt. A loop with no delay is a load error that names the loop.
3. **Delays.** An effect is shifted by its lag and then averaged over its phase-in window: in pandas terms `s.shift(lag).rolling(phase_in).mean()`. It arrives in full exactly lag plus phase-in after the change, and each change ramps in on its own schedule.
4. **Interest is charged on the debt at the start of the turn,** so money has no loop within a turn.
5. **Three kinds of variable:** ordinary ones (base plus effects), accounting ones (the budget set), and external ones, whose values come from the scenario file (answer 33; the mechanism is asked in round 2). No separate "slow-drifting" kind; phase-in already makes things slow.
6. **A duration that is not a whole number of turns** is rounded to the nearest turn, never down to zero, with the warning already decided.
7. **No `exp`, `log` or power functions inside `sim/`.** They can differ in the last digit between browsers and Node versions. Curves use plain arithmetic and the square root, which are exact everywhere. The curve formulas come with the plan and are confirmed in the effects round. The threshold curve needs one more number (where the threshold sits); that is a change to the effects file and will be asked.
8. **Contributions are added in file order,** and the sim walks lists, not ID-keyed objects, so the same data always gives the same sum.
9. **The random generator is `sfc32`,** about ten lines of our own code with four integers of state that go into the save. No package.
10. **A save is the full state plus the list of player actions,** as JSON.
11. **The headless runner is plain Node** in a folder outside `sim/`, since it reads files. `sim/` takes file contents as text; the browser and the runner each fetch that text their own way. The folder name comes with the plan, because the layout in `CLAUDE.md` is fixed.
12. **Three type-check settings files** on one base: `sim/` without browser or Node types, so even `console.log` fails there; the UI with browser types; the runner with Node types.
13. **Checks on load, as warnings:** a loop whose combined strength is one or more (it would run away), next to the errors already decided.
14. **Tests:** one recorded run compared as a CSV file, rules checked every turn (values in range, debt change equals the balance), a do-nothing run, a save-and-load round trip, and a run at six turns a year.
15. **The check workflow on GitHub** pins Node 26.15.1 through a `.nvmrc` file.
16. **Approval to vote share:** a smooth S-shaped curve made of plain arithmetic, its steepness in the data. Confirmed in the voter groups round, where "levels or recent changes" is your call.

## Cautions

- **Slow variables.** Anything that barely moves in 16 turns is simulation the player cannot perceive (principle 3).
- **Hungary's real budget has large items outside any simple list of levers:** special sector taxes, and income-tax exemptions that widen every year to 2029. They land in the lumped "other" lines, which will be large.
- **Real quarters are uneven.** The 2025 balance ran from +0.3% of GDP in one quarter to −8.0% in another. The game spreads yearly amounts evenly over the turns.
- **The 2025 figures may be revised again.** Each figure in the data carries the date it was read.
- **The Fable ceiling and question rounds.** Rounds like this one run mostly on the main thread, so the share will be above the ceiling in design-heavy parts and should fall in the build.

## Research

Four research agents, 2026-12-19. Marks: **ran** = run on this PC against the pinned versions; **registry** = read from the package registry; **read** = the page was opened; **snippet** = search-result text only; **own** = the agent's reasoning, untested. The main thread read all four reports in full. "Leaning" lines are an agent's opinion.

### A. Sim practice (Opus)


Researched 2026-12-19. Marks: **read** = page opened; **snippet** = search-result text only; **own** = my reasoning. "Leaning" lines are opinion, not findings.

#### 1. Update order within a turn

Verdict: system-dynamics tools do both at once: stocks (variables with memory) step from last turn's values, and everything else is computed in dependency order within the step, with loops that contain no stock refused as an error.

- **Synchronous** (every variable from last turn's values; like `df.shift(1)` on every input). Order never matters and cycles are allowed. Cost: every edge silently adds one turn of delay, so a chain A→B→C→D takes three turns (nine months) even if every `lag` is empty, and an empty `lag` never means "this turn". A strong negative loop can overshoot each turn and oscillate. (own)
- **Sequential** (dependency order; a topological sort, the same thing a spreadsheet does). A change reaches the whole chain in the same turn, so "nothing happens" means what it says. Needs a rule for cycles; any rule that breaks a cycle at an arbitrary point makes the result depend on that point. (own)
- **What Vensim does** (the standard SD tool): (1) set the stocks; (2) compute each auxiliary on demand, inputs first, an order fixed before the run starts, so "the order in which you define the variables makes no difference"; (3) compute each stock's net flow; (4) add flow × time step to the stocks (the Euler step). A circle among auxiliaries is a "simultaneous equation" error, and "all feedback loops require at least one Level" [a stock]. (read)
- So a cycle is legal in SD only if it passes through something with memory. Translated: a cycle is fine if at least one edge on it has a lag of a turn or more, or passes through a stock (debt); a cycle made only of zero-lag edges is a data error to report on load, naming the cycle. (own)
- Euler-step error grows with the step size, and a large step can turn smooth growth into overshoot. Here the step is fixed at one turn, so it is a design property, not a numerical one. (read: Vensim Euler page; snippet: Berkeley lecture)
- How the reference game orders its update: not found in public pages. (unverified)

Leaning: dependency order within the turn, with zero-lag cycles rejected on load by the validator.

#### 2. Implementing `lag` plus `phase_in`

Verdict: the SD term for "shift by the lag, then build up in a straight line" is a pipeline (fixed) delay followed by a moving average; it is the only option of the three in which an effect fully arrives on a known turn.

- Terms. A **material delay** conserves the quantity passing through (what goes in comes out, like goods in transit). An **information delay** keeps the output within the input's range but does not conserve a total (like a perception catching up). A **first-order** delay is one exponential smoothing; a **third-order** one is three in a row, giving an S-shaped build-up. A **pipeline** delay (Vensim DELAY FIXED, Stella DELAY) shifts the input by a fixed time with no smoothing. (read: Vensim and isee pages) A policy's push on a variable is an information-type signal, not a material one. (own)
- **Pipeline + ramp** (history of the source, shifted by the lag, averaged over the phase-in window; pandas `s.shift(lag).rolling(phase_in).mean()`). Each change ramps in on its own schedule, because a moving average of a step is a ramp and ramps add. State: the source's last lag + phase_in turns of values, which a save needs anyway for the charts. Arrives fully exactly lag + phase_in turns after the change. Easy to show: "40% in, full in turn 9". (own)
- **Exponential smoothing** (Vensim SMOOTH, isee SMTH1; pandas `ewm`). State: one number per effect. Repeated changes just move the target. Never fully arrives: about 63% after one time constant and 95% after three, so "phase_in" has to be redefined as a time constant. Still needs a pipeline for the lag. Harder to explain per change. (own; the 63% figure is the standard first-order step response, not on the pages read)
- **Third-order smoothing** (SMOOTH3 = three first-order stages, each a third of the time). S-shaped, closer to how real policies bite; three numbers per effect; also never fully arrives. (read: Vensim SMOOTH3 equations)
- **List of pending changes** (turn, size of change). For a straight-line curve this gives exactly the pipeline + ramp numbers; it is the same model stored differently. Best for display ("your tax cut from turn 3"), but with a nonlinear curve, changes do not add cleanly. (own)
- Ordering detail that matters with nonlinear curves: put the curve before the delay (delay the curve's output) or after it (delay the source, then apply the curve). Pick one and write it down; a curve of an average is not the average of a curve. (own)
- The reference game's "turns" number is a smoothing window that reaches full strength after that many turns, and its developer warns that long windows read as randomness. (already in effects.md, read there)

Leaning: pipeline + ramp computed from the per-turn history, with the curve applied before the delay.

#### 3. Units: what `weight` means

Verdict: no single convention dominates; the main choice is whether the curve sees a normalised source (0–1 over its range) while the weight stays in the target's real units.

- **Target units per source unit** (a raw slope, like an OLS coefficient on unscaled features). Reads directly in pandas, matches official ready-reckoner sensitivity tables (read in budget.md). But magnitudes swing across rows (forint per percent next to years per forint), and a named curve has no natural scale to bend on, so "diminishing returns" needs a second number saying where. (own)
- **Source normalised to 0–1 over its range, weight in target units at full scale** (min-max scaling the feature). One set of curve shapes on 0–1 serves every row; a weight reads as "moves unemployment by up to 2 points"; contributions come out in the target's real units, ready for "what moved this number". Cost: an outgoing weight's meaning depends on the source's range, so widening a range quietly rescales every effect of that source. (own)
- **Everything 0–1 internally, real units for display only.** The reference game does this: its modding page says values "should be between 0 and 1.0" (read). Uniform and simple to code, but weights are abstract, and abstract budget points are a known genre complaint (snippet, in design/README.md). Clashes with "starting figures are real statistics in real units" unless every display converts. (own)
- **Elasticities** (% change in target per % change in source; a log-log regression). Unitless and comparable to economics papers, but multiplicative, which contradicts phase 1's "plain sums" rule (multiplying is phase 2), and undefined near zero, which a budget balance crosses. (own)
- SD practice: models keep real units and the tools check them (Vensim requires a delay's input and output to share units, read); the scaling lives in each equation. (read/own)

Leaning: the curve sees the source normalised to 0–1; the weight is in the target's real units. Units of money rows follow budget.md (per year).

#### 4. What a source feeds into the curve

Verdict: feeding the curve the level and subtracting the curve's value at the starting level makes every contribution zero on turn 0, so the real starting figures hold still if the player does nothing, by construction.

- **Level** (contribution = weight × curve(level)). Every effect is non-zero at the start, so the base level must be back-solved (base = start figure − sum of starting contributions, like choosing an intercept so the fit is exact at t0). Any data edit moves the starting figures unless base is recomputed on load. (own)
- **Distance from a reference level** (contribution = weight × curve(level − reference)). Zero at the start if the reference is the starting value. But a curve bends on the distance, not the level, so "diminishing returns at high intensity" becomes "diminishing returns for big changes". (own)
- **Anchored level** (contribution = weight × (curve(level) − curve(starting level))). Zero at the start and keeps the curve's meaning on the level. Base level = the real starting figure. Contributions read "because X has moved since you took office". (own)
- **Change since last turn** (contribution = weight × curve(Δlevel)). With a memoryless "base + sum" target, the push vanishes the turn after the change and the value snaps back. Only makes sense into a stock (debt) or for voters reacting to change (question 6). (own)
- Loops. In a linear network x = b + Wx, the steady state is x* = (I − W)⁻¹ b, and repeated updating converges only if the spectral radius of W (largest absolute eigenvalue) is below 1. For one loop, the gain is the product of its weights in normalised units; a gain of 1 or more grows without bound, which the range cut-off hides as a variable pinned at its end. With curves, the gain is the slope at the current level, so it can change during a run. (own; standard linear algebra)
- Detection in practice: SD modellers check loop dominance and behaviour by simulation rather than one number (snippet, SD proceedings). Cheap checks here: on load, list each cycle's gain at the starting levels (`numpy.linalg.eigvals` on the weight matrix in the balance notebook) and warn at ≥ 1, matching the "weak but valid: warn" rule; in the balance runs, flag variables that sit at a range end for many turns. (own)

Leaning: anchored level, plus a load-time warning on loop gain and a "pinned at the edge" check in the balance harness.

#### 5. Stocks next to levels

Verdict: stock-flow models keep three kinds (memoryless auxiliaries, stocks updated from flows, accounting identities checked every step), and compute interest on the opening stock so money has no loop within a turn.

- SD vocabulary: a **stock** (Vensim "Level") holds its value from step to step and changes only by its flows; an **auxiliary** is recomputed from other values every step (read: Vensim). Debt is a stock: debt(t) = debt(t−1) − balance(t), with yearly flows divided by turns per year. (own)
- Stock-flow-consistent macro models (Godley and Lavoie) require consistency at the flow, stock and stock-flow levels; stock consistency follows if the starting stocks are consistent. (snippet) A cheap check: every turn, Δdebt equals −balance exactly. (own)
- A turn order that has no money loop (own): (1) apply the player's policy changes and charge political capital; (2) compute the effect network in dependency order (economy, tax bases); (3) money flows: revenue = rate × base, spending, interest = rate(opening debt) × opening debt; (4) balance = revenue − spending − interest; (5) debt = opening debt − balance; (6) situations switch on or off against their two thresholds; (7) approval and the vote estimate; (8) record the turn in history. Interest on the closing debt would create a same-turn circle (interest → balance → debt → interest), which question 1's rule would refuse.
- **Inertia variables** (drift toward a target: value(t) = value(t−1) + (target − value(t−1)) / τ). This is SD's first-order smoothing, a stock with one flow (read: isee calls SMTH1 "a stock-adjustment process"). The reference game's developer writes about inertia (cited in effects.md). It duplicates per-effect phase-in: two ways to make a number slow, and the player cannot tell which one acted. (own)

Leaning: two kinds in phase 1, memoryless variables and accounting stocks; no inertia kind unless an effects-round case needs it.

#### 6. Approval to vote share

Verdict: the forecasting literature uses plain linear regressions, choice theory uses the logistic, and the evidence that voters weight the recent past far more than the whole term is consistent, though drawn from about 20 US elections.

- **Linear, clipped to 0–100%.** Fair's vote equation is linear in its inputs: V = .423 + .0070·g3 − .0072·p15 + .0091·n (read). Abramowitz: about a tenth of a point of vote share per point of net approval in late June (snippet). Readable; no saturation, so the cut-off does the work at the ends. (own)
- **Logistic** (share = 1 / (1 + e^(−k·(approval − midpoint)))). The standard form in probabilistic voting: the chance of choosing one side is a logistic function of the utility gap, with a noise parameter setting the steepness (snippet, arXiv 2602.11152). Large k drifts back toward the rejected hard switch at 50%; small k is near-linear in the middle. The mid-range blocs become the swing, which is a design property worth knowing. Uses `Math.exp` (question 7). (own)
- **Smoothstep or other polynomial S-curve.** Same shape as the logistic, bounded by construction, no `exp`. (own)
- Levels or changes (evidence for the voter round):
  - Fair: growth in the first three quarters of the election year, plus a count of strong-growth quarters out of the last 15, plus inflation over 15 quarters. (read; Fair's own page and snippet of his updates)
  - Achen and Bartels: "hard to statistically improve on a simple model in which voters care only about income growth in the last two quarters before the election". (read, but in Caplan's summary, not the paper) Bartels: growth outside the election year has very little effect. (snippet)
  - Healy and Lenz 2014: voters intend to judge the whole term but substitute the end for the whole; giving them cumulative growth removes the election-year emphasis. (read: abstract)
  - Dissent: Achen's own paper argues myopic voting is not robust to added realism, and a later study finds voters integrate earlier information more continuously. (snippet)
  - Solidity: strong consensus that the recent past dominates; weak on the exact window; mostly US presidential elections. Note the inputs are growth rates, which are changes, not levels. (own)
- The game consequence (own): a recency-weighted memory of approval (an exponential average over turns) is the direct translation, and it answers the developer's "voters judge levels" complaint (in voters.md).

Leaning: logistic or smoothstep with a gentle steepness for the share; whether approval follows levels or a recency-weighted change is the designer's call in the voter round.

#### 7. Determinism in JavaScript

Verdict: + − × ÷ and `Math.sqrt` are identical everywhere, but `Math.exp`, `Math.log`, `Math.pow`, the `**` operator and `Math.tanh` are only "implementation-approximated" and do differ between engines and even Node versions.

- The spec: `Math.sqrt` returns the exactly rounded square root; `exp`, `log`, `tanh`, `sin` and the rest return "an implementation-approximated Number value"; `Math.pow` and `**` both use Number::exponentiate, also implementation-approximated. fdlibm is "recommended (but not specified)". (read: ECMA-262)
- In practice: V8 and SpiderMonkey use slightly different ports of fdlibm, Safari's engine uses the C maths library; `Math.tanh(0.1)` changed between Node 4 and 6, and `Math.pow(1/3, 3)` between Node 10 and 12. (read: macwright.com, 2020; may have changed since)
- JS numbers are always 64-bit doubles with no fused multiply-add and no hidden extended precision, so the compiler and CPU problems that dominate C++ lockstep games (read: Fiedler's survey) mostly do not apply. (own)
- What deterministic games do: one toolchain and strict float settings; Factorio wrote its own maths functions so every platform runs the same code. (read: Fiedler; snippet: Factorio developers) JS options: (a) keep transcendental functions out of `sim/` (curves as polynomials or x/(1+x)); (b) vendor a small pure-JS `exp`/`log`; (c) accept last-digit differences and compare with a tolerance. Use `x * x`, not `x ** 2`. (own)
- Summation order: (a+b)+c can differ from a+(b+c) in floating point, so contributions must be added in one fixed order (for example CSV row order). (own)
- Iteration order: an object's own keys come out integer-like keys first in ascending order, then other strings in creation order (read: ECMA-262), so an ID such as `"2024"` jumps the queue. Map iterates in insertion order (own; spec not opened). Prefer arrays built from the data files' row order.
- Sorting: `Array.prototype.sort` is stable in every engine since ES2019 (snippet: V8 blog). With an inconsistent comparator, the order is implementation-defined (read: ECMA-262). `localeCompare` and `Intl` depend on the user's locale: UI only. (own)
- Numbers to text: `Number.prototype.toString`, and so `JSON.stringify`, picks the shortest digits that convert back to the same number (read: ECMA-262), so a JSON save round-trips floats exactly. `NaN` and `Infinity` become `null` and `-0` becomes `0`. (own; well known) `toFixed` and `toLocaleString` belong in the UI only. How the YAML library parses numbers: unverified.
- A seeded generator built on 32-bit integer operations (`Math.imul`, `>>> 0`) is bit-identical everywhere. (own)
- Saving: **full state** survives code and data changes (with a version number and migrations from the first release), costs a few kilobytes here, and does not depend on bit-exact replay. **Seed + action list** is tiny and gives replays and exact bug reports, but any change to sim code or data makes an old save replay differently; this is the usual cause of replays breaking after patches, and games handle it by versioning replays or keeping old data. (snippet: developer blogs and forums) A hybrid saves the state and also keeps the action log for debugging and tests. (snippet/own)

Leaning: no transcendental functions inside `sim/` in phase 1; save full state plus the action log.

#### 8. Testing a simulation lightly

Verdict: one golden run, a handful of invariants checked every turn, and a do-nothing run cover most of what breaks.

- **Golden run**: one scenario, one seed, a scripted list of actions, each turn's values written to a readable file with Vitest's `toMatchFileSnapshot` (a CSV pandas can open). Updated on purpose with `vitest -u` and reviewed as a diff; in CI, Vitest never writes snapshots and fails on any mismatch. (read: Vitest docs; the repo pins Vitest 5.1.2, docs checked are current, version match unverified) Round to about 9 significant digits in the file so last-digit noise does not churn it. (own)
- **Invariants** (own): every value inside its range; Δdebt = −balance each turn; value = base + sum of listed contributions; the same seed and actions give deep-equal runs; save, load and continue equals an uninterrupted run.
- **Do-nothing run** (own): no actions for 16 turns; with the anchored inputs of question 4, turn 1 must equal the starting figures exactly.
- **Commonly regretted gaps** (own, opinion): save and load round trip; a run at six turns a year, checking that yearly money totals match the four-a-year run; a test per validator error, showing the file, row and value are named.

Leaning: these five, nothing more until the balance harness exists.

#### Sources

Q1
- https://vensim.com/documentation/computationalsequence.html (read)
- https://www.vensim.com/documentation/22000.html (read)
- https://vensim.com/documentation/euler.html, https://vensim.com/documentation/simultaneousiterative.html (snippet)
- https://cs184.eecs.berkeley.edu/sp23/lecture/19-74/intro-to-physical-simulation (snippet)

Q2
- https://vensim.com/documentation/mgu09_material_and_information_delays.html (read)
- https://vensim.com/documentation/fn_delay_fixed.html (read)
- https://www.vensim.com/documentation/fn_smooth3.html (read)
- https://www.iseesystems.com/resources/help/v10/Content/Reference/Builtins/Delay_builtins.htm (read)
- https://www.positech.co.uk/cliffsblog/?p=6436 (cited in effects.md; not reopened)

Q3
- https://www.positech.co.uk/democracy4/mod_simulation.html (read)
- https://articles.obr.uk/the-obr-ready-reckoner/index.html (cited in budget.md; not reopened)

Q4
- https://proceedings.systemdynamics.org/2000/PDFs/myrtve78.pdf (snippet)

Q5
- https://en.wikipedia.org/wiki/Stock-flow_consistent_model (snippet)
- https://cran.r-project.org/web/packages/sfcr/refman/sfcr.html (snippet)
- isee and Vensim pages under Q1 and Q2 (read)

Q6
- https://fairmodel.econ.yale.edu/vote/vot1198.htm (read)
- https://fairmodel.econ.yale.edu/rayfair/pdf/2018b.PDF (snippet)
- https://ideas.repec.org/a/wly/amposc/v58y2014i1p31-47.html (read: Healy and Lenz abstract)
- https://www.econlib.org/archives/2005/05/reviving_politi.html (read: summary of Achen and Bartels)
- https://www.princeton.edu/~piirs/events/Bartels_paper.pdf (snippet)
- https://www.uh.edu/hobby/eitm/_docs/past-lectures/2013-Lectures/Christopher-Achen-PDF.pdf (snippet)
- https://centerforpolitics.org/crystalball/?p=15642 (snippet: Abramowitz)
- https://arxiv.org/pdf/2602.11152 (snippet: logistic choice)

Q7
- https://tc39.es/ecma262/multipage/numbers-and-dates.html (read: Math functions, fdlibm note)
- https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html (read: Number::exponentiate, Number::toString)
- https://tc39.es/ecma262/multipage/ordinary-and-exotic-objects-behaviours.html (read: OrdinaryOwnPropertyKeys)
- https://tc39.es/ecma262/multipage/indexed-collections.html (read: sort order, consistent comparator)
- https://macwright.com/2020/02/14/math-keeps-changing (read)
- https://gafferongames.com/post/floating_point_determinism/ (read)
- https://v8.dev/features/stable-sort (snippet)
- https://chromium.googlesource.com/chromium/src/+/refs/tags/113.0.5672.6/third_party/fdlibm/README.chromium (snippet)
- https://forums.factorio.com/viewtopic.php?p=28794 and the Factorio developer AMA on Reddit (snippet)
- https://bugnet.io/blog/how-to-fix-replay-playback-desyncing-after-a-game-update, https://gamedeveloper.com/programming/developing-your-own-replay-system (snippet)

Q8
- https://vitest.dev/guide/snapshot (read)

### B. Libraries (Sonnet)


Marks: **registry** = `npm view`; **read** = page opened; **snippet** = search text only; **own** = my reasoning, untested.
Downloads = npm last-week (api.npmjs.org, 2026-12-11..17). "Deps" = runtime dependencies.

#### 1. YAML parsers
Verdict: `yaml` (eemeli) fits best: it exposes line/column, node ranges and duplicate-key errors in documented form, and defaults to YAML 1.2. `js-yaml` 5 is also healthy; I could not confirm positions of keys.

| | yaml | js-yaml |
|---|---|---|
| Latest (registry) | 2.9.1, 2026-09-11 | 5.6.1, 2026-12-19 |
| Weekly downloads | 348M | 445M |
| Deps / types / licence | 0 / own types / ISC | 1 (argparse) / own types / MIT |
| Browser | yes (pure JS, own) | `js-yaml/browser` build (read, changelog) |
| Advisory 3 yrs | none found (not verified) | prototype pollution via `<<` fixed 4.1.1; DoS fixes 4.2.0, 5.2.1, 5.2.2, 5.4.1 (read, changelog) |

- **yaml, error position (read):** errors carry `linePos` (1-based line, col) while `prettyErrors` is on (default).
- **yaml, key line (read):** `parseDocument(src, {lineCounter})`; each node's `range[0]` offset goes through `lineCounter.linePos(offset)`; works for list items via `doc.getIn([...], true)`.
- **yaml, duplicates (read):** `uniqueKeys: true` by default gives a `DUPLICATE_KEY` error.
- **yaml, 1.1 surprises (read):** default is YAML 1.2 core schema: `no`/`yes`/`on` stay strings; `1e3` is a float (a number, not a string, in both). Schema `yaml-1.1` turns `No` into false.
- **yaml, multi-document (read):** `parseDocument` reports `MULTIPLE_DOCS`; `maxAliasCount` 100; merge keys off under 1.2.
- **js-yaml:** v5 (June 2026) rewrote in TypeScript; `CORE_SCHEMA` is the default; `YAML11_SCHEMA` exists; `load()` throws on empty input (read, changelog). Error `mark` with line/column and duplicate-key error exist in older versions (snippet); not confirmed for v5. No documented way to get key positions found (5.4 changelog mentions "low-level AST node representation", unexplored).
- Python counterpart: PyYAML / ruamel.yaml.

#### 2. CSV parsers
Verdict: all three are fine; none fixes our need for "row N, column X" messages for free, so a small check of our own after parsing is needed whichever is picked. `csv-parse` has the best built-in row info; `papaparse` has no bundled types.

| | papaparse | d3-dsv | csv-parse |
|---|---|---|---|
| Latest (registry) | 5.7.2, 2026-12-14 | 3.0.2, 2026-11-03 | 7.0.3, 2026-09-25 |
| Downloads | 29M | 41M | 32M |
| Deps / types / licence | 0 / no (`@types/papaparse` 5.5.3) / MIT | 3 (rw, commander, iconv-lite; used by the CLI scripts, own) / `@types/d3-dsv` 3.0.7 / ISC | 0 / own types / MIT |
| Advisory 3 yrs | ReDoS CVE-2020-36649 fixed 5.2.0 (old); a 2026 entry for <5.7.1 is unverified (snippet) | none found (not verified) | prototype pollution CVE-2026-85063 fixed 7.0.2, needs `columns` + `group_columns_by_name` (snippet) |

- **papaparse (read):** `header: true` gives objects; `dynamicTyping` default false so numbers stay strings; `errors[]` entries have `type`, `code` (`TooFewFields`, `TooManyFields`, `MissingQuotes`), `message`, `row`; `skipEmptyLines` default false. README claims RFC 4180 handling of quotes and line breaks (read). Data rows carry no row number; only errors do.
- **csv-parse (read):** `columns: true` = header; strings unless `cast`; `relax_column_count` default false so wrong counts throw `CSV_RECORD_INCONSISTENT_FIELDS_LENGTH` / `CSV_RECORD_DONT_MATCH_COLUMNS_LENGTH`; errors carry `lines`, `records`, `column`, `index`; option `info` adds `info` and `record` to each record (contents not read). Sync API is `csv-parse/sync`; browser build not verified.
- **d3-dsv (own, from memory, untested):** `csvParse` returns objects with string values, short rows give `undefined` fields, no error for wrong field counts, row callback gets index only.
- Python counterpart: pandas `read_csv` / the `csv` module.

#### 3. Schema validation
Verdict: all three give the path to the bad value; none replaces plain code for cross-file ID checks. Zod is the most common (like pydantic); valibot is smallest.

| | zod | valibot | arktype |
|---|---|---|---|
| Latest (registry) | 4.6.7, 2026-10-12 | 1.6.0, 2026-12-04 | 3.0.11, 2026-12-18 |
| Downloads | 527M | 41M | 3.6M |
| Deps / types / licence | 0 / own / MIT | 0 / own / MIT | 0 per registry / own / MIT |
| Size | 5.9 kB gz boolean, 13.1 kB gz small object; `zod/mini` 2.1 / 4.0 kB (read) | "from under 700 bytes", tree-shaken (read, vendor claim) | no figures; needs TS 5.1+; without precompile it uses `new Function` (read) |

- **Path (read):** zod `issue.path` e.g. `['favoriteNumbers', 1]`, `z.prettifyError`; valibot `issue.path` items with `key`, `v.getDotPath(issue)`; arktype `ArkErrors.summary` (path detail not read).
- **Cross-file checks (own):** a schema sees one file at a time; "effect row names an ID no entity defines" is a plain loop over a `Set` of IDs in all three (zod `superRefine` could hold it, but no gain). File name and row number must be added by our code in every case.
- No security advisory checked for these three.

#### 4. Seeded random number generators
(a) Verdict: sfc32 (128-bit state) or splitmix32-seeded sfc32 is the sound small choice; mulberry32 is acceptable only if quality barely matters (32-bit state).

| Algorithm | State | Quality claim | 32-bit JS maths |
|---|---|---|---|
| mulberry32 | 32 bit | author says passes gjrand; period about 4.3 billion; a commenter says it skips about a third of values (read, bryc) | `Math.imul`, `>>> 0` |
| sfc32 | 128 bit | passes PractRand and BigCrush (read, bryc) | `\|0`, `>>> 0` |
| xoshiro128** | 128 bit | conflict: bryc says it fails linear-complexity and binary-rank; Vigna says only xoshiro128+ and xoroshiro64* fail linearity (read, both) | needs `Math.imul` for the multipliers (own) |
| PCG32 | 64 bit | the PCG family passes BigCrush (read, pcg-random.org); needs 64-bit multiply, so `BigInt` or hand-split 32-bit halves (own); bryc has no entry |
| splitmix32 | 32 bit | no test results given (read, bryc); "best constants found so far" is unverified | `Math.imul`, `>>> 0` |

- pcg-random.org: no generator with only 32 bits of state can pass BigCrush (read). All 32-bit-state ones above (mulberry32, splitmix32) therefore cannot.
- State of all five is plain integers (own), so save and restore is trivial.

(b) Verdict: `pure-rand` is the only maintained library with a pure API and a plain-array state; the other three are old and mutating.

| | pure-rand | seedrandom | random-js | prando |
|---|---|---|---|---|
| Latest (registry) | 8.4.2, 2026-07-10 | 3.0.5, 2019-09-17 | 2.1.0, 2019-05-30 | 6.0.1, 2021-05-01 |
| Downloads | 121M | 14.6M | 1.0M | 46k |
| Deps / types / licence | 0 / own (exports typed) / MIT | 0 / `@types/seedrandom` 3.0.8 / MIT | 0 / own / MIT | 0 / own / MIT |
| Algorithm | xoroshiro128+ (recommended), mersenne, xorshift128+, congruential32 (read) | ARC4 (read) | MersenneTwister19937 (read) | not read |
| State | `getState()` array of 4 numbers, `fromState` (snippet, from 6.1.0; v8 not re-verified) | `{state:true}` then `.state()` (read) | no state export; replay via `getUseCount()` + `discard(n)` (read) | not verified |
| API | pure ("never altered in-place", `purify`; read); unsafe in-place variants exist (own) | mutating | mutating | mutating (own) |

- Python counterpart: `numpy.random.Generator` with `bit_generator.state`.

#### 5. Reading the same files from pandas
Verdict: both work with one call each; the YAML 1.1 versus 1.2 split is the real risk.
- CSV: `pd.read_csv(path)` reads empty cells as NaN (read, pandas 3.1.2 docs); too many fields raises by default (`on_bad_lines='error'`); short rows fill with NaN (docs page silent, own from memory). Use `dtype=str` for ID columns.
- YAML: `yaml.safe_load(text)` (PyYAML) is YAML 1.1: `no`, `yes`, `on`, `off` become booleans (own, well known; PyYAML page only lists the topic). ruamel.yaml is 1.2 by default (read). Duplicate keys: PyYAML keeps the last silently (own, unverified).
- Data files should avoid: bare `no/yes/on/off/y/n` and unquoted codes like `NO` (quote all IDs and country codes); leading-zero or `1e3`-like IDs; anchors/aliases and `<<` merge keys (off in yaml 1.2 default, on in PyYAML); multiple documents per file; any `!tag`.

#### Sources
- https://eemeli.org/yaml/
- https://github.com/nodeca/js-yaml , https://raw.githubusercontent.com/nodeca/js-yaml/master/CHANGELOG.md
- https://www.papaparse.com/docs , https://github.com/mholt/PapaParse/blob/master/README.md
- https://csv.js.org/parse/options/ , https://csv.js.org/parse/errors/
- https://zod.dev/error-formatting , https://zod.dev/packages/mini
- https://valibot.dev/guides/introduction/ , https://valibot.dev/guides/issues/
- https://arktype.io/docs/intro/setup
- https://github.com/bryc/code/blob/master/jshash/PRNGs.md , https://prng.di.unimi.it/ , https://www.pcg-random.org/statistical-tests.html
- https://github.com/dubzzz/pure-rand , https://unpkg.com/pure-rand@8.4.2/README.md , https://socket.dev/npm/package/pure-rand/diff/6.1.0 (snippet)
- https://github.com/davidbau/seedrandom , https://github.com/ckknight/random-js
- https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html , https://pyyaml.org/wiki/PyYAMLDocumentation , https://yaml.dev/doc/ruamel.yaml/
- https://advisories.gitlab.com/pkg/npm/papaparse/ , https://security.snyk.io/vuln/SNYK-JS-CSVPARSE-19639017 (snippets)
- Registry and download counts: `npm view`, https://api.npmjs.org/downloads/point/last-week/<name>

### C. Runner and data loading (Sonnet)

Marks: **ran** / **read** / **snippet** / **own**. Scratch tests are in `...\s2-runner\t1\`.

#### 1. Node runs `.ts` directly
Verdict: yes, `node file.ts` works with no flag and no warning, but only for "erasable" syntax (types that can be deleted, leaving valid JavaScript).
- **ran** `node a.ts` (a.ts imports `./b.ts`, uses `import type`) printed `3`, no warning on stderr.
- **ran** fails with `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`: `enum`, `namespace` with runtime code, constructor parameter properties (`constructor(public x)`). Python comparison: like a tool that only deletes annotations and cannot generate new code.
- **ran** import without extension (`'./b'`) fails: `ERR_MODULE_NOT_FOUND`. Must write `'./b.ts'`.
- **ran** `import { add, P } from './b.ts'` where `P` is an interface fails at run time ("does not provide an export named 'P'"). Types need `import type` or `import { type P }`.
- **ran** `.tsx` file with JSX: `ERR_UNKNOWN_FILE_EXTENSION`. **read** docs: ".tsx files are unsupported".
- **read** tsconfig is ignored by Node, so `paths` aliases do not work; only `#`-prefixed subpath imports. Type stripping is Stability 2 (stable) since v25.2.0/v24.12.0; disable with `--no-strip-types`.
- Consequence: Node cannot import the `.ts` files if they use `?raw` imports or YAML; keep those in the browser entry only.

#### 2. Type checker settings that match Node
Verdict: `allowImportingTsExtensions` + `erasableSyntaxOnly` + `verbatimModuleSyntax` make `tsc --noEmit` agree with Node; Vite and Vitest accept `.ts` import paths.
- **ran** no flag: `error TS5097: An import path can only end with a '.ts' extension when 'allowImportingTsExtensions' is enabled`. With the flag: clean.
- **ran** `erasableSyntaxOnly` gives `TS1294` on enum, namespace, parameter property (exactly what Node rejects).
- **ran** `verbatimModuleSyntax` gives `TS1484` for `import { P }` of a type (the runtime error above).
- **ran** GOTCHA: with `moduleResolution: "Bundler"` (the repo's current setting) `import './b'` without extension passes tsc but fails in Node. With `module: "NodeNext"` it errors `TS2835` ("need explicit file extensions"). So use `NodeNext` for `sim/`, or add a lint rule.
- `rewriteRelativeImportExtensions` only matters when emitting `.js`; not needed with `noEmit`. Node docs recommend it anyway (**read**).
- **read** Vite: ".ts files supported out of the box", transpile only, no type check. Vitest 5 uses Vite, so same (**own**, not tested). Vite docs do not mention `allowImportingTsExtensions` (**read**).

#### 3. Alternatives (not needed if section 1 rules are accepted)
Verdict: no extra runner is required; `tsx` is the only maintained general option.
- **ran** `tsx` 4.23.16, modified 2026-12-12, one dependency (esbuild). Adds enums, `.tsx`, extensionless imports, tsconfig `paths`. Node docs name it for full TS support (**read**).
- **ran** `vite-node` 6.0.0, modified 2026-06-15, repo `antfu-collective/vite-node`; its README says it "used to" power Vitest (**read**), so it is no longer Vitest's engine. Adds Vite transforms (`?raw`, `import.meta.glob`) in Node. Not deprecated on npm. Leaning: skip.
- Vitest 5.1.2 (modified 2026-12-16) is already installed and could run a script as a test; clumsy for a CLI (**own**).

#### 4. Data files in the browser
Verdict: Vite gives three ways; none work in plain Node, so the sim should accept file contents as strings.
- **read** `import text from './x.yaml?raw'` returns the file as a string.
- **read** `import.meta.glob('./dir/*.yaml', { query: '?raw', import: 'default' })` returns `{path: () => Promise<string>}`; add `eager: true` to get strings directly.
- **own** fetching from `public/` also works but is async, and needs a runtime URL; no build-time check that the file exists.
- **ran** (Node section 1) Node cannot resolve `?raw` or `import.meta.glob` (`import.meta.glob` is a Vite macro, not JavaScript).
- Common pattern (**own**): `loadData(files: Record<string,string>)` parses and validates strings (pure, in `sim/`); browser entry builds the record with eager glob; runner builds it with `node:fs` `readFileSync`. Tests can use either. A YAML parser is a new dependency (Node has none built in); CSV can be hand-split.
- Glob path must be a literal string, relative to the file or root-absolute like `/data/*.csv` (**snippet**-level; check at build time).

#### 5. Command-line arguments
Verdict: `util.parseArgs` is Stable (Stability 2) in Node 26 and needs no package.
- **read** nodejs.org util page: "Stability: 2 - Stable".
- **ran** `parseArgs({options:{scenario:{type:'string'},turns:{type:'string'},seed:{type:'string'},out:{type:'string'}}})` on `--scenario x --turns 40 --seed 1 --out runs/x.json` gave strings `{scenario:'x',turns:'40',seed:'1',out:'runs/x.json'}`. Numbers arrive as strings; convert yourself.
- **ran** unknown option (`--bogus`) throws `ERR_PARSE_ARGS_UNKNOWN_OPTION` (strict is the default).
- **ran** with script `"sim": "node args.ts"`, `npm run sim -- --turns 40 --scenario x` passes the args after `--` through.

#### 6. Per-folder type checking
Verdict: simplest is several small tsconfig files that `extends` one base, run one after another; project references add output files and build mode that this project does not need.
- **ran** with `types: []` and `lib: ["ES2023"]`: `document` fails `TS2584`, `process` fails `TS2591`. Also `console` fails `TS2584`, because `console` comes from DOM or Node types, so `sim/` could not even `console.log`. Good for purity; the runner prints output instead.
- Option A, separate files (**own**): `tsconfig.sim.json`, `tsconfig.ui.json`, `tsconfig.node.json`; script `tsc --noEmit -p a && tsc --noEmit -p b && ...`. Simple; no up-to-date caching; `ui/` imports `sim/` types, so it must include `sim/` files too (sim is then checked twice, once with each environment; the sim-only run is the strict one).
- Option B, references (**read** typescriptlang.org): need `composite` (forces `declaration`), referenced projects expose `.d.ts` output, `tsc -b` orders and caches, but outputs must exist for editors, plus config overhead. Worth it for big codebases.
- Note: ESLint/typescript-eslint and the editor read the root `tsconfig.json`; it would need to be a solution file or cover everything (**own**).

#### 7. GitHub Actions
Verdict: all three actions are current at the majors below; Node 26 is available.
- **ran** (GitHub API, latest release): `actions/checkout` v7.0.1 (2026-07-20); `actions/setup-node` v7.2.0 (2026-12-02); `astral-sh/setup-uv` v10.4.2 (2026-12-03). Check README uses `actions/checkout@v7`.
- **ran** `actions/node-versions` manifest lists Node 26.15.1, 26.15.0, 26.14.0, so setup-node can install 26.
- **read** setup-node README: `node-version-file` accepts `package.json`, `.nvmrc`, `.node-version`, `.tool-versions`, `mise.toml`.
- **read** npm caching is automatic only if `package.json` has top-level `packageManager` or `devEngines.packageManager` set to npm; otherwise set `cache: 'npm'`. The repo has neither field today.
- **own/unverified** `engines.node` here is `">=26"`; reading a range from `package.json` should resolve to latest 26+, not 26.15.1 exactly. Not tested. A `.nvmrc` with `26.15.1` is the exact option.

#### Sources
- https://nodejs.org/docs/latest-v26.x/api/typescript.html
- https://nodejs.org/docs/latest-v26.x/api/util.html
- https://vite.dev/guide/assets
- https://vite.dev/guide/features
- https://www.typescriptlang.org/docs/handbook/project-references.html
- https://github.com/actions/setup-node (README)
- https://github.com/antfu-collective/vite-node (README)
- npm registry (`npm view`), GitHub releases API, github.com/actions/node-versions manifest

### D. Hungary sources (Sonnet)


Marks: **read** = opened, **snippet** = search text only, **own** = my reasoning. All Eurostat figures were read from the Eurostat dissemination API (`https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/<code>?geo=HU&...&format=JSON`), which is free, needs no key and is the easiest route for the data-authoring step.

#### 1. Which sources publish what
Verdict: Eurostat is the one-stop source for everything budget-related (ESA 2010, EDP, COFOG, taxes, quarterly) and has clear reuse terms; KSH is the original publisher and also CC BY 4.0; the other sources are optional cross-checks.
| Source | Offers for Hungary | Units / language | Reuse terms |
|---|---|---|---|
| Eurostat | `gov_10a_main` (revenue, spending, balance, interest), `gov_10dd_edpt1` (EDP debt, balance), `gov_10a_exp` (COFOG), `gov_10a_taxag` (tax lists), `gov_10q_ggnfa`, `gov_10q_ggdebt`, `nama_10_gdp`, `namq_10_gdp` | HUF million, EUR, % of GDP; English | **read**: reuse authorised, commercial or not, if source acknowledged; cite dataset DOI plus access date; exceptions for third-party material, logos |
| KSH | Original ESA 2010 notifications (EDP, April and October), GDP releases, earnings, STADAT tables | HUF billion, % of GDP; English pages exist | **read** (copyright page, garbled text): CC BY 4.0, source must be credited every time; bespoke extracts are CC BY-NC 4.0; logo and domain need permission |
| MNB | Financial accounts (basis for KSH debt), budget report PDFs | HUF; English | Not found: **unclear** |
| Finance Ministry / State Treasury | Cash-basis budget outturn (central subsystem) | HUF billion; mostly Hungarian, some English press | Not found: **unclear** |
| ÁKK | Central-government debt by instrument | HUF; English | Not found: **unclear** |
| AMECO (EC) | Forecast-based annual series (budget, GDP) | EUR or % GDP; English | Page fetch failed (404): **unverified**; EC reuse policy likely as Eurostat (own) |
| IMF WEO | Projections plus history, GDP, debt, balance | USD, local currency, % GDP; English | **snippet**: download and derivatives allowed with conditions; commercial reuse needs permission; bars LLM training |
| OECD | National accounts, education (PISA), health | English | Fetch blocked (403): **unverified** |

#### 2. Latest complete year per kind of figure
Verdict: 2025 is complete for all headline budget aggregates, GDP, debt, main taxes and the quarterly series; COFOG stops at 2024 (2025 cells empty, **read**). Eurostat budget data were updated 2026-10-21 (autumn EDP); GDP updated 2026-12-18; tax list 2026-11-05.
| Kind of figure | Latest year | Note |
|---|---|---|
| Nominal GDP | 2025 (provisional, `p`) | **read** `nama_10_gdp` |
| Revenue, expenditure, balance, interest (ESA) | 2025 | **read** `gov_10a_main` |
| Debt (Maastricht) | 2025 | **read** `gov_10dd_edpt1` |
| Taxes (VAT, PIT, CIT, contributions, excise) | 2025 | **read** `gov_10a_taxag` |
| COFOG | 2024 only | **read** `gov_10a_exp` shows "no data" for 2025 |
- Own: a 2025 base year works for everything except COFOG; for COFOG use 2024 shares and say so in the data file. Hungary's first 2025 figures are still labelled preliminary by KSH, and revisions happen (see section 3).

#### 3. Headline figures (HUF million, ESA 2010, all **read** from Eurostat)
Verdict: 2025 deficit 4.7% of GDP, debt 74.4%, interest 3.8% of GDP; 2024 is complete and slightly more settled.
| Figure | 2024 | 2025 |
|---|---|---|
| GDP, current prices | 81,506,281 | 87,307,647 (p) |
| Revenue | 34,283,733 (42.1%) | 37,447,425 (42.9%) |
| Expenditure | 38,469,294 (47.2%) | 41,592,419 (47.6%) |
| Balance | -4,185,561 (-5.1%) | -4,144,994 (-4.7%) |
| Gross debt | 59,866,586 (73.5%) | 64,923,071 (74.4%) |
| Interest | 3,970,562 (4.9%) | 3,306,551 (3.8%) |
| Real GDP growth | 0.7% | 0.7% (p) |
Revenue by tax, % of GDP (`gov_10a_taxag` / `gov_10a_main`, **read**): 
| Tax | 2024 | 2025 |
|---|---|---|
| VAT (D211) | 9.2 | 9.5 |
| Personal income tax (D51A_C1) | 5.6 | 5.6 |
| Corporate income tax (D51B_C2) | 1.6 | 1.5 |
| Employees plus employers social contributions (D61 net) | 10.5 | 10.7 |
| Excise and consumption taxes (D214A) | 2.0 | 1.9 |
| Other product taxes (D214I general turnover 2.5/2.4, sector taxes) | see D214 6.2 | D214 5.9 |
COFOG % of GDP (**read**, `gov_10a_exp`, 2023 / 2024): social protection 12.3 / 12.3; general public services 10.1 / 10.0 (includes interest); economic affairs 9.5 / 7.7; education 4.6 / 4.9; health 4.7 / 4.7; recreation and culture 2.6 / 2.5; defence 1.8 / 2.0; public order 1.7 / 1.8; housing 1.6 / 1.0; environment 0.6 / 0.4; total 49.5 / 47.1.
- **Conflicts:** (a) The Eurostat COFOG total for 2024 is 47.1% but `gov_10a_main` gives 47.2% (rounding or vintage). (b) KSH April 2026 (**read**, https://www.ksh.hu/en/first-releases/krm/ekrm2512.html): 2025 revenue 37,082, expenditure 41,141, deficit 4,059, debt 64,912 (74.6%). KSH October 2026 (**read**, https://www.ksh.hu/government-finance): revenue 37,447, expenditure 41,592, deficit 4,145, debt 64,923 (74.4%). Same year, revised in six months, so use the October figures. (c) GDP 2025: KSH first estimate 86,893 (**snippet**), 87,046 (**snippet**, HIPA), Eurostat 87,308 (**read**, Dec 2026); real growth was 0.4% first, now 0.7%. (d) Cash basis (**snippet**, Ministry via press): central-subsystem cash deficit 2025 HUF 5,738.7 bn, which is larger than the ESA 4,145 bn deficit because cash and accrual differ (EU transfer timing alone added 248 bn); do not mix the two.
- Own: the interest bill fell from 4.9% to 3.8% of GDP between 2024 and 2025; the cause was not checked.

#### 4. Statutory rates
Verdict: standard rates are stable across 2024 to 2026; the picture changes through exemptions, not rates.
| Item | Rate | Source |
|---|---|---|
| VAT standard / reduced | 27% / 18% and 5% | **read** PwC https://taxsummaries.pwc.com/hungary (reviewed 1 Jul 2026) |
| Personal income tax | 15% flat | **read** PwC |
| Corporate income tax | 9% (rates unchanged in autumn 2025 package) | **read** PwC; **snippet** KPMG |
| Employer social contribution tax | 13% in 2026 | **read** https://taxsummaries.pwc.com/hungary/individual/other-taxes (2024 and 2025 rate not read; own memory says 13%) |
| Employee social security | 18.5% | **read** same page, no year given |
- Exemptions: mothers of three children are PIT-exempt since 1 Oct 2025 (**snippet**); mothers of two under 40 exempt from 2026, widening by age to all ages by 2029 (**snippet**, Bloomberg Tax, Hungary Today); under-25s exempt up to a monthly cap, HUF 104,061 net in 2026 (**snippet**, PwC); child allowance per child HUF 133,340 a month from 2026 (**read**, Portfolio). All of these matter for PIT-revenue realism: the base-year 2025 picture lacks most of the two-child exemption.
- Special sector taxes (**read**, Portfolio 2026): bank tax 8%/20%, retail tax up to 4.5%, energy supplier tax 41% to 31% in 2026. Big in Hungary, absent from simple rate lists.

#### 5. Non-budget indicators (all Eurostat API, **read**, 2024 / 2025 unless noted)
Verdict: Eurostat has all of these annually through 2025 except life expectancy, emissions, crime and healthcare access.
| Indicator | Code | Value |
|---|---|---|
| Unemployment, 15-74, % | `une_rt_a` | 2024 4.5; 2025 4.4 |
| Employment rate, 20-64, % | `lfsi_emp_a` | 81.1; 81.1 |
| HICP inflation, annual avg % | `prc_hicp_aind` (discontinued, successor `prc_hicp_ainr`) | 3.7; 4.4 |
| At-risk-of-poverty-or-exclusion, % | `ilc_peps01n` | 19.3; 19.5 |
| Below-60%-median poverty rate | `ilc_li02` (my filter choice unsure: values 18.1; 20.6 or 14.3; 14.0) | **unclear** |
| Gini, disposable income | `ilc_di12` | 28.0; 29.5 |
| Life expectancy at birth, years | `demo_mlexpec` | 76.8 (2024), 2025 not yet |
| Early school leavers 18-24, % | `edat_lfse_14` | 10.3; 9.3 |
| Greenhouse gases, Mt | `env_air_gge` | 53.7 (2024), 2025 not yet |
| Population 1 Jan | `demo_gind` | 9,539,502 (2025); 9,488,428 (2026) |
| Net migration (crude rate) | `demo_gind` | 0.4; 0.1 per 1,000 |
| Homicide / robbery per 100k | `crim_off_cat` | 0.69 / 6.94 (2024) |
- Wages: no annual figure read; KSH monthly releases give full-time gross about HUF 693,000 in Jul-Oct 2025 (**snippet**, https://www.ksh.hu/en/first-releases/ker/eker2510.html); use a full-year table (STADAT mun0240) when authoring.
- PISA: 2022 about 473 maths, 473 reading, 486 science (**snippet**, Statista); OECD has a PISA 2025 Hungary note dated 8 Sep 2026 (**snippet**), scores not read. Healthcare access: `hlth_silc_08` returned no data for Hungary; no candidate found.
- Real GDP growth 2024 0.7%, 2025 0.7% (p) (**read** `nama_10_gdp`).

#### 6. Quarterly data
Verdict: yes for everything the game needs. Eurostat `gov_10q_ggnfa` (balance, % of GDP, unadjusted, **read**): 2025 Q1 -7.1, Q2 +0.3, Q3 -4.2, Q4 -8.0; 2026 Q1 -10.4 (p), Q2 -3.3 (p). `gov_10q_ggdebt` (debt, % GDP, **read**): 75.2, 75.8, 74.6, 74.4 in 2025; 77.6 and 75.6 for 2026 Q1 and Q2 (p). `namq_10_gdp` quarterly nominal GDP (**read**): 2026 Q1 19.76 tn, Q2 22.89 tn, Q3 23.55 tn HUF. The balance is strongly seasonal (large Q4 deficit, tax-timing quarters), so a flat quarterly split of annual figures will not match reality. KSH also publishes half-year deficits; first half of 2026 was 6.2% of GDP (**snippet**).

#### Not verified
Reuse terms for MNB, ÁKK, Ministry, OECD, AMECO; IMF WEO Hungary values; COFOG release date for 2025; the 2024 and 2025 employer contribution rate source; official full-year 2025 average wage; PISA scores; the ESA to cash reconciliation. Leaning: base year 2025 with COFOG at 2024; take every figure from Eurostat (one licence, one API) and cite KSH as the original publisher.

#### Sources
- https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ (datasets named above)
- https://ec.europa.eu/eurostat/help/copyright-notice
- https://www.ksh.hu/government-finance ; https://www.ksh.hu/copyright
- https://www.ksh.hu/en/first-releases/krm/ekrm2512.html
- https://www.ksh.hu/s/en/publications/notification-of-balance-and-debt-of-the-general-government-sector-first-edp-notification-in-2026/index.html
- https://taxsummaries.pwc.com/hungary ; https://taxsummaries.pwc.com/hungary/individual/other-taxes ; https://taxsummaries.pwc.com/Hungary/Individual/Deductions
- https://www.portfolio.hu/en/economy/20260101/this-is-how-hungarians-will-pay-taxes-in-2026-808550
- https://www.imf.org/en/about/copyright-and-terms


## Research for round 2

Four look-ups, 2026-12-19. Marks: **ran** = downloaded and computed on this PC; **read** = the page was opened; **snippet** = search-result text only. The main thread read all four reports in full. "Leaning" lines are an agent's opinion. Paths such as `data\` and `scripts\` refer to the agents' temporary folders, which are not kept.

### E. Work and pay, spending power, living standards, taxes (Sonnet)


Method tags: **ran** = downloaded and computed here (Eurostat JSON API, KSH STADAT CSV); **read** = page opened; **snippet** = search text only. All numbers below are **ran** unless tagged. Raw outputs: `stats.txt`, `data/`, scripts in `scripts/`.

Definitions used. MAC = mean absolute yearly change of the level (percentage points for rates). "4y rise/fall" = largest increase / decrease of the value between year t and t+4 (one term), inside 2005–2025. For money series the stats are on share of GDP (pp) and on the yearly nominal % change. "No fall" or "no rise" means every 4-year window moved the other way. Dates are the data year, not the release year.

#### Verdict
- **Complete 2005–2025 and usable:** 7 (HICP/CPI), 8 AROPE (two definitions, break 2015), 9 AROP, 10 Gini and S80/S20, 12 housing cost overburden (Eurostat only, noisy), 14 tax revenues, 4 compensation/wages, 5 household consumption, 13 gross operating surplus (Eurostat only; KSH gives net only), 3 earnings (KSH 1992–2025).
- **Shorter than 2005:** 1 unemployment and 2 employment rate: current KSH/Eurostat series begin **2009**. Eurostat's older dataset (lfsa_urgan, lfsa_ergan) reaches back to 2004 but is on an older population base and differs from the current series up to 2013 (see conflicts).
- **Short or broken:** 8 AROPE and 11 severe material and social deprivation (SMSD) are new-definition from 2015 only. Older definitions exist as archive tables (KSH ele0002 AROPE, ele0005 severe material deprivation; different definition, not comparable). The 2019 break flag (Eurostat) applies to Gini, S80/S20, AROP, SMSD, HCOB, AROPE.
- **Weak:** 6 real household disposable income: per-capita real growth exists (Eurostat nasa_10_ki, KSH gdp0034) but no clean level in forint per head; the KSH index 1960=100 is real income per capita (gdp0003). 11 SMSD (short, fell from 24% to 8.5%). 12 HCOB (total: 3.7 in 2020, 2.7 in 2021, 8.1 in 2022, 5.3 in 2025; the below-poverty-line subgroup swings 9.8–49.4; cause not examined). The special-sector taxes (item 14) are not published as one total; items were summed by me.
- **Year labelling trap:** KSH living-standards tables use the *income reference year*; Eurostat uses the *survey year* (one year later). KSH "2024" = Eurostat "2025". KSH already has one more point (its 2025 = Eurostat 2026).
- Reuse: KSH states CC BY 4.0 as default licence for website tables (**snippet**: https://www.ksh.hu/copyright_eng; data files made on individual request are CC BY-NC 4.0). Eurostat reuse licence not checked here.

#### 1–4 Work and pay

| # | Series | Source / code / filter / unit | 2025 (status) | 2005–2025 min, max | MAC | 4y rise, 4y fall |
|---|---|---|---|---|---|---|
| 1 | Unemployment rate 15–74 | KSH mun0001 (https://www.ksh.hu/stadat_files/mun/en/mun0001.html); Eurostat `une_rt_a` unit PC_ACT, sex T, age Y15-74; % of labour force | 4.4 (KSH and ES equal; not flagged provisional; ES flags a break at 2018) | 2009–2025: min 3.3 (2019), max 10.8 (2010). ES older set lfsa_urgan 2005–2025: min 3.4 (2019), max 11.2 (2010) | 0.68 (2009+); 0.72 (older set) | +0.8 (2019→2023); −5.8 (2013→2017). Older set: +3.7 (2006→2010), −6.0 (2013→2017) |
| 2a | Employment rate 20–64 | Eurostat `lfsi_emp_a` EMP_LFS, PC_POP, Y20-64; (KSH has no 20–64 headline in mun0001) | 81.1 | 2009–2025: min 62.2 (2010), max 81.1 (2024); older set lfsa_ergan 2005–2025: min 59.9 (2010), max 81.1 | 1.21 | +10.2 (2013→2017); no fall in 2009+ (smallest +2.2, 2021→2025); older set −2.7 (2006→2010) |
| 2b | Employment rate 15–64 (KSH headline) | KSH mun0001 col 3; Eurostat lfsi_emp_a Y15-64 | 75.1 (equal in both) | 2009–2025: min 57.0 (2010), max 75.1 (2024, 2025) | 1.18 | +10.1 (2013→2017); no fall |
| 3a | Avg gross monthly earnings, full-time, HUF | KSH mun0191 (1992–2025), mun0001, mun0046; | 705 014 (2024: 646 635). 2005: 158 343 | yearly nominal change: min +0.6% (2009), max +17.6% (2022) | 2.39 pp | +9.5 pp (2013→2017); −8.2 pp (2005→2009) |
| 3b | Avg net monthly earnings, HUF | KSH mun0191 | 486 801 (2024: 444 938); 2005: 103 149 | nominal change: min +1.8% (2009), max +18.2% (2022) | 3.27 pp | +8.3 (2014→2018); −8.3 (2005→2009) |
| 3c | Real earnings index, previous year=100 | KSH mun0191 (gross and net deflated by CPI) | gross 104.4, net 104.8 | gross: min −3.5 (2009), max +10.3 (2017); net: min −4.6 (2007), max +10.3 (2017) | gross 2.99; net 3.69 | gross +8.6 (2013→2017), −11.3 (2019→2023); net +10.8 (2012→2016), −11.5 (2019→2023) |
| 4a | Compensation of employees D1, bn HUF | Eurostat `nama_10_a10` na_item D1, nace TOTAL, CP_MNAC (÷1000); domestic concept | 38 232 (provisional, flag p). 2005: 10 425; 2024: 35 220 | share of GDP: min 40.7% (2021), max 46.2% (2005); yearly nominal growth: min −3.6% (2009), max +18.9% (2022) | 0.66 pp of GDP; growth 3.27 | GDP share +3.1 (2021→2025), −2.4 (2017→2021) |
| 4b | Wages and salaries D11, bn HUF | Eurostat nama_10_a10 D11 | 34 264 (p). 2005: 8 144; 2024: 31 618 | share of GDP: min 33.6% (2015), max 39.3% (2025); growth: min −2.2% (2009), max +21.1% (2022) | 0.62 pp; growth 3.53 | GDP share +3.5 (2021→2025), −2.0 (2011→2015) |
| 4c | KSH household-sector version | KSH gdp0033 (https://www.ksh.hu/stadat_files/gdp/en/gdp0033.html) | D1 39 606; wages 35 419 (2024: 36 582 / 32 765) | n/a | | volume index of wages 2025: 103.5 |

Publication: KSH mun0001 "last updated 27 Aug 2026"; mun0191 "27 Feb 2026" (earnings annual, about end of February); gdp tables "1 Oct 2026" (**read**). Eurostat nama_10_a10 updated 2026-12-18.
Breaks: KSH mun0001 and mun0191 carry "Break in series" footnotes (which years not extracted). Eurostat flags break 2018 on unemployment/employment.

#### 5–7 Spending power

| # | Series | Source / filter / unit | 2025 | 2005–2025 stats | MAC | 4y rise / fall |
|---|---|---|---|---|---|---|
| 5a | Household final consumption, current prices, bn HUF | KSH gdp0008 (HH only): 43 511 (2024: 39 838). Eurostat `nama_10_gdp` P31_S14_S15 CP_MNAC (HH + NPISH): 45 502 (p) (2024: 41 629) | see left | share of GDP (ES): min 48.5% (2021), max 54.0% (2005), 2025 = 52.1%; yearly nominal growth: min −2.5% (2009), max +22.9% (2022) | 0.99 pp of GDP; growth 3.73 | GDP share +3.6 (2021→2025), −3.7 (2012→2016) |
| 5b | Household consumption, volume change (prev. year =100) | KSH gdp0009 col "Household final consumption expenditure" | 102.9 | 2005–2025: min 93.5 (2009), max 106.7 (2024); 2023: 97.5 | (not computed) | |
| 6a | Real adjusted gross disposable income of households, per inhabitant, growth % | Eurostat `nasa_10_ki` B7G_R_HAB_GR (S14_S15, PC); also index 2010=100 (B7G_R_HAB_2010) | +2.51% (index 171.9; p) | min −4.16% (2007), max +7.18% (2021) | 2.89 pp | +7.8 (2007→2011), −7.9 (2005→2009) |
| 6b | Real disposable income volume index (not per capita), previous year=100 | KSH gdp0034 "Disposable income" / "Adjusted disposable income" | 101.3 / 101.7 | disposable: min −4.4 (2007), max +8.1 (2021); adjusted: min −5.1 (2007), max +7.1 (2021) | 3.72 / 3.33 | disposable +8.1 (2007→2011), −8.6 (2005→2009) |
| 6c | KSH real income per capita index 1960=100 | KSH gdp0003 | 464 (consumption index 437) | yearly change min −4.1% (2007), max +8.0% (2021) | 3.58 | +8.3 (2007→2011), −9.1 (2005→2009) |
| 6d | Nominal disposable income, households, bn HUF | KSH gdp0033 "Disposable income" | 53 266 (2024: 49 723) | | | |
| 7a | HICP annual average inflation, % | Eurostat `prc_hicp_aind` RCH_A_AVG, CP00 | 4.4 (not flagged) | min 0.0 (2014), max 17.0 (2023) | 2.42 | +13.6 (2019→2023); −5.3 (2012→2016) |
| 7b | National CPI, annual average, previous year=100 | KSH ara0002 col Total / ara0001 | 104.4 | min −0.2% (2014), max +17.6% (2023) | 2.51 | +14.2 (2019→2023); −5.3 (2012→2016) |

Publication: CPI/HICP annual averages in January/February (ara0002 "last updated 13 Jan 2026"); HICP ES updated 2026-02-06. Eurostat flags 2025 as provisional for national accounts and sector accounts.
Eurostat HICP 2022–2023: 15.3, 17.0; KSH CPI 2023: 17.6 (max of the KSH series).

#### 8–12 Living standards

Eurostat time = survey year; KSH ele tables = reference year (Eurostat year −1).

| # | Series | Source / filter / unit | Latest | Range | MAC | 4y rise / fall | Break |
|---|---|---|---|---|---|---|---|
| 8 | AROPE, % | Eurostat `ilc_peps01n` PC, TOTAL, T; KSH ele0033 (EU2030 definition) | ES 2025 = 19.5; KSH ref-2025 = 18.3 (KSH ref-2024 = 19.5 = ES 2025) | ES 2015–2025 only: min 18.8 (2022), max 30.6 (2015); KSH 2015–2025: 18.3 (2025)–28.6 (2015). Old definition 2004–2018 ref years in KSH ele0002 (total e.g. 32.1, 31.4,…, peak 34.8 in 2012, archive table): not re-computed | 1.47 | no rise (smallest −0.1, 2020→2024); −9.5 (2015→2019) | 2019 flag |
| 9 | AROP (60% median), % | Eurostat `ilc_li02` PC, TOTAL, T, rskpovth B_60, statinfo MED_EI; KSH ele0033, ele0004 | ES 2025 = 14.0; KSH ref-2025 = 14.2 | ES 2005–2025: min 12.3 (2007), max 15.9 (2006) | 0.72 | +2.7 (2010→2014); −3.6 (2006→2010) | 2005 and 2019 flags |
| 10a | Gini, equivalised disposable income | Eurostat `ilc_di12` TOTAL; KSH ele0009 | ES 2025 = 29.5; KSH ref-2025 = 29.4 (ref-2024 = 29.5) | ES: min 24.1 (2010), max 33.3 (2006); the 2006 spike is also in KSH | 1.44 | +4.5 (2010→2014); −9.2 (2006→2010) | 2019 flag |
| 10b | S80/S20 | Eurostat `ilc_di11` RAT; KSH ele0009 | ES 2025 = 4.68; KSH ref-2025 = 4.9 | ES: min 3.41 (2010), max 5.48 (2006) | 0.27 | +0.92 (2010→2014); −2.07 (2006→2010) | 2005 and 2019 flags |
| 11 | SMSD, % | Eurostat `ilc_mdsd11` PC TOTAL T; KSH ele0035, ele0033 | ES 2025 = 8.5; KSH ref-2025 = 6.8 | ES 2015–2025: min 8.5 (2025), max 24.1 (2015) | 1.80 | no rise (−0.5); −13.3 (2015→2019) | 2019 flag |
| 12 | Housing cost overburden, % of population | Eurostat `ilc_lvho07a` PC, TOTAL, T, rskpovth TOTAL | 5.3 (2025) | min 2.7 (2021), max 18.1 (2005) | 2.22 | +5.4 (2009→2013); −9.2 (2005→2009) | 2019 flag. Not in the KSH tables I scanned |

Publication: Eurostat ilc tables updated Dec 2025/2026 (ilc_di12 on 2026-11-12, others 2026-12-08); KSH ele tables "last updated 5 Nov 2026". Gap 2005–2014 of AROPE/SMSD is covered only by the old definition.

#### 13 Corporate profit base
- Eurostat `nasa_10_nf_tr` (unit CP_MNAC, direct RECV, na_item B2A3G = gross operating surplus and mixed income): S11 non-financial corporations 2025 = 16 654 bn (p); 2024 = 16 475; 2005 = 4 533. S12 financial corporations 2025 = 1 809 bn; 2024 = 1 782.
- S11 share of GDP: min 19.1% (2025), max 25.0% (2015); 2025 = 19.1%. MAC 0.87 pp; 4y rise +3.1 (2011→2015); 4y fall −3.5 (2021→2025). Yearly nominal change: min −4.8% (2009), max +19.4% (2023); MAC 8.3 pp.
- KSH gdp0015 gives only **net** operating surplus, S11: 2025 = 6 305 bn (2024: 6 837); gross not in that table (checked row list). KSH page https://www.ksh.hu/stadat_files/gdp/en/gdp0015.html.

#### 14 Tax revenue, general government, bn HUF (KSH gdp0026, national classification; https://www.ksh.hu/stadat_files/gdp/en/gdp0026.html; same figures as Eurostat `gov_10a_taxag` for VAT, PIT, corporate, SC)

| Tax | 2024 | 2025 | %GDP 2025 | %GDP range 2005–2025 | 4y rise / fall (pp of GDP) |
|---|---|---|---|---|---|
| VAT (D211) | 7 506 | 8 329 | 9.54 | 7.40 (2006)–10.15 (2022) | +1.49 / −0.46 |
| Personal income tax (D51M_01) | 4 563 | 4 882 | 5.59 | 4.06 (2021)–7.47 (2008) | +1.53 / −2.26 |
| Corporate income tax (D51O_01) | 1 137 | 1 139 | 1.30 | 1.06 (2013)–2.08 (2016) | +0.90 / −0.96 |
| All corporate-profit taxes (D51O, incl. financial-sector extra tax and global minimum tax) | 1 296 | 1 351 | 1.55 | 1.13 (2011)–2.72 (2007) | +0.87 / −1.59 |
| Employers' social contribution tax (D611C_01, "szocho"; series from 2012) | 3 267 | 3 580 | 4.10 | 3.81 (2023)–7.70 (2016) | +0.04 / −2.67 |
| Employers' actual social contributions (D611) | 3 393 | 3 733 | 4.28 | 3.96 (2023)–9.53 (2008) | +0.33 / −3.06 |
| Employees' compulsory social contributions (D613CE) | 4 959 | 5 398 | 6.18 | 2.31 (2005)–6.18 (2025) | +1.93 / no fall |
| Excise and consumption taxes (D214A) | 1 653 | 1 672 | 1.92 | 1.86 (2023)–3.44 (2009) | +0.31 / −0.77 |
| Local business tax (D214I_01, for scale) | 1 349 | 1 411 | 1.62 | 1.35–1.78 | |
| Total tax receipts (ODA) | 20 144 | 21 478 | 24.60 | 23.05 (2021)–25.95 (2009) | +1.98 / −2.30 |
| Taxes + social contributions (ODB) | 28 610 | 30 731 | 35.20 | 33.46 (2021)–39.18 (2008) | +2.37 / −4.25 |

Special sector and extra taxes (no published total; items below listed, my own sum): financial transaction fee 437 / 580; retail special tax 265 / 284; extra tax on financial institutions 159 / 163; income tax on energy suppliers 192 / 170; surtax energy suppliers 87 / 29; surtax pharma 29 / 4; insurance tax 269 / 218; telephone tax 113 / 60; public health product tax 90 / 90. **Sum of these nine: 2024 = 1 640 bn, 2025 = 1 598 bn** (about 1.8% of 2025 GDP). Which items count as "special sector taxes" is my choice, not a KSH category.

Implied effective rates (revenue / base, in %); bases: HH consumption (item 5), D1/D11 (item 4), gross operating surplus (item 13). Statutory rate in brackets.

| Tax / base | 2005 | 2010 | 2015 | 2020 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|---|
| VAT / Eurostat P31 (HH + NPISH) [27] | 15.2 | 16.2 | 19.4 | 19.5 | 19.1 | 18.0 | 18.3 |
| VAT / KSH HH consumption only [27] | 15.7 | 16.6 | 20.1 | 20.4 | 20.0 | 18.8 | 19.1 |
| PIT / Eurostat D1 [15] | 13.9 | 14.4 | 11.6 | 12.4 | 13.0 | 13.0 | 12.8 |
| PIT / Eurostat D11 wages [15] | 17.8 | 17.8 | 14.5 | 14.3 | 14.4 | 14.4 | 14.3 |
| PIT / KSH household-sector D1 [15] | 13.9 | 14.2 | 10.9 | 11.9 | 12.5 | 12.5 | 12.3 |
| CIT / Eurostat GOS S11 [9] | 10.3 | 5.5 | 6.2 | 5.2 | 6.7 | 6.9 | 6.8 |
| CIT / GOS S11+S12 [9] | 9.5 | 5.2 | 5.9 | 4.8 | 6.2 | 6.2 | 6.2 |
| All corporate taxes D51O / GOS S11+S12 | 9.5 | 5.0 | 6.2 | 4.9 | 6.9 | 7.1 | 7.3 |
| Employer SC tax / Eurostat D11 [13] | n/a | n/a | 22.1 | 13.8 | 10.2 | 10.3 | 10.5 |
| Employer SC tax / D1 [13] | n/a | n/a | 17.7 | 12.0 | 9.2 | 9.3 | 9.4 |
| Employee SC D613CE / D11 [18.5] | 6.4 | 10.5 | 15.1 | 15.6 | 15.6 | 15.7 | 15.8 |

Caution (fact, not cause): the numerators are cash/ESA revenue of the whole general government; D613CE covers all compulsory employee contributions; the bases are totals including exempt parts, so effective rates are below statutory ones. The employer rate series changes level because the statutory rate changed during the period (22.1% in 2015 vs 13% now in the data). I did not check the statutory rate history.

#### Conflicts between sources
- Living-standards year labels: KSH reference year = Eurostat survey year − 1 (verified: AROPE KSH 2015 = 28.6 = ES 2016; KSH 2024 = 19.5 = ES 2025; Gini KSH 2024 = 29.5 = ES 2025).
- Latest year: Eurostat 2025 / KSH 2025 differ: AROPE 19.5 vs 18.3; AROP 14.0 vs 14.2; SMSD 8.5 vs 6.8; Gini 29.5 vs 29.4; S80/S20 4.68 vs 4.9 (S80/S20 KSH rounded to one decimal). These are different survey waves, not disagreements.
- Unemployment, Eurostat old set `lfsa_urgan` vs current: 2009 10.0 vs 9.7; 2010 11.2 vs 10.8; 2011 11.0 vs 10.7; 2012 11.0 vs 10.7; 2013 10.2 vs 9.8; equal from 2014. Employment 20–64: old set 60.1 / 59.9 / 60.4 / 61.6 / 63.0 (2009–2013) vs current 62.5 / 62.2 / 62.8 / 63.8 / 65.2; equal from about 2014. Pre-2009 data exist only in the old set. Reason (population revision) is not verified here.
- Household consumption: KSH (HH only) 43 511 bn vs Eurostat (HH + NPISH) 45 502 bn in 2025; difference = KSH NPISH transfers in kind 1 990 bn (checked: sums exactly).
- Compensation of employees 2025: Eurostat domestic 38 232 bn vs KSH household sector 39 606 bn (resident concept). Wages and salaries 34 264 vs 35 419.
- HICP 2023 17.0 vs national CPI 17.6; 2025 both 4.4; 2014 0.0 vs −0.2.
- Tax figures: KSH gdp0026 and Eurostat gov_10a_taxag agree for 2024–2025 on VAT (8 329 154), PIT (4 882 262), corporate D51B_C2 (1 350 986 = KSH D51O), D611 (3 732 511), D613CE (5 398 172), D214A (1 672 026).
- Gini 2006 spike (33.3) and S80/S20 5.5 appear in both KSH (ref 2005) and Eurostat (2006); it is a published value, treat as a data oddity or break.

#### Unverified / not done
- Exact KSH break years (footnotes exist; years not extracted). Eurostat flags used above.
- Statutory-rate history, release calendar dates beyond the "last updated" stamps, and Eurostat's reuse licence were not checked.
- Rows of KSH tables with 2025 flagged "preliminary" were not read cell by cell; Eurostat flags 2025 national accounts and sector accounts as provisional (p).
- Cause of the HCOB jump 2021→2022 and of the pre-2014 gap between old and new labour series.
- Special sector taxes: no official total; my selection of nine items.
- Net lending, imputed rent and other non-listed bases were not examined.

### F. Health, education, public order (Sonnet)


Mark key: **ran** = downloaded and computed here; **read** = page opened; **snippet** = search-result text only.
All numbers marked ran come from files in `data\` (Eurostat JSON via the statistics API; KSH STADAT CSV via `https://www.ksh.hu/stadat_files/<topic>/hu/<code>.csv`). Scripts: `scripts\stats.py`, `scripts\kstats.py`. Raw output: `data\stats_out.txt`.
Stats window 2005–2025 (or as far back as the series goes). "4y rise/fall" = largest increase / decrease between year t and t+4 (consecutive yearly values required). Mean abs. change = mean of |year-to-year change|. Today is 2026-12-19.

#### 1. Verdict (series that are real, yearly, reach 2024/2025 and visibly move within four years)

| Theme | Verdict | Which |
|---|---|---|
| Health | **Yes** | Self-rated health good/very good (KSH 4.1.1.37 / Eurostat `hlth_silc_02`, to 2025, +9 pp since 2008, mean change 1.4 pp/yr, break flag 2019); life expectancy (KSH to 2025; moves ~0.4 yr/yr, +3.0 in 2021→25 is pandemic rebound); working doctors per 10,000 (KSH to 2025, +7.0 in 2020→24); healthy life years (to 2025, mean change 0.5–0.7 yr/yr, but flat 2023–25). Public health spending (COFOG) moves but is an input, not an outcome. |
| Health, weaker | Partly | Infant mortality (to 2025; noisy, ±0.5 random year to year); unmet need for care (Eurostat has Hungary after all, to 2025, but values are 1–2 % and floor-bound); avoidable mortality (ends 2023, big 2021 spike); GP count (steady fall, −436 in 2021→25). |
| Education | **Yes** | Early leavers (to 2025, −2.7 pp in 2021→25); NEET 15–29 (to 2025, −5.1 pp 2013→17); tertiary attainment 25–34 (to 2025, +6.4 pp 2008→12, flat-ish since 2014); teachers' pay relative to graduates (KSH, 2021–2025 only: 61.6 → 78.8 %). PISA moves a lot between rounds but only every 3 years (2025 round exists). |
| Education, flat | No | Pupil–teacher ratio (10.5–11.2 over 2013–24). |
| Public order | **Yes** | KSH registered crimes per 100,000 aged 14+ (2009–2025, 2025 = 2,267; fell 5,501 → 1,834 in 2012→21, rose to 2,820 in 2024, back to 2,267). Robbery per 100,000 (Eurostat, to 2024) fell fast to 2017 then flat ~5.5–7. Homicide moves in a low band. |
| Public order, weaker | Partly | EU-SILC "crime/violence in area" (to 2023, **no values for 2021 and 2022** in file; 12.4 % → 4.8 % 2005→18, flat since); burglary and serious assault in Eurostat stop at 2015. |

Missing for Hungary (not found): hospital waiting-list **yearly series** (NEAK has a live query tool and press reports only; see 5); vacant GP practices as an official yearly table (only press quoting NEAK); clear-up rate (not found); teachers' pay before 2021 (not in the KSH table); PISA mean scores for 2009/2012/2015/2018 from a primary source (OECD site blocked, HTTP 403).

#### 2. Health table

| # | Series | Source / code / filter | Unit | Latest | Min (yr) – Max (yr), 2005+ | Mean abs. change | Largest 4y rise / fall | Flags, breaks, publication |
|---|---|---|---|---|---|---|---|---|
| 1 | Life expectancy at birth, total | KSH STADAT 22.1.1.9 `nep0009` (col. total); `https://www.ksh.hu/stadat_files/nep/hu/nep0009.html`. Eurostat `demo_mlexpec`, A.YR.Y_LT1.T.HU | years | KSH **77.10 (2025)**; Eurostat 76.8 (2024, no flag) | KSH 72.76 (2005) – 77.10 (2025) | 0.43 (KSH) / 0.47 (ES) | KSH: +3.0 (2021→25); −1.67 (2017→21) | KSH updated 2026-08-31 (**ran/read**). Eurostat flag `b` on 2012, 2014. ES 2024 = 76.8, KSH 2024 = 76.64 (revised/different method, see 6). |
| 2 | Healthy life years at birth | KSH 4.1.1.44 `ege0041` (men, women separately); `…/ege/hu/ege0041.html`. Eurostat `hlth_hlye`, sex=T, hlth_hle=HLY_Y0, unit=YR | years | KSH 2025: men 62.3, women 64.2. Eurostat total 63.3 (2024) | ES 53.2 (2005) – 63.6 (2023); KSH men 54.7 (2006) – 62.6 (2023); women 57.5 – 64.7 (2023) | ES 0.68; KSH men 0.62, women 0.51 | ES +3.8 (2005→09); no fall >0 (min 0.0). Last 3 yrs flat/slightly down | KSH updated 2026-07-15. Eurostat flag `b` 2022. Based on EU-SILC health question. **ran** |
| 3 | Avoidable mortality, preventable + treatable | Eurostat `hlth_cd_apr`, mortalit=TOTAL/PRVT/TRT, sex=T, icd10=TOTAL, unit=RT (rate); updated 2026-03-17. KSH: not found | rate per 100,000 (standardisation not confirmed from file; label says "Rate") | **2023**: total 472.67 (prev. 300.35, treat. 172.31) | total 472.67 (2023) – 641.22 (2021) | 34.2 | +134.5 (2017→21, COVID); −41.1 (2012→16) | Series 2011–2023 only; no flags. 2021 spike is COVID. **ran** |
| 4 | Self-reported unmet need for medical care | Eurostat `hlth_silc_08`, quant_inc=TOTAL, age=Y_GE16, sex=T, reason=TXP_TFAR_WLIST (too expensive/far/waiting list). **Hungary IS present** (2008–2025). Also `hlth_silc_08b` (2021–2025) | % of persons 16+ | **1.4 (2025)** (too expensive alone 0.3; waiting list alone 1.1) | 0.7 (2020) – 3.4 (2008) | 0.42 | +0.8 (2010→14); −1.7 (2014→18) | Flag `b` 2019 (EU-SILC break). `hlth_silc_08b` is flagged `u` (low reliability) in 2025 values. Lowest income quintile: 7.4 (2014) → 1.3 (2025). Waiting-list share rose 0.3 (2020) → 1.1 (2025). **ran** |
| 5 | Share rating health good/very good | KSH 4.1.1.37 `ege0034` (counts, thousands); Eurostat `hlth_silc_02`, levels=VG_G, age=Y_GE16, sex=T, isced11=TOTAL | % of persons 16+ | **64.4 (2025)** (KSH counts give 5,049.6/7,843.4 = 64.4 %) | 55.2 (2008) – 65.2 (2023) | 1.4 | +6.7 (2019→23); −0.2 (2021→25) | Break `b` in 2019 (jump 60.7 → 58.5 → 62.3 around it). KSH updated 2026-07-15. **ran** |
| 6 | Hospital waiting lists / times | NEAK query tool `https://varolista.neak.gov.hu/varolista_pub/...` (live snapshot, per list per hospital: people waiting, treated in last 6 months, median/average wait). No yearly series file found | people / days | Press (snippet): ~32,000 waiting >60 days Jan 2025; hip replacement avg 200 days (2024) → 111 (2025) → 133 (early 2026) | – | – | – | **Not a published annual series** as far as found; snippet only. Terms unknown (see 5). |
| 7a | Practising physicians per 100,000 | Eurostat `hlth_rs_prs2`, unit=P_HTHAB, wstatus=PRACT, med_spec=PHYS | per 100,000 | **371.5 (2024)** | 278.1 (2005) – 371.5 (2024) | 15.8 (noisy) | +55.0 (2020→24); −16.7 (2006→10) | Flags `b` in 2005, 2007, 2008, 2010, 2015, 2020. **ran** |
| 7b | Working doctors per 10,000 (KSH) | KSH 4.1.1.1 `ege0001` | per 10,000 | **44.4 (2025)** (45.2 in 2024) | 32.1 (2007) – 45.2 (2024) | 2.13 | +7.0 (2020→24) | Updated 2026-07-15. KSH counts all working doctors (≈452 per 100k in 2024) vs Eurostat "practising" 371.5 (see 6). Registered doctors 80.8 per 10k (2025, `ege0005`) – a different concept. **ran** |
| 7c | Nurses per 100,000 | Eurostat `hlth_rs_prs2` med_spec=NRS, PRACT | per 100,000 | 459.8 (2024) | 413.4 (2017) – 495.3 (2015) | 13.6 | +47.7 (2007→11); −75.9 (2013→17) | **Break `b` 2017** (−73 in one year: definition change). Older table `hlth_rs_prsns` ends 2021. KSH nurse counts: `ege0005` has posts (only ratio of posts), not read in detail. **ran** |
| 7d | GP and paediatric GP practices/doctors | KSH 4.1.1.7 `ege0007`, 4.1.1.1 `ege0001` | persons | **5,371 (2025)**; 1,767 inhabitants per GP | 5,371 (2025) – 6,589 (2005) | 63 | no rise; −436 (2021→25) | Updated 2026-07-15. **Vacant practices: not in KSH tables.** Press citing NEAK (snippet): 481 (Jan 2019), 681 (Jan 2023), 826 (Jan 2024), 937 (1 Dec 2024), 971 (Mar 2025), 1,021 of 6,373 (Mar 2026). Not verified at source. |
| 8 | Infant mortality | KSH `nep0009`; Eurostat `demo_minfind`/`infant` INFMORRT | per 1,000 live births | KSH **3.4 (2025)**; ES 3.8 (2024) | KSH 3.1 (2023) – 6.2 (2005) | 0.34 | +0.3 (2020→24); −1.5 (2013→17) | Small numbers: 2023 3.1 → 2024 3.8 → 2025 3.4 is random-sized movement. No flags. **ran** |
| 9 | Public spending on health, COFOG GF07 | Eurostat `gov_10a_exp`, sector S13, na_item TE, cofog99 GF07, units PC_GDP and MIO_NAC | % GDP / million HUF | **2024: 4.7 % of GDP; 3,844,820 million HUF (= 3,844.8 bn)** | 4.5 % (2019) – 6.3 % (2020); HUF rises every year | 0.32 pp | +1.6 pp (2016→20); −1.6 pp (2020→24) | No provisional flag shown. COFOG 2025 not yet out (file updated 2026-10-21). KSH's own SHA-based health spending is 6.5 % of GDP in 2024 (`ege0001`) – different definition. **ran** |

#### 3. Education table

| # | Series | Source / code / filter | Unit | Latest | Min – Max (2005+) | Mean abs. change | Largest 4y rise / fall | Flags, breaks, publication |
|---|---|---|---|---|---|---|---|---|
| 10 | Early leavers 18–24 | KSH 23.1.1.28 `okt0028`; Eurostat `edat_lfse_14`, sex=T, wstatus=POP | % | **9.3 (2025)** (10.3 in 2024) | 9.3 (2025) – 12.5 (2005, 2017) | 0.44 | +1.0 (2014→18); −2.7 (2021→25) | Flags `b` 2006, 2014, 2018, 2021 (LFS breaks). KSH updated 2026-03-13. **ran** |
| 11 | NEET 15–29 | Eurostat `edat_lfse_20`, sex=T, age=Y15-29, wstatus=NEMP (not employed) | % | **10.6 (2025)** | 10.6 (2025) – 18.7 (2012) | 0.87 | +2.8 (2008→12); −5.1 (2013→17) | Flags `b` 2006, 2018, 2021. KSH table not located. **ran** |
| 12 | Tertiary attainment 25–34 | KSH 23.1.1.25 `okt0026`; Eurostat `edat_lfse_03`, age=Y25-34, ED5-8 | % | **32.6 (2025)** | 19.6 (2005) – 33.4 (2021) | 1.17 | +6.4 (2008→12); −1.2 (2014→18) | Flags `b` 2014, 2018, 2021. Since 2014 it moves within 30–33. **ran** |
| 13 | PISA | Low achievers: KSH 23.1.1.29 `okt0029`, Eurostat `educ_outc_pisa`. Mean scores: OECD only (not downloaded) | % below level 2 / score points | Low achievers 2025: reading 32.2, maths 33.6, science 24.0 | Low achievers reading 17.6 (2009) – 32.2 (2025); maths 21.2 (2006) – 33.6 (2025); science 14.1 (2009) – 26.0 (2015) | Rounds every 3 years (2006, 09, 12, 15, 18, 22, 25) | Reading +6.3 pp (2022→25); maths +4.1 pp | Flags `b` on some rounds (2009, 2012, 2015, 2018, 2022, 2025). **Mean scores (snippet only):** 2006 maths 491 / reading 482 / science 504; 2022 473 / 473 / 486; 2025 maths 459, reading 452, science 480 (one OECD note passage shows 521 for science: conflict, see 6). 2009, 2012, 2015, 2018 means not obtained from a primary source. |
| 14a | Early childhood education participation (age 3 to compulsory) | Eurostat `educ_uoe_enra21`, sex=T | % of age group | **97.9 (2024)** | 88.3 (2013) – 97.9 (2024) | 1.04 | +5.0 (2013→17) | Series starts 2013; flag `bd` (break/definition) 2023: jump 93.8 → 97.4. **ran** |
| 15a | Pupils per teacher | Eurostat `educ_uoe_perp04`, ED1_2 (primary+lower sec.) | ratio | **11.1 (2024)** | 10.5 (2013) – 11.2 (2014) | 0.18 | +0.4; −0.6 | 2013–2024 only; flag `d` 2013. Flat. KSH county table `okt0031` exists (not read). **ran** |
| 15b | Teachers' gross pay vs graduate average | KSH 23.1.1.32 `okt0046` | % of graduate average | **78.8 (2025)** | 58.8 (2022) – 78.8 (2025) | 5.7 | +17.2 (2021→25) | Only 2021–2025 in the table; updated 2026-02-20. **ran** |
| 16 | Public spending on education, COFOG GF09 | Eurostat `gov_10a_exp` (as row 9) | % GDP / million HUF | **2024: 4.9 % of GDP; 4,009,774 million HUF (= 4,009.8 bn)** | 4.3 % (2022) – 6.0 % (2005) | 0.22 pp | +0.4 pp (2013→17); −0.7 pp (2009→13) | No flag shown. **ran** |

#### 4. Public order table

| # | Series | Source / code / filter | Unit | Latest | Min – Max | Mean abs. change | Largest 4y rise / fall | Flags, breaks, publication |
|---|---|---|---|---|---|---|---|---|
| 17 | Registered crimes, total | KSH 11.1.1.3 `iga0003` `https://www.ksh.hu/stadat_files/iga/hu/iga0003.html`; long series `iga0002` from 1965 | count; and per 100,000 aged **14+** (KSH's own column) | **2025: 186,837; 2,267 per 100,000 aged 14+** (2025 value marked preliminary in the legend "kék szám = előzetes adat"; I did not check which cells are blue) | count 154,012 (2021) – 472,225 (2012); per 100k 14+: 1,834 (2021) – 5,501 (2012) (table starts 2009) | per-100k 401.5 | +894 (2020→24); −2,075 (2012→16) | KSH updated 2026-03-31. **2024 jump:** 178,172 (2023) → 233,470 (2024) → 186,837 (2025). Per-100,000-total-population column not published in this table. Possible definitional break around 2013 (new criminal code) is **unverified**. Source of data: Interior Ministry and Prosecutor General. **ran** |
| 18 | Robbery, homicide, burglary | Eurostat `crim_off_cat`, iccs=ICCS0401 / ICCS0101 / ICCS0501, unit=P_HTHAB. KSH iga0003 has counts: robbery 624, homicide 77 (2025) | per 100,000 | Robbery **6.94 (2024)**; homicide **0.69 (2024)**; burglary **ends 2015** (290.1; residential 205.9) | Robbery 5.5 (2022) – 33.9 (2010); homicide 0.59 (2019) – 2.05 (2015); burglary 290 (2015) – 472 (2012) | robbery 2.04; homicide 0.23; burglary 47 | Robbery −19.3 (2012→16), +0.7 (2020→24); homicide +0.63 (2011→15), −1.46 (2015→19) | Eurostat file updated 2026-11-25; 2008–2024 for robbery/homicide/theft; burglary and serious assault only 2008–2015 (no later values in file). No flags. **ran** |
| 19 | Crime/violence/vandalism in area (EU-SILC) | Eurostat `ilc_mddw03`, hhcomp=TOTAL, rskpovth=TOTAL | % of persons | **6.1 (2023)** (latest value in file) | 4.8 (2018) – 13.9 (2014) | 1.43 | +2.2 (2010→14); −9.1 (2014→18) | **No values for 2021 and 2022** (and none after 2023); flag `b` 2019. The file lists 2003–2023 as dimension. Only a part of years appears to be collected. **ran** |
| 20a | Police officers per 100,000 | KSH sustainable-development indicator 2.19 (`https://www.ksh.hu/kiadvanyok/fenntarthato-fejlodes-indikatorai/2025/2-19`) | per 100,000 | 378 (2025), peak 407 (2018), 292 (2000) | – | – | – | **snippet only**; not downloaded. Definition issue: Eurostat once published ~90 for Hungary (investigators only), corrected figure ~392 (snippet). |
| 20b | Detection / clear-up rate | not found | – | – | – | – | – | Searched KSH STADAT `iga0001–iga0010` titles (list in §6): no clear-up table. Search for BM/Prosecutor sources returned nothing. **Missing.** |
| 21 | Public order and safety, COFOG GF03 | Eurostat `gov_10a_exp` (as row 9) | % GDP / million HUF | **2024: 1.8 % of GDP; 1,433,780 million HUF (= 1,433.8 bn)** | 1.7 % (2023) – 2.3 % (2016, 2017) | 0.11 pp | +0.4 pp (2012→16); −0.4 pp (2019→23) | No flag shown. **ran** |

Margin of error: none of the KSH/Eurostat tables I downloaded publishes a standard error or confidence interval. Eurostat only gives reliability flags (`u` low reliability, `b` break). For EU-SILC series, year-to-year changes under about 1 pp for a 1–2 % level (unmet need) cannot be told apart from sampling noise on this evidence; no published margin was read to confirm it (unverified).

#### 5. Per-theme lists

**Published every year for Hungary, reach 2024 or 2025, and moved a visible amount within some four-year window (data above):**

- Health: life expectancy (KSH 2025); healthy life years (2025); self-rated health (2025); doctors per 10k (KSH 2025); GP count (KSH 2025, falling); infant mortality (2025, noisy); health spending %GDP (2024); unmet need (2025, small values). Avoidable mortality ends 2023 → fails the "2024/2025" test.
- Education: early leavers (2025); NEET (2025); tertiary 25–34 (2025); early childhood participation (2024); education spending %GDP (2024); teachers' pay ratio (2025, 5 years only). Pupil–teacher ratio is published to 2024 but did not move (10.5–11.2). PISA is every 3 years.
- Public order: KSH registered crime per 100k aged 14+ (2025); robbery per 100k (2024); homicide per 100k (2024, ~0.6–0.9 since 2016); COFOG order spending (2024, moves ≤0.4 pp). EU-SILC crime-in-area ends 2023 with a gap.

**Index components that exist (for a designed 0–100 index):**

- Health: life expectancy; healthy life years; self-rated good health %; infant mortality; avoidable mortality (to 2023); unmet need %; doctors per 10k; GP inhabitants per practice (KSH: 1,767 in 2025); hospital beds per 10k (KSH 63.4 in 2025, falling from 70 in 2019); health spending %GDP.
- Education: early leavers; NEET; tertiary attainment; PISA low-achiever shares (three subjects); early childhood participation; pupil–teacher ratio; teacher pay ratio; spending %GDP.
- Public order: KSH crime per 100k aged 14+; robbery; homicide; EU-SILC crime in area; police per 100k (KSH SDG table 2.19); COFOG order spending.

#### 6. Reuse terms (publishers other than KSH and Eurostat), conflicts, unverified

**Reuse terms**
- KSH (for reference, **read** `https://www.ksh.hu/copyright_hungarian_central_statistical_office`): CC BY 4.0 for site content including tables; credit "Source: HCSO / ksh.hu", with link online; data files queried on request are CC BY-NC 4.0; logo and "ksh.hu" domain not covered. A separate older KSH Statinfo help page (snippet) says commercial use needs permission: conflict, probably outdated.
- OECD (PISA): **snippet only**, the OECD site returned HTTP 403 to my fetch. Search result summary: OECD data may be used for any purpose incl. commercial with credit, unless a dataset carries extra restrictions; content published after 1 July 2024 is CC BY 4.0; earlier content under OECD terms "similar to CC BY"; logo needs permission. No PISA-specific licence found. Not verified at source.
- NEAK (waiting lists, vacant practices): no reuse terms found or read.
- Eurostat reuse terms: not part of this task; not checked.

**Conflicts between sources**
- Life expectancy 2024: KSH 76.64 vs Eurostat 76.8 (Eurostat file updated 2026-12-10, KSH 2026-08-31). 2023: KSH 76.54 vs ES 76.7. Reason not established.
- Doctors: KSH "working doctors" 452 per 100k (2024) vs Eurostat "practising physicians" 371.5 per 100k (2024): different definitions.
- Health spending 2024: KSH/SHA 6.5 % of GDP vs COFOG GF07 4.7 %: different concepts.
- Healthy life years 2024: Eurostat 63.3 total; KSH men 62.5, women 64.5.
- PISA science 2025: OECD tables 480 vs one country-note passage 521 (snippet); 480 is the better supported figure; unverified.
- Infant mortality 2024: KSH 3.8, Eurostat 3.8; 2013 KSH 5.1 vs ES 5.0 (rounding of source versions).

**Breaks seen (flag `b`)**: EU-SILC 2019 (self-rated health, unmet need, crime-in-area); LFS 2006, 2014, 2018, 2021 (early leavers, tertiary, NEET); Eurostat nurses 2017 (−73 per 100k in one year); ECEC `bd` 2023. A possible break in KSH crime counts around 2013 is not verified.

**Unverified / not done**
- Standardisation base of the Eurostat avoidable-mortality rate not read from metadata.
- Which KSH crime cells (2025) are marked preliminary.
- Whether Eurostat COFOG 2024 is provisional (no flag shown in the file).
- KSH nurse counts, KSH county pupil–teacher table, KSH EU-SILC unmet-need tables not read.
- Police per 100k, vacant GP practices, waiting lists: snippet only.
- PISA means 2009–2018 and OECD terms: not from a primary source.
- Margins of error: none found.
- KSH tables scanned by title (read): `ege0001–0065`, `nep0001–0070`, `okt0001–0048`, `iga0001–0010`; no table on waiting lists, clear-up rate or police numbers appeared in these ranges.

### G. The budget figures at KSH (Sonnet)


Fact marks: **ran** = downloaded and read here; **read** = page opened; **snippet** = search-result text only.
All amounts are billion forint (bn HUF) unless stated. Today = 2026-12-19. Scripts are in `scripts\`, downloads in `data\`.

#### Verdict

- **KSH carries the whole headline budget set for 2024 and 2025, and the numbers are identical to Eurostat's.** The one KSH table with everything is STADAT 21.1.1.17 "Main aggregates of General Government", last updated 21 Oct 2026 (**ran**). Eurostat takes these figures from the same national-accounts submission.
- **Basis: ESA 2010 accrual (national accounts), sector S.13.** "KSH first" therefore still means the national-accounts basis. KSH does not publish cash-basis budget figures.
- **Must still come from elsewhere:**
  1. Cash-basis central budget (5,738.7 bn deficit): the Ministry of National Economy (NGM) press release. State Treasury (Államkincstár) data was not checked (**snippet** only).
  2. Debt: KSH quotes it but says the data are the central bank's (MNB). KSH's own tables did not give me a debt table (see Q2).
  3. **Spending by function (COFOG) covering total expenditure: not found at KSH.** Its only COFOG table, 21.1.1.18, covers final consumption expenditure (about 16.8 trn in 2024), not total spending (38.5 trn). Total spending by function comes from Eurostat `gov_10a_exp`, latest year 2024.
- **Reuse:** KSH says CC BY 4.0 on its website, with a source line "Source: HCSO / ksh.hu" (**read**). Exceptions are in Q7.

#### Q1. KSH general government totals and GDP (all **ran**)

| Item | KSH table | 2024 | 2025 | Eurostat 2025 | Difference |
|---|---|---|---|---|---|
| Total revenue (OTR) | 21.1.1.17 `gdp0017` | 34,283.7 | 37,447.4 | 37,447.425 (`gov_10a_main` TR) | none |
| Total expenditure (OTE) | same | 38,469.3 | 41,592.4 | 41,592.419 (TE) | none |
| Interest payable (D.41, expenditure) | same | 3,970.6 | 3,306.6 | 3,306.551 (D41PAY) | none |
| Net lending/borrowing (B.9) | same | −4,185.6 | −4,144.99 | −4,144.995 (`gov_10dd_edpt1`) | none |
| GDP, current prices | 21.1.1.4 `gdp0004`, 21.1.1.1 `gdp0001` | 81,506.3 | 87,307.6 | 87,307.647 (`nama_10_gdp`, flag p) | none |

- URL pattern: `https://www.ksh.hu/stadat_files/gdp/en/gdp0017.html`. Unit on the table: million HUF; I converted to bn HUF.
- Your Eurostat percentages reproduce from these: 37,447/87,308 = 42.9%, 41,592/87,308 = 47.6%, −4,145/87,308 = −4.7%, interest 3,306.6/87,308 = 3.8%, 2024 interest 3,970.6/81,506 = 4.9%.
- The 2025 balance in KSH's first release is also −4,145 bn, 4.7% of GDP, and revenue 37,447 / expenditure 41,592 (`ekrm2606.html`, **read**).
- Interest in the table is D.41 including FISIM adjustments. The "before FISIM" line (D41G) is 3,953.4 (2024) and 3,315.8 (2025). Eurostat's D41PAY matches the first (D.41), not D41G.
- Quarterly table 21.2.1.26 `gdp0110` sums 2025 to GDP 87,317.9. The annual GDP is 87,307.6. The 10 bn gap is in the table's own denominator, not in the budget figures.
- **Constant prices:** KSH does not give a constant-price GDP level in the tables I read. It gives volume indices and previous-year-price levels:
  - 21.1.1.9 `gdp0009`: GDP volume index (previous year = 100): 2024 100.7, 2025 100.7.
  - 21.1.1.8 `gdp0008`: final use at current and previous-year prices.
  - 21.2.1.2 `gdp0086` and 21.2.3.1 `gdp0112`: quarterly volume indices.
  - 21.1.1.5 `gdp0005`: per-capita volume index 101.0 (2024), 101.2 (2025).
  - The 2021-price series in `gdp0096` is quarterly. I did not read its figures.

#### Q2. Debt (Maastricht)

| Source | 2024 | 2025 | Basis |
|---|---|---|---|
| KSH first release (`ekrm2606`, **read**) | 73.5% of GDP | 64,923 bn, 74.4% | "based on data of the National Bank of Hungary" |
| Eurostat `gov_10dd_edpt1` GD (**ran**) | 59,866.6 bn | 64,923.07 bn | last update 21 Oct 2026 |

- The debt share of GDP comes from the chart in KSH's release: 2022 74.1, 2023 73.2, 2024 73.5, 2025 74.4, credited "Source: Magyar Nemzeti Bank" (**read**).
- A KSH debt table in STADAT: **not found** (scanned the national accounts theme `gdp0001`–`gdp0135` by title; no debt table).
- Publisher: MNB compiles the debt; KSH publishes the balance and reports both to Eurostat. Whether MNB has a downloadable table for it: **unverified** (the MNB statistics portal has general-government financial accounts, **snippet**).
- MNB terms (**read**, `https://statisztika.mnb.hu/nyito/a-kber-altal-osszeallitott-statisztikak-tovabbi-felhasznalasaval-kapcsolatos-iranyelvek`, Hungarian): all publicly available ESCB statistics are free to reuse, commercial or not, if the source is named (example given: "Forrás: EKB-statisztikák") and the statistics, including metadata, are **not modified**. That is a different, stricter term than CC BY, and it is not a named licence.

#### Q3. Accounting basis and cash-basis figures

- KSH's government release says the figures follow ESA 2010 and the EDP regulation (**read**, `ekrm2606`). Net borrowing B.9 is accrual-based.
- Cash basis: published by the Ministry of National Economy (NGM) in monthly flash reports (**snippet**, press coverage of the NGM release):
  - Central subsystem 2025 deficit 5,738.7 bn, made up of central budget −5,500.1, extra-budgetary state funds +7.3, social security funds −245.9.
  - NGM says about 248 bn of EU transfers arrived in early January 2026, which inflated the 2025 cash figure.
  - Cash revenue 39,191.6 bn and expenditure 44,930.4 bn are from a second snippet and are not cross-checked.
  - The original NGM release and its reuse terms were not found. The State Treasury was not checked.
- **KSH has no cash-basis budget table.** The cash figure (5,739) and the accrual figure (4,145) differ by about 1,594 bn, and the sources do not give a reconciliation. I did not find one.
- "KSH first" means national accounts, ESA 2010 accrual.

#### Q4. Spending by function (COFOG)

- **KSH:** latest year 2024, table 21.1.1.18 `gdp0018`, last updated 15 Jan 2026 (**ran**). It is *final consumption expenditure* by COFOG (million HUF; columns 2010–2024), not total expenditure. Division totals for 2024:

| Division | KSH final consumption, 2024 (bn) |
|---|---|
| 01 General public services | 2,606.0 |
| 02 Defence | 1,202.2 |
| 03 Public order and safety | 1,313.3 |
| 04 Economic affairs | 2,861.4 |
| 05 Environmental protection (the table labels it "Waste management") | 172.3 |
| 06 Housing and community amenities | 242.4 |
| 07 Health | 3,185.7 |
| 08 Recreation, culture, religion | 869.3 |
| 09 Education | 3,457.7 |
| 10 Social protection | 843.0 |
| Total | 16,753.3 |

- The table total 16,753.3 differs from P.3 final consumption in `gdp0017` (16,666.4) by 86.9 bn. I did not reconcile the two.
- **Eurostat `gov_10a_exp`, total expenditure (TE) by function, S13, HU, million HUF (ran, last update 21 Oct 2026; GDP 2024 = 81,506.3):**

| COFOG | 2024 bn | % GDP |
|---|---|---|
| GF01 General public services | 8,142.5 | 10.0 |
| GF02 Defence | 1,617.8 | 2.0 |
| GF03 Public order and safety | 1,433.8 | 1.8 |
| GF04 Economic affairs | 6,273.6 | 7.7 |
| GF05 Environmental protection | 308.9 | 0.4 |
| GF06 Housing and community amenities | 782.1 | 1.0 |
| GF07 Health | 3,844.8 | 4.7 |
| GF08 Recreation, culture, religion | 1,998.3 | 2.5 |
| GF09 Education | 4,009.8 | 4.9 |
| GF10 Social protection | 9,986.6 | 12.3 |
| Total | 38,398.1 | 47.1 |

- The Eurostat COFOG total (38,398.1) is 71.2 bn below the 2024 total expenditure in `gov_10a_main` and KSH `gdp0017` (38,469.3). I did not find the reason.
- Eurostat also had 2022 and 2023 in the same call (2023 total 37,248.4).
- **2025:** not published at either source. Eurostat's latest year is 2024. No release date for 2025 COFOG was found (I did not check Eurostat's release calendar).

#### Q5. Revenue structure (KSH 21.1.1.17, **ran**)

| Item (ESA code) | 2024 | 2025 |
|---|---|---|
| Taxes on production and imports (D.2) | 13,966.4 | 14,945.9 |
| of which VAT (D.211) | 7,506.5 | 8,329.2 |
| Current taxes on income, wealth (D.5) | 6,154.0 | 6,505.3 |
| Net social contributions (D.61) | 8,518.3 | 9,316.3 |
| Total revenue (OTR) | 34,283.7 | 37,447.4 |
| Other revenue (my calculation: total − the three) | 5,645.0 | 6,680.0 |

- Eurostat's D2REC, D5REC and D61REC match these to the unit (**ran**).
- Detail tables: 21.1.1.19 to 21.1.1.22 `gdp0019`–`gdp0022` (tax and social contribution receipts by subsector; `gdp0020` = general government, updated 21 Oct 2026). I did not read their figures.
- Quarterly table `gdp0110` shows actual social contributions (D.611+D.613) 9,253.8 for 2025, not D.61 net 9,316.3.

#### Q6. Quarterly government accounts at KSH (**ran**)

Yes, they exist:
- 21.2.1.26 `gdp0110`: major quarterly data (expenditure and revenue by type, B.9, B.9/GDP). Runs 1999 Q1 to 2026 Q2, updated 1 Oct 2026.
- 21.2.1.27 `gdp0111` and `gdp0123`: quarterly non-financial accounts.
- 21.2.1.28 `gdp0121`: other quarterly data by subsector.
- Summary entry page: `https://www.ksh.hu/stadat_ekrm`.
- 2025 cumulative balance within the year (first release chart, **read**): Q1 −1,290.1; Q1–Q2 −1,227.8; Q1–Q3 −2,194.3; full year −4,145.0.

#### Q7. KSH reuse terms (**read**, `https://www.ksh.hu/copyright_eng`, English page)

- Licence: "HCSO uses standardised international licence Creative Commons Attribution 4.0 International (CC BY 4.0), according to which all of the content available on the Website – including tables, figures and infographics – can be copied, reproduced and redistributed without limitations." Confirmed.
- Attribution, clause 3.2: "Any content can only be used if HCSO is indicated as a source (Source: HCSO / ksh.hu). The indication of the source may not be hidden or separated, and in the case of online indication of source, the link shall be active."
- Exceptions:
  - Data files queried from HCSO's internal databases on specific request: CC BY-NC 4.0 (non-commercial) (3.3).
  - HCSO logo: not covered; needs prior consent (3.4).
  - "No photos, logos, pixel graphic or vector graphic illustrations used in the recommendations and publications can be used; only a complex infographic can be taken as it is" (3.2).
  - The domain name ksh.hu is protected; it may be used only for reference without written consent (3.1).
- Other pages with their own terms (**snippet**): classifications, tabular data files and public use files each have their own PDF terms (CC BY-NC for requested files). The 2022 census site uses CC BY 4.0.
- Unverified: whether STADAT tables fall under the ksh.hu content licence. They sit on the same domain and I assume they do; the STADAT pages carry no separate licence text that I saw.

#### Q8. Revisions (**ran**, `revision_calendar.xlsx` from KSH; dates converted from Excel serials)

| Series | Dates in calendar |
|---|---|
| Government accounts, annual (BBAJ), 2022–2025 | 1 Apr 2026 (routine) |
| Government accounts, annual (BBAJ), 1995–2025 | 1 Oct 2026 (methodological routine) |
| Quarterly government accounts (BBAK) | 1 Apr, 1 Jul, 1 Oct 2026 and a 3 Jan 2026 entry |

- The 2025 annual government figures were last revised on 1 Oct 2026 (KSH's 2nd preliminary data); Eurostat's copy was updated 21 Oct 2026 (the EDP notification).
- The calendar file covers 2026 only. **The next scheduled revision is not in it.** KSH's release says the next release (3rd quarter 2026) is due January 2027. The April 2027 EDP notification date is not in my sources; I infer it from the 2026 pattern, not confirmed.
- KSH's GDP calendar has 2025 annual GDP revised on 1 Apr 2026 and 1 Oct 2026. The GDP table 21.1.1.4 was updated 18 Dec 2026 (**ran**, "Last updated" text on the page).

#### Conflicts and unverified

- **Cash vs accrual:** 5,738.7 bn (cash, central subsystem, NGM) vs 4,145.0 bn (ESA accrual, KSH/Eurostat). Different bases; no reconciliation found. NGM links part of the gap to 248 bn EU transfers arriving in January (**snippet**).
- **COFOG total:** Eurostat 38,398.1 vs `gov_10a_main` TE 38,469.3 (2024); cause unknown.
- **KSH COFOG table vs `gdp0017` P.3:** 16,753.3 vs 16,666.4 (2024); not reconciled.
- **Debt 2025:** one search snippet gave 64,912 bn / 74.6% (an earlier release); KSH's current release and Eurostat give 64,923 bn / 74.4%.
- Not verified: MNB debt table location and exact table; Eurostat licence page (fetch returned 404, so no Eurostat licence text read); State Treasury figures; 2025 COFOG release date; April 2027 notification date; the "5,500 bn central budget alone" figure; all cash-basis details beyond press snippets.
- Not tried: KSH's Dissemination database and the HCSO data-request route.
- Roughly 47 tool calls used.

### H. Growth abroad and projections for Hungary (Sonnet)


Marks: **ran** = downloaded and computed here; **read** = page opened (via a summarising fetch tool, so numbers are the tool's reading of the page); **snippet** = search-result text only.

#### Verdict
- **Usable on clear terms:** Eurostat (CC BY-style, commercial reuse with credit; snippet of its copyright page), European Commission documents (CC BY 4.0, read), OECD content published since 1 July 2024 (CC BY 4.0 default, snippet), World Bank datasets (default CC BY 4.0 per snippet of its dataset terms). **Not usable without asking:** IMF (commercial reuse of data needs written permission, read).
- **Conflict on World Bank terms:** the page I opened ("Terms of Use for Datasets") was quoted by the fetch tool as "non-commercial uses ... no derivative work or commercial use", while search snippets of the same terms say CC BY 4.0 by default. Not resolved. The `data.worldbank.org/summary-terms-of-use` page returned 403. Check by hand before relying on it.
- **Historical series:** world (World Bank), EU-27 and Hungary (Eurostat) all reach 2025. Hungary 2025 = 0.7 is flagged provisional for GDP levels; the growth value itself is Eurostat's as of 18 Dec 2026.
- **How closely Hungary followed:** EU-27 more closely than world. Correlation 0.86 (EU) vs 0.78 (world) on 2005-2025; without 2009 and 2020, 0.70 vs 0.46. Slope near 1 for both once the two crisis years are out.
- **Forecast source with a path to 2029:** none found. Published world paths end 2028 (OECD, World Bank snippet) or 2027 in what I could read (IMF). The IMF medium-term average for 2028-31 is 3.2% (read). A 2029 value would have to come from the IMF WEO database (blocked here: "Access Denied" on the datamapper API).

#### Part A

##### 1-2. Real GDP growth, % (ran; `data/wld.json`, `data/es_growth.csv`, script `scripts/reg.py`)
Sources: world = World Bank `NY.GDP.MKTP.KD.ZG`, WLD, last year 2025. EU-27 and Hungary = Eurostat `nama_10_gdp`, `CLV_PCH_PRE`, `B1GQ`, geo `EU27_2020` and `HU`, last year 2025 (updated 18 Dec 2026). Hungary from Eurostat, not KSH. The World Bank API for Hungary timed out/unavailable, so no cross-check of Hungary.

| Year | World | EU-27 | Hungary |
|---|---|---|---|
| 2005 | 4.06 | 1.9 | 4.3 |
| 2006 | 4.49 | 3.5 | 3.9 |
| 2007 | 4.43 | 3.1 | 0.3 |
| 2008 | 2.09 | 0.6 | 1.0 |
| 2009 | -1.33 | -4.3 | -6.7 |
| 2010 | 4.52 | 2.1 | 1.1 |
| 2011 | 3.32 | 1.9 | 1.9 |
| 2012 | 2.75 | -0.8 | -1.3 |
| 2013 | 2.90 | 0.0 | 2.0 |
| 2014 | 3.17 | 1.6 | 4.3 |
| 2015 | 3.15 | 2.4 | 3.7 |
| 2016 | 2.80 | 2.0 | 2.4 |
| 2017 | 3.48 | 2.9 | 4.1 |
| 2018 | 3.29 | 2.1 | 5.6 |
| 2019 | 2.69 | 1.9 | 5.1 |
| 2020 | -2.87 | -5.5 | -4.3 |
| 2021 | 6.50 | 6.4 | 7.2 |
| 2022 | 3.46 | 3.6 | 4.1 |
| 2023 | 2.86 | 0.4 | -0.7 |
| 2024 | 2.98 | 1.4 | 0.7 |
| 2025 | 2.95 | 1.4 | 0.7 |

Least squares of Hungary (y) on the other series (x), standard library:

| x | Years used | n | Correlation | Slope | Intercept |
|---|---|---|---|---|---|
| World | 2005-2025 | 21 | 0.777 | 1.323 | -2.009 |
| World | same, minus 2009 and 2020 | 19 | 0.460 | 1.065 | -1.042 |
| EU-27 | 2005-2025 | 21 | 0.863 | 1.111 | 0.364 |
| EU-27 | same, minus 2009 and 2020 | 19 | 0.701 | 1.028 | 0.574 |

Note: Hungary outgrew the EU-27 fit in 2018-2019 (5.6, 5.1) and fell below it in 2023-2025; the fits use no lag.

##### 3. Trade exposure
- Exports of goods and services / GDP, 2025: **72.8%** (ran: Eurostat `nama_10_gdp` P6 159,878.3 / B1GQ 219,492.8 million EUR current prices, both flagged provisional; 2024: 157,327.0 / 206,188.4 = 76.3%). World Bank `NE.EXP.GNFS.ZS` timed out.
- Share of goods exports going to the EU: **not found as an annual 2025 figure.** The KSH 2025 full-year release URL I guessed returned 404. Snippet only: EU member states took 73% of exports in one monthly release (September, year not confirmed) and 74% in another undated report. Not usable as-is.

##### 4. Published forecasts of real GDP growth, % (editions available on 2026-12-19)
| Publisher, edition (date) | Region | 2026 | 2027 | 2028 | 2029 | Mark |
|---|---|---|---|---|---|---|
| IMF WEO, Oct 2026 (13 Oct 2026) | World | 3.1 | 3.4 | not found | not found; 2028-31 average 3.2 | read + snippet (one outlet gives 3.2 for 2027) |
| IMF WEO, Oct 2026 | Euro area | 1.1 | 1.2 | not found | not found | read (third-party page quoting the table) |
| OECD Economic Outlook 2026/2, 4 Dec 2026 | World | 3.2 | 3.3 | 3.3 | not covered | snippet (press release page itself gave 403) |
| OECD, same | Euro area | 1.0 | 1.1 | 1.3 | not covered | snippet (news table) |
| World Bank GEP, June 2026 (11 Jun 2026) | World | 2.5 | 2.8 | 2.8 (snippet) | not covered | read for 2026-27; 2028 snippet only |
| European Commission Autumn 2026 (17 Nov 2026) | EU | 1.4 | 1.4 | 1.5 | not covered | read |
| European Commission, same | Euro area | 1.2 | 1.2 | 1.3 | not covered | read |
| European Commission, same | World | not found on the press page | | | | read: no world path on that page |

The World Bank's next GEP (January 2027) is not out yet. No source covers 2029 except the IMF's 2028-31 average.

##### 5. Reuse terms
| Publisher | Finding | Mark | URL |
|---|---|---|---|
| World Bank | Snippet: datasets "provided to you under a Creative Commons Attribution 4.0 International License" unless labelled otherwise; summary terms allow use "in other products for commercial or noncommercial purposes" with attribution. The page as I opened it was quoted as "non-commercial uses ... may not make any derivative work or commercial use". **Conflict, unresolved.** | snippet + read | https://www.worldbank.org/en/about/legal/terms-of-use-for-datasets ; https://data.worldbank.org/summary-terms-of-use (403 here) |
| IMF | "Users may download, extract, copy, create derivative works, publish, distribute, and use Data" with credit, but "For any potential commercial reuse of IMF Data, email copyright@imf.org to request permission." Publication content: "personal, noncommercial usage only." | read | https://www.imf.org/en/about/copyright-and-terms |
| OECD | Content from 1 July 2024 "generally available under CC licences", default CC BY 4.0; Data "for any purpose, even for commercial use", but may carry third-party restrictions. Terms page itself gave 403. | snippet | https://www.oecd.org/en/about/terms-conditions.html |
| European Commission | Content "is licensed under the Creative Commons Attribution 4.0 International (CC BY 4.0)"; "reuse is allowed, provided appropriate credit is given and changes are indicated." Third-party content may need separate permission. | read | https://commission.europa.eu/legal-notice_en |
| Eurostat | Reuse of statistical data "for commercial or non-commercial purposes is authorised provided the source is acknowledged"; exceptions for non-Eurostat source data and GISCO geodata. The copyright URL I guessed was 404. | snippet | https://ec.europa.eu/eurostat/help/copyright-notice |

#### Part B

##### 6. Projections for Hungary
| Source, date | Item | 2026 | 2027 | 2028 | 2029 | Mark |
|---|---|---|---|---|---|---|
| European Commission, Autumn 2026, 17 Nov 2026 | Real GDP growth % | 1.8 | 2.8 | 2.9 | not covered | read |
| | HICP inflation % | 2.2 | 3.4 | 3.0 | | read |
| | Unemployment % | 4.6 | 4.3 | 4.0 | | read |
| | Government balance % GDP | -7.3 | -5.2 | -5.3 | | read |
| | Gross debt % GDP | 77.3 | 77.7 | 78.2 | | read |
| | Interest | no figure; "falls as share of GDP in 2027" | | | | read |
| MNB Inflation Report, Dec 2026 (via Economx news article, 17 Dec) | Inflation % | 1.7 | 3.6 | 2.7 | 2.5 | read (secondary) |
| | GDP growth % | not given | 2.5 | 2.7 | not given | read (secondary) |
| | Deficit % GDP | 6.9 | about 5 | | | read (secondary) |
| | Debt % GDP | 77.5 | "declining" | | | read (secondary) |
| IMF Article IV concluding statement, 7 Oct 2026 | GDP growth | about 2 | | | medium term about 2.5 | read |
| | Deficit % GDP (unchanged policy / reform package) | 7-7.5 | about 5 or slightly less | | 3 (with package) | read |
| | Inflation | "well below" 3% | back toward 3% | | | read |
| Government draft 2027 budget (19 Oct 2026), Fitch | Deficit % GDP | 7.5 est. | 4.9 target (Fitch 5.4) | | 2030: 2.8 target | snippet |
| Fiscal Council, Jan 2026 | Needed adjustment | | 1.7% of GDP in 2027 to return to EU-agreed path | | | snippet |

Not found: Fiscal Council's latest numbers for 2028-2029; the government's medium-term fiscal-structural plan or progress report figures; any source with interest spending 2026-2029 as % of GDP, except IMF (snippet, older): nominal interest could pass HUF 5,000 bn by 2030 and stay 4-5% of GDP; unemployment from any source other than the Commission.

Conflict on 2027 deficit: Commission 5.2 (read; a snippet of an older edition said 5.1), government 4.9, Fitch 5.4, MNB about 5, IMF about 5. Deficit 2026: Commission 7.3, IMF 7-7.5, government 7.5, MNB 6.9.

##### 7. Measures already decided
| Measure | Takes effect | Budget effect | Mark / source |
|---|---|---|---|
| 2027 minimum wage +7.5% to HUF 347,000; guaranteed minimum +6.1% to HUF 396,000 | Jan 2027 | no budget figure found | snippet, Bloomberg Tax / CMS (agreement reported 19 Nov 2026; signing not confirmed) |
| Minimum wage 2028 | | no percentage set; EUR 1,000 target "needs another substantial increase" | snippet |
| Mothers' PIT exemption, extension to two-child mothers aged 40-50 (2027), 50-60 (2028), all (2029) | per earlier law | cost HUF 231 bn (2027), HUF 248 bn (2028), full measure HUF 600-700 bn (2025 estimate) | snippet, Portfolio Feb 2025 |
| Same measure, 2027 budget: extension reported halted; exemption capped at HUF 1 million monthly income, new tax expected to bring HUF 200 bn in 2027 | 2027 | HUF 200 bn revenue | snippet, undated, single source (Daily News Hungary). **Conflicts with the line above. Unverified.** |
| 2027 budget content: doubled family allowance, "fourfold" minimum old-age pension, lower PIT for low earners, wealth tax, advertising tax, higher CIT for large firms | 2027 (budget said approved by parliament) | no figures found | snippet, Daily News Hungary |
| Tobacco excise rise | Nov 2026 | none given | read, IMF statement |
| MNB inflation target 3% to 2.5% | Jan 2028 | none | read, IMF statement |
| EU funds: about EUR 16 bn (about 7% of GDP) of previously frozen grants and loans, not fully disbursed | 2026-onward | no yearly split | read, IMF statement |

No source found for: pension supplements, public-sector (teacher, health) pay agreements, family tax allowance changes, defence spending commitments. Note: a new government appears to be in office (articles refer to "the Tisza government"); that is why pre-2026 plans may no longer hold.

##### 8. Demography
- Population on 1 Jan: 2025 = **9,539,502** (Eurostat `demo_pjan`, ran; KSH same); 2026 = **9,488 thousand** (KSH STADAT table 22.1.1.x, read; Eurostat did not yet have 2026). Fall of about 52,000 (-0.5%).
- Eurostat EUROPOP2023 baseline (`proj_23np`, ran, updated 12 May 2026), 1 Jan: 2025 = 9,644,847; 2026 = 9,620,993; **2030 = 9,526,758**. Note the projection started above the actual (9,540k in 2025, 9,488k in 2026).
- Public pension spending % of GDP, 2025 and 2030: **not found.** Tried the EC/EPC pension fiche (host not resolvable), OECD Pensions at a Glance table (403). Snippets only: OECD says spending rises about 4.3 points of GDP by 2070; IMF says pension and health costs rise nearly 4 points by 2050.

##### 9. Interest bill
- Figures confirmed (ran, Eurostat `gov_10a_main` D41PAY, S13, % GDP): 2022 2.8, 2023 4.7, 2024 4.9, 2025 3.8 (updated 21 Oct 2026).
- Sourced explanation: **none found that explains the 2024-to-2025 drop.** Snippets only describe drivers: an inflation-linked retail bond (PMÁP) interest shock in 2023-24; low-rate old bonds refinanced at higher yields; PMÁP share of retail stock fell from 59% (end 2024) to 37%; Fiscal Council expected the peak in 2024-25. The explanation of the drop is not stated by any source I opened.

#### Conflicts and unverified
- World Bank licence wording (above).
- 2027 deficit 4.9-5.4 depending on source; 2026 deficit 6.9-7.5.
- Mothers' exemption extension: scheduled (2025 articles) vs halted (one undated article).
- IMF October 2026 world 2027: 3.4 (most) vs 3.2 (one outlet); I treat 3.4.
- IMF world growth 2028-2029 and Euro-area detail: not obtained; WEO datamapper blocked.
- OECD and World Bank 2028 values are search snippets; OECD Hungary snippet (1.7, 2.1, 2.4 for 2026-28) is from an older edition and not used.
- MNB figures are from a news article, not the report. EC figures came through a page summary; the 5.1 deficit in one snippet belongs to an older edition.
- Not covered: KSH goods-export share to EU; pension spending; defence, pay agreements, pension supplements.
- Hungary growth not cross-checked against World Bank/KSH (API unavailable).

## Research for round 3

One fact check, 2026-12-19. Marks: **ran** = downloaded and read or computed on this PC; **read** = the page or document was opened; **snippet** = search-result text only. The main thread read the report in full.

### I. PISA, police, licence texts, housing costs, the EU forecast (Sonnet)


Marks: **ran** = downloaded and read/computed here; **read** = page/document opened; **snippet** = search-result text only.

#### Verdict

| # | Point | Verdict |
|---|---|---|
| 1 | PISA means, Hungary | **2025 confirmed** from OECD pages (via archive copy): science 480, reading 452, maths 459. The 521 does not appear for Hungary (see below). **Rounds 2000-2022, standard errors: still open** (OECD tables are Excel links; OECD site blocks curl with 403). KSH mean scores: not checked. |
| 2 | PISA / OECD reuse terms | **Confirmed** from an archived copy of the OECD terms page. No PISA-specific restriction on that page. Oktatási Hivatal: still open. |
| 3 | Police per 100k | **Confirmed with a correction.** KSH 2025 = 378, peak 407 (2018), 2000 = 292 all correct. Eurostat differs from KSH in level (peak 406 in 2017). No STADAT table found. |
| 4 | Eurostat reuse terms | **Confirmed** from Eurostat's own page. |
| 5 | Housing cost overburden | **Eurostat 2025 = 5.3 confirmed.** KSH STADAT equivalent: still open (not searched; KSH 1.6 "Lakhatási költségek" indicator exists, not opened). |
| 6 | EC Autumn 2026 EU GDP | **Confirmed** 1.4 / 1.4 / 1.5 from the Commission's forecast page and Institutional Paper 348. |

#### 1. PISA (Hungary)

Source route: OECD pages are blocked to curl and WebFetch (403). I read **archived copies at web.archive.org of the OECD's own pages** (read, ran).

2025 round (published **8 September 2026**, `datePublished` in the OECD page metadata; DOI 10.1787/73451bc5-en):

| Subject | Hungary 2025 | OECD avg 2025 | Change vs 2022 (Hungary) |
|---|---|---|---|
| Science | 480 | 482 | -6 |
| Reading | 452 | 461 | -21 |
| Maths | 459 | 463 | -13 |
| Plain average (H) | 463.7 | 468.7 | |

- Source: Executive Summary table "Mean performance in PISA 2025 / Short-term change", row Hungary (480, 452, 459, 495 [computational problem solving], -6, -21, -13) and OECD average row (482, 461, 463, 500). Column order read from the table header (Science, Reading, Mathematics, Computational problem solving). Archived 2026-12-13 copy of `oecd.org/en/publications/pisa-2025-results-volume-i_73451bc5-en/full-report/executive-summary_3701b0ef.html`.
- Cross-check: an Estonian ministry PDF (secondary, reproduces OECD tables) shows Hungary 452 (-21) reading and 459 (-13) maths. A computational-problem-solving table there shows Hungary 496 vs 495 in the OECD summary: a 1-point difference in a subject the game does not use.
- The "521" for science: not found anywhere for Hungary. Hungary's 2025 science score is 480. Likely a different country's or round's number.
- OECD country note (archived 2026-12-09) says: "In Hungary, all data met the quality standards set by PISA and were considered fit for reporting." Average results were lower than 2022 in maths and reading, about the same in science.
- Standard errors: not published in the HTML pages (the tables are Excel links, Tables I.B1.2a.1-3 and trend tables I.B1.2a.36-38); not obtained. The country note gives only a chart with 95% confidence intervals (image).
- **Rounds 2000-2022: not obtained from a primary source.** Hungary's earlier scores are in Tables I.B1.2a.36-38 (science 2006-2025, reading 2000-2025, maths 2003-2025), which I could not open. I will not quote them from memory.
- KSH `okt0029` mean scores: not checked (KSH indicator 1.25 on its sustainable-development site covers only the share of low achievers).

#### 2. OECD reuse terms

Route: **archived copy** (web.archive.org snapshot of 2025-12-31) of `https://www.oecd.org/en/about/terms-conditions.html`, page text "Last updated on 1 July 2024" (ran, read). Live page still 403 to curl.

Quoted:
- Content published from 1 July 2024: "most OECD written content published as of 1 July 2024 is licensed under a Creative Commons Attribution BY 4.0 licence (CC BY 4.0). This licence permits users to reproduce, distribute and adapt (including translate) the content for any purpose without seeking authorisation from the OECD." Attribution: "if you share the work, you must cite it as follows: [OECD (year), Title, URL]."
- Content published before that date (if owned solely by OECD): "you may use, copy and distribute written content for commercial and non-commercial purposes without seeking authorisation from the OECD, provided you cite the original work as follows: [OECD (year), Title, URL]." Adaptation allowed commercially with the disclaimer "This is an adaptation of an original work by the OECD. The opinions expressed and arguments employed in this adaptation should not be reported as representing the official views of the OECD or of its Member countries." Commercial translation needs authorisation (pre-July-2024 content).
- Data: "you can extract from, download, copy, adapt, print, distribute, share and embed Data for any purpose, even for commercial use. You must give appropriate credit to the OECD by using the citation associated with the relevant Data, or ... OECD (year), (dataset name),(data source) DOI or URL (accessed on (date))."
- Caveat on data: "Data may be subject to restrictions beyond the scope of these Terms and Conditions, either because specific terms apply to those Data or because third parties may have ownership interests. It is the user's responsibility to verify ... whether the Data is fully or partially owned by third parties."
- General: "Some content in the material may be owned by third parties. You are responsible for verifying whether this is the case."
- PISA-specific restriction: none stated on this page. The PISA 2025 report is dated 8 Sep 2026, so the CC BY 4.0 rule applies, but I did not see the report's own copyright page; one should check the licence line in the PISA 2025 PDF before relying on it.
- Oktatási Hivatal reuse terms: not checked (my one fetch attempt on a guessed address failed).

#### 3. Police officers per 100,000 (KSH 2.19 and Eurostat)

KSH page opened (ran): `https://www.ksh.hu/kiadvanyok/fenntarthato-fejlodes-indikatorai/2025/2-19`. Title "Rendőrök száma (lakosságszámra vetítve)". Chart series (embedded in the page, 26 values, 2000-2025), unit "Fő" (persons per 100,000 population), source "Belügyminisztérium, Országos Rendőr-főkapitányság".

| Year | 2000 | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| KSH | 292 | 283 | 283 | 287 | 292 | 292 | 284 | 275 | 336 | 336 | 334 | 345 | 368 |

| Year | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| KSH | 368 | 369 | 374 | 379 | 393 | 407 | 403 | 386 | 386 | 381 | 379 | 378 | 378 |

- Confirmed: 2025 = 378; peak 407 in 2018; 2000 = 292 ("29%-kal, 292-ről 378 főre nőtt"). Page text says 2010 to 2018 rose "334-ről 407-re".
- Definition (page text, translated): police headcount includes staff on internal and external secondment (e.g. to the Counter-Terrorism Centre, National Information Centre, National Protective Service, Interior Ministry, National University of Public Service, law-enforcement technical schools), staff with a re-employment obligation (parental leave, foreign service, unpaid leave, etc.) and officer candidates. The border guard merged into the police on 1 Jan 2008.
- Largest four-year rise: 2007 to 2011, +70 (275 to 345), driven by the 2008 jump of +61 from the border-guard merger. Largest rise excluding that break: 2014 to 2018, +38. Largest four-year fall: 2018 to 2022, -26 (407 to 381).
- STADAT table / downloadable file: the page has a "CSV download" icon for the chart; I found no STADAT table code for this series in the page. Not searched elsewhere.
- Eurostat `crim_just_job` (Hungary, ISCO08 OC5412 "Police officers", total sex, per 100,000; JSON API, dataset updated 2026-04-29; ran). 2025 not yet available.

| Year | 2008 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Eurostat | 335.65 | 333.47 | 344.35 | 365.55 | 366.76 | 367.69 | 373.45 | 377.87 | 391.77 | 406.36 | 403.17 | 386.19 | 384.45 | 382.06 | 378.12 | 377.29 | 375.84 |
| KSH | 336 | 336 | 334 | 345 | 368 | 368 | 369 | 374 | 379 | 393 | 407 | 403 | 386 | 386 | 381 | 379 | 378 |

- The two series are similar from 2012 but differ in timing and level: Eurostat peaks in 2017 (406.4), KSH in 2018 (407); in 2010-2011 Eurostat is about 10-20 higher (344 v 334; 366 v 345); in 2017 Eurostat 406 v KSH 393. Counts are in numbers (Eurostat 2024: 36,023). Cause not established (likely different counting date or definition). Note KSH's page says the international comparison is imperfect because each country defines "police" differently.
- Eurostat 3-yearly figure quoted by KSH: Hungary 384, EU 341 (2020-2022 average).

#### 4. Eurostat reuse terms

From Eurostat's own page `https://ec.europa.eu/eurostat/web/main/help/copyright-notice` ("Copyright notice and free re-use of data"; ran, read). The earlier guessed address `about-us/policies/copyright` returns 404.

- "Reuse of statistical data, metadata, publications, and other dissemination tools published on this website for commercial or non-commercial purposes is authorised provided the source is acknowledged. The reuse policy of the European Commission is implemented by the Decision of 12 December 2011."
- "There is no special procedure or requirement for a written licence. Just download the material and use it, unless the material is listed in the exceptions above."
- Attribution for a dataset: "Source: [digital object identifier (DOI) number of the Eurostat dataset], [access date]"; customised dataset: "Source: [Eurostat dataset datacode link], [access date]".
- Exceptions: third-party material (photos, illustrations); logos and trademarks (except redistributed unchanged in a Eurostat publication); translations and modified data or text must say so and carry a non-responsibility disclaimer.
- Not reusable commercially (non-commercial reuse is fine): data identified as belonging to sources other than Eurostat; publications where copyright belongs partly or fully to other organisations; data for countries other than EU, EFTA and official candidate states (e.g. US, Japan, China); trade data declared by Liechtenstein and Switzerland (from 1995, HS, SITC, BEC, NSTR and national classifications) and by Austria at 8-digit CN.
- Editorial content is CC BY 4.0 ("re-use the content provided you acknowledge the source and indicate any changes you have made").

#### 5. Housing cost overburden rate (Hungary)

Eurostat `ilc_lvho07a`, JSON API (ran; dataset updated 2026-12-08), unit percentage, all ages, total sex, total poverty status:

| Year | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|---|
| HU | 3.9 (break flag b) | 3.7 | 2.7 | 8.1 | 7.3 | 9.0 | 5.3 |

- 2025 = **5.3** confirmed. Large swings (2.7 to 8.1 between 2021 and 2022; 9.0 to 5.3 in 2025) are in the data as published; cause not established.
- Definition (my one-sentence reading of the Eurostat concept, not quoted from a page I opened): share of the population living in a household where total housing costs (net of housing allowances) are more than 40% of disposable income. I did not open Eurostat's metadata to quote it, so treat the wording as unverified.
- KSH STADAT equivalent: not searched. KSH's sustainable-development indicator 1.6 "Lakhatási költségek" appears in the menu; not opened.

#### 6. European Commission Autumn 2026 forecast

- Document: European Economy Institutional Paper 348, "European Economic Forecast, Autumn 2026", November 2026; downloaded and text-extracted (ran): `https://economy-finance.ec.europa.eu/document/download/e6bb4d2e-5c46-44e6-a716-6624a57494f3_en?filename=ip348_en.pdf`. Landing page: `https://economy-finance.ec.europa.eu/economic-forecast-and-surveys/economic-forecasts/autumn-2026-economic-forecast-shows-continued-growth-amid-higher-inflation_en`. Statistical tables carry the cut-off date 03.11.2026; Commission news item dated **17 November 2026** (from the page URL and search results).
- Commission page text (read): "EU real GDP is expected to grow at 1.4% in 2026 and 2027 1.5% in 2028."
- Overview table 1 in the PDF (ran): the EU row reads GDP 1.4 / 1.4 / 1.5 and inflation 3.3 / 3.2 / 2.3. Caveat: text extraction shifts row labels by one line, so I matched the row by its inflation values (which equal the 3.3, 3.2, 2.3 reported for the EU on the Commission page), not by its printed label. A glance at the PDF itself would settle it.
- Licence on the PDF: "Unless otherwise noted, the reuse of this document is authorised under the Creative Commons Attribution 4.0 International (CC BY 4.0) licence ... reuse is allowed, provided appropriate credit is given and any changes are indicated."
- Hungary (not asked, from the same table but with the same label-shift caveat, so not reliable): not reported here.

#### Unverified / open

- PISA Hungary rounds 2000-2022 and all standard errors: not obtained. Next route: OECD Tables I.B1.2a.36-38 Excel (StatLink) or the PISA data explorer from a browser, or Oktatási Hivatal national reports.
- Oktatási Hivatal reuse terms; KSH `okt0029` mean scores; KSH STADAT table codes for police and for housing cost overburden.
- The PISA 2025 report's own copyright line (the terms page covers it generally).
- Why KSH and Eurostat police series differ before 2012 and in 2017.
- Eurostat's housing cost overburden definition wording (not opened).
- 2025 PISA computational-problem-solving: 495 (OECD summary) vs 496 (Estonian PDF); not used by the game.
- OECD pages are only readable through web.archive.org copies from this PC (live site returns 403); the archived text matches what the live page said at the snapshot date, which may not be today.

## Research for round 5

Two look-ups on Sonnet, 2026-12-23. The main thread read both hand-back reports and the passages its questions rest on; figures marked snippet or own are not yet confirmed.

### J. Spending lines, pensions, public works, PISA history (Sonnet, 2026-12-23)

Marks: **read** = page or data opened and number seen; **snippet** = seen only in search-result text; **own** = my arithmetic or reasoning. Money in billion HUF, current prices. **ESA** = accrual, general government (Eurostat). **Cash** = Hungarian central budget (appropriation or outturn).

Source keys:
- [COFOG] https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_exp?geo=HU&sector=S13&unit=MIO_NAC (data updated 2026-10-21; 2025 not yet published by function)
- [MAIN] same API, dataset `gov_10a_main` (updated 2026-10-21)
- [ACT24] https://net.jogtar.hu/jogszabaly?docid=a2300055.tv (2024 budget act, current consolidated text)
- [ACT25] https://net.jogtar.hu/jogszabaly?docid=a2400090.tv (2025 budget act, current consolidated text)
- [ZSZ24] https://www.parlament.hu/irom42/12679/12679.pdf (2024 closing-accounts bill); audit report https://www.parlament.hu/irom42/12679/12679-0001.pdf
- [ZSZ25] https://www.parlament.hu/irom43/01019/01019.pdf (2025 closing-accounts bill, filed 2026-11-10; final vote not checked)
- [B27] https://www.parlament.hu/irom43/00950/00950.pdf (2027 budget bill, filed 2026-10-30)
- [B27m] https://www.parlament.hu/irom43/01018/01018.pdf (companion amending bill, filed 2026-11-10)

#### 1. Social protection split

**GF10 = 9,986.6 billion in 2024: your 9,987 is confirmed.** (ESA, total expenditure, [COFOG], read)

| Code | Group | TE 2024 | of which cash benefits (D62) | TE 2023 |
|---|---|---|---|---|
| GF10 | Total | 9,986.6 | 8,643.2 | 9,238.7 |
| GF1001 | Sickness and disability | 1,438.7 | 1,313.8 | 1,344.0 |
| GF1002 | Old age | 5,607.9 | 5,418.5 | 5,154.4 |
| GF1003 | Survivors | 570.5 | 568.7 | 542.9 |
| GF1004 | Family and children | 1,334.2 | 933.7 | 1,216.7 |
| GF1005 | Unemployment | 218.5 | 190.0 | 175.8 |
| GF1006 | Housing | 79.9 | 68.9 | 84.4 |
| GF1007 | Social exclusion n.e.c. | 650.1 | 149.5 | 627.5 |
| GF1008 | R&D | 0.1 | not queried | 3.5 |
| GF1009 | Social protection n.e.c. | 86.8 | not queried | 89.6 |

All read. The nine groups add to the total (own).

#### 2. Housing and economic affairs split

**GF06 = 782.1 and GF04 = 6,273.6 in 2024: both of your figures are confirmed.** (ESA, TE, [COFOG], read)

| Code | Group | 2024 | 2023 |
|---|---|---|---|
| GF06 | Housing and community amenities | 782.1 | 1,236.8 |
| GF0601 | Housing development | 115.7 | 372.9 |
| GF0602 | Community development | 156.2 | 268.9 |
| GF0603 | Water supply | 136.9 | 203.6 |
| GF0604 | Street lighting | 76.6 | 83.3 |
| GF0605 | R&D | 0.3 | 0.0 |
| GF0606 | n.e.c. | 296.2 | 308.1 |
| GF04 | Economic affairs | 6,273.6 | 7,160.3 |
| GF0401 | General economic, commercial and labour | 970.1 | 1,172.2 |
| GF0402 | Agriculture, forestry, fishing, hunting | 314.3 | 339.0 |
| GF0403 | Fuel and energy | 1,256.8 | 1,841.4 |
| GF0404 | Mining, manufacturing, construction | 18.7 | 22.9 |
| GF0405 | Transport | 3,076.2 | 3,076.6 |
| GF0406 | Communication | 46.4 | 30.2 |
| GF0407 | Other industries | 468.0 | 481.5 |
| GF0408 | R&D | 60.5 | 159.5 |
| GF0409 | n.e.c. | 62.7 | 36.9 |

#### 3. Business support

**Within GF04 in 2024: subsidies (D3) 1,441.3; capital transfers (D9) 411.4, of which investment grants (D92) 368.0.** (ESA, [COFOG], read)

| Code | D3 subsidies | D9 capital transfers | of which D92 investment grants |
|---|---|---|---|
| GF04 | 1,441.3 | 411.4 | 368.0 |
| GF0401 | 296.7 | 59.5 | 20.4 |
| GF0402 | 52.8 | 104.3 | 100.4 |
| GF0403 | 1,039.7 | 134.9 | 134.9 |
| GF0404 | 0.0 | 2.3 | 2.3 |
| GF0405 | 23.0 | 0.4 | 0.4 |
| GF0406 | 0.0 | 0.0 | 0.0 |
| GF0407 | 1.0 | 105.0 | 105.0 |
| GF0408 | 6.3 | 4.3 | 4.3 |
| GF0409 | 21.9 | 0.7 | 0.3 |

- D3 + D9 in GF04 = 1,852.7 (own). Capital transfers other than investment grants = 43.4 (own).
- Codes that exist in `gov_10a_exp`: D3, D9, D92. D39, D99, D92_D99 and D9_OTH return no data.
- All functions together ([MAIN], read): D3 1,753.1 (2024), 1,765.5 (2025); D9 1,199.0 (2024), 1,495.3 (2025); of which D92 889.9 and 927.9.
- **Caution (own, inference):** GF0403 (fuel and energy) is 72% of the GF04 subsidies and very likely contains the household energy price compensation (cash 761.6 to suppliers plus 191.3 district-heating compensation in 2024, question 6). GF04 D3 + D9 is therefore not a clean "business support" figure. The dataset does not say who receives the money.
- **EU State Aid Scoreboard** (2025 edition, data for 2024): Hungary 1.37% of GDP, down from 2.89% in 2023, read: https://competition-policy.ec.europa.eu/document/download/cc9cdf4e-97e9-4f8e-ac7d-5f094a9fd12d_en?filename=state_aid_scoreboard_note_2025.pdf . Times 2024 GDP of 81,506 (Eurostat `nama_10_gdp`, read) gives about 1,117 (own, approximate). A published HUF or EUR total was not found (country page returned 403).

#### 4. Public works scheme (közfoglalkoztatás, Start-munkaprogram)

**Appropriation 140.8 and outturn 134.4 in 2025; about 65 thousand people.**

| Item | 2024 | 2025 | Peak 2016 |
|---|---|---|---|
| Start-munkaprogram appropriation (cash) | 125.0 (read, [ACT24]) | 140.8 (read, [ACT25]) | 340.0 (read, yearbook) |
| Outturn (cash) | 123.1 (read, [ZSZ24]) | 134.4 (read, [ZSZ25]) | not found |
| Average headcount, KSH, thousand | 65.8 (read) | 65.3 (read) | 202.5 (read) |
| Average participants, government bulletin, thousand | 66.6 (read) | not extracted (December 2025: 67) | 223.5 (read, yearbook) |
| Public works wage, gross HUF/month | 133,400 (read) | 145,400 (read) | not looked up |
| Minimum wage, gross HUF/month | 266,800 (read) | 290,800 (read) | not looked up |
| Average actual gross earnings, HUF/month | 132,376 (read) | 143,752 (read) | 78,957 (read) |

- Appropriations and outturns add the operating and capital columns (own).
- The public works wage is set by law at 50% of the minimum wage (read: https://net.jogtar.hu/jogszabaly?docid=a1100170.kor). Jobs needing secondary education get 50% of the guaranteed wage minimum (348,800 in 2025), so 174,400 (own).
- 2026: 161,400 against a minimum of 322,800 (read).
- The 2016 appropriation had 12.0 and 48.8 moved out of it during the year (yearbook footnote, read), so spending on public works was lower than 340.
- Sources: KSH https://www.ksh.hu/stadat_files/mun/hu/mun0180.html (updated 2026-02-27; covers 2015-2025) and https://www.ksh.hu/stadat_files/mun/hu/mun0190.html ; yearbook 2011-2016 https://kozfoglalkoztatas.kormany.hu/download/f/ea/c2000/K%C3%B6foglalkoztat%C3%A1si%20%C3%A9vk%C3%B6nyv%202011-2016.pdf ; December 2024 bulletin https://kozfoglalkoztatas.kormany.hu/download/d/26/53000/december%20havi%20t%C3%A1j%C3%A9koztat%C3%B3%2020250210.pdf ; December 2025 bulletin https://kozfoglalkoztatas.kormany.hu/download/0/67/83000/2025_december%20havi%20t%C3%A1j%C3%A9koztat%C3%B3%2020260210.pdf

#### 5. Pensions

**(a) Old-age pensions paid from the Pension Insurance Fund in 2025: 5,534.0 (cash, without the 13th month); about 2.0 million old-age pensioners.**

| Item (cash outturn) | 2024 [ZSZ24] | 2025 [ZSZ25] |
|---|---|---|
| Old-age pension, above retirement age | 4,697.2 | 5,041.9 |
| "Women 40" (women retiring early after 40 years) | 469.7 | 492.1 |
| Old age together (own) | 5,166.9 | 5,534.0 |
| Widow(er)s' pensions | 518.0 | 539.0 |
| Orphans' benefit | 50.8 | 52.5 |
| 13th month pension (all pension types) | 472.0 | 501.5 |

All read except the sum.

- Old-age pensioners, KSH, January: 2,000,101 (2025), 2,015,552 (2026); read. All recipients of pensions and other benefits: 2,413,071 (January 2025). https://www.ksh.hu/stadat_files/szo/en/szo0034.html
- Average old-age pension, January: HUF 242,327 (2025), 260,993 (2026); read, same table.
- Eurostat beneficiaries 2024: total old age 2,000,103, all pensions 2,095,823 (read, `spr_pns_ben`).
- Other measures for 2024: ESA old-age function GF1002 5,607.9 (question 1); Eurostat ESSPROS old-age pensions 4,697.2 plus anticipated 469.7 (`spr_exp_pens`, read). The ESSPROS lines equal the cash lines without the 13th month (own observation).

**(b) 13th month pension**

- Abolished by Act XL of 2009; the repeal is effective from 1 January 2010 (read, footnotes of the pension act https://net.jogtar.hu/jogszabaly?docid=99700081.tv). The OECD dates the elimination to 2009.
- Restored from 2021. The original plan was four steps up to 2024; the full amount was paid in February 2022 (read, OECD Pensions at a Glance 2023, Hungary note: https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/10/pensions-at-a-glance-2023-country-notes_2e11a061/hungary_606f6906/91bb0bca-en.pdf).
- The steps were one week's worth per year (one week in February 2021); snippet.
- Cost 2025: appropriation 487.1 ([ACT25]), outturn 501.5 ([ZSZ25]); read. This is the Pension Fund line only, not the matching 13th month benefit paid to non-pensioners.
- 2026: 579.3 for the 13th month pension and benefits together (read, government news on the end-February balance: https://kormany.hu/hirek/a-koltsegvetes-februarban-biztositotta-a-13-es-14-havi-nyugdij-valamint-a-csalad-es-otthonteremtesi-tamogatasok-kifizeteset).
- 2027: 571.8 budgeted (read, [B27]).

**(c) 14th month pension**

- 2025-11-13: announced at the government briefing. To be introduced "in four instalments"; first quarter in February 2026; to be completed in the next parliamentary term; first instalment "about 170 billion" (read: https://kormany.hu/kormanyzat/miniszterelnokseg/hirek/a-kormany-dontott-a-14-havi-nyugdij-bevezeteserol).
- 2025-12-10 adopted, 2025-12-22 published as Act CXII of 2025 (read: https://magyarkozlony.hu/dokumentumok/070b4d50e34a576a362c27179fddd98e9ec7d120/letoltes).
- **What that law says:** the 14th month pension is introduced "gradually from 2026"; only 2026 has a percentage (25% of the monthly amount). There is no legislated step for 2027 or later, and the general rule in the pension act is a full month (read). So the announced four steps were never written into law.
- Paid February 2026: 144.8 for 14th month pension and benefits (read, government news above).
- **2027:** [B27m] replaces "2026" with "2026 and 2027" in §102/K, so 25% again in 2027 (read in the bill). Parliament passed the 2027 budget and its companion law on 2026-12-14 (budget: read, https://kormany.hu/hirek/elfogadta-az-orszaggyules-a-2027-es-koltsegvetest ; companion law: snippet). Budgeted: 143.0 (Pension Fund line, read, [B27]). Publication in the official gazette and the final adopted text of §102/K were not checked.
- **From 2028 (own reading):** unless amended again, the general rule applies, which is the full month. No announced schedule of the current government for 2028 onwards was found.
- Stated cost of a full 14th month: no official figure found. Rough scale: four times the one-week cost, about 570 (own).

#### 6. Housing support and household utility-price support

**Central-budget "Lakástámogatások" (housing subsidies) line: 167.2 outturn in 2024, 197.0 in 2025. Household energy price support is several times larger.** (Cash; read unless marked)

| Line | 2024 appr. | 2024 outturn | 2025 appr. | 2025 outturn |
|---|---|---|---|---|
| Housing subsidies (Lakástámogatások) | 181.7 | 167.2 | 257.4 | 197.0 |
| Baby loan support (Babaváró) | 227.0 | 208.3 | 251.5 | 240.3 |
| Worker loan (Munkáshitel; not housing) | none seen | none seen | 10.5 | 5.1 |

Sources: [ACT24], [ZSZ24], [ACT25], [ZSZ25]. Housing-subsidy totals add the operating and capital columns (own). The baby loan is a general-purpose family loan, often used for housing, listed separately from the housing line (own).

- The split of the housing line into family housing grants (CSOK), interest subsidies (CSOK Plusz and others) and home-savings support was **not found** in the documents opened.
- Not in these lines: a 2026 home grant for public employees (up to HUF 1 million a year, about 160 spent in February 2026; read, government news in 5c). The 2027 budget announces a new system ("Wekerle+" loan, home savings, energy renovation), leaving Babaváró, CSOK and the utility price cut unchanged (read: https://kormany.hu/hirek/benyujtotta-a-jovo-evi-koltsegvetes-tervezetet-az-orszaggyulesnek-a-kormany).

**Household utility-price support (kept separate)**

| Line (cash) | 2024 | 2025 |
|---|---|---|
| Appropriation, household utility protection | 917.0 | 880.0 |
| Electricity and gas price compensation to suppliers | 761.6 | 818.8 |
| District-heating supplier compensation | 191.3 | 128.9 |
| Outturn of the whole 2024 "household utility protection" title | 983.8 | not comparable (no such single total found) |

All read ([ACT24], [ACT25], [ZSZ25], 2024 audit report). The 2024 title of 983.8 = 761.6 + 191.3 + 16.9 (system-security power generation) + 14.0 (reserve stock). For 2025 the two main lines add to 947.7, or 966.7 with 19.0 for reserve stock (own). Compensation to public institutions for their own utility bills is a different line and is left out.

#### 7. PISA, Hungary mean scores 2000-2022

**Series found for all eight rounds.** Early maths and science are on older scales and cannot be compared with later rounds.

| Round | Maths | Reading | Science | Source |
|---|---|---|---|---|
| 2000 | 488 (old scale) | 480 | 496 (old scale) | A |
| 2003 | 490 | 482 | 503 (old scale) | B (science); D (maths, reading) |
| 2006 | 491 | 482 | 504 | C, D |
| 2009 | 490 | 494 | 503 | C |
| 2012 | 477 | 488 | 494 | C |
| 2015 | 477 | 470 | 477 | C |
| 2018 | 481 | 476 | 481 | C |
| 2022 | 473 | 473 | 486 | C |

All read. Comparable from: reading 2000, maths 2003, science 2006. No web.archive.org copy was needed.
- A: OECD, Messages from PISA 2000, Hungary profile. https://www.oecd.org/content/dam/oecd/en/publications/reports/2004/12/messages-from-pisa-2000_g1gh487a/9789264018761-en.pdf
- B: OECD, Learning for Tomorrow's World (PISA 2003), science table. https://www.oecd.org/content/dam/oecd/en/publications/reports/2004/12/learning-for-tomorrow-s-world_g1gh487c/9789264006416-en.pdf
- C: Hungarian Education Office, PISA 2022 summary report, figure 2 (page 16; values read from the text layer and matched to years by position). https://www.oktatas.hu/pub_bin/dload/kozoktatas/nemzetkozi_meresek/pisa/PISA2022.pdf
- D: Hungarian PISA 2006 report. https://www.oktatas.hu/pub_bin/dload/kozoktatas/nemzetkozi_meresek/pisa/pisa2006_jelentes.pdf

#### Conflicts between sources

- **13th month pension 2025:** appropriation 487.1, outturn 501.5.
- **Old-age pension spending:** ESA function GF1002 (5,607.9, 2024), cash pension lines (5,166.9) and ESSPROS (4,697.2 + 469.7) differ by definition. ESSPROS as published appears to leave out the 13th month.
- **Total government expenditure 2024:** 38,398.1 in the by-function table, 38,469.3 in the main accounts table (different update).
- **Public works headcount:** KSH 65.8 thousand (2024) against the government bulletin 66.6; 2016 202.5 (KSH) against 223.5 (yearbook). Different counting methods.
- **14th month pension:** announced as four instalments (2025-11-13) but legislated with a percentage for 2026 only; the new government has added only 2027, at the same 25%.
- **14th month first instalment:** announced "about 170"; 144.8 paid including related benefits (a search snippet gave 133.3 for the pension alone).
- **PISA 2000 reading:** 480 used; a search snippet said one OECD 2002 report prints 481.

#### Not found or unverified

- Split of the housing subsidy line by programme (CSOK, interest subsidies, home savings).
- Outturn of the 2016 public works budget; annual average participants for 2025 from the government bulletin.
- A published HUF or EUR total from the State Aid Scoreboard (only % of GDP).
- Official cost of a full 14th month pension; any schedule beyond 2027.
- Final gazette text of the 2027 companion law; the final vote on the 2025 closing accounts.
- Exact announcement dates of the 13th month restoration (2020) and of its speed-up.
- Third-level COFOG (for example labour affairs, GF0412): no data in the dataset.
- The 2025 PISA figures you hold were not re-checked.
- 2025 spending by function (COFOG) is not yet published.


### K. Tax rates, evasion evidence, the minimum wage (Sonnet, 2026-12-23)

Marks: **read** = page or document opened and the number seen; **snippet** = seen only in search-result text; **own** = my arithmetic or reasoning.

Source keys used below:
- [VAT25] https://case-research.eu/app/uploads/2025/12/vat-gap-in-europe-KP0125054ENN-1.pdf (Commission VAT gap report 2025)
- [VAT24] https://case-research.eu/app/uploads/2025/01/vat-gap-in-the-eu-KP0124001ENN.pdf (report 2024)
- [VAT22] https://case-research.eu/app/uploads/2023/01/vat-gap-in-the-eu-KPAK22001ENN.pdf (report 2022)
- [VATRATES] https://taxation-customs.ec.europa.eu/system/files/2021-06/vat_rates_en.pdf (Commission, VAT rate history)
- [MOF] https://ngmszakmaiteruletek.kormany.hu/download/e/f9/23000/Restoring%20the%20Competitiveness%20of%20the%20Hungarian%20Tax%20System%20in%20the%202010s.pdf (Hungarian finance ministry)
- [FICHE] https://data.consilium.europa.eu/doc/document/ST-16481-2026-ADD-13/en/pdf (Commission 2026 tax country fiche, Hungary)
- [OECD26] https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/07/oecd-economic-surveys-hungary-2026_ce78a709/1d93d51d-en.pdf
- [BBB] https://www.mnb.hu/letoltes/wp-2008-7.pdf (Bakos, Benczúr, Benedek 2008)
- [KM] https://www.mnb.hu/letoltes/wp-2011-11-1.pdf (Kiss, Mosberger 2011)
- [BKK] https://www.mnb.hu/letoltes/wp-2012-7-final.pdf (Benczúr, Kátay, Kiss 2012)

#### 1. Rate history, 2005-2026

**Verdict: standard VAT ranged 20-27%; top personal income tax 15-40% (15% flat today); headline corporate tax 9-20%. VAT history is solid; parts of the 2005-2010 income and corporate tax history rest on weaker sources.**

Standard VAT rate (**read**, [VATRATES]):

| From | Standard rate | Reduced rates |
|---|---|---|
| 1 Jan 2004 (in force in 2005) | 25 | 5, 15 |
| 1 Jan 2006 | 20 | 5, 15 |
| 1 Sep 2006 | 20 | 5 |
| 1 Jul 2009 | 25 | 5, 18 |
| 1 Jan 2012 to 2026 | 27 | 5, 18 |

- Lowest 20 (2006 to mid-2009), highest 27 (2012 onward) (**own** from table).

Personal income tax:

| Years | Rates | Mark and source |
|---|---|---|
| 2004 | 18 / 26 / 38 | read, [BBB] |
| 2005 | 18 / 38; threshold HUF 1.5m | read, [BBB], [KM] |
| 2006 | 18 / 36 (expected at the time of writing) | read, https://www.portfolio.hu/en/economy/20050930/pwc-newsflash-summary-of-expected-tax-legislation-changes-for-2006-355889 |
| 2007-2008 | 18 / 36, plus a 4% extraordinary tax above HUF 7.139m (so 40 at the top); 2008 threshold HUF 1.7m | read, [KM], [BKK]; 2007 start date snippet |
| 2009 | 18 / 36 (sources conflict, see end) | snippet |
| 2010 | 17 / 32 on a base grossed up by 27% (effective about 21.6 / 40.6) | read, [MOF], [BKK] |
| 2011 | 16 flat (base still grossed up, effective about 20.3) | 16 read, [MOF]; gross-up snippet, https://en.wikipedia.org/wiki/Taxation_in_Hungary |
| 2012 | 16; gross-up only above HUF 2.424m | snippet, same |
| 2013-2015 | 16 flat | snippet, same |
| 1 Jan 2016 to 2026 | 15 flat | read, https://2015-2019.kormany.hu/en/ministry-for-national-economy/news/changes-in-hungary-s-tax-regime-in-2016 ; 15 still in force, [FICHE] |

- Highest headline top rate: 38 (2005), or 40 counting the extraordinary tax (2007-2009). Lowest: 15 (2016 onward) (**own**).

Corporate income tax:

| From | Rate | Mark and source |
|---|---|---|
| 2004 (in force in 2005) | 16 | 16% before 2006: read, https://unipub.lib.uni-corvinus.hu/9284/1/pfq_0604_483_498_losoncz.pdf ; 1 Jan 2004 date: snippet |
| 2006 | 10 on the first HUF 5m (conditional), 16 above | read, PwC newsflash above (announced, not enacted text) |
| 1 Sep 2006 | plus 4% "solidarity tax" on pre-tax profit | read, Losoncz; 2008 "16+4" read, [MOF] |
| 1 Jan 2010 | 19; solidarity tax abolished | snippet |
| 1 Jul 2010 | 10 up to HUF 500m, 19 above | read, [MOF] |
| 1 Jan 2017 to 2026 | 9 flat | read, [MOF] |

- Highest 20 (16+4, late 2006 to 2009; the two bases differ), lowest 9 (2017 onward) (**own**). Local business tax is separate and not included.

EU context:
- Standard VAT: legal floor 15%; lowest Luxembourg 17%, highest Hungary 27% (**read**, https://europa.eu/youreurope/business/taxation/vat/vat-rules-rates/index_en.htm, current).
- Corporate rate 2026: highest Malta 35.0%, lowest Hungary 9.0% (**read**, Tax Foundation, not on the preferred list: https://taxfoundation.org/data/all/eu/corporate-income-tax-rates-europe/).

Revenue for reference (**read**, Eurostat `gov_10a_taxag`, Hungary, % of GDP, https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_taxag?geo=HU&sector=S13_S212&unit=PC_GDP&na_item=D51B_C2&na_item=D211&format=JSON):

| Year | 2005 | 2006 | 2008 | 2010 | 2012 | 2015 | 2016 | 2017 | 2018 | 2019 | 2022 | 2024 | 2025 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| VAT | 8.2 | 7.4 | 7.6 | 8.5 | 9.1 | 9.5 | 9.1 | 9.2 | 9.5 | 9.4 | 10.2 | 9.2 | 9.5 |
| Corporate income | 2.1 | 2.3 | 2.6 | 1.1 | 1.3 | 1.6 | 2.1 | 1.8 | 1.2 | 1.1 | 1.3 | 1.6 | 1.5 |

Changes in these ratios are not causal estimates of rate effects (**own**).

#### 2. The collected share of VAT

**Verdict: Hungary's compliance gap fell from about 22% around 2009-2013 to 2-3% in 2022, then rose to 7.4% in 2023. The policy gap is much larger (about 48%).**

VAT compliance gap, % of theoretical liability:

| Year | Gap | Mark, source |
|---|---|---|
| 2005 | 22.7 | read, [VAT24] backcast |
| 2006 | 23.0 | same |
| 2007 | 20.1 | same |
| 2008 | 22.2 | same |
| 2009 | 22.0 | same |
| 2010 | 22.3 | same |
| 2011 | 22.1 | same |
| 2012 | 22.3 | same |
| 2013 | 21.7 | same |
| 2014 | 19.1 | same |
| 2015 | 16.5 | same |
| 2016 | 14.2 | same |
| 2017 | 14.3 | same |
| 2018 | 10.2 | same |
| 2019 | 10.4 | read, [VAT25] |
| 2020 | 8.0 | same |
| 2021 | 4.1 | same |
| 2022 | 2.5 | same |
| 2023 | 7.4 (EU 9.5) | same |
| 2024 | not published for Hungary (too uncertain) | read, [VAT25] |

- [VAT25] links the 2023 rise to GDP falling 0.8%, a 155% rise in bankruptcies and other factors, not to a rate change (**read**).

Policy gap (reduced rates and exemptions), % of the notional ideal revenue (all goods at the standard rate) (**read**, [VAT25]):
- 2023: 48.2 (EU median 46.4). 2024 fast estimate: 48.8 (EU median 46.8).
- 2024, HUF bn: notional ideal 16,068; policy gap 7,839; of which reduced rates 1,368 (about 8.5% of ideal, **own**), national exemptions 2,003, EU-mandated exemptions 378, non-removable items 4,090.
- [OECD26]: removable reduced rates and exemptions were 15.9% in 2022 and 23.3% in 2024 (**read**).

Why the gap fell:
- [VAT22]: the rise in compliance "accompanied" new reporting duties: real-time reporting of domestic B2B invoice data from 2018, extended to smaller transactions in July 2020 (**read**). This is association, not an estimate.
- [VAT24]: descriptive only. Hungary's compliance rose 3% one year and 6% two years after online cash registers (2014), against the introduction year. The report calls the cross-country picture for cash registers "much more mixed" and confounded by other measures (**read**). It also lists a widened reverse charge (from 2014) and road-freight tracking (EKÁER, 2015) (**read**).
- Lovics, Szőke, Tóth, Ván (2019), online cash registers, firm data: reported turnover of small firms up 23% in retail and 35.1% in accommodation and food; smaller effects for medium firms; large firms only in accommodation and food (**read**, https://www.mnb.hu/letoltes/mnb-op-137-final-1.pdf). This is turnover, not the VAT gap. A later study reports 10.4% and 13.4% for the smallest firms (Ván et al. 2022, **snippet**, via https://www.mdpi.com/2227-7099/14/9/390).
- Cross-EU study (2026): real-time reporting showed no detectably larger effect than periodic reporting (-3.76 vs -4.38 points; only 3 real-time adopters) (**read**, partial page, same MDPI URL).

Standard rate and the gap:
- CASE/CPB study for the Commission (2013), EU-26, 2000-2011: each 1 point of standard rate is associated with a compliance rate 0.70 points lower (sample mean gap 17.4%). Split by perceived corruption, the effect is significant in countries with poor institutions and **not discernible** in countries with good ones (**read**, https://taxation-customs.ec.europa.eu/document/download/f1bc2196-a1d6-4529-b9a1-755036999c0a_en?filename=vat-gap.pdf).
- Later editions and other studies are mixed: one highlights the spread of rates and unemployment as drivers; another finds the standard rate is not a key determinant (**snippet**).

#### 3. Taxable income and the rate

**Verdict: the US review range is 0.12-0.4; Hungarian estimates are about 0.06 for most taxpayers and 0.2-0.3 for high earners.**

The elasticity here is the % change in taxable income for a 1% change in the net-of-tax rate (1 minus the marginal rate).

- Saez, Slemrod, Giertz (2012): "most reliable longer-run estimates range from 0.12 to 0.4" (US); other countries mostly in the same range (**read**, https://eml.berkeley.edu/~saez/saez-slemrod-giertzJEL09elasticity.pdf).
- [BBB], 2005 reform, one-year panel 2004-2005, about 215,000 taxpayers (**read**): about 0.06 for those above the minimum wage (about 70% of filers); about 0.3 for the top 20%; up to 0.45 in some groups. It measures short-run reported taxable income with enforcement unchanged. Their flat-tax simulation: at best about 2% more revenue, with higher inequality.
- [KM], extraordinary 4% tax of 2007, panel 2005-2008, high earners (HUF 5-8m in 2005) (**read**): about 0.2; read by the authors as mainly labour supply, not evasion or shifting. A small rise in the top rate would lose about 60% of the static revenue gain to behaviour (2010 system).
- [BKK] (**read**): applies 0.2 to the top fifth and zero below; notes that both estimates exclude full-time self-employed and use reported income.
- Benczúr, Kiss, Mosberger on the later changes: 0.1-0.2 for high earners (**snippet**, via https://www.mnb.hu/letoltes/mnb-op-135-final.pdf).
- Participation (extensive margin) responses are separate, and strongest for low-wage groups (**read**, [BKK]).

#### 4. Reported profits and the corporate rate

**Verdict: the usual figure is 0.8-1.5% of reported pre-tax profit per 1 point of rate. No causal study of Hungary's 2017 cut was found.**

- Heckemeyer and Overesch: about 0.8 (27 studies; multinational subsidiaries; response to the international rate difference) (**read**, https://www.zew.de/fileadmin/FTP/dp/dp13045.pdf).
- Beer, de Mooij, Liu: about 1 on average (**snippet**); 1.5 for the most recent year in the working paper (**read**, https://oxfordtax.sbs.ox.ac.uk/files/wp18-15pdf).
- These measure profit shifting by multinationals, not the whole tax base (**own**).
- Hungary 2017: the government's own report says the 2017 returns show a revenue loss 30% smaller than the static estimate (**read**, https://2015-2019.kormany.hu/download/1/2e/71000/20181019_SDP%20report_HU_eng.pdf). Static estimate HUF 145bn (**snippet**). This is self-assessment by the government that made the cut, not an independent study.
- Eurostat corporate tax revenue went 2.1% of GDP (2016), 1.8 (2017), 1.2 (2018), 1.1 (2019) (**read**, table in section 1); other changes are mixed in.
- [MOF] says long-run revenue curves for corporate tax are relatively flat (**read**; a ministry view).
- Commission estimate of Hungary's corporate tax compliance gap: about 12.3% of collected revenue (2017) and 11.8% (2022), against a 10.9% average for 23 states; misses international profit shifting (**read**, [FICHE]).

#### 5. The hidden economy

**Verdict: higher tax burdens are associated with a larger hidden economy, but institutions matter a lot, and estimates for Hungary range from 9% to 25% of GDP by method.**

Relation to the tax burden:
- Cebula (1997), US: 1 point more on the marginal federal income tax rate goes with the shadow economy 1.4 points larger. Reported in Schneider and Klinglmair (2004) (**read**, https://docs.iza.org/dp1043.pdf). One country, old data.
- Johnson, Kaufmann, Zoido-Lobatón (1998), same source (**read**): it is not higher rates as such but ineffective and discretionary application of taxes and rules that enlarges the shadow economy.
- The VAT result in section 2 (effect only where institutions are weak) points the same way (**own**).

Hungary:

| Measure | Value | Year | Mark, source |
|---|---|---|---|
| Model-based (MIMIC) shadow economy, Schneider and Asllani for the European Parliament | 25.4% of GDP (21.6 in 2014; 7.8 points above EU) | 2022 | read, [FICHE] |
| Currency-demand estimate, EY | 9.2% of GDP (EU 7.9; 12.8 in 2000) | 2023 | read, [FICHE] |
| National accounts non-observed economy | 9% of GDP (EU 7.4) | 2022 | read, [FICHE] |
| Undeclared share of private-sector labour input | 16.0% (17.3 in 2013; EU 11.1) | 2019 | read, https://www.ela.europa.eu/sites/default/files/2024-02/FR-UDW_factsheet-2023-fin_0.pdf |
| Survey: did undeclared work in past year | 4% (EU 4%) | 2019 | snippet, same |

#### 6. Minimum wage facts

**Verdict: HUF 290,800 (2025) and 322,800 (2026) gross per month; about 43% of the average (Eurostat) and 49% of the median.**

| Item | 2025 | 2026 | Mark, source |
|---|---|---|---|
| Minimum wage, gross HUF/month | 290,800 | 322,800 (+11%) | read, Decree 394/2024 https://njt.jog.gov.hu/jogszabaly/2024-394-20-22 and Decree 426/2025 https://njt.jog.gov.hu/jogszabaly/2025-426-20-22 |
| Guaranteed wage minimum (skilled jobs) | 348,800 | 373,200 (+7%) | read, same |
| Net minimum wage, no reliefs | 193,382 (own: gross × 0.665) | 214,662 (read) | https://www.forvismazars.com/hu/en/insights/articles/minimalber-2025-brutto-es-netto-oesszegek |

Ratios (**read**, Eurostat API `earn_mw_avgr2`, industry, construction and services; `earn_mw_avgr1` for 2005-2007; https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/earn_mw_avgr2?geo=HU&format=JSON):

| Year | 2005 | 2006 | 2007 | 2008 | 2012 | 2017 | 2021 | 2024 | 2025 |
|---|---|---|---|---|---|---|---|---|---|
| % of average | 41.3* | 41.7* | 39.8* | 38.5 | 44.2 | 45.9 | 41.2 | 42.9 | 42.8 |

\* older industry classification, not strictly comparable.

- Since 2005: lowest 38.5 (2008), highest 45.9 (2017) (**own** from the series).
- % of median: 49.8 (2022), 50.5 (2023), 49.3 (2024), 48.9 (2025) (**read**, same API; no earlier years there).
- Other measures for 2025: [OECD26] 39% of the average wage (business sector, 10+ employees) (**read**); gross minimum over KSH average full-time earnings HUF 705,014 = 41.2% (**own**; KSH figure **read**, https://www.ksh.hu/stadat_files/mun/en/mun0143.html).
- Employees earning under 105% of the minimum: 10.0% (2022) (**read**, https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Minimum_wage_statistics).
- National estimate: 4.9% (230,000) on the standard minimum in 2024; 17% (782,000) affected by the increase (**snippet**, Eurofound).

#### 7. Minimum wage evidence

**Verdict: Hungary's 2001 increase cost few jobs; consumers paid about three quarters and owners about one quarter. The wider literature finds small employment effects on average and lower poverty, with disagreement about employment.**

Harasztosi and Lindner (2019), AER:
- Job losses negative but small, even four years on; about 3/4 of the cost passed to consumers, about 1/4 borne by owners; some substitution of capital for labour; larger job losses where raising prices was harder (**read**, abstract, https://www.aeaweb.org/articles?id=10.1257/aer.20171445).
- Own-wage employment elasticity -0.18 (working-paper version); firms with only minimum-wage workers had 10% lower employment after four years than firms with none; minimum-to-median ratio went from about 35% to 55% (**snippet**).

Wider literature:
- Poverty, Dube (2019), US: long-run elasticity of the non-elderly poverty rate to the minimum wage -0.22 to -0.46, so a 10% rise lowers it about 2-5% (the last step **own**); part is offset by lower public assistance (**read**, https://econpapers.repec.org/RePEc:aea:aejapp:v:11:y:2019:i:4:p:268-304).
- Employment, Dube and Zipperer (2024): median own-wage elasticity across 72 published studies -0.13 (**snippet**, https://www.nber.org/system/files/working_papers/w32925/w32925.pdf).
- Cengiz, Dube, Lindner, Zipperer (2019), US, 138 increases: number of low-wage jobs essentially unchanged over five years (**snippet**).
- Neumark and Shirley (2022) read the US literature as mostly negative; teen or low-skilled elasticities around -0.15 (**snippet**, secondhand).

#### Conflicts between sources

- VAT gap vintages differ: 2018 was 8.4 in the 2020 report and 10.2 later; 2019 is 11.1 (2024 report) vs 10.4 (2025); 2021 4.7 vs 4.1; 2022 2.3 vs 2.5, and [OECD26] says 2. The table uses the 2025 report for 2019-2023 and the 2024 report's backcast before that, so there is a seam at 2018/2019.
- 2009 personal income tax: two sources give 18/36 until 2010; one filing says 17/32 from January 2009.
- 2010 corporate rate: one secondary source says 18% rather than 19%.
- Hidden economy: 25.4% vs 9.2% vs 9% of GDP (different methods).
- Minimum-to-average wage, 2025: 42.8 (Eurostat), 39 (OECD), 41.2 (own, KSH).
- 2026 decree: one secondary source cites Decree 394/2024; the legal text shows 426/2025.

#### Not found or unverified

- Enacted-law source for the 2006 income and corporate tax changes; any reduced corporate band in 2005; a reduced band in 2008-2009.
- 2009 personal income tax schedule (and any mid-year change).
- Minimum wage as % of median before 2022 (OECD data service blocked automated access).
- Share of employees near the minimum for years other than 2022 (105% measure).
- Independent causal study of the 2017 corporate tax cut's effect on revenue or reported profits.
- An estimate isolating the effect of real-time invoice reporting on Hungary's VAT gap.
- An EU/OECD estimate of envelope wages in Hungary with a clearly readable year.
- Sources that refused access (403, 429, redirect or DNS failure) and were replaced or skipped: EUROMOD country reports, CMS law alerts, NBER on two papers, the Harasztosi-Lindner author manuscript, one Commission VAT 2019 report.
