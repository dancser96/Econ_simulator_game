# Content roadmap

**Status:** the direction was decided on 2026-12-24 (questions 150 to 154; D-171 and D-172 in the [decision log](decisions.md)). Which items each wave holds, and every number, is still open and is asked when that wave is designed. Nothing of it is built. The evidence behind each candidate stays in research files 1 to 4 until that candidate is authored into a design spec.
**Related:** [roadmap](roadmap.md) (phases and the backlog), [design specs](design/README.md), [decision log](decisions.md). Research: [1, public finance](../worknotes/content-roadmap/research-1-public-finance.md), [2, economy and society](../worknotes/content-roadmap/research-2-economy-society.md), [3, shocks and events](../worknotes/content-roadmap/research-3-shocks-events.md), [4, voters and design practice](../worknotes/content-roadmap/research-4-voters-design.md), [5, searching for dominant strategies](../worknotes/content-roadmap/research-5-balance-search.md) (for the balance runs, not for content).

## The verdict

1. **Phase 1 came first** and is closed, balance harness included.
2. **Then the budget's pressure is repaired** (wave A). The budget hardly presses today, and a late gift wins votes at once. New levers on top would hide both problems. The budget is to press through costs that grow by themselves, not through cliffs alone.
3. **Then taxes get deeper** (wave B): cheap, evidenced in several countries, and it is what makes this game different.
4. **Then things happen** (wave C): events and hard choices, which are to become a big part of the game.
5. **The game stays at one term for now,** with an end report on what is left behind.

