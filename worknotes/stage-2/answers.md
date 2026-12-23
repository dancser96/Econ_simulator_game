# Stage 2: answers

**Status:** rounds 1 to 7 (questions 31–89) are settled, answered between 2026-12-19 and 2026-12-23. Newest round first.
**Related:** `questions.md` (the open questions, the choices Claude takes and the research), `../../docs/decisions.md` (the outcomes, D-033 to D-084), `../../docs/design/README.md` (the specs the answers went into), `../handovers/stage-2.md`.

Temporary file. Every outcome is in the decision log and the design specs; the folder is deleted when the designer closes stage 2, after the item-by-item sweep. Each round has two sections: the answers word for word, then the questions as they were asked.

## Round 7: answers

Answered on 2026-12-23. The answer column is the designer's text, word for word.

| # | Answer | Outcome | ID |
|---|---|---|---|
| 87 | "Default" | Option a. A move is measured in tenths of the policy's whole range, per policy and per turn. With x the move in tenths, the cost is the policy's price times x(x+1)/2, so one, two, three and four tenths cost the price 1, 3, 6 and 10 times, and a smaller move costs less. The unpopular direction (raising a tax, cutting spending) costs one and a half times as much; the minimum wage costs the same both ways. The result is rounded up to a whole point and is at least 1. Prices for one tenth: VAT 2, income tax 3, every other numeric policy 1. Pensions are priced per choice: 5 to add a month, 8 to take one away. The unit, the prices and the one and a half live in the data, as starting values for the balance runs. | D-082 |
| 88 | "Default" | Option a. Two layers, eight groups: five by livelihood (pensioners, employees of private firms, public-service employees, business owners and the self-employed, people out of work) and three income thirds (low, middle, high). Every voter belongs to one of each. Each of the eight groups has its own approval. A voter's support is the average of their two groups' approval, and the election adds up the fifteen combinations by their shares of the votes cast. This replaces the five separate blocs of stage 0 (D-020). The fifth livelihood group is "out of work", because low pay is now the bottom third. The shares are looked up. | D-083 |
| 89 | "Default" | Option a. The three situations are the debt crisis, a doctor shortage (on when doctors per 10,000 fall below a threshold) and an export slump (on when growth abroad falls below zero). What each does while it is on, and the thresholds, come in round 8. | D-084 |

Two readings of answer 87 that Claude took when the docs were written, both from the table the question showed:

- **Two pension months in one turn** follow the same ladder, counted in choices: three times the price, 15 and 24, which is out of reach, as the table said.
- **The one and a half is not a setting of its own.** The data holds a price for raising and a price for lowering each policy (answer 83); the starting values make the unpopular one one and a half times the other.

Said with the answers: **"Now in a separate chat I'll start building the engine, so make sure there is a handover for it to know all it needs to start building on my go; this chat remains to continue the remaining rounds"**. Outcome: the engine chat starts from `worknotes/handovers/stage-2-engine.md` (`/resume stage-2-engine`); this chat keeps `worknotes/handovers/stage-2.md` and the content rounds. Which chat owns which files is in the engine handover. The engine chat numbers its own questions E1, E2 and so on, so that two chats never hand out the same number.

The two choices Claude listed for round 7 drew no objection and stand; they are kept in `questions.md` under "Choices Claude took in round 7".

## Round 7

Asked on 2026-12-23. Three questions. The first two settle the last open points that change engine code; the third starts the situations round. Money is in billion forint a year.

**87. Is this the right formula for the price of a change?**
[Your answer 82: the rising price is right, scaled by how many steps a policy has. Your answer 83: the unpopular direction costs more, by less than double.]

My proposal, in four parts:

1. **A move is measured in tenths of the policy's whole range.** Two points of VAT are a tenth of its range (15–35%). Three points of income tax are a tenth of its range (10–40%).
2. **The ladder of your answer 82 counts those tenths:** a move of one tenth in a turn costs the policy's price once, two tenths cost it 3 times, three tenths 6 times, four tenths 10 times. A move smaller than a tenth costs less than the price. The count restarts every turn and runs separately for each policy.
3. **Each policy has a price for one tenth, following the money it moves:** VAT 2, income tax 3, everything else 1. The unpopular direction (raising a tax, cutting spending) costs one and a half times as much. The minimum wage costs the same both ways.
4. **The result is rounded up to a whole point, and no change costs less than 1.** Pensions have only two steps, so their price is given per choice: 5 to add a month, 8 to take one away.

What it gives, with 4 points arriving a turn and a cap of 12:

| Change in one turn | Popular direction | Unpopular direction |
|---|---|---|
| VAT, 1 point | 1 | 2 |
| VAT, 2 points | 2 | 3 |
| VAT, 4 points | 6 | 9 |
| VAT, 6 points | 12 | 18, out of reach |
| Income tax, 3 points | 3 | 5 |
| Income tax, 6 points | 9 | 14, out of reach |
| Corporate tax, 5 points | 3 | 5 |
| Health, 1 step (100) | 1 | 1 |
| Health, 3 steps (300) | 2 | 3 |
| Health, 6 steps (600) | 5 | 7 |
| Pensions, one month | 5 | 8 |
| Pensions, two months | out of reach | out of reach |

On one turn's income the player can raise VAT by two points and cut health by one step, about 720 together. That is about 3% of GDP a year if every point goes into repairing the budget. It is faster than real governments manage; if the balance runs show it is too easy, the prices go up.

- **a. This formula with these starting values.**
- **b. The same, measured in twentieths of the range.** Every change then costs more, and three points of VAT in one turn are already a major act.
- **c. Something else** (say what).

Default: **a**. The formula's numbers (the unit, the prices, the one and a half) all live in the data.

**88. How do the five groups and the three income thirds fit together?**
[Your answer 84: "option a groups and income terciles as a combination". Stage 0 decided five separate blocs; a voter in several groups at once was put in the backlog.]

- **a. Two layers, eight groups.** Every voter belongs to one group by livelihood and one income third. Each of the eight groups has its own approval. A voter's support is the average of their two groups' approval, and the election adds up the fifteen combinations by their shares. Income-based levers (VAT, benefits, the minimum wage) then land on the thirds, and the others on livelihoods. The fifth livelihood group becomes "out of work", because low pay is now the bottom third. The price: eight approval variables to write rows for, and a table of fifteen shares that statistics may give only roughly.
- **b. Seven separate blocs.** Pensioners, public-service employees, business owners and the self-employed, people out of work, and private employees split into low, middle and high pay. Each voter is in one bloc only, as stage 0 decided.
- **c. The five blocs of option a as they were;** income thirds are used only to define the line between low pay and the rest.

Default: **a**, as the closest reading of your words. Both a and b go past the "5 voter groups" of the scope line; I will change that line to match your answer. The shares are looked up once you have answered.

**89. Which three situations?**
[Decided: three situations in phase 1. Each switches on at one threshold and off at a lower one. The debt crisis is one of them. A driver may set one off.]

Candidates for the other two:

- **Doctor shortage:** on when doctors per 10,000 fall below a threshold. Ties the health lever to something the player can see break.
- **Export slump:** on when growth abroad falls below zero. The one situation the player cannot prevent, only prepare for; it happens on the downturn path.
- **Mass unemployment:** on when unemployment passes a threshold.
- **Crime wave:** on when registered crimes pass a threshold.
- **Tax flight:** on when a tax's collected share falls below a threshold. It would give the wide tax ranges of answer 75 a visible limit.

- **a. Debt crisis, doctor shortage, export slump.** One from the budget, one from a service, one from outside.
- **b. Debt crisis, tax flight, export slump.** Two guard the budget from both sides.
- **c. Your own pair** next to the debt crisis.

Default: **a**. What each situation does while it is on comes in the next round.


## Round 6: answers

Answered on 2026-12-23. The answer column is the designer's text, word for word.

| # | Answer | Outcome | ID |
|---|---|---|---|
| 80 | "Default" | Option a. Spending grows 1.5% a year on top of inflation, on every spending line except interest. The level the player sets is in 2025 terms, the cost carries the trend, and the effects read the level. A starting value for the balance runs. | D-076 |
| 81 | "Default" | Option a. Health 2,645–5,045, education 2,810–5,210, public order 984–1,884, family and social benefits 1,084–2,884. | D-077 |
| 82 | "Option a is the right direction, but you have to scale this by the amount of steps possible to be taken. In a later phase we'll also assign policy cost too (introducing or changing major policies should cost more)" | The price of a change rises the further the policy moves in one turn, and the distance is measured as a share of the policy's whole range, not as a count of steps. A policy with many small steps does not pay more than one with few large steps for the same share. The formula is proposed in question 87. Backlog: a separate cost for introducing or changing a major policy. | D-078 |
| 83 | "For now, go with c, but with a bit less punishment than double." | Option c for now: a policy's price follows the money it moves, and the unpopular direction (raising a tax, cutting spending) costs more than the popular one, by less than double. Claude's starting value: one and a half times; it is part of question 87. Four points arrive each turn, the cap is 12, and the game starts with 4, as starting values. | D-079 |
| 84 | "Let's go with option a groups and income terciles as a combination" | The five groups by livelihood are picked, together with three income thirds. How the two fit together can be read in more than one way, and it touches the five-bloc decision of stage 0, so it is asked as question 88. | open |
| 85 | "Default" | Option a. Each voter group's approval is an ordinary variable moved by ordinary effect rows; a row counts how far its source has moved since the start of the term. Voters who get used to an improvement go to the backlog. | D-080 |
| 86 | "For now, option a, with this being in the backlog" | Option a. Turnout is not modelled; a group's weight is its share of the votes cast. Modelled turnout goes to the backlog. | D-081 |

Asked with the answers: **"How many more rounds of questions before you start building?"** Claude's answer, 2026-12-23:

- **None are needed for the engine.** Stage 2 runs on two tracks (D-033): the engine is built and tested against a tiny made-up dataset, and the real data is added as each content round closes. The build plan is written when the designer says so; it carries two small questions of its own and needs approval.
- **About five more rounds for the content:** one to settle the capital formula and how the voter groups fit together (round 7); one for what each group cares about, its starting approval and the three situations; two or three for the effect rows, taken theme by theme, which is the largest part; and a last pass over the interest rule and the thresholds.
- **Claude's advice:** ask for the build plan after round 7. The two things round 7 settles, the capital formula and the voter structure, are the last open points that change engine code and not only data.

The four choices Claude listed for round 6 drew no objection and stand; they are kept in `questions.md` under "Choices Claude took in round 6".

## Round 6

Asked on 2026-12-23. Seven questions in two parts: four follow-ups to your round 5 answers, then the first part of the voter groups round, which only sets directions. Money is in billion forint a year; one percent of GDP is about 870.

### Part 1: follow-ups to round 5

**80. With inflation already inside constant prices, how does spending grow?**
[Your answer 72: "Spending growth should be linked to inflation, no?" My answer is in `answers.md`. In short: all money in the game is in 2025 prices, so a cost that rises exactly with inflation is flat. A trend is growth on top of inflation.]

- **a. 1.5% a year on top of inflation, on every spending line except interest.** The level the player sets is in 2025 terms, the cost carries the trend, and the effects read the level. This is option a of question 72.
- **b. The same, but each spending line says whether it follows the trend, and pensions do not.** The law raises pensions with prices only. One yes or no per line in the data. The steady path then improves the budget slightly, by about 90 a year.
- **c. No trend: spending is linked to inflation and nothing more.** That is "spending stays put", which you turned down in answer 66 because growth then repairs about half the deficit by itself.
- **d. Count everything in current prices,** so that spending, revenue, GDP and the debt all move with the inflation variable. This is the inflation mechanic in the backlog. It is outside the phase 1 scope line; I advise against it now.

Default: **a**.

**81. Are these wider ranges right for the four levers?**
[Your answer 76: "ranges for health, education, public order and benefits should be somewhat wider". The steps stay as they were.]

| Lever | Size | Step | First proposal | Proposed now | Steps each way |
|---|---|---|---|---|---|
| Health | 3,845 | 100 | 3,045–4,645 | 2,645–5,045 | 12 |
| Education | 4,010 | 100 | 3,210–4,810 | 2,810–5,210 | 12 |
| Public order | 1,434 | 50 | 1,134–1,734 | 984–1,884 | 9 |
| Family and social benefits | 1,984 | 100 | 1,384–2,584 | 1,084–2,884 | 9 |

That is half again as wide: about 30% either way for the first three and 45% for benefits.

- **a. These.**
- **b. Twice the first proposal:** health 2,245–5,445, education 2,410–5,610, public order 834–2,034, benefits 784–3,184.
- **c. Other ends** (name them).

Default: **a**.

**82. How does the cost of a change grow with its size?**
[Your answer 79: "small changes cheaper, large changes expensive, sometimes even prohibitively". Each policy has a base price in political capital; question 83 sets those.]

- **a. Each further step in the same turn costs one base price more than the last.** One step costs 1 base price, two steps 3, three steps 6, four steps 10, five steps 15. A slow change stays cheap: one step a turn for four turns costs 4 in all, against 10 in one go. With a cap on saved capital, a big jump in one turn is out of reach.
- **b. Each further step costs double the last:** 1, 3, 7, 15 for one to four steps. Harsher; three steps in a turn is already a major act.
- **c. In proportion:** two steps cost twice one step. Large changes are then expensive only because they are many steps.

Default: **a**. The count restarts every turn and runs separately for each policy.

**83. What is each policy's base price, and how much capital is there?**

- **a. The base price follows the money a step moves.** A point of VAT or of income tax moves over 300, so its base price is 3. A pension choice moves about 475, so its base price is 5. Every other step (a point of corporate tax, a spending step, a point of the minimum wage) has a base price of 1. Raising and lowering cost the same. Four points arrive each turn, the cap is 12, and the game starts with 4.
- **b. Every policy has a base price of 1,** pensions 3. Taxes are then the cheap tool: two points of VAT in a turn move 620 for 3 points of capital.
- **c. As a, and the unpopular direction costs double** (raising a tax, cutting spending). The voters already punish those moves, so this punishes them twice.

Default: **a**. What it means with question 82's option a: one point of VAT costs 3, two points in one turn cost 9, three cost 18 and cannot be done. Moving pensions by two choices at once costs 15 and cannot be done either. The cheapest way to repair the budget moves about 400 a turn. The data file holds a price for raising and a price for lowering each policy, so the two can be set apart later. All amounts are starting values for the balance runs.

### Part 2: the voter groups round, directions

Decided so far (stage 0): five separate blocs, each with a share of the voters and an approval level; social groups, not party bases; approval turns smoothly into votes; the player wins with more than half the vote.

**84. Which five blocs?**

- **a. By what the household lives on:**
  1. Pensioners.
  2. Employees of private firms.
  3. Public-service employees (teachers, nurses, doctors, police, officials).
  4. Business owners and the self-employed.
  5. Households on low pay or out of work (the minimum wage, public works, benefits).
  
  Each bloc has levers that are plainly its own: pensions; the income tax; the pay behind health, education and public order; the corporate tax and business support; benefits, public works and the minimum wage.
- **b. By age and income:** pensioners, young adults, and working-age people on low, middle and high incomes. Easier to count from statistics, but the levers map onto the blocs less sharply.
- **c. Your own five.**

Default: **a**. The share of each bloc is looked up from KSH once the list is picked. The line between bloc 2 and bloc 5 needs a definition (a pay level); I will propose one with the shares.