The reasons, and the options not taken, are under [What the designer decided](#what-the-designer-decided). Waves D to G (spending with a slow payoff, debt and money, politics, a second country) are a proposed order, not a decided one.

## Where the game stands

One term in Hungary plays from start to election, with 12 policies, 20 simulated variables, 8 voter groups and 3 situations. There are no events and no dilemmas. What it lacks most:

- **Pressure from the budget.** Since inflation wears the debt away, a player who changes nothing never reaches the debt crisis, on any path. Even 1,200 billion forint a year more for health brings it only on the downturn path, in turn 14 ([budget](design/budget.md)).
- **A reason to act.** Doing nothing gets 45 to 52% of the vote, and wins on the upswing path only ([voters](design/voters.md) → Where approval starts).
- **A cost for last-minute gifts.** A 14th month of pension adds 2.4 points of the vote in turn 16 and 2.7 in turn 12, so this gift does not gain from being late (measured before the approval rows of 2026-12-24). What does pay late is a VAT cut in the last four turns, because inflation is still down at the election, and starting the debt crisis in turn 16, when it can no longer cost votes ([roadmap](roadmap.md), Observations for stage 5 and the playtests).
- **Surprise.** Only growth abroad differs between two games.

Phase 1 is closed (2026-12-24): the screen (stage 3: playable UI) and the balance harness (stage 5: harness) are built.

## How the order was chosen

1. Public finance comes first, because it is the game's differentiator.
2. A wave is about four to seven items that together give the player **one new kind of decision**, not more sliders of a known kind.
3. Content that fits today's data files comes before content that needs new engine logic.
4. Every wave is played and balance-tested before the next one starts.
5. Candidates are general, with Hungary as the worked example. What exists only in Hungary or the EU is marked.
6. One thin slice of screen design goes with each wave.

## Adding depth without burying the player

Sources are numbered as in research file 4. Most are experienced designers' advice, not measurements.

| Principle | Source | What it means here |
|---|---|---|
| What the player cannot perceive has no value | Sylvester [40] | A new variable needs a visible cause, a visible effect and a group that cares |
| Tracking and understanding hurt newcomers; choosing well is the fun | Rosewater [41] | Prefer a new link between known figures to a new figure |
| Decide where complexity may sit | Rosewater [41] | The key figures stay simple; depth goes behind a click |
| About twelve options fit in the mind (a rule of thumb) | Johnson [43] | The game already has 12 policies, so new ones need grouping |
| Surprise belongs in the event, not in the result of a choice | Johnson [45], Burgun [47] | Announce trouble ahead, and show each answer's direct effects |
| A decision is dull if one answer is always taken | Meier [50] | For each answer, name a state of the game where it is best |
| People handle delays badly | Sterman [55] | Show what is still on its way |
| Forbid one option and see what the player loses | Jaffe [57] ([sources](architecture.md#sources)) | Freeze each policy in turn, in the balance runs |
| One third unchanged, one third improved, one third new | Meier [65] | Each wave also repairs, merges or removes something |
| Ship disputed rules as switches | Johnson [66] | Compare runs with a new mechanic on and off |

**How added depth has made games worse:**

- simulation the player never notices [40];
- many small, reasonable additions that together keep newcomers out [41];
- more things to own in place of more to decide [43];
- decisions that turn into chores when repeated [53];
- floods of one event because it had no cooldown (weak source) [51];
- hidden help that breaks the spell once noticed [59];
- special rules for the last turn, where a natural delay would do [52].

## The waves

**How to read the tables**

- **Fits today:** *yes* means data files only. Otherwise the cell says what is missing.
- **Travels:** *yes*; *numbers* (works elsewhere with other numbers); or *specific* (exists only in some countries).
- **Evidence:** research file, then candidate. `R2-1.4` is candidate 1.4 in file 2.

"Fits today" was judged from the file formats and the code. No candidate has been run.

### Before any wave: phase 1, closed

- **The balance harness is built and has run.** It freezes one policy at a time (R4-G4) and finds the best result without it. A policy that costs nothing to lose may be useless; one that costs a lot is too strong. What the first runs found is in the [roadmap](roadmap.md), Observations for stage 5 and the playtests. Without such runs, no wave can show that it helped.
- **The approval rows follow the 60 / 30 / 10 income groups** (D-179, [voters](design/voters.md) → The approval rows). Deficits and debt now cost votes, and the best plans found still get 77 to 84%. Wave A is measured against a quick balance run on these rows ([roadmap](roadmap.md), Observations for stage 5 and the playtests).
- **Two trial designs, `control` and `board`, are kept side by side** (D-168). Claude advises choosing one before the first wave's screen work, because every new piece of screen is otherwise built twice.

### Wave A: the budget presses again

**The new decision:** when to pay for repair, now that waiting has a price and a last-minute gift no longer pays in full.

| Item | Kind | Fits today | Travels | Evidence |
|---|---|---|---|---|
| Pensions that grow by themselves, the main pressure | mechanic | no: new logic | numbers | R1-32 |
| Outside deficit rule (the EU procedure is Hungary's version); a candidate | situation | partly: see the trap below | specific | R1-20, R3-19 |
| Junk rating, an earlier cliff than the debt crisis; a candidate | situation | yes | numbers | R1-17, R3-13 |
| Wear of office | outside driver and rows | yes | yes | R4-V6 |
| Late gifts arrive late | build-up time on approval rows | yes, but reverses a decision | numbers | R4-V8 |
| Voters get used to things | second, opposite rows | yes | numbers | R4-V3 |
| "Still on its way" list | screen | screen only | yes | R4-G3 |
| End report: the bill left to the next government | screen | small calculation | yes | R4-V8, R4-G4 |

- **The main pressure is costs that grow by themselves** (D-172, a leaning of the designer). Two facts to weigh when the wave is designed:
  1. The game already has a simple cost of this kind. Every spending line except interest grows by 1.5% a year on top of inflation, one number per scenario ([budget](design/budget.md) → "Spending keeps pace with a set trend"). The new part is growth rules that differ by line, such as pensions that follow prices and wages and the number of pensioners.
  2. The research itself is cautious: "Over one term the drift is small but steady" (R1-32). Within one term it may not press hard by itself. The balance runs must show whether cliffs are needed as well.
- **The two cliffs are candidates.** Whether the junk rating and the deficit rule join is asked when the wave is designed.
- **Three more candidates, from the designer's notes on the first balance runs** (2026-12-24, not researched): markets punish a very large deficit; a policy moved back and forth costs votes; the cost of a change scales between policies, so that VAT is dearer to move. Their scope is in the [roadmap](roadmap.md) → Backlog.
- **How hard:** the designer wants the game "a bit less easy", not hard yet (2026-12-24). Repairing the budget costs votes, which is natural; the open point is whether more ways to redistribute balance that out, which wave B can show.
- **The trap in the deficit rule.** A situation that is already on at the start has no effect until it switches off. Hungary starts with a deficit of 4.7% of GDP, above the 3% limit. As a plain situation the rule would therefore press on nothing, and would only reward getting out. That may be good enough: a prize for repair. A real penalty from turn 1 needs new logic.
- **What it reverses.** Policies now move approval in full at once ([voters](design/voters.md)). Rows that fade also mean working out each group's starting approval again.
- **What the engine needs:** a growth rule per spending line, which is new logic with its own plan and approval; the penalty above if wanted. The rest needs nothing.
- **What the balance run should show:** doing nothing loses on every path; a gift in turn 16 earns clearly less than the same gift in turn 12; at least one plan that repairs the budget wins; the growing costs press within 16 turns, or cliffs are needed too.
- **Design slice:** the "still on its way" list and the end report.
- **Strongest evidence:** governing parties lose about 2¼% of the vote a term, over 282 elections in 19 established democracies. The data end in the 1990s.
- **Weakest evidence:** how long voters remember; the studies contradict each other. The cost of a junk rating ranges from 0.3 to 1.4 points of interest.

### Wave B: who pays

**The new decision:** not only how much to tax, but whom, and how openly.

| Item | Kind | Fits today | Travels | Evidence |
|---|---|---|---|---|
| Tax enforcement | policy | yes, through the collected share | yes | R1-13 |
| Employer payroll tax | policy | yes | numbers | R1-1 |
| Low-earner credit and a top rate | two policies | yes; real brackets do not | numbers | R1-3 |
| Special taxes on profitable sectors | policy | yes | numbers | R1-7 |
| Fuel, tobacco and alcohol duties | policy | yes; wearing down with prices does not | yes | R1-6 |
| Property tax | policy | yes | numbers | R1-9 |
| A visible tax costs more approval than a hidden one | rule for approval rows | yes | yes | R4-V12 |

- **The risk:** six more levers of a known kind, on top of twelve. They need a grouped tax page, and the wave should merge or drop something.
- **What the engine needs:** nothing. Each new tax is taken out of "other revenue", so the starting totals stay the same.
- **What the balance run should show:** no single tax is the answer in every game; two plans that raise the same money bring clearly different votes; enforcement is not free money.
- **Design slice:** a tax page that shows who pays, by income group.
- **Strongest evidence:** enforcement. Hungary's online tills raised reported turnover by 23% at small shops and 0.9% at large ones; electronic invoices raised reported sales in Peru too (Peru seen only as an extract).
- **Weakest evidence:** visibility. The toll study is sound, but nothing was found on Hungarian taxes, and the property-tax study cannot be used.

### Wave C: things happen

**The new decision:** a problem you did not plan for, where every answer costs something.

The designer wants events to become a big part of the game later, so this wave is a start, not the whole.

| Item | Kind | Fits today | Travels | Evidence |
|---|---|---|---|---|
| Events and dilemmas | mechanic | no: new logic | yes | R4-G2 |
| A hole in the budget at mid-year | dilemma | needs the mechanic | yes | R3-20 |
| Energy price shock | event | needs the mechanic | numbers; sign turns for exporters | R3-4 |
| Household energy bills: shield or pass on | dilemma, then a policy | the policy fits | numbers | R3-5, R2-1.1 |
| Public workers strike | dilemma | needs the mechanic | yes | R3-25 |
| Drought | event with a rebound | needs the mechanic | numbers | R3-34 |
| Street protest against a new tax | dilemma | needs the mechanic | yes | R3-31 |
| The bond market revolts against the budget | dilemma | needs the mechanic | numbers | R3-14 |
| A state company needs rescue | dilemma | needs a one-off budget line | yes | R3-21, R1-33 |

- **What the engine needs:** a list of events with conditions; a seeded draw; a choice that is saved with the player's actions; pushes that last a set time; one-off lines in the budget.
- **Three rules from the research:** the state of the country causes the event; trouble is announced a turn or two ahead; each answer shows its cost, including the delayed part.
- **How many:** at most one dilemma a quarter, so about four to six in 16 turns. This is the research's own guess; no source measures it. Large shocks need a cap per term.
- **What the balance run should show:** each answer is best in some state of the game; bad luck alone does not decide the election; the same player with two seeds gets two different stories.
- **Design slice:** the dilemma card, and a place for the announcement.
- **Strongest evidence:** hidden bills. Across 80 countries, one landed on the state about once in 12 years, at 6% of GDP on average (seen only as an extract).
- **Weakest evidence:** votes. No measured effect on approval was found for strikes, protests or scandals.

### Wave D: spending with a future

**The new decision:** pay now for something that arrives after the election.

| Item | Kind | Fits today | Travels | Evidence |
|---|---|---|---|---|
| Public investment | policy and link | yes for the level of GDP | yes | R2-1.2, R2-4.3 |
| Training against public works | policy and link | yes | sign differs | R2-1.6, R2-4.4 |
| Childcare places, mothers' work and births | policy, variable, links | yes | numbers; weak where common | R2-1.4, R2-4.5, R2-3.1, R2-4.6 |
| Waiting times for operations | variable and link | yes | numbers | R2-3.11, R2-4.7 |
| Public integrity and audit rules | variable, policy, link | simple version | numbers | R2-3.14, R2-4.9, R2-4.10 |
| Labour shortage, a result several levers share | variable | yes | numbers | R2-3.4 |
| Productivity, fed by skills | variable and link | no: growth effects | yes | R2-3.6, R2-4.1 |

- **The plain problem:** many of these links need longer than 16 turns. In a one-term game a rational player ignores them. Two ways out:
  1. **An end report that values what is left behind.** Cheap, and it extends wave A's report.
  2. **A second term.** Stronger, but it needs ranges, voters and balance for 32 turns. It also brings retirement age and ageing into play.
- **Decided for now:** one term, so the first way (D-171). A second term would be a step of its own.
- **This is the largest wave.** It can be split: investment, training and waiting times first; the rest later.
- **What the engine needs:** effects that add to yearly growth, for productivity. The full version of integrity needs effects whose strength depends on a third variable.
- **What the balance run should show:** a plan that invests loses some votes now and leaves a visibly better country; cutting investment is tempting but not free; no loop of effects runs away.
- **Design slice:** the end report's "what you leave behind" page.
- **Strongest evidence:** training beats public works after two to three years, in a review of more than 200 studies (seen second-hand). For investment, 1% of GDP more lifts GDP by 0.4% at once and 1.5% after four years, in advanced economies.
- **Weakest evidence:** births (small and disputed effects), and the size of the link from health capacity to waiting times, which is a guess.

### Wave E: debt and money

**The new decision:** how to owe, not only how much: for how long, in whose currency, and on whose terms.

| Item | Kind | Fits today | Travels | Evidence |
|---|---|---|---|---|
| Exchange rate | variable | yes; revaluing debt does not | not in a shared currency | R1-24, R2-3.9, R3-7 |
| Debt in tranches, with a choice of how long to borrow | policy and mechanic | no: new logic | yes | R1-14 |
| Debt in foreign currency | policy | no: needs the two above | numbers | R1-15 |
| The central bank pays for the deficit | policy and situation | no: new logic | not in a shared currency | R1-26 |
| Matching grants (EU funds are Hungary's version) | mechanic | needs a revenue line tied to a variable | specific | R1-22 |
| Conditional outside money, frozen or released | situation, dilemma, event | needs wave C | specific | R1-23, R2-1.3, R3-17, R3-18 |

- **What the engine needs:** the most of any wave. Debt becomes several loans, each with its own rate and end date.
- **What the balance run should show:** short and long borrowing each win in some games; printing money helps in a slump and hurts otherwise; the rate cannot spiral without warning.
- **Design slice:** a debt page showing when each part falls due.
- **Strongest evidence:** the arithmetic of maturities, which is the same everywhere.
- **Weakest evidence:** how far a weaker currency raises prices, and the growth effect of outside grants. Sources differ on both. The amount of EU money blocked for Hungary also differs between the files, and its status in late 2026 is unverified.

### Wave F: politics

**The new decision:** what to promise, and whom to disappoint.

| Item | Kind | Fits today | Travels | Evidence |
|---|---|---|---|---|
| Pledges chosen at the start | mechanic | no: small new logic | yes | R4-V7 |
| Strike wave after deep cuts | situation, then dilemma | needs a new derived figure and wave C | yes | R4-V10 |
| Turnout by group | mechanic and data | no: change to the vote | numbers | R4-V15 |
| Partners in government | mechanic | no: new logic | only some countries | R4-V11 |

- **What the engine needs:** a pledge with a target, a deadline and the groups that care; a figure for the change over four quarters; turnout in the vote formula.
- **What the balance run should show:** no pledge is always safe to pick; deep cuts done slowly and done at once end differently; turnout does not make one group decide everything.
- **Design slice:** the pledge choice before turn 1, and pledges kept or broken in the end report.
- **Strongest evidence:** unrest after cuts. In 24 European countries from 1919 to 2008, cuts above 3% of GDP came with about 2.7 incidents a year, against fewer than 1.4 while spending grew. Tax rises had hardly any effect.
- **Weakest evidence:** what a broken pledge costs in votes. The surveys show the direction only.

### Wave G: a second country

**The new decision:** a different game, because one of the rules is different.

| Item | Kind | Fits today | Travels | Evidence |
|---|---|---|---|---|
| A second scenario folder | data | yes in form | — | R4-G7 |
| Winning line as data | rule | no: fixed in the code | yes | R4, "What differs by country" |
| One rule that changes the plan | mechanic or data | depends on the country | — | R4-G7 |

- **Choose for contrast:** another term length, another way to win, another outside limit.
- **What the balance run should show:** play Hungary's best plan in the new country. If it still wins, the second country is a re-skin.
- **Design slice:** choosing a country on the start page.
- **Evidence:** thin. The advice on contrast and the test are the research's own reasoning.
- More under [Several countries on one engine](#several-countries-on-one-engine).

## What the designer decided

Answered on 2026-12-24 (D-171, D-172).

1. **Taxes before events.** Wave B is cheap, needs no new engine logic and deepens the differentiator. The designer's note: events are to be a big part of the game later.
   - *Not taken, events first:* more surprise and a reason to play again, but new logic and more to test. The recommendation the designer followed keeps one way back: swap the two if wave A plays well but every game feels the same.
2. **The budget presses through costs that grow by themselves.** They press every turn and are closer to a real budget. This is a leaning ("probably"), and it needs new logic.
   - *Not taken, cliffs alone* (deficit rule, junk rating): easy to read and cheap, but a careful player never meets them. They stay candidates in wave A.
3. **One term for now, with an end report.** It is cheap and keeps a game short.
   - *Not taken, a second term:* makes slow policies pay, but everything must be balanced for twice the length. Wave D shows whether the report is enough.

## Where the research argues for another order

The order of waves A to C is decided. These points are for when a wave is designed.

- **Pledges earlier.** File 4 puts them second, right after the repairs. They are a new kind of decision without a new variable, and need only small new logic.
- **Events before taxes.** File 4 also puts events on existing variables before deeper public finance, because each new policy multiplies the rows to balance.
- **Most of wave A still presses on votes.** Wear of office and late gifts act on approval, and the deficit rule starts without effect. Pensions that grow by themselves (R1-32), now in the wave, press on the budget itself, and so would the junk rating.
- **Public investment earlier.** It heads file 2's list, fits today, and "cut now, pay later" is a budget decision. It could join A or B.
- **The strike wave with wave C.** It uses the same mechanic, is well evidenced, and gives cuts a cost.
- **Effects that depend on the state of the economy (R1-34) before D and E.** Slumps, money printing and the full version of integrity all need something of this kind. Building it once is cheaper.
- **Price caps in wave C.** Fuel and food caps are in the top ten of both file 2 and file 3 (R2-2.3, R3-6), but not in the list above.
- **Outside money is disputed.** File 3 puts frozen and released funds third and calls them early; files 1 and 2 say later.

## The rest of the pool

Everything the research looked at that is not in a wave. **Leaning** is the research's own: *early*, *later* or *never* (for now).

### Taxes

| Candidate | Kind | Leaning | Evidence |
|---|---|---|---|
| Payroll tax relief for the hard to employ | policy | early | R1-2 |
| Tax reliefs for favoured groups | policy | early | R1-4 |
| Reduced VAT rates | policy | early | R1-5 |
| Local business tax | policy, specific | later | R1-8 |
| Wealth tax | policy | early, small | R1-10 |
| Tax on capital income and inheritance | policy | later | R1-11 |
| Higher corporate rate for the largest firms | policy | later | R1-12 |
| Hidden economy | variable | later; central in an emerging economy | R2-3.16 |

### Debt, budget process and money

| Candidate | Kind | Leaning | Evidence |
|---|---|---|---|
| Savings bonds for households | policy | early, simple version | R1-16 |
| Refinancing wave | event | later | R1-18 |
| Cash buffer | policy | never | R1-19 |
| A national rule with teeth | policy, new logic | later | R1-21 |
| Central bank rate | variable | later | R1-25 |
| Central bank losses | event | later, minor | R1-27 |
| Local government money | mechanic | later; essential in federal and Nordic countries | R1-28 |
| Budget reserve | policy | later, with events | R1-29 |
| Mid-year freeze | policy | later, with the yearly budget | R1-30 |
| Unpaid bills | variable, situation | early, as a situation | R1-31 |
| How strongly the budget moves the economy | interaction | early among new mechanics | R1-34 |
| Who gets the money matters | interaction | early, rough version | R1-35 |
| The yearly budget | frame for events | early | R3-C3 |

### Spending

| Candidate | Kind | Leaning | Evidence |
|---|---|---|---|
| Unemployment benefit | policy | early | R2-1.5 |
| Targeted help for the poorest | policy | early | R2-1.7 |
| Care for the elderly | policy | later | R2-1.8 |
| Higher education | policy | later | R2-1.9 |
| Research | policy | later | R2-1.10 |
| Home insulation support | policy | later | R2-1.11 |
| Environment and air quality | policy | later | R2-1.12 |
| Defence | policy | later; early near a conflict | R2-1.13 |
| Culture and sport | policy | later | R2-1.14 |
| Government offices and public pay | policy | offices later; a general pay lever never | R2-1.15 |
| Social and rental housing | policy | early | R2-1.16 |
| Farm support | policy | never for Hungary | R2-1.17 |

### Rules that cost little

| Candidate | Kind | Leaning | Evidence |
|---|---|---|---|
| Retirement age | policy, new logic | first among those needing new logic | R2-2.1 |
| Early-retirement routes | policy | later, inside retirement age | R2-2.2 |
| Food price or margin caps | policy | early | R2-2.3 |
| School-leaving age | policy | later | R2-2.4 |
| Foreign worker rules | policy | later | R2-2.5 |
| Dismissal protection | policy | later | R2-2.6 |
| Working time | policy | never for now | R2-2.7 |
| Rent rules | policy | later | R2-2.8 |
| Red tape and sudden rule changes | policy | later | R2-2.9 |

### Outcomes and links

| Candidate | Kind | Leaning | Evidence |
|---|---|---|---|
| Share of older people | variable | later | R2-3.2 |
| Women's employment | variable | later | R2-3.3 |
| Emigration or immigration | variable | later | R2-3.5 |
| Investment rate | variable | later | R2-3.7 |
| Foreign investment | variable | never for Hungary | R2-3.8 |
| Household debt | variable | later | R2-3.10 |
| Cold homes | variable | early, with energy support | R2-3.12 |
| Air quality and emissions | variable | later | R2-3.13 |
| Regional gap | variable | later | R2-3.15 |
| Trust and life satisfaction | variable | never in the network | R2-3.17 |
| Research to productivity | link | later | R2-4.2 |
| Pay, migration and shortage | link | later | R2-4.8 |
| Ageing to pensions, health and care | link | later, before any game of several terms | R2-4.11 |

### Outside and financial shocks

| Candidate | Kind | Leaning | Evidence |
|---|---|---|---|
| Export markets collapse | event, or a deeper export slump | early | R3-1 |
| Lenders stop buying: the emergency loan | dilemma | early | R3-2 |
| Household debt in a foreign currency turns sour | dilemma | never for 2026 | R3-3 |
| Price caps on fuel and food | dilemma | early | R3-6 |
| An energy supply line is cut | event | later | R3-8 |
| A big customer raises tariffs | event | later | R3-9 |
| The subsidised flagship plant lays people off | dilemma | early | R3-10 |
| World interest rates jump | event | early | R3-11 |
| A rating agency cuts the outlook | event | early | R3-12 |
| A bank fails | dilemma | later | R3-15 |
| Savers lose money at fraudulent brokers | dilemma | later | R3-16 |
| A court orders money back | event | later | R3-23 |
| The pension savings are within reach | dilemma | never for 2026 | R3-24 |
| The main export's price swings | event, dilemma | later; first for an exporter | R3-39 |
| The currency peg comes under attack | dilemma | later; only with a peg | R3-40 |

### Social, natural and political episodes

| Candidate | Kind | Leaning | Evidence |
|---|---|---|---|
| Hospitals stop paying their suppliers | repeating event or dilemma | early | R3-22 |
| Doctors threaten to leave | dilemma | early | R3-26 |
| The young leave for work abroad | situation | later | R3-27 |
| The hospital infection figures come out | event | later | R3-28 |
| House prices run away | situation, dilemma | early | R3-29 |
| The pension age or indexation dispute | dilemma | later, as a policy | R3-30 |
| A referendum overturns a reform | event | later | R3-32 |
| Refugees arrive from a war next door | dilemma | later; needs the designer's view | R3-33 |
| Flood or earthquake | event | later | R3-35 |
| Heat wave | event | later | R3-36 |
| Animal disease | event | never as a mechanic | R3-37 |
| Pandemic wave | event, then dilemma | later; would dominate a game | R3-38 |
| The giveaway before the election | calendar | early, but only once late gifts are repaired | R3-C1 |
| Another vote inside the term | calendar | later | R3-C2 |

### Voters

| Candidate | Kind | Leaning | Evidence |
|---|---|---|---|
| The economy moves votes, more in younger democracies | check on sizes | early | R4-V1 |
| Own purse as well as the country | approval rows | early, small | R4-V2 |
| The topic of the quarter | situation, later a mechanic | early, cheap version | R4-V4 |
| Losses weigh more than gains | mechanic | contested, later | R4-V5 |
| Tax repair costs less in good times | mechanic | later | R4-V9 |
| Debt in the headlines | situation | early | R4-V13 |
| Cash is noticed, services less, tax breaks hardly | approval rows | early in part | R4-V14 |
| Trust in government | meter | never | R4-V16 |
| Voters forgive shared bad luck | mechanic | later | R4-V17 |

File 4's sections on complexity, feedback and small releases (R4-G1, R4-G5, R4-G6) are not candidates; they are the principles near the top.

**Already in the backlog.** Several candidates extend items in the [roadmap](roadmap.md)'s backlog, such as growth effects, tax brackets, the yearly budget round, modelled turnout, fiscal rules and voters who get used to things. The backlog keeps the scope line of each.

## Several countries on one engine

**What changes how a country plays**, not only its numbers:

- **Its own currency or a shared one.** In a currency union the exchange rate, the central bank rate and money printing drop out.
- **Debt in foreign currency:** near zero in the US and UK, 32% in Hungary, 42% in Türkiye, 46% in Kenya.
- **One level of government or several.** In federal and Nordic countries, local money is a large part of the story.
- **What raises the money.** The US has no VAT; Denmark leans on income tax, Germany and France on contributions.
- **Which outside limit binds.** Japan's debt is above 200% of GDP; Hungary's debt crisis starts at 85%. The threshold belongs to the scenario.
- **How a government wins and falls:** president or parliament, one winner or shares of seats, a term of three, four or five years.

**Candidates that change sign or drop out**

| Candidate | Where it changes |
|---|---|
| Public works and private wages | wages rise in India, fall in Hungary |
| Energy price shock | helps an exporter |
| Emigration or immigration | depends on who leaves and arrives |
| Childcare places | little effect where most children have one |
| Main export's price; peg under attack | only for exporters; only with a peg |

**Data or structure?**

- **Already scenario data:** groups and their shares, approval rows, thresholds, ranges, growth paths, turns and years in a term, political capital, how steeply approval turns into votes.
- **Fixed today, and needed as data:**
  - the winning line, "more than half", in the code and in a sentence on the screen;
  - turnout: everyone votes;
  - one government with no partners, and an election only at the end of the term.
- **Hidden first-country habits to look for:** "other revenue" and "other spending" can hide what is large elsewhere, and approval sizes are tuned to Hungary's starting point.

**Can effect rows be shared between countries?** Not today: each scenario is one folder with its own effects file. File 2 warns that a shared file would need weights a scenario can override, sign included; whether that would work was not checked. Copying the file is enough for a second country; decide on sharing when a third one comes.

**How many?** Two or three well-tuned countries before more. This is the research's own guess.

**Not researched:** the programmes of outside lenders, income from raw materials, tariffs beyond one episode known from forecasts, and politics in Asia and Africa. A country that depends on one of these needs research first.

## How a wave gets built

1. **The designer picks the wave** and strikes or adds items. Phase 1's scope line is lifted for those items only.
2. **Short question rounds, one content group at a time:** variables, policies, voter groups, effects, then events. Claude does not draft the full set alone.
3. **Evidence is re-read at its source** for every number that will enter the data.
4. **New engine logic, if any,** gets its own plan and approval, with a switch to turn it off.
5. **Claude writes the data files** from the answers, and the facts move from the research files into the design specs.
6. **The balance run** compares before and after, against the wave's list above.
7. **The designer plays and reviews.** Only then does the next wave start.

## How good the evidence is

- **Solid, and read at the source at least in part:** tax enforcement in Hungary, the cost of governing, unrest after cuts, the cost of the EU deficit procedure (about 0.6 points of interest).
- **Good on direction, weak on size here, or read only as a summary:** training against public works, public investment, outside grants, pledges, late gifts, integrity.
- **Thin:** most shocks outside the EU, which were seen only as extracts; approval effects of strikes, protests and scandals; how often events should come; design advice, much of it from written reports of talks.

**Conflicts that matter**

| Question | What the sources say |
|---|---|
| Hungary's VAT gap | 2 or 2.5% in 2022, 7.4% in 2023 |
| How strongly the budget moves Hungary's economy | 0.1 to 1.4 per forint |
| Food price caps | −0.5 to −0.8 points of inflation in file 2, −1.5 in file 3, at different dates |
| A 10% weaker currency | prices up 3% in emerging economies, 1 to 2% over two years in Hungary |
| Voters' memory | the last year counts most, or the first year does |
| Taxes or cuts | taxes cost votes; cuts bring protest. Both can be true |

**The rule:** a figure that a research file marks as unverified, reported or an extract is opened at its source before it enters `data/`. If the source cannot be opened, the number is a design choice and is labelled as one.