**85. What does a bloc's approval react to?**
[Research: voters weigh the recent past far more than the whole term. The reference game's developer names "voters judge levels rather than changes" as one reason its late game gets too easy.]

- **a. Approval is an ordinary variable for each bloc, moved by ordinary effect rows** from the variables and policies that bloc cares about. Like every effect in the game, a row counts how far its source has moved since the start of the term. Voters then judge what has changed since the player took office, with delays. No new mechanic; five more variables.
- **b. As a, and voters get used to things:** the lift from an improvement fades over a set time. Closer to the evidence and it matters in a game of several terms. A new mechanic.
- **c. Approval reacts only to the last year's changes.** Closest to the evidence on elections. The early turns then barely count, which undercuts a game about a four-year plan.

Default: **a**, with b in the backlog for when a game runs longer than one term.

**86. Is turnout modelled?**

- **a. No.** A bloc's weight is its share of the votes cast, one fixed number in the data. Pensioners then count for more than their head count, because more of them vote.
- **b. Yes:** each bloc's turnout moves with how strongly it feels, so an angry bloc counts for more. A new mechanic.

Default: **a**.


## Round 5: answers

Answered on 2026-12-23. The answer column is the designer's text, word for word.

| # | Answer | Outcome | ID |
|---|---|---|---|
| 71 | "I only meant that rule to guide you for those six variables, it wasn't a definitive rule, don't change these five variables (so option c)" | Option c. The middle third was a guide for the six edge variables of question 65, not a rule for every variable. The five ranges stay as they are: unemployment 1–13, police 240–440, registered crimes 900–6,400, housing costs 0–22, PISA 435–500. | D-062 amended |
| 72 | "Spending growth should be linked to inflation, no?" | A question back, not a decision. Claude's answer is below; the choice is asked again as question 80. | open |
| 73 | "Option a." | Each tax's collected share becomes a variable, moved by ordinary effect rows. Three more variables, 19 in all. | D-069 |
| 74 | "Let's start with what the evidence says, but the "more at higher rates" is something that should generally be applied" | Evasion starts at the strength the evidence gives. For every tax, each further point of the rate loses more than the one before: the rows from a rate to its collected share use a curve that steepens. The weights are written in the effects round. | D-070 |
| 75 | "Much wider range, 15-35% for VAT, 10-40% for personal income tax, 5-30% for corporate tax" | VAT 15–35%, personal income tax 10–40%, corporate tax 5–30%, in steps of one point. | D-071 |
| 76 | "Step size is okay, ranges for health, education, public order and benefits should be somewhat wider" | The make-up and the step sizes of the seven numeric spending levers stand as proposed. The lowest and highest levels of health, education, public order and benefits get wider; the numbers are put for confirmation as question 81. Housing support, business support and public works keep their proposed ranges. | D-072 |
| 77 | "Cost is 1/12 of all the yearly pension cost per extra month above the 12th" | Each month above the 12th costs one twelfth of the twelve-month pension cost. The game starts at "a 13th month". With the 2024 figure of 6,178 for thirteen months, twelve months cost about 5,703 and each extra month about 475 (Claude's arithmetic). | D-073 |
| 78 | "Share of average wage between 35-60%" | The minimum wage lever is a share of the average wage, from 35% to 60%. Taken from option b without objection: steps of one point. | D-074 |
| 79 | "This should be similar to how Democracy uses capital; small changes cheaper, large changes expensive, sometimes even prohibitively" | The cost of a change in political capital grows with its size, and a large change can cost more than the player can hold. Option a's flat prices are dropped. How the cost grows, and the amounts, are question 82. | D-075 |

How Claude read the answers:

- **71, the PISA range.** Option c as written said "except the PISA top". The designer's words are "don't change these five variables", so the PISA range stays 435–500. Its top still covers the highest average seen (495.7 in 2009).
- **76, what was not objected to:** business support as 770 by Claude's own sum, the public works figure on a cash basis, and unemployment benefits kept out of the benefits lever. They stand.
- **77, a check on the rule:** one twelfth of the twelve-month cost comes to about 475, and the budget's own accounts put the 13th month at 472 in 2024. The rule fits the real figure.
- **78, the starting level.** Eurostat gives 42.8% for 2025. The lever moves in whole points, so it starts at 43%. Other sources give 39% (OECD) and 41.2% (Claude's sum from KSH figures); the differences are in what counts as the average wage.
- **79, what the reference game does.** Seen in its data: each policy carries separate political-capital costs for raising and for lowering it. How the cost of one move depends on its size is in the program, not in the data; from memory it grows with the distance moved (unverified).
- **Three corrections to what Claude wrote in round 5,** found by the docs agent on 2026-12-23. The earlier PISA scores were read from the Hungarian Education Office's reports, not the OECD's. The corporate tax rate since 2005 reached 20% when the solidarity tax of 2006–2009 is counted, not 19%. Of the 368 of investment grants in business support, 135 sits under fuel and energy, so "outside fuel and energy" is true of the subsidies only. Also: that pensions rise with prices by law (in the inflation answer) is from memory and was not looked up.
- **The four choices Claude listed for round 5 drew no objection** and stand; they are kept in `questions.md` under "Choices Claude took in round 5".

**The designer's question: should spending growth be linked to inflation?** Claude's answer, 2026-12-23:

1. **In the game's units it already is.** All money is in constant 2025 prices (answer 35). A cost that rises exactly with inflation is flat in those units. So "linked to inflation" is the same as "spending stays put", which was option a of question 66.
2. **The trend is the growth on top of inflation.** Public pay follows pay elsewhere, and services cost more as the country gets richer. That is what the 1.5% in question 72 stands for.
3. **Pensions are the one clear case of pure inflation-linking.** Hungarian law raises pensions with prices, so a pension already granted is flat in constant prices. Total pension spending still tends to grow a little, because new pensioners retire on higher pensions than those who die.
4. **Linking spending to the inflation variable itself** would mean counting everything in current prices: revenue, GDP and the debt would have to grow with inflation too, and inflation would erode the debt. That is the inflation mechanic already in the backlog, and it is a large change.

## Round 5

Asked on 2026-12-23. Nine questions in two parts: four follow-ups to your round 4 answers, then the second part of the policies round, which gives each lever its levels and steps. The two look-ups behind it are under "Research for round 5" at the end of this file (sections J and K). Money is in billion forint a year; one percent of GDP is about 870.

What the look-ups settled, with no question needed:

- **Hungary's earlier PISA scores are now read from the OECD's reports.** The average of the three subjects was 492.3 in 2006, 495.7 in 2009, 486.3 in 2012, 474.7 in 2015, 479.3 in 2018, 477.3 in 2022 and 463.7 in 2025. The highest seen is therefore 495.7, not 492.3. The range follows in question 71.
- **The pension facts.** The 13th month pension was abolished in 2009, came back in steps from 2021 and has been paid in full since 2022. It cost 501.5 in 2025. A 14th month is in law only as a quarter of a month for 2026; a quarter for 2027 is in a bill. A full 14th month has no published cost.
- **The totals we hold are confirmed:** social protection 9,987, economic affairs 6,274, housing and community 782 (Eurostat, 2024).
- **The public works wage is half the minimum wage by law.** So in reality the minimum wage is not quite free for the budget. The game leaves that link out in phase 1.

### Part 1: follow-ups to round 4

**71. Which ends do the ranges get that miss the middle third?**
[Your answer 65: "the current value has to be in the middle third of the range". The position below is how far along its range a variable starts: 0 is the low end, 1 the high end, and the middle third is 0.33 to 0.67.]

| Variable | Start | Seen since 2005 | Range now | Position | Proposed | Position |
|---|---|---|---|---|---|---|
| Unemployment rate, % | 4.4 | 3.3–10.8 | 1–13 | 0.28 | 0–13 | 0.34 |
| Police officers per 100,000 | 378 | 275–407 | 240–440 | 0.69 | 240–450 | 0.66 |
| Registered crimes per 100,000 aged 14+ | 2,267 | 1,834–5,501 | 900–6,400 | 0.25 | 0–6,400 | 0.35 |
| Housing costs too high, % | 5.3 | 2.7–18.1 | 0–22 | 0.24 | 0–22, the one exception | 0.24 |
| Average PISA score | 463.7 | 463.7–495.7 | 435–500 | 0.44 | 430–505 | 0.45 |

Housing costs cannot pass without cutting the top below what has been seen: from 0, the top could be at most 15.9. The PISA row is here only because the seen top changed; it passes either way.

- **a. These five.** The low end drops where that is possible; housing costs stay as the one exception to the rule.
- **b. Cut the top instead for the two that sit low:** registered crimes 900–4,900 and housing costs 0–15. Both then pass, and both cut off the highest values seen since 2005 (5,501 and 18.1). One term cannot reach those values anyway.
- **c. The rule holds only for the six variables of question 65.** These five stay as they are, except the PISA top.

Default: **a**. No weight exists yet, so the choice costs nothing now.

**72. How fast does spending grow by itself, and which spending?**
[Your answer 66: spending keeps pace with a set trend, one number in the scenario data.]

On the steady path the economy grows 1.4% to 1.5% a year, and revenue with it. A trend of the same size keeps the deficit about level as a share of GDP when the player does nothing. At 1.5% it adds about 620 to spending each year.

- **a. 1.5% a year, on every spending line:** each lever's cost and "other spending", but not interest. The level the player sets is in 2025 terms. The cost charged is that level with the trend added, and the effects read the level. So a lever left alone keeps its services where they are and costs a little more each year.
- **b. The same, with the figure following the steady path year by year** (1.4, 1.4, 1.5, 1.5). Exactly neutral on the steady path, at the price of four numbers.
- **c. Only "other spending" grows.** A lever costs what the player set. Simpler to read on screen, but close to half of spending then stands still while revenue grows, so the trend would have to be higher to hold the balance.

Default: **a**. The figure is tuned with the balance runs like every other strength.

**73. How is "higher tax, more evasion" written in the data?**
[Your answer 67: "an underlying scale that the higher the taxes, the more people will evade it; later it will also be tied to currently non-existing variables".]

- **a. Each tax's collected share becomes a variable, and ordinary effect rows move it.** A row from the VAT rate to VAT's collected share has a weight, a curve, a lag and a phase-in like any other row. No new mechanic in the engine. The variables you have in mind for later (enforcement, the hidden economy) only add rows. The price: three more variables, 19 in all, each with a range. They show on the tax's own page, not among the key figures.
- **b. One number per tax in the policy file:** how much collected share is lost per point of the rate above today's, and gained below it. Straight line, at once. The least work now; tying it to other variables later means rebuilding it as option a.

Default: **a**.

**74. How strong is evasion?**

What the look-up found, with my arithmetic on top (own, not checked by anyone):

| Tax | Evidence | What a one-point rise loses of its expected gain |
|---|---|---|
| VAT | Across the EU in 2000–2011, each point of the standard rate went with 0.7 points less compliance, and only in countries with weak institutions | about a fifth |
| Corporate tax | Each point of the rate goes with 0.8% to 1.5% less reported profit; measured on multinationals | about a tenth at today's 9%, more at higher rates |
| Personal income tax | In Hungary, reported income barely reacts for most filers and reacts modestly for the top fifth | a few percent |

Of the 29% of VAT that is not collected today, most is reduced rates and exemptions. Evasion itself was about 7% in 2023, down from over 20% before online cash registers and real-time invoices. So enforcement has moved this share far more than the rate has.

- **a. As the evidence says.** A rise always brings in more money, only less than the rate alone suggests. The exact weights are written in the effects round.
- **b. Stronger than the evidence,** about double, so the player notices it for every tax. The income tax effect in option a is too small to see.
- **c. Strong enough that the top of a range loses money,** so each tax has a best rate inside its range. Evidence does not support this for these rates.

Default: **a**, with the collected share shown on the tax's page so that the loss is visible even where it is small.

### Part 2: the policies round, levels and steps

**75. Which rates can the three taxes take?**
[Decided in round 3: every policy moves in fixed steps between a lowest and a highest level.]

| Tax | Today | Lowest | Highest | Step | Seen since 2005 |
|---|---|---|---|---|---|
| VAT | 27% | 20% | 30% | 1 point | 20%–27%; 27% is the highest in the EU, and EU law sets a floor of 15% |
| Personal income tax | 15% | 10% | 20% | 1 point | flat 16%, then 15% since 2016; before 2011 two bands with a top rate near 40% |
| Corporate tax | 9% | 5% | 19% | 1 point | 9%–19%; 9% is the lowest in the EU |

One point of VAT is worth about 310, of income tax about 325, of corporate tax about 125, before evasion.

- **a. These.**
- **b. The same ends in half-point steps.** Finer control and twice as many moves for the balance runs to search.
- **c. Other ends** (name them).

Default: **a**.

**76. What is each spending lever made of, and how far can it move?**
[Your answer 68 picked the eight levers. Sizes are Eurostat's 2024 split by function unless marked; the data file scales them to the 2025 total.]

| Lever | Made of | Size | Step | Lowest | Highest |
|---|---|---|---|---|---|
| Health | the whole function | 3,845 | 100 | 3,045 | 4,645 |
| Education | the whole function | 4,010 | 100 | 3,210 | 4,810 |
| Public order | the whole function | 1,434 | 50 | 1,134 | 1,734 |
| Family and social benefits | family and children (1,334) and help against social exclusion (650) | 1,984 | 100 | 1,384 | 2,584 |
| Housing support | housing development (116) and housing benefits (80) | 196 | 25 | 96 | 496 |
| Business support | subsidies outside fuel and energy (402) and investment grants (368), both inside economic affairs | 770 | 50 | 370 | 1,170 |
| Public works scheme | the budget's own line, 2025, about 65,000 people | 134 | 25 | 34 | 334 |

Pensions are question 77. Things to know before you answer:

- **Business support is my own sum** and the roughest figure here. Eurostat does not say who receives a subsidy. I left out the subsidies under fuel and energy (1,040), because most of that is very likely the household energy price support.
- **Housing support is small.** The household energy price support cost about 980 in 2024, five times the housing lever, and it is the thing that really holds Hungarian housing costs down. You benched it in round 4. A lever of 96 to 496 may not move "housing costs too high" much; the effects round will show.
- **Public works peaked in 2016** at about 340 budgeted and over 200,000 people. Its figure is from the budget's final accounts, which are on a cash basis. That is an exception to our rule against cash-basis figures, because no other figure exists.
- **Left in "other spending":** sickness and disability benefits (1,439), unemployment benefits (219) and the energy price support. I kept unemployment benefits out of the benefits lever because I could not confirm whether the public works money is counted inside that group.

- **a. This table.**
- **b. This table with changes** (name the rows).
- **c. Steps as a share of each lever** (2.5% of its size) in place of round amounts.

Default: **a**.

**77. What do the three pension choices cost, and where does the game start?**
[Your answer 69: pensions has the named choices "twelve months", "a 13th month", "a 13th and a 14th month".]

Pensions as a lever are old-age pensions (5,608) and survivors' pensions (571): 6,178 in 2024, the largest lever by far.

- **a. The game starts at "a 13th month", and each choice is about 500 apart.** "Twelve months" saves about 500 and "a 13th and a 14th month" costs about 500 more. The price of the 14th is my assumption that it costs what the 13th does. The quarter of a 14th month that the law gives for 2026 is left out: the game is a "what if" from the 2025 figures.
- **b. Five choices,** with the 14th month in quarters, as the real plan phases it in. The start is still "a 13th month".
- **c. As a, and the legislated quarter arrives by itself in 2026** as a change from before the game. The player then inherits a cost rise of about 125 they did not choose.

Default: **a**.

**78. Which levels can the minimum wage take?**
[Your answer 70: the minimum wage is a lever with no cost and no revenue.]

The minimum wage was 290,800 forint a month before tax in 2025, about 43% of the average wage. Since 2005 that share has run from 38.5% to 45.9%.

- **a. A forint amount in 2025 prices: from 250,800 to 370,800 in steps of 10,000.** That is 37% to 55% of today's average wage: four steps down and eight up.
- **b. A share of the average wage, from 37% to 55% in steps of one point.** The minimum wage then follows earnings by itself, and the lever means "how high against other pay".
- **c. Other ends or steps** (name them).

Default: **a**. Two things to know: the real 2026 figure is 322,800, already three steps up; and the wide upper end is there because a rise is the move players will want to try.

**79. What does a change cost in political capital, and how much capital is there?**
[Turn spec: a fixed amount of capital arrives each turn, it can be saved up to a cap, and each change costs capital by its size.]

- **a. Capital follows the money: one point per step, where a step moves about 100 or less.** A point of corporate tax costs 1. A point of VAT or of income tax costs 3, because it moves over 300. A pension choice costs 5. Every spending step and every minimum wage step costs 1. Four points arrive each turn, the cap is 12, and the game starts with 4. The player can then move about 400 a turn, which is about 1.8% of GDP a year. Closing the whole starting deficit would take every point for ten turns.
- **b. Every step costs 1,** and a pension choice costs 3. Taxes become the fast tool: four points of VAT in one turn move 1,240. Capital then limits the number of moves, and only the voters limit their size.
- **c. Other amounts** (name them).

Default: **a**. All of these are starting values for the balance runs. Small levers pay more per forint under a: a public works step moves 25 and still costs a point.


## Round 4: answers

Answered on 2026-12-23. The answer column is the designer's text, word for word.

| # | Answer | Outcome | ID |
|---|---|---|---|
| 65 | "Option c, make them a bit wider; the current value has to be in the middle third of the range" | Option c: the six variables that start at an edge get the whole seen width as their margin on that side. New ends: poverty 8–31, doctors 29–58, good health 52–75, life expectancy 71.5–81.5, teachers' pay 54–99, PISA 435–500. A new rule on top: a variable's starting value sits in the middle third of its range. The six now pass it. Four other variables do not (unemployment, housing costs, registered crimes, police); their ends are question 71. | D-060 amended, D-062 |
| 66 | "For now b, later to tie spendings to other variables (like pension to share of pensioners etc)" | Option b: spending keeps pace with a set yearly trend, one number in the scenario data. Its value and what it applies to are question 72. Tying each spending line to a variable of its own (pensions to the share of pensioners) goes to the backlog. | D-063 |
| 67 | "Option b, but already put in an underlying scale that the higher the taxes, the more people will evade it; later it will also be tied to currently non-existing variables, but for now that's a start" | Option b: three taxes the player sets, VAT, personal income tax and corporate tax. The employers' payroll tax stays in "other revenue". New: a tax's collected share is no longer fixed; it falls as the rate rises. How that is written in the data is question 73. Later variables (not in phase 1) may move the collected share too. | D-064, D-065, D-054 amended |
| 68 | "Option a. plus business support and public works scheme" | Eight spending levers: health, education, public order, pensions, family and social benefits, housing support, business support, a public works scheme. | D-066 |
| 69 | "Option a." | Pensions is the one policy with named choices: "twelve months", "a 13th month", "a 13th and a 14th month". The other policies are numeric. | D-067 |
| 70 | "Option c." | A policy may have no cost and no revenue. The minimum wage is added as a lever of that kind. | D-068 |

How Claude read the answers together:

- **The list is twelve policies, not ten:** three taxes, eight spending levers and the minimum wage. Option c of question 70 said "an eleventh lever", written when the default list was ten; answers 67 and 68 changed the count. The scope line in `CLAUDE.md` said "about 10" and now says 12. Each lever needs about four or more effect rows, so the effects round grows to fifty or more rows to write and balance. Said to the designer in chat on 2026-12-23.
- **The middle-third rule is read as a rule for every variable,** not only the six. Checked against the ranges table: the money variables, inflation and the Gini index pass. Unemployment (4.4 in 1–13), housing costs (5.3 in 0–22), registered crimes (2,267 in 900–6,400) and police (378 in 240–440) do not. Housing costs cannot meet the rule without cutting the top end below values seen since 2005 (from 0 the top could be at most 15.9, and 18.1 has been seen). Registered crimes can meet it only with a low end near zero (about 200 or less while the top stays at 6,400). So the numbers are asked (question 71). Claude's first note here, and its chat message of 2026-12-23, wrongly said crimes could not meet it at all; the docs agent caught it.
- **The four choices Claude listed for round 4 drew no objection** and stand; they are kept in `questions.md` under "Choices Claude took in round 4".

## Round 4

Asked on 2026-12-20. Six questions in two parts: two follow-ups to your answer 64, then the first part of the policies round, which only picks the levers. Each lever's lowest and highest level, step size and political-capital cost come in the next round, once the list is fixed.

### Part 1: follow-ups to round 3

**65. Are these wider ends right for the six variables that start at an edge?**
[Your answer 64: "for the variables which are at the edges of historical values, make the range a bit more open on the side that current values are at."]

The rule I used: a variable that starts within a tenth of the seen width from one end gets half of the seen width as its margin on that side, where the first table gave a quarter. Six variables qualify. Unemployment, registered crimes and housing costs start near their low end but outside that tenth, and their ranges already reach close to zero, so they stay as they were.

| Variable | Start | Seen | Range in question 64 | Proposed now |
|---|---|---|---|---|
| Poverty or social exclusion rate, % | 18.3 | 18.3–28.6 | 15–31 | 13–31 |
| Working doctors per 10,000 people | 44.4 | 32.1–45.2 | 29–49 | 29–52 |
| Share in good health, % | 64.4 | 55.2–65.2 | 52–68 | 52–70 |
| Life expectancy, years | 77.1 | 72.8–77.1 | 71.5–78.5 | 71.5–79.5 |
| Teachers' relative pay, % | 78.8 | 58.8–78.8 | 54–84 | 54–89 |
| Average PISA score | 463.7 | 463.7–492.3 (earlier rounds unconfirmed) | 455–500 | 450–500 |

- **a. Accept these six.**
- **b. Accept with changes** (name the rows).
- **c. Wider still:** the same margin as the whole seen width on that side.

Default: **a**. No weight exists yet, so changing a range costs nothing now. Once the effects are written, a changed range means re-checking every row that leaves that variable.

**66. Does spending follow the economy, or stay put while revenue grows?**
[Budget spec: every policy has a cost per year at constant prices; tax revenue is the rate times the collected share times a tax base that grows with the economy.]

As the model stands, growth raises revenue and leaves spending where it was. The steady path would then repair about half of the starting deficit by the fourth year with no decision from the player (the sums are in `answers.md`, under your GDP question). In reality most of that is spent again: public pay follows other pay, and services cost more as the country gets richer.

- **a. Spending stays put.** A cost changes only when the player changes a policy. Nothing new in the engine. Growth is a windfall and a downturn is a loss of about the same size, so the paths of growth abroad move the budget strongly. The risk: on the steady path, doing nothing is a fair budget strategy.
- **b. Spending keeps pace with a set trend.** One number in the scenario data: how fast spending grows each year when nothing is changed, for example the steady path's 1.4%. The steady path is then neutral, the upswing is a windfall and the slowdown and downturn hurt. One small new rule.
- **c. Each spending line may follow a variable,** the way a tax follows its base: public pay follows average earnings, the lumped "other spending" follows GDP. The most realistic and the most content work. Lines that follow GDP shrink in a downturn, which softens the shock the downturn path is there to deliver.

Default: **a** for the engine, and the balance runs show whether doing nothing wins on the steady path. If it does, **b** is the fix and costs one number. Pick **b** now if you already want the steady path to be neutral.

### Part 2: the policies round, which levers

Phase 1 has about ten policies (the scope line). I propose four taxes and six spending levers. Every figure is in billion forint a year; one percent of GDP is about 870. The tax figures are 2025, from KSH. The spending figures are the 2024 split by function, from Eurostat, the latest there is (D-055: the split of spending by function comes from Eurostat).

**67. Which taxes can the player set?**
[Budget spec: the player sets the headline rate; revenue is the rate times a fixed collected share times the tax base.]

| Tax | Rate today | Brought in, 2025 | Its base | One point of the rate is worth | Collected share |
|---|---|---|---|---|---|
| VAT | 27% | 8,329 | Household consumption | about 310 | 0.71 |
| Personal income tax | 15% | 4,882 | The wage bill | about 325 | 0.92 |
| Employers' payroll tax (the social contribution tax) | 13% | 3,580 | The wage bill | about 275 | 0.78 |
| Corporate tax | 9% | 1,139 | Company profits | about 125 | 0.76 |

The last two columns are my arithmetic from the figures in research section E: revenue divided by the rate, and revenue divided by the rate times the base. Left in the lumped "other revenue": employees' own contributions (5,398), excise duties (1,672), the special sector taxes on banks, retail and energy (about 1,600, my own sum of nine items) and the local business tax (1,411).

- **a. These four.** Each of the three tax bases gets a lever, and the wage bill gets two that pull differently: income tax falls on take-home pay, payroll tax on the cost of hiring.
- **b. Three, without the payroll tax.** One lever per base, and a free slot for another spending lever.
- **c. Five: the four plus the special sector taxes as one lever.** Very Hungarian, and it gives a tax that falls on company profits without touching the corporate rate. One more lever to balance.

Default: **a**.

**68. Which spending levers does the player have?**
[Variables round: doctors, teachers' relative pay and police officers are capacity variables, moved by spending and moving the outcomes in turn.]

| Lever | Size, 2024 | % of GDP | What it moves first |
|---|---|---|---|
| Health | 3,845 | 4.7 | Doctors, then good health and life expectancy |
| Education | 4,010 | 4.9 | Teachers' relative pay, then the PISA score |
| Public order | 1,434 | 1.8 | Police officers, then registered crimes |
| Pensions | part of social protection (9,987 in all, 12.3%) | | Poverty, consumption |
| Family and social benefits | part of social protection | | Poverty, inequality, consumption |
| Housing support | part of housing (782 in all, 1.0%) | | Housing costs too high |

The first three are whole spending functions. The sizes of the last three are narrower lines that I have not looked up yet; a look-up reads them once the list is picked.

On the bench, each a real line in Hungary's budget:

- **Business support** (inside economic affairs, 6,274 in all): pushes GDP, company profits and jobs.
- **A public works scheme:** lowers unemployment and poverty directly, at a low wage.
- **A cap on household energy prices:** lowers housing costs for everyone, costs a lot, and helps the well-off as much as the poor.
- **Defence** (1,618): moves none of the 16 variables, so it would be money with no effect in this version.

- **a. The six in the table.** With the four taxes that makes ten.
- **b. Swap one for a bench lever** (name both).
- **c. One social protection lever** in place of pensions and benefits, and business support in the freed slot.

Default: **a**. One weakness to know: with these six, only taxes act directly on unemployment and company profits. Business support would fix that, at the price of one of the six.

**69. Which policies have named choices?**
[Your message with the round 2 answers: for social and political policies "the choices have to 'mean' something".]

A named choice is a step with a meaning of its own, where a numeric lever just has more or less money. My one candidate among the ten is pensions: "twelve months", "a 13th month", "a 13th and a 14th month". Each is a real position in Hungarian politics and each has a clear price. (From memory, not yet checked: the 13th month was restored in steps by 2024, and a 14th was being phased in from 2026.)

- **a. Pensions only.** The other nine are numeric: a rate for a tax, a yearly amount for spending.
- **b. None in phase 1.** Pensions become an amount like the rest.
- **c. More** (name the policies and, if you have them, the choices).

Default: **a**.

**70. May a policy have no cost and no revenue?**
[Budget spec: "Every policy has a cost or a revenue."]

The classic case is a minimum wage: it lifts pay at the bottom and lowers poverty, risks jobs and profits, and costs the budget nothing directly.

- **a. No. All ten levers are money.** Every decision stays a budget decision, which is the point of the first version. The minimum wage goes to the backlog.
- **b. Yes, the minimum wage replaces one of the ten** (name which).
- **c. Yes, as an eleventh lever.**

Default: **a**.

## Round 3: answers

Answered on 2026-12-20. The answer column is the designer's text, word for word.

| # | Answer | Outcome | ID |
|---|---|---|---|
| 60 | "Default" | Option a. Every policy is set in fixed steps. A numeric policy gives its lowest level, highest level and step size in the data; a policy with named choices lists them in order. Named choices with no order go to the backlog. This closes OD-02. | D-056 |
| 61 | "Option b)" | The effects file gets a new column, `instant_share`: the share of the effect, from 0 to 1, that arrives in the turn the source moves. The rest follows `lag` and `phase_in`. An empty cell means 0. The columns are now `source, target, weight, curve, lag, phase_in, instant_share, notes`. | D-057 |
| 62 | "Default" | Option a. Four paths of growth abroad, in % a year for 2026–2029: steady 1.4, 1.4, 1.5, 1.5; upswing 1.4, 2.2, 2.8, 2.4; slowdown 1.4, 0.4, 0.0, 1.2; downturn 1.4, −2.5, 1.5, 2.0. | D-058 |
| 63 | "What I meant is that the player will not know in the first year what cycle choice has been made in the game, but that scenarios follow more realistic economic cycles, so the player could have an idea about what next year(s) could be. In effect, go with option a) for now" | Option a for now: each path has a chance in the data (steady 40%, slowdown 25%, upswing 20%, downturn 15%). What "semi-randomly" meant: the first year is the same on every path, so the player cannot tell which was drawn; each path is shaped like a real cycle, so the growth figure and its change let the player guess the coming years. | D-059 |
| 64 | "I'm mostly okay with this table as a starting point to get things going, but will definitely want changes in later phases. Even now, for the variables which are at the edges of historical values, make the range a bit more open on the side that current values are at. One question here: How will GDP growth square up with the earnings and other fiscal numbers being in a static range?" | The table is accepted as the phase 1 starting point and will be revisited in later phases. Six variables start within a tenth of the seen width from one end; their margin on that side becomes half the seen width, not a quarter. The new ends are put for confirmation as question 65. The question is answered below and leads to question 66. | D-060 |

Said with the answers:

- **"The first insight on ranges is important, save it."** The insight: a weight is how far the target moves when the source crosses its whole range, so widening a variable's range weakens every effect that leaves it, even though no weight changed. Saved as a caution in `docs/design/effects.md` → Units and ranges.
- **"Also, going forward, I want new questions on the top of the questions markdown and settled questions below, or even better, a separate answers markdown"** Done as the separate file: this one. `questions.md` holds only open questions, newest on top. The rule is in `CLAUDE.md` → Consulting the designer, and in the decision log as D-061.

**The designer's question: how does GDP growth square with earnings and the fiscal numbers sitting in a static range?** Claude's answer, 2026-12-20:

1. **A range is room to move, not a fixed value.** The money variables run from 70% to 150% of their 2025 figure. On the steady path GDP grows about 6% over the whole term, and even the upswing stays under 10%, so one term uses a small part of the room. The range only becomes a problem in a game of several terms, where levels would drift to the upper end. That needs ranges that are re-based; it goes to the backlog.
2. **Nothing grows by itself.** GDP is a level that moves only when something pushes it: growth abroad and the policies. Earnings, the wage bill, consumption and company profits follow GDP only through effect rows from GDP to each of them. Those rows are written in the effects round.
3. **The ranges make "grows in step with GDP" easy to write.** Every money variable has the same proportional range. A straight-line row whose weight equals the target's whole range therefore moves the target one percent for every percent of GDP. A smaller weight means the variable lags behind GDP.
4. **Tax revenue follows through the tax bases.** Revenue is the rate times the collected share times the base, and the bases are the wage bill, consumption, profits and GDP. When they grow, revenue grows.
5. **Spending does not follow, and that is the open point.** Costs are yearly amounts at constant prices. If revenue grows with the economy and spending stays put, growth is a windfall: about 0.4% of GDP for every point of growth. On the steady path that is about 2.4% of GDP by the fourth year, roughly half of the starting deficit, before the interest on the new debt. Doing nothing would then repair half the budget. In the downturn year the same link costs about 940 billion forint. Both figures assume that Hungary's GDP moves one-for-one with growth abroad and that all revenue moves with GDP; the effects round sets the real strengths. Whether spending should follow the economy is question 66.
6. **One limit to know about.** Average earnings, the wage bill and unemployment are three separate variables tied by effect rows, not by arithmetic. Nothing forces the wage bill to equal earnings times the number of people in work, so they can drift a little apart. That is acceptable in phase 1 and is checked in the balance runs.

## Round 3

Asked on 2026-12-19. Five questions: two confirmations from your last message, the paths of growth abroad, and the ranges. The fact check behind it is copied under "Research for round 3" in `questions.md`.

What the fact check settled, with no question needed:

- **The PISA average passes both checks for 2025.** Hungary scored 480 in science, 452 in reading and 459 in maths, an average of 463.7 (OECD average 468.7), read from the OECD's own report. The OECD's terms allow reuse, including commercial, under CC BY 4.0 with the citation "OECD (year), title, address". Both were read through archived copies, because the OECD's site refuses automated readers. Still missing from a primary source: Hungary's scores before 2025. Until they are read, the range in question 64 rests on figures seen only in search results.
- **Police officers per 100,000 people is confirmed at KSH:** 378 in 2025, between 275 and 407 since 2000. The jump in 2008 is the border guard joining the police.
- **Eurostat's terms are confirmed from its own page:** commercial reuse is allowed if the source is acknowledged.
- **Housing costs stay a Eurostat figure** (5.3% in 2025); no KSH table was found. The series is jumpy: 2.7%, 8.1%, 7.3%, 9.0%, 5.3% over the last five years.
- **The EU forecast is confirmed from the Commission's document:** 1.4%, 1.4%, 1.5% for 2026–2028.

How to answer: a number and a letter is enough ("60 a"). A skipped question takes its default.

**60. Is policy intensity set in fixed steps for every policy? (OD-02)**
[Your message: named choices "definitely have to be fixed steps"; you asked whether numeric ones should be steps too. My recommendation in chat: yes.]

- **a. Fixed steps for every policy.** A numeric policy gives its lowest level, highest level and step size in the data. A policy with named choices lists them in order, from less to more. One mechanism in the engine, whole-number political-capital costs, a finite set of moves for the balance runs, and buttons that work on a phone. A fine step size gives slider-like control with no code change.
- **b. Steps for named choices, a slider for numeric ones.** Two mechanisms; capital costs in fractions; the balance runs have to cut the slider into steps anyway.

Default: **a**. Named choices with no order, each with its own effects, go to the backlog.

**61. May part of an effect arrive at once, written as two rows?**
[Your question: "can cliff also be used for X% of the effect to be available instantly?" The "cliff" is the `lag` column.]

- **a. Two rows for the same source and target:** one with part of the weight and no lag or phase-in, one with the rest and the delay. No change to the format. The checker accepts two rows for one pair and warns only when two rows are identical.
- **b. A new column, `instant_share`,** holding the share that arrives at once. One row instead of two, but a seventh column that is empty in most rows.

Default: **a**.

**62. Which paths of growth abroad are in the data?**
[D-047: a few paths, one drawn when a game starts; the player is not told which.]

These numbers are designed, apart from the first path, so they are yours to set. My proposal is modelled on what EU growth has actually done since 2005. All paths share the first year, so the player cannot tell them apart at the start and learns during the second year which world they are in.

| Path | 2026 | 2027 | 2028 | 2029 | Modelled on |
|---|---|---|---|---|---|
| Steady | 1.4 | 1.4 | 1.5 | 1.5 | The Commission's forecast; 2029 repeats 2028 |
| Upswing | 1.4 | 2.2 | 2.8 | 2.4 | 2014–2017: 1.6, 2.4, 2.0, 2.9 |
| Slowdown | 1.4 | 0.4 | 0.0 | 1.2 | 2011–2014: 1.9, −0.8, 0.0, 1.6 |
| Downturn | 1.4 | −2.5 | 1.5 | 2.0 | A recession year about half as deep as 2009 (−4.3) or 2020 (−5.5), then a recovery |

For scale: one point of EU growth has gone with about one point of Hungarian growth, and one percent of GDP is about 870 billion forint.

- **a. These four.**
- **b. Three: steady, upswing, slowdown.** No recession year in a first version.
- **c. Your own set or numbers.**

Default: **a**. The downturn is the path that tests whether the budget rules hold under stress.

**63. What did "semi-randomly" mean: do the paths have different chances?**
[Your answer 45: "drawn semi-randomly".]

- **a. Yes, each path has a chance given in the data.** Proposed: steady 40%, slowdown 25%, upswing 20%, downturn 15%.
- **b. Equal chances.**
- **c. Something else,** for example a path that can change course during the term. That would be a new mechanic.

Default: **a**, with the proposed chances. They are data, so the balance runs can test others.

**64. Are these ranges right?**
[D-034: each variable has a lowest and a highest value. The value is cut off at those ends, and a weight is the push when the source crosses its whole range.]

The rule I used: take the lowest and highest value seen since 2005 (or since the series began), widen by a quarter of that width on each side, stay within what is logically possible, and round. Money variables have no such history in constant prices, so they run from 70% to 150% of the 2025 figure. Starting figures are the published 2025 values.

| Variable | Start | Seen | Proposed range |
|---|---|---|---|
| Unemployment rate, % | 4.4 | 3.3–10.8 | 1–13 |
| Average net earnings, forint a month | 486,801 | | 340,000–730,000 |
| The wage bill, billion forint | 35,419 | | 24,800–53,100 |
| Household consumption, billion forint | 43,511 | | 30,500–65,300 |
| Inflation, % | 4.4 | −0.2–17.6 | −5–22 |
| Poverty or social exclusion rate, % | 18.3 | 18.3–28.6 | 15–31 |
| Income inequality, Gini index | 29.4 | 24.1–33.3 | 22–36 |
| Housing costs too high, % | 5.3 | 2.7–18.1 | 0–22 |
| Working doctors per 10,000 people | 44.4 | 32.1–45.2 | 29–49 |
| Share in good health, % | 64.4 | 55.2–65.2 | 52–68 |
| Life expectancy, years | 77.1 | 72.8–77.1 | 71.5–78.5 |
| Teachers' relative pay, % | 78.8 | 58.8–78.8 | 54–84 |
| Average PISA score | 463.7 | 463.7–492.3 (earlier rounds unconfirmed) | 455–500 |
| Registered crimes per 100,000 aged 14+ | 2,267 | 1,834–5,501 | 900–6,400 |
| Police officers per 100,000 people | 378 | 275–407 | 240–440 |
| Company profits, billion forint | 16,654 | | 11,700–25,000 |
| GDP, billion forint | 87,308 | | 61,100–131,000 |

- **a. Accept the table.**
- **b. Accept it with changes** (name the rows).
- **c. Use a different rule** (say which).

Default: **a**.

Two things to look at before you accept:

- **Several figures start at or near the best value ever seen:** poverty or exclusion, life expectancy, teachers' relative pay, doctors, the share in good health. The rule leaves the player little room to improve them and a lot of room to lose ground. The PISA average is the opposite: it starts at its lowest. If you want more headroom on the good side for any of them, name them.
- **The rule gives two odd ends:** inflation down to −5% and housing costs down to 0%. They do no harm, but say so if you want them tightened by hand.

## Round 2: answers

Answered on 2026-12-19. The answer column is the designer's text, word for word.

| # | Answer | Outcome | ID |
|---|---|---|---|
| 44 | "Default" | Option a. The outside driver is the EU's growth, shown in the game as "growth abroad". History from Eurostat, the standard path for 2026–2028 from the European Commission's forecast, 2029 repeats 2028 as our stated assumption. | D-046 |
| 45 | "This is one where there should be a few available scenarios from which one gets drawn semi-randomly (current growth and yearly changes indicate trend)" | None of the three options. The data holds a few paths of growth abroad, and one is drawn by the seeded generator when a game starts. The player is not told which one; the current growth figure and its change from year to year show the trend. This is the one random draw in phase 1, and it amends D-036. How many paths, their shapes, their chances and what the player is shown are asked in round 3. | D-047 |
| 46 | "Default" | Option a. The driver is stored as an index level with 2025 = 100, built from the growth path, and an ordinary effect links it to GDP. The screen shows the yearly growth rate. Backlog: "growth effects". | D-048 |
| 47 | "What I meant is that we start with statistical figures and a "starting point" of current policies, but the two is not necessarily fully in sync with each other. In practice, we can go with your default for now" | Option a for now. A policy may carry its earlier level and the date it changed; its effects keep arriving in the first turns. That is how the data says "figures and policies are not in sync": the figures have not caught up with a policy yet. Backlog: "changes already in law". | D-049 |
| 48 | "Default" | Option a. Each effect counts how far its source has moved since the start, after delays. Every starting figure is exactly the real statistic. | D-050 |
| 49 | "Default" | Option a. No events as a separate mechanic in phase 1. A driver may set off a situation; which situations exist is decided in the situations round. | D-051 |
| 50 | "I'm okay with this list, but just one question, will Situations be in Phase 1?" | Option a: the nine interaction types of question 50 each appear at least once. Answer to the question: yes. The scope line has three situations in phase 1, and one is already decided, the debt crisis (budget spec). | D-052 |
| 51 | "Default" | Unemployment rate, average net earnings, the wage bill. | D-053 |
| 52 | "Default" | Household consumption, and inflation as an indicator that does not change the value of money. | D-053 |
| 53 | "Option b)" | Poverty or social exclusion rate, income inequality (Gini index), and housing costs too high for the household. | D-053 |
| 54 | "Default, but this is one area (health) where eventually (so for now backlog) I want a underlying slower-moving "systemic rating" that gets influenced by how much we are spending on infrastructure and influences the "more visible" variables" | Working doctors per 10,000 people and the share rating their health good or very good. Backlog: a slow "systemic rating" under health, fed by infrastructure spending and pushing the visible variables. | D-053 |
| 55 | "Teacher's relative pay and "PISA scores average". Same extra comment as for health." | Teachers' pay as a share of other graduates' pay, and the average PISA score (the mean of reading, maths and science). Early school leavers is not used. Two things are checked before the PISA figure enters the data: the OECD's reuse terms, read from its own page, and the scores from a primary source. If either fails, the designer is asked for a fallback. Backlog: the same slow "systemic rating" for education. | D-053 |
| 56 | "Default" | Registered crimes per 100,000 people aged 14 and over, and police officers per 100,000 people. If the police series cannot be confirmed, crimes only, and the designer is told. | D-053 |
| 57 | "Option b)" | Company profits and life expectancy are added now. With answers 51–56 that makes 16 variables, next to the six budget variables and the driver. | D-053 |
| 58 | "Default" | Option a. The player sets the headline tax rate; each tax carries a fixed collected share in the data, set so that the 2025 revenue comes out exactly. | D-054 |
| 59 | "Default" | Option a. The debt and the split of spending by function come from Eurostat; everything else KSH has comes from KSH. | D-055 |

The 16 variables: unemployment rate; average net earnings; the wage bill; household consumption; inflation; poverty or social exclusion rate; income inequality; housing costs too high; doctors per 10,000 people; share in good health; life expectancy; teachers' relative pay; average PISA score; registered crimes; police officers; company profits.

Asked with the answers, and answered in chat on 2026-12-19; both are put to the designer for confirmation in round 3:

- **"What's your recommendation for OD-02? For certain policies (social, policital) where the choices have to "mean" something, they definitely have to be fixed steps; now the question is whether we have complexity savings with numeric choices also being stepwise or having the more flexible slider worth it."** Claude's recommendation: fixed steps for every policy. A numeric policy gives its lowest level, highest level and step size in the data; a policy with named choices lists them in order. One mechanism in the engine, whole-number costs in political capital, a finite set of moves for the balance runs, and controls that work on a phone. A fine step size gives slider-like control where it is wanted, with no change to the code. Named choices are ordered in phase 1; choices with no order (each with its own effects) go to the backlog.
- **"Currently we have phase-in and cliff periods, but can cliff also be used for X% of the effect to be available instantly?"** ("Cliff" is the `lag` column.) Yes, with the format as it is: two rows for the same source and target, one with part of the weight and no lag or phase-in, the other with the rest and the delay. Effects on one variable add up, so the two rows give exactly the full effect once both have arrived. The validator must therefore allow two rows for one pair and warn only when the rows are identical.

## Round 2

Asked on 2026-12-19. Three parts: how the world moves on its own (the follow-up to answer 33), the variable list, and two money details. The figures come from four look-ups, copied in full under "Research for round 2" in `questions.md`. Once questions 44–48 are answered, the data format is settled enough for you to ask for the engine plan.

How to answer: a number and a letter is enough ("44 a"). A skipped question takes its default.

### Part 1: how the world moves on its own

**44. Which growth from abroad drives the game: the world's or the EU's?**
[Answer 33: "maybe just one external variable, world GDP growth".]

What the figures say for 2005–2025: Hungary's yearly growth follows the EU's more closely than the world's. The correlation is 0.86 with the EU and 0.78 with the world; without the two crisis years 2009 and 2020 it is 0.70 against 0.46. One extra point of EU growth has gone with about one extra point of Hungarian growth. Exports are 72.8% of Hungary's GDP.

Sources differ too. The European Commission publishes an EU forecast for 2026–2028 under CC BY 4.0. World forecasts come from the IMF (commercial reuse needs permission), the OECD (terms seen only in a search result) and the World Bank (its terms page gave two conflicting readings). No publisher covers 2029.

- **a. EU growth, shown in the game as "growth abroad".** History from Eurostat, the path for 2026–2028 from the Commission's forecast, and 2029 repeats 2028 as our own stated assumption. Use when fit and clear reuse terms matter most.
- **b. World growth.** The better-known headline, but a weaker fit, and the source terms must first be confirmed.
- **c. Both.** Two drivers; twice the effects to author for little gain in a first version.

Default: **a**.

**45. What does the path of growth abroad look like over the term?**
[D-036: nothing is random in phase 1, so the path is the same in every playthrough.]

The Commission's EU forecast is 1.4%, 1.4% and 1.5% for 2026–2028: almost flat. A flat driver pushes GDP up steadily and the player never notices it. For scale, real EU growth was −4.3% in 2009, −0.8% in 2012, −5.5% in 2020 and 0.4% in 2023.

- **a. The published forecast, as it is.** Sourced and honest; nearly invisible in play.
- **b. A designed path with one weak year,** announced to the player a few turns ahead as a forecast. Its size is your call and is asked when the path is written. It is marked in the data as designed, not sourced.
- **c. The published forecast as the standard path, plus a second "downturn" path in the data,** used by the balance runs and selectable as a harder start. The player gets a calm first version; the engine and the balance work still see a shock.

Default: **c**. The path is data either way, so changing it later is an edit to one file.

**46. How does growth abroad move Hungary's GDP?**
[D-034: an effect moves its target by an amount that depends on the source's level.]

The difficulty: growth is a rate and GDP is a level. If the driver held the rate (1.4% a year), a steady 1.4% would be a source that never changes, and GDP would never move. Growth has to add up over time.

- **a. The driver is stored as a level, an index with 2025 = 100,** built from the growth path: 101.4 after one year at 1.4%, and so on. An ordinary effect then links the index to GDP. No new kind of effect is needed. The screen can still show the yearly growth rate, which is read off the index.
- **b. A new kind of effect that adds to its target's yearly growth** and accumulates. More general: a policy could then raise the growth rate for good. It is a second kind of memory in the engine next to the debt, it can run away, and it is harder to explain in a "what moved this number" list.

Default: **a**, with b parked in the backlog as "growth effects".

**47. How is "where today's policies lead differs from today's figures" written in the data?**
[Answer 33: "the end-state of current policies might also be different than what's currently the state".]

The engine already delays every change: nothing happens for the lag, then the effect builds over the phase-in. So it needs to know what each policy's level was before the game began. The simplest assumption is that nothing changed for years. Your answer asks for more than that.

- **a. Changes made before the game that are still arriving.** A policy may carry its earlier level and the date it changed, for example "was 40 until July 2025, then 60". Its effects then keep building during the first turns, exactly as if the player had made the change. No new mechanic: the engine only starts with a history. The "what moved this number" list can name the cause. Only a few policies need it, and each needs a sourced earlier level.
- **b. As a, plus changes already in law that take effect during the game:** a dated list in the scenario file, announced to the player, who may reverse them at the usual political cost. Cheap in the engine and it gives the first turns a clear problem. But it is a new mechanic, and the facts are unclear: the look-up found conflicting reports on which Hungarian measures still stand after the 2026 change of government.
- **c. Each variable carries where it is heading and by when,** with no named cause. Two numbers per variable; the player sees a figure drift and cannot see why.

Default: **a**, with b parked in the backlog as "changes already in law".

A fact that supports your point: the Commission expects the deficit at 7.3% of GDP in 2026 against 4.7% in 2025, and the debt at 77.3% against 74.4%. Much is already on its way at the start.

**48. Do effects count from where things stood at the start?**
[D-024: starting figures are real statistics. This was option a of question 33; your answer did not rule on it.]

- **a. Yes.** Each effect counts how far its source has moved since the start, after delays. Every starting figure is then exactly the real statistic, and everything that moves later has a cause that can be named: a change by the player, the path of growth abroad, or a change from before the game that is still arriving (question 47). Editing a weight never moves a starting figure.
- **b. No. Levels feed the effects directly.** The starting figures then depend on the weights and have to be solved backwards on load; any edit to an effect moves the start.

Default: **a**.

**49. Are external events part of phase 1?**
[Answer 33 names "external events and drivers". Scope line: events wait until phase 1 is fun to play.]

- **a. No events as a separate mechanic.** A driver can still set off one of the three situations, for example a "downturn abroad" situation that switches on while growth abroad is below a threshold. That gives an outside shock using only what phase 1 already has. Which situations exist is decided in the situations round.
- **b. One or two scripted events** on fixed dates, with their own effects. A new entity type, with its own format, screen text and tests.

Default: **a**, holding the scope line.

**50. Is this the full list of interaction types you want to see at least once?**
[Answer 33: "a little bit of all interaction types should be there".]

My reading of "all types":

| # | Type | Example |
|---|---|---|
| 1 | Policy to variable | A job programme lowers unemployment |
| 2 | Variable to variable | Unemployment raises poverty |
| 3 | Variable to a budget line | Higher consumption brings more VAT; more unemployed cost more benefits |
| 4 | Budget to variable | Debt raises the interest bill; high debt switches on the debt crisis |
| 5 | Outside driver to variable | Growth abroad lifts GDP |
| 6 | A change from before the game, still arriving | Question 47 |
| 7 | Situation to variable | The debt crisis pushes on the economy while it is on |
| 8 | Variable to voters | Unemployment lowers one bloc's approval |
| 9 | A loop with a delay | GDP, revenue, spending, and back to GDP |

- **a. Yes, this list.**
- **b. Add or remove types** (name them).

Default: **a**. Every type here is already covered by decided mechanics plus the defaults of questions 44–49.

### Part 2: the variable list

[D-038: 15–20 variables next to the six budget variables. D-040: six themes. D-039: a designed index is proposed and asked one by one.]

The look-ups changed one thing I told you in round 1: health, education and public order each have a real yearly series that moves within a term. So no designed index is needed, and I propose none. Say so if you still want one for a theme.

For the three service themes I propose a pattern, which is my design suggestion and not a finding: one **capacity** variable that money moves quickly (doctors, teachers' pay, police), and one **outcome** variable that follows with a delay and is what voters judge (health, school leavers, crime). The player then sees spending work in two steps.

"Moved in one term" below is the largest change over any four years in the series.

**51. Work and pay**

| Candidate | 2025 | Range seen | Moved in one term |
|---|---|---|---|
| Unemployment rate | 4.4% | 3.3–10.8% since 2009 | Fell 5.8 points, 2013–2017 |
| Employment rate, ages 20–64 | 81.1% | 62.2–81.1% since 2009 | Rose 10.2 points, 2013–2017 |
| Average net earnings | 486,801 forint a month | Real change of −4.6% to +10.3% a year | |
| The wage bill (all wages and salaries) | 35,419 billion forint | 33.6–39.3% of GDP | The base of income tax and contributions |

- **a. Unemployment rate, average net earnings, the wage bill.** The employment rate is left out because it mirrors unemployment.
- **b. All four.**
- **c. Your own pick.**

Default: **a**.

**52. Spending power**

| Candidate | 2025 | Range seen | Note |
|---|---|---|---|
| Household consumption | 43,511 billion forint | 48.5–54.0% of GDP | The base of VAT |
| Inflation (consumer prices) | 4.4% | −0.2% to 17.6% | Rose 14.2 points, 2019–2023 |
| Real household income | growth only: 1.3% | | No forint level is published |

- **a. Household consumption, and inflation as an indicator.** Inflation then reacts to policies (a VAT rise, heavy spending) and voters dislike it, but it does not change the value of money [D-037: constant prices]. That must be said on screen, or players will expect it to shrink the debt.
- **b. Household consumption only.** Cleaner; inflation arrives with the money-printing work in a later phase.

Default: **a**. It gives overspending a second visible cost, and it prepares the ground for the later inflation work you called important.

**53. Living standards**

| Candidate | 2025 | Range seen | Moved in one term |
|---|---|---|---|
| Poverty or social exclusion rate | 18.3% | 18.3–28.6% since 2015 | Fell 9.5 points, 2015–2019 |
| Income inequality (Gini index) | 29.4 | 24.1–33.3 | Rose 4.5 points, 2010–2014 |
| Severe deprivation rate | 6.8% | | Already part of the first |
| Housing costs too high for the household | 5.3% | 2.7–18.1% | Noisy; Eurostat only |

- **a. Poverty or social exclusion, and income inequality.**
- **b. As a, plus housing costs.**
- **c. Your own pick.**

Default: **a**.

**54. Health**

| Candidate | 2025 | Range seen | Moved in one term |
|---|---|---|---|
| Working doctors per 10,000 people | 44.4 | 32.1–45.2 | Rose 7.0, 2020–2024 |
| Share rating their health good or very good | 64.4% | 55.2–65.2% | Rose 6.7 points, 2019–2023 |
| Life expectancy | 77.1 years | 72.8–77.1 | About 0.4 years a year |
| Hospital waiting lists | no yearly series | | |

- **a. Doctors per 10,000 people (capacity) and the share in good health (outcome).** Both real, both move within a term.
- **b. As a, plus life expectancy.** The best-known figure, but slow.
- **c. Life expectancy and a designed "health services" index, 0–100.**

Default: **a**.

**55. Education**

| Candidate | 2025 | Range seen | Moved in one term |
|---|---|---|---|
| Teachers' pay as a share of other graduates' pay | 78.8% | 58.8–78.8% (2021–2025 only) | Rose 17.2 points |
| Early school leavers, ages 18–24 | 9.3% | 9.3–12.5% | Fell 2.7 points, 2021–2025 |
| Young people not in work or education | 10.6% | 10.6–18.7% | Fell 5.1 points, 2013–2017 |
| Share of 15-year-olds with weak reading (PISA) | 32.2% | 17.6–32.2% | Measured every three years only |

- **a. Teachers' relative pay (capacity) and early school leavers (outcome).**
- **b. Early school leavers and young people not in work or education.** Two outcomes; the second overlaps with unemployment.
- **c. Early school leavers and a designed "school quality" index, 0–100.**

Default: **a**.

**56. Public order**

| Candidate | 2025 | Range seen | Moved in one term |
|---|---|---|---|
| Registered crimes per 100,000 people aged 14 and over | 2,267 | 1,834–5,501 since 2009 | Fell 2,075, 2012–2016 |
| Police officers per 100,000 people | 378 (not yet verified) | 292–407 | |
| Robbery per 100,000 people | 6.9 (2024) | 5.5–33.9 | Flat since 2017 |

- **a. Registered crimes (outcome) and police officers (capacity).** The police series was seen only in a search result; if it cannot be confirmed at KSH, this falls back to b and you are told.
- **b. Registered crimes only.**

Default: **a**. Note that registered crime jumped to 2,820 in 2024 and fell back in 2025; the cause was not looked up.

**57. How many variables in all?**
[D-038: 15–20. My advice in the last report: the low end.]

The defaults of questions 51–56 give 13. The driver "growth abroad" is counted on top, as it is not simulated.

- **a. Start with these 13 and keep the remaining slots open** until the policies round shows what is missing. Likely candidates then: company profits, if corporate tax becomes one of the ten levers (16,654 billion forint; Eurostat only), life expectancy, the employment rate.
- **b. Fill to 15 now** with company profits and life expectancy.
- **c. Fill to 20 now** (name the additions, or I propose them).

Default: **a**. A variable earns its slot when a policy pushes it or a bloc cares about it, and we do not have the policies yet.

### Part 3: two money details

**58. Does the player set the headline tax rate or the rate actually collected?**
[D-026: tax revenue is rate times tax base.]

Headline rates do not reproduce real revenue. In 2025, VAT brought in about 19% of household consumption against a 27% rate; income tax about 14% of the wage bill against 15%; corporate tax about 7% of company profits against 9%. The gaps are reduced rates, exemptions and uncollected tax.

- **a. The player sets the headline rate,** and each tax carries one more number in the data, its collected share, fixed so that the 2025 revenue comes out exactly. For VAT that is about 0.7. Recognisable rates, correct money. The share stays fixed in phase 1.
- **b. The player sets the collected rate** (VAT at 19%). One number fewer; nobody recognises the rates.
- **c. Leave it to the policies round.**

Default: **a**. It adds one field to a tax policy's entry in the data.

**59. May two figures come from Eurostat although KSH is first?**
[D-042: KSH first, Eurostat for what KSH lacks.]

The look-up confirmed that KSH's government accounts are on the national-accounts basis and equal Eurostat's to the unit, so "KSH first" changes no starting figure. Two exceptions:

- **The debt.** KSH quotes it, but the central bank compiles it, and the central bank's terms allow reuse only if the figures are not modified. Rounding a figure for the game sits badly with that. Eurostat shows the same number (64,923 billion forint) on clear terms.
- **Spending by function.** KSH's table covers under half of spending. The full split exists only at Eurostat, latest year 2024 (already accepted in answer 39).

- **a. Yes, both from Eurostat.**
- **b. The debt from the central bank, unrounded.**

Default: **a**.

### Data choices Claude will take in this round

Reported, not asked; object to any of them in your answer.

1. **Year labels for living standards.** KSH labels a figure by the year the income was earned, Eurostat by the survey year, one year later. The data uses KSH's label, so 2025 means 18.3% for poverty or exclusion and 29.4 for the Gini index. Round 1 quoted Eurostat's "2025" (19.5% and 29.5), which is KSH's 2024.
2. **Household consumption** is KSH's households-only figure (43,511 billion forint), not Eurostat's wider one (45,502).
3. **Ranges and starting figures** are proposed in the next round, from the history of each chosen series. Labour series are consistent only from 2009 and the poverty series from 2015.
4. **Every figure carries** its KSH table code and the date it was read. The credit "Source: HCSO / ksh.hu", with a working link, goes into the data folder and onto a credits screen in stage 3.
5. **Not used:** IMF figures (commercial reuse needs permission), World Bank figures (terms unclear), PISA scores (every three years; the OECD's terms were not confirmed), central-bank tables (must not be modified), cash-basis budget figures (found only in press coverage).

### Cautions for round 2

- **The real world has moved since the game's start date.** The game starts in January 2026 from 2025 figures; in reality 2026 brought a new government and a deficit near 7% of GDP. The game is a "what if" from that date, and players will compare.
- **The 2026–2028 forecasts will date.** The path of growth abroad carries the forecast's edition and date.
- **Registered crime and life expectancy both carry one-off moves** (the 2024 crime jump, the rebound after the pandemic). Ranges are set with that in mind.
- **Some facts were seen only in search results:** police numbers, the OECD's and Eurostat's licence wording in these look-ups. Each is confirmed before its figure enters a data file.

## Round 1: answers

Answered on 2026-12-19. The answer column is the designer's text, word for word.

| # | Answer | Outcome | ID |
|---|---|---|---|
| 31 | "Default" | Option a. Stage 2 runs on two tracks: the content rounds go on, and the engine is built and tested against a tiny made-up dataset with obviously fake names. | D-033 |
| 32 | "Default" | Option a. A variable holds its real figure and has `unit`, `min`, `max` and `start`. The curve sees the source scaled to 0–1 over its range. The weight is in the target's units: how far the target moves when the source crosses its whole range. A policy gets the same treatment; details in the policies round. | D-034 |
| 33 | "A bit of both, there should be external events and drivers which naturally affect variables, plus the end-state of current policies might also be different than what's currently the state. Does not have to be super complex for Phase 1, but I think a little bit of all interaction types should be there (maybe just one external variable, world GDP growth)" | A direction, not yet a mechanism. The world does not hold still when the player does nothing: (1) phase 1 has external drivers, perhaps only one, world GDP growth; (2) where today's policies lead may differ from today's figures, so some variables move on their own at the start; (3) each type of interaction appears at least once, kept simple. The mechanism is asked in round 2. External events stay out of phase 1 (scope line) unless round 2 says otherwise. | D-035 |
| 34 | "Option a) for now, but both b) and c) in later phases" | Option a. Nothing is random in phase 1; the generator is built, saved and passed through. Backlog: random swing on election night, and small random noise on variables each turn. | D-036 |
| 35 | "Option a), but inflation/money printing is important for later" | Option a. Money is in constant base-year prices in phase 1, with no inflation mechanic. The backlog item "money printing and inflation" is marked as important to the designer. | D-037 |
| 36 | "Option b)" | Option b. The six budget variables (revenue, spending without interest, the interest bill, the balance, the debt, GDP) are extra: phase 1 has 15–20 other variables plus the six. The scope line changes. | D-038 |
| 37 | "Option b), no limit for how many indexes are designed, just let me know which ones and ask for my input" | Option b without a fixed limit. A designed index is allowed where no official series reacts within a term. Each one is proposed to the designer and asked, marked as designed in the data file, and explained on screen with what its lowest and highest values mean. Money and the economy are always real figures. | D-039 |
| 38 | "Option a)" | Option a, finance first. Themes: work and pay, spending power, living standards, health, education, public order. Environment, demography and business climate wait. | D-040 |
| 39 | "Default" | Option a. The base year is 2025, with the split of spending by function taken from 2024 and scaled to the 2025 total; the data file says so. The game starts in January 2026. Closes OD-04. | D-041 |
| 40 | "Option b)" | Option b. KSH first, Eurostat for what KSH lacks. KSH's terms are CC BY 4.0. Still no source whose reuse terms could not be confirmed. Unverified, checked in the round 2 research: that KSH's government accounts are on the same national-accounts basis and show the same figures as Eurostat's. | D-042 |
| 41 | "Default" | Option a. Forint per year is the main figure, with the share of GDP next to the balance and the debt. The data files store forint amounts. | D-043 |
| 42 | "English" | Option a. Game text is in English and lives in the data files. Closes OD-03. | D-044 |
| 43 | "Option b) if you'd use zod as well" | `yaml` 2.9.1, `csv-parse` 7.0.3 and `zod` 4.6.7 may be added; whether `zod` is used is Claude's call. Claude's call: use it for the shape of each file, because the schema is then the one definition of the format and the TypeScript types are derived from it, as with pydantic. The checks across files stay our own code. One thing is checked before it is installed: that an error from `zod` can be traced back to a line in the YAML file. If that is awkward, `zod` is dropped and the designer is told. | D-045 |

What the answers change in the engineering choices in `questions.md`: item 5 gains a third kind of variable, and the do-nothing test in item 14 no longer expects still figures.

## Round 1

### How the stage is run

**31. In which order do the engine and the content get made?**
[Rules: content is authored group by group, together with you; the build plan is written only when you say so.]

- **a. Two tracks.** The content rounds go on (variables now, then policies, voter groups, situations, effects). Once this round is answered you can ask for the engine plan. The engine is then built and tested against a tiny made-up dataset with obviously fake names, so it does not wait for content. Real data is added as each content round closes. Use when you want something running early and want format problems to show early.
- **b. Content first.** All content rounds, then the plan and the build. The format then fits the content exactly, but nothing runs for a long time.
- **c. Engine first, content after.** Fast to a running engine; the format is fixed before we know what the content needs.

Default: **a**.

### What shapes the data format

**32. What does a variable hold, and what does an effect's weight mean?**
[Decided: starting figures are real statistics (D-024). Effects on one variable add up, and the value is cut off at the ends of its range (D-018).]

- **a. Real units, and the weight is the full-range push.** A variable holds its real figure (unemployment in percent, money in forint) and has a `min`, a `max` and a `start`. The curve sees the source scaled to 0–1 over its range, as with min-max scaling of a feature. The weight is in the target's units: how far the target moves when the source goes across its whole range. A weight of `-2` on unemployment reads "moves unemployment by up to 2 points". Contributions come out in real units, ready for a "what moved this number" list. Cost: widening a source's range quietly rescales all its outgoing effects.
- **b. Everything 0–1 inside, real units only on screen.** The genre standard; the reference game does this. Simple to code. Weights become abstract fractions, and every display needs a conversion.
- **c. Real units, and the weight is a raw slope** (target units per one unit of source, like a regression coefficient on unscaled features). Exact, but sizes swing wildly between rows (forint per percent next to years per forint), and a curve has no natural scale to bend on.

Default: **a**. A policy gets the same treatment: a real level with a range (a tax rate, a yearly amount). The details belong to the policies round.

An illustration of option a, with made-up numbers that are not content:

```yaml
- id: unemployment
  unit: "%"
  min: 0
  max: 25
  start: 4.4
```

```
source,target,weight,curve,lag,phase_in,notes
job_programme,unemployment,-2,diminishing,6,12,"illustration only"
```

Read as: taking the programme from the bottom of its range to the top lowers unemployment by up to 2 points; nothing happens for six months, then the effect builds over a year.

**33. If the player does nothing, do the starting figures hold still?**
[Decided: a variable's value is its base level plus the sum of its incoming effects.]

- **a. Yes. Effects count from the starting position.** Each contribution is the weight times how far the curve has moved since the start, so every contribution is zero on turn 1 and the base level is simply the real starting figure. In a do-nothing run the society variables stay put; the inherited deficit persists, so the debt and the interest bill grow. Editing a weight never moves a starting figure.
- **b. As a, plus scenario trends.** A few variables drift on their own, by an amount in the data (for example ageing pushing a spending line up each year). Doing nothing then loses ground. This is a new mechanic with its own numbers to source and tune.
- **c. No. Levels feed the curves directly.** The starting figures then depend on the weights and must be solved backwards on load. Any edit to an effect moves the start.

Default: **a**, with b parked in the backlog as "scenario trends".

My caution on a: the world is then static apart from the debt. All tension comes from the inherited deficit, the debt-crisis threshold and wherever voter approval starts. I think that is enough for a first version, and it is the cheapest to explain, but it is the first thing to check in the balance runs and in play.

**34. What is random in phase 1?**
[Tech rule: one seeded random generator, passed in. Principle 2: the player must be able to see why a number changed.]

- **a. Nothing.** The generator is built, saved and passed through, but no phase 1 rule draws from it. Every change has a visible cause. Runs differ only by the player's actions.
- **b. Election-night noise only.** A small random swing on the vote, its size in the data. Adds suspense; a term lost by luck may feel unfair, and balance runs need many seeds.
- **c. Small noise on some variables each turn.** The world feels alive; causes get harder to read.

Default: **a**. Events, when they come in a later phase, are the natural home of randomness.

**35. Is money in constant prices?**
[Backlog: "money printing and inflation", not scoped.]

- **a. Yes.** All money is in base-year prices and growth is real growth. There is no inflation mechanic: debt is not eroded by rising prices. Inflation can still exist as a plain indicator that voters dislike, if you pick it in question 38.
- **b. No: nominal money with inflation as a working variable.** Realistic for Hungary, where inflation was 4.4% in 2025, but it touches every money formula. A phase 2 topic.

Default: **a**.

### Variables round, directions only

**36. Do the budget variables count inside the 15–20 variables?**
[Scope line: 15–20 simulated variables. Budget spec: about five budget variables plus the size of the economy.]

The proposed budget set is six: revenue, spending without interest, the interest bill, the balance, the debt, and GDP. The first five are accounting, computed as plain sums; GDP is an ordinary network variable and the default tax base. Ratios such as debt as a share of GDP are shown on screen and are not variables of their own.

- **a. They count.** Six budget variables and up to 14 others.
- **b. They are extra.** 15–20 others plus the six. About a third more content to author and balance.

Default: **a**. This holds the scope line.

**37. May a variable be a designed index where no good official series exists?**
[Decided: starting figures are real and sourced (D-024). The rule was written with the budget and the economy in mind.]

Some outcomes have no official series that reacts within four years. Life expectancy and test scores barely move in 16 turns, and the healthcare-access series returned no data for Hungary.

- **a. Real series only.** Every variable has an official annual figure. A theme without a responsive series uses the nearest real one, even if slow.
- **b. A few designed indexes are allowed,** such as "health services, 0–100". Each is marked as designed in the data file and explained on screen. Money and the economy are always real figures. Use when a theme matters to the game but its real series is too slow to give feedback.

Default: **b**, limited to three indexes. The known weakness of abstract points (nobody can tell what one is worth) applies, so each index needs a plain description of what 0 and 100 mean.

**38. Which themes should the non-budget variables cover?**
[Scope: with question 36 a, about 12–14 variables. Details come in the next round, where I propose one or two variables per chosen theme with sources.]

Candidates, each with what an official series offers for Hungary:

| Theme | Possible variables | Note |
|---|---|---|
| Work and pay | unemployment rate (4.4%), employment rate, average wage | Fast-moving; also tax bases |
| Spending power | household consumption, inflation as an indicator | Consumption is the natural base for VAT |
| Living standards | poverty or exclusion rate (19.5%), income inequality (Gini 29.5) | The redistribution story |
| Health | life expectancy (76.8 years), or a designed index | Real series is slow |
| Education | early school leavers (9.3%), or a designed index | Real series is slow |
| Public order | recorded crime (robbery 6.9 per 100,000) | Latest year is 2024 |
| Environment | greenhouse gases (53.7 Mt) | Slow; latest year is 2024 |
| Demography | population, net migration, births | Family policy is a large real lever in Hungary |
| Business climate | investment, or a designed index | No single clear series |

- **a. Finance first.** Work and pay, spending power, living standards, health, education, public order: about 12 variables. Environment, demography and business climate wait. Use when the budget should stay the centre.
- **b. Broad.** One or two variables from every theme. Wider world, thinner on each; several slow variables that give little feedback in 16 turns.
- **c. Your own pick.** Name the themes.

Default: **a**. My reason: a variable earns its slot when it is a tax base, a spending driver or something a voter bloc clearly cares about. Slow variables cost a slot and show almost nothing within one term.

**39. Which base year? (OD-04)**
[Decided: official statistics for one base year, rounded.]

What is published today: 2025 is complete at Eurostat for GDP, revenue, spending, balance, debt, interest and the main taxes. Spending by function stops at 2024. The 2025 figures are still provisional and were revised within six months (deficit from 4,059 to 4,145 billion forint).

| Figure, share of GDP | 2024 | 2025 |
|---|---|---|
| Balance | −5.1% | −4.7% |
| Debt | 73.5% | 74.4% |
| Interest | 4.9% | 3.8% |

- **a. 2025, with the split of spending by function taken from 2024** and scaled to the 2025 total; the data file says so. The game then starts in January 2026, which matches the start of a real four-year term. Use when recency matters more than one fully consistent year.
- **b. 2024 throughout.** One settled, consistent year. The game starts in January 2025 and the interest bill starts much higher.
- **c. 2025 now, refreshed when the 2025 function split is published.** Expected in early 2027; that date is unverified.

Default: **a**. The function split only sizes about ten broad policy lines, which are rounded anyway.

**40. Which sources?**
[Decided: each figure carries its source and year in the data file. The repo is public.]

- **a. Eurostat for everything it has,** with the Hungarian statistical office (KSH) named as the original publisher. One free interface, and reuse is allowed if the source is acknowledged. KSH directly for what Eurostat lacks, such as the average wage; its terms are CC BY 4.0. No source whose reuse terms could not be confirmed, and not the IMF, which needs permission for some reuse.
- **b. KSH first, Eurostat for the rest.** The national source, in billions of forint.
- **c. The best source per figure.** More licences to track.

Default: **a**. One consequence to know: Eurostat figures are on the accrual basis of the national accounts, not the cash basis of Hungarian budget news. The 2025 deficit is 4,145 billion on the first and 5,739 billion on the second. The game uses one basis and says which.

**41. How is money shown?**

- **a. Both.** Forint per year as the main figure, with the share of GDP next to the balance and the debt. The data files store forint amounts.
- **b. Shares of GDP only.** Small, comparable numbers, but close to abstract points.
- **c. Forint only.** A figure such as 41,592 billion is hard to judge alone.

Default: **a**.

**42. Which language is the game text in? (OD-03)**

- **a. English.** All text lives in the data files, so a translation later is a data task.
- **b. Hungarian.**
- **c. Both from the start.** Doubles the writing.

Default: **a**.

### Tools

**43. May these packages be added?**
[Rule: no new dependency without asking.]

| Package | Why | Python counterpart |
|---|---|---|
| `yaml` 2.9.1 | Reads the entity files. Neither Node nor the browser can read YAML alone. No dependencies of its own, reports line numbers, rejects duplicate keys | PyYAML |
| `csv-parse` 7.0.3 | Reads the effects file, including quoted commas in `notes`. Errors on a row with the wrong number of fields and gives the line. If it fails the browser check in the build, `papaparse` 5.7.2 instead | the `csv` module |

- **a. Both.**
- **b. Both, plus `zod` 4.6.7,** a schema library like pydantic. Less hand-written checking; but the checks across files (an effect naming an unknown ID) and the "file, row, value" wording are our own code either way.
- **c. `yaml` only,** with a CSV reader of our own. One package fewer; quoted fields are an easy place for bugs.

Default: **a**. Not needed, so not asked for: a TypeScript runner (Node 26 runs the files directly) and a random-number library (see the engineering choices in `questions.md`).

