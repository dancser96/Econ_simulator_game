# Research 4: how voters judge a government, and how games add depth

**Status:** research notes for the content roadmap, 2026-12-23; temporary; nothing here is decided.
**Related:** [roadmap](../../docs/roadmap.md) (the backlog these notes extend), [voters](../../docs/design/voters.md) (the voter model and its evidence).

**How to read the marks.** Every source was looked up on 2026-12-23.
- **(read)**: I extracted text from the paper itself and read the parts used, not the whole paper.
- **(page)**: the page was opened through a tool that returns an extract, not the raw text. Good for the gist; check a quote before reusing it.
- **(abstract)**: only the abstract or a catalogue page.
- **(summary)**: only a search engine's summary of the source. The weakest mark.
- **(own)**: my reasoning, not a finding.

"Fits today" means it can be written with the present data files. "New logic" means a change in `sim/`. Whether something fits is read from [architecture](../../docs/architecture.md), and was not tried in the engine.

## Verdict first

1. Two of the most useful voter mechanics, **voters who get used to things** and **losses that weigh more than gains**, seem to need no new engine logic (V3, V5).
2. The best-supported additions for a public-finance game are **how visible a tax is** (V12), **unrest after spending cuts** (V10) and **the temptation to spend before an election** (V8).
3. The evidence does not support a honeymoon as a gift to every player (it depends on the type of government, V6), a simple rule that voters punish losses more, or trust as a strong lever.
4. On design, the sources agree on one thing above all: **what the player cannot see and understand adds nothing.** Add decisions and causes, not background variables.
5. **Most findings are rules that hold in many countries, with sizes that differ.** The rules belong in the engine and the sizes in the scenario. The largest gap is the winning line, fixed at half the votes (see What differs by country).
6. The last turn is the weakest spot of the present design. Theory of games and political science both point at it (V8, G3).

# Part A: voters and politics

## V1. The economy moves votes, and more so in younger democracies

- **Finding.** Across 59 democracies and 389 elections (1990–2014), a point of growth is worth a fraction of a point of vote in established democracies and roughly a full point in newer ones. The effect appears only after about ten years of democracy [1]. In one part of Central Europe, a stable government and free media make performance voting stronger [2].
- **Strength.** Strong that a link exists; weak on its size, which is unstable ([voters](../../docs/design/voters.md) → Evidence already says so).
- **Mechanic.** None new: the approval rows already do this. The finding supports keeping economic rows larger than service rows.
- **Needs.** Fits today, as tuning.
- **Between countries.** Large differences. Newer democracies react more to growth [1]. Several levels of government sharing power weaken the link [68]. Presidents seem easier to hold to account than parliamentary governments (75 countries) [69]. Single-party against coalition government is disputed: a later study of a large pool of elections finds that institutions do not much change the effect of growth [70].
- **Scenario data or rule.** Data: the size of each economic row. Rule: that the economy moves approval.
- **Leaning.** Early, only as a check in the balance runs.

## V2. Voters judge their own purse as well as the country

- **Finding.** Swedish tax records joined to an election survey show voters weighing their own finances about as much as the national economy. Surveys alone hide this, because views of the national economy carry about twice the partisan bias [3].
- **Strength.** Medium to strong: verified incomes, but one country and one election (2010).
- **Mechanic.** Keep both routes: a group reacts to what reaches its own pocket, and more weakly to national figures. Today only the high third reacts to a national figure, the balance.
- **Needs.** Fits today: a few small rows from unemployment or GDP to groups not hit directly.
- **Between countries.** Unknown: the strong evidence is one country.
- **Scenario data or rule.** Data: which groups react to which figure. Rule: none new.
- **Leaning.** Early but small. Each row makes the "what moved this" list longer.

## V3. How short is voters' memory? The sources disagree

- **Finding.**
  - US experiments: voters mean to judge the whole term but use the election year, because it is easier to get at. Given cumulative figures, they weigh all years about equally [4].
  - Swedish tax records: no such short memory. The first year weighed most, probably because a large, well-advertised tax cut came then [3]. The same authors do find short memory in Sweden when they repeat the survey experiment.
- **Strength.** Medium for each; together they say that **visible, explained changes are remembered and vague ones fade** (own reading).
- **Mechanic.** Extends "Voters who get used to things": part of a change's effect on approval fades after a year or two.
- **Needs.** Appears to fit today. A second row from the same source to the same group, with a smaller opposite weight and a long lag and phase-in, takes part of the lift away (own; the same device as rows A42 to A44, which cancel ordinary growth).
- **Caution.** Fading makes late gifts stronger compared with early ones, so it worsens the last-turn problem unless V8 comes with it (own).
- **Between countries.** Unknown: the two sides come from different countries (US, Sweden) and different methods, so the gap may be either.
- **Scenario data or rule.** Data: how much fades and how fast. Rule: none new, if two rows do it.
- **Leaning.** Early, together with V8.

## V4. What voters care about shifts with the situation

- **Finding.** The economy fills more of voters' attention in recessions, in volatile times and among the vulnerable. Corruption crises and large attacks push it out. When it is not seen as important, its effect on approval is much weaker [5]. Groups differ: pensioners react to inflation, low-skilled workers to unemployment, public employees and the low-skilled to cuts, high earners to the stock market [6].
- **Strength.** Medium: cross-national survey data, but measuring "importance" is disputed.
- **Mechanic.** *Topic of the quarter*: one theme (jobs, prices, health, safety, budget) is in the public eye and its approval rows count more until attention moves on. It would be set by the variable that moved most, not drawn at random.
- **Needs.** New logic: an effect whose strength depends on a third variable, which is the backlog item "More flexible effect formulas". A cheap version fits today: a situation such as "price anxiety" that switches on above a level of inflation and pushes some groups down.
- **Between countries.** Which groups exist and what they fear follows the size of the welfare state and of public employment (own).
- **Scenario data or rule.** Data: the groups, the themes and their triggers. Rule: how a theme strengthens rows.
- **Leaning.** Cheap version early, full version later. It creates decisions and headlines, but a hidden multiplier would be hard to explain.

## V5. Do losses count more than gains? Contested

- **Finding.**
  - Little support: 122 elections in 42 democracies (1996–2016). Asymmetry shows up in some groups and indicators, inconsistently, and a straight line stays a fair assumption [7].
  - Support: over 400 elections, where downturns cost votes and upturns bring none [8].
  - The Danish and German studies already in the voters spec also disagree with each other.
- **Strength.** Weak to medium for the economy as a whole. Better for recessions than for ordinary bad news.
- **Mechanic.** "Losses weigh more than gains" as in the backlog, but only for a few sources: a recession, a cut in pensions, a cut in benefits.
- **Needs.** Appears to fit today: a linear row plus a `threshold` row whose threshold is the source's starting level bends the line at the start (own; untested). The bend sits at the start of the term, not at last year's level.
- **Between countries.** Park's 42 democracies show no consistent asymmetry [7], so there is no ground for a country setting.
- **Scenario data or rule.** Data: the weight of the extra row. Rule: none new.
- **Leaning.** Later. The symmetrical rows are defensible, and the asymmetry can be tried in the balance runs without new code.

## V6. The cost of governing, and the uneven honeymoon

- **Finding.** In 25,000 polls from 171 electoral cycles in 22 parliamentary democracies, the average governing party gets no honeymoon bounce. It is more than four points down by mid-term and recovers only partly; since the 2000s it hardly recovers. The dip and recovery are clearest for single-party governments [9].
- **Strength.** Strong on the pattern. It is about party support, not group approval. The countries are parliamentary democracies; how many are in Central and Eastern Europe was not checked.
- **Mechanic.** *Wear of office*: approval drifts down slowly whatever the player does, so standing still loses.
- **Needs.** Fits today: an outside driver that rises over the term with a small negative row to every group, as the usual pace of growth does for pay.
- **Caution.** A drift with no cause feels unfair. It needs a name and a line in the panel. It would also cure the finding that doing nothing wins on the upswing path (own).
- **Between countries.** The average cost is strikingly uniform: about 2¼% of the vote a term over 282 elections in 19 established democracies, and equal means could not be rejected. The *spread* differs: a standard deviation of about 4½% in parliamentary systems and twice that in presidential ones; losses are larger in volatile economies such as Latin America's [71]. Honeymoons differ too: in 40 countries presidents start with larger ones that fade faster, and prime ministers of single-party majority governments get larger ones than those of coalitions [72].
- **Scenario data or rule.** Rule: the drift, with nearly the same size everywhere. Data: a starting bonus and its fading, and the size of election-night luck.
- **Leaning.** Early. It is cheap, well supported and easy to switch off.

## V7. Promises

- **Finding.**
  - Broken pledges cost more than kept ones bring, in two survey experiments with 13,000 and 10,000 people. Keeping a pledge can even lose support, because opponents of it react more than supporters [10]. Voters care more that decisions match their own wishes than that promises are kept [11].
  - Governments keep most pledges. In 20,000 pledges from 57 campaigns, single-party governments keep the most [12].
  - A Polish child benefit won votes only once it was **paid**. The promise alone had no measurable effect [13].
- **Strength.** Medium: the experiments are large but hypothetical, and the Polish study measures real votes in one country.
- **Mechanic.** *Pledges*: at the start the player picks two or three measurable targets from a list ("unemployment below 4% by the election"). A broken one costs approval in the groups that cared; a kept one brings a little. Extends "Fiscal goals the player picks at the start" and gives a second yardstick beside winning.
- **Needs.** New logic: a pledge entity (target, deadline, groups), a choice before turn 1 and a check at the election. Small, and separate from the effect network.
- **Between countries.** Pledges are kept most by single-party governments; in coalitions, most by the party holding the chief executive post (12 countries) [12]. The voter experiments were not checked for country differences.
- **Scenario data or rule.** Data: the list of pledges and their targets. Rule: a broken one costs more than a kept one brings.
- **Leaning.** Early to middle. This is the best addition of a *new kind of decision*: it changes how all 16 turns are played, without a new variable.

## V8. Gifts before the election

- **Finding.**
  - Two surveys of the whole literature find election-year loosening that is real but small [14]. In 104 emerging economies the primary deficit widens by 0.6% of GDP, and is **not** undone afterwards [14].
  - Hungary, as one case, is an outlier: in 1996–2013 the deficit was on average 3.7% of GDP higher in election years than in mid-cycle, about 55% of it through spending, far more than in the other three Visegrád countries [15]. The money went mostly to transfers to households, old-age benefits among them, and public pay [16].
  - Do voters see through it? Budget cycles vanish in established democracies in one major study [17], and where budgets are transparent [18]. Informed voters dislike deficits [17]. Other studies still find cycles in old democracies.
  - Voters do punish visible opportunism in the *timing* of elections, though a good economy outweighs it [19].
- **Strength.** Strong that governments do it, medium that it works, weak on how many votes it brings.
- **Mechanic.** Three options, which can be combined:
  1. *Late gifts are discounted.* An approval effect builds up over two or three quarters, so a gift in the last turn arrives only in part. The Polish result supports it: money counts once it is received.
  2. *Seen as a bribe.* Loosening the budget by more than a set share of GDP in the last year starts a "pre-election spree" situation that costs approval, above all in the high third.
  3. *The bill afterwards.* The election screen shows what the last year's promises cost the next government.
- **Needs.** Option 1 fits today: a phase-in on approval rows from policies (now they land in full at once, by decision). Option 2 needs a new derived figure, the change in the balance over four quarters, and a rule for time in the term. Option 3 is screen only, plus a small calculation.
- **Between countries.** Large differences. Reviews disagree on whether cycles are bigger in poorer countries [14]. Strong fiscal rules, better institutions and an IMF programme dampen them [14], as does budget transparency [18]. Hungary against its neighbours shows the spread inside one region [15].
- **Scenario data or rule.** Data: the delay on gifts and the strength of the spree penalty (stricter where budgets are transparent). Rule: that late gifts arrive in part.
- **Leaning.** Option 1 first, as one change to try in the balance runs. Option 3 soon: it is cheap and is the public-finance lesson itself.

## V9. A tax package costs more than a cut, but not always

- **Finding.** Packages made mostly of tax rises cost the leading party votes. Cuts hurt parties that did not campaign for small government and may help those that did. Costs are smaller in good times [20]. In Europe, though, cuts and not taxes bring people onto the street (V10).
- **Strength.** Medium. The voters spec already lists the conflicting studies.
- **Mechanic.** Repair in good times is cheaper: unpopular budget moves cost less approval while growth is above its usual pace. It rewards planning around the cycle.
- **Needs.** New logic (an effect that depends on a third variable), or an approximation through situations.
- **Between countries.** The costs depend on what the governing party stood for, more than on the country, as far as the abstract shows [20].
- **Scenario data or rule.** Data: the approval rows. Rule: a cheaper repair in good times.
- **Leaning.** Later.

## V10. Unrest follows spending cuts, not tax rises

- **Finding.** In 24 European countries in 1919–2008, incidents (demonstrations, riots, strikes, assassinations, attempted revolutions) run at under 1.4 a year while spending grows. Moderate cuts add nothing. Cuts above 3% of GDP bring 2.7 a year, and above 5% about 4. Tax rises have small and insignificant effects, and a weak economy matters less than cuts [21]. Protest clusters right after the **announcement**, in two case studies [21].
- **Strikes.** General strikes deepen the losses of governments that cut social spending, and negotiated pacts soften them; both effects are stronger near an election [22]. In 75 general strikes, governments gave way in over 40% of cases [23].
- **Strength.** Strong for the pattern, which rests on a century of data; it is a correlation, partly backed by an instrument.
- **Mechanic.** *Strike wave*: a situation set off by the size of cuts within a year. While it lasts it lowers output and approval. The player can sit it out, reverse part of the cut or buy a pact with political capital.
- **Needs.** The situation and its effects fit today, but the trigger needs a new derived figure, the fall in spending over the last four quarters as a share of GDP. The three-way answer is a dilemma and needs new logic (G2).
- **Between countries.** Unrest after cuts shows in democracies and hardly at all in more autocratic regimes [21]. The strike studies cover Western Europe only [22]. Strike habits differ widely (own; not researched).
- **Scenario data or rule.** Data: the size of cut that starts a wave, its cost, and whether a pact is on offer. Rule: the trigger is cuts over a year.
- **Leaning.** Early. It gives spending cuts a cost of their own beside VAT's, and its nonlinear shape is documented: small cuts are safe, large ones are not.

## V11. Coalitions and factions

- **Finding.** Governments of several parties with different aims adjust the budget less and more slowly, and market pressure partly breaks the deadlock, in 16 OECD countries [24]. Voters also punish less clearly when it is unclear who is responsible [25].
- **Strength.** Medium for slower adjustment; mixed for the size of deficits.
- **Mechanic.** Extends "A legislature that must pass the budget". Two or three unnamed factions inside the government (for example "savers", "regions", "social wing") each have a red line. Crossing it raises the price in political capital or blocks the change until the player offers something. Under a debt crisis the red lines soften, as the finding says.
- **Needs.** New logic: faction entities, a rule on prices and a screen block. A cheap first step fits the present price rule: prices per policy differ between scenarios.
- **Between countries.** The largest difference of all: a scenario may need no partner, one or several. About 13% of cabinets in 17 parliamentary democracies in 1945–1999 were single-party majorities and about 63% coalitions [73].
- **Scenario data or rule.** Data: the number of partners (zero allowed), their weight and their red lines. Rule: how a red line raises a price.
- **Leaning.** Later. It is a large system, and political capital already limits the player.

## V12. A tax that is seen costs more than one that is hidden

- **Finding.**
  - When US road tolls became electronic, drivers knew less about what they paid, tolls rose to 20 to 40% above what they would have been, and toll changes followed the election calendar less [26].
  - US property tax paid through the mortgage is misjudged by more (a spread of 2,215 dollars against 781) [27]. The effect on tax *rates* could not be settled: see Conflicts.
  - Older cross-country tests of "fiscal illusion" as a whole are mixed [28].
- **Strength.** Strong for one clean case, medium for taxes in general. No study found compares VAT with income tax in this way.
- **Mechanic.** *Visibility* as a property of each tax: income tax is visible, VAT half hidden, employers' contributions hidden. A hidden tax costs less approval at once; its effect arrives later through prices or pay. The player gains a real trade-off: quiet taxes are easier but hurt the poor or jobs.
- **Needs.** Fits today, as different sizes and delays of rows. A possible extra is an event or lever that raises visibility ("prices shown with and without tax"), which needs an effect that depends on a third variable.
- **Caution.** It makes VAT an even stronger candidate for a dominant strategy, which the voters spec already warns about.
- **Between countries.** How a tax is shown is a national habit. In a US shop experiment, showing the price with sales tax included cut sales of those goods by 8% [74]. Where VAT is already inside the price, as in the EU, the tax is less visible as a tax but the price is fully seen (own). No cross-country study was found.
- **Scenario data or rule.** Data: the visibility of each tax. Rule: a hidden tax costs less approval at once.
- **Leaning.** Early as a design rule whenever a new tax is added.

## V13. Debt is far away until someone explains it

- **Finding.** In four large European countries, citizens care little about government debt once it is set against spending and taxes [29]. US respondents underestimate the debt, and when told the true figure they want less spending; their views on taxes barely move, and the effect was still there four weeks later [30].
- **Strength.** Medium to strong; survey experiments in several countries.
- **Mechanic.** Voters ignore debt in ordinary times. When a debt crisis or a downgrade puts it in the news, some groups begin to care. That makes debt a trap that is politically invisible until it is expensive.
- **Needs.** The crisis situation already gives part of this. A milder step before it ("debt in the headlines") is one more situation and fits today; it would also serve as the early warning of G2.
- **Between countries.** Two samples (four European countries, the US) point the same way: debt is not on people's minds unprompted. Nothing found for poorer countries or ones with a recent default.
- **Scenario data or rule.** Data: the debt level that makes news, which must differ by country, and the groups that care. Rule: debt is ignored until a trigger.
- **Leaning.** Early. It is close to the game's core and cheap.

## V14. Cash is noticed, services less, tax breaks hardly

- **Finding.**
  - In Poland, 100 dollars of child benefit a head brought the governing party nearly two points, **mainly by bringing former non-voters to the polls** [13]. Families left out by the income test turned against the government [31].
  - Almost half of Americans who used certain tax breaks, student loans or credits said they had never used a government social programme [32].
  - Closing a school cost Danish mayors about 1.6 points in the area; closing a hospital did not hurt the national government but helped populist parties [33]. In Sweden even a withdrawn proposal to close a school cost about a point [34].
- **Strength.** Strong for cash, medium for the invisibility of tax breaks (US), medium for closures (local elections).
- **Mechanic.**
  1. When family tax breaks arrive as a lever, give them the same budget cost as a benefit but a weaker approval effect.
  2. An income test on a benefit saves money and creates a resentful group just above the line.
  3. Services react slowly and are noticed mostly when they get worse.
- **Needs.** 1 fits today. 2 needs groups finer than thirds or a row from the test's strictness to the middle third. 3 fits today with a `threshold` row.
- **Between countries.** The evidence is from single countries (Poland, US, Denmark, Sweden). Tax breaks matter more where welfare runs through the tax system, as in the US case [32].
- **Scenario data or rule.** Data: the size of each row. Rule: none new.
- **Leaning.** 1 and 2 early, when benefits gain detail: they are pure public finance. 3 later.

## V15. Turnout

- **Finding.** Sudden money trouble lowers turnout, mostly at the bottom of the income scale (Germany) [35]. In a Czech case, unemployment and debt go with staying at home, while pensioners and entrepreneurs vote more [36]. Cash transfers bring non-voters to the polls (Poland, V14). No Hungarian figures by livelihood or income were found, which confirms the gap noted in the voters spec.
- **Strength.** Medium on direction, none on sizes for Hungary.
- **Mechanic.** Extends "Modelled turnout": the combinations' weights become share × turnout, with pensioners high and people out of work low, and turnout rises with strong feeling either way.
- **Needs.** New logic, small, in the vote formula; one turnout number per group in the data. The numbers would be the designer's estimates.
- **Between countries.** Very large. In 19 rich democracies the gap between rich and poor ran from 6 points in favour of the *poor* (Denmark, 1977) to 31 points in favour of the rich (US, 1988); the welfare state explains part of it [75]. Enforced compulsory voting, as in Australia or Belgium, raises turnout [76]; whether it then changes spending is disputed, and an Austrian study found no effect [76].
- **Scenario data or rule.** Data: turnout for every group, about equal under enforced compulsory voting. Rule: weight = share × turnout.
- **Leaning.** Later. It strengthens gifts to pensioners, and the player would need one more explanation of the result.

## V16. Trust in government

- **Finding.** Trust goes with support for reforms, chiefly for ones that ask a sacrifice now for a gain later [37]. A set of four UK experiments and 19 years of Swiss data finds that changing trust does almost nothing to people's preferences on redistribution [38].
- **Strength.** Weak as a cause.
- **Mechanic.** A trust meter that makes unpopular moves cheaper. It snowballs: trusted governments can do more and become more trusted.
- **Needs.** A variable fits today; making it change prices of political capital is new logic.
- **Between countries.** Not looked at by country.
- **Scenario data or rule.** None, as the leaning is never.
- **Leaning.** Never as a general meter. Broken pledges (V7) cover the useful part.

## V17. Do voters forgive bad luck from abroad?

- **Finding.** One line of research says voters compare their economy with other countries', so a shared slump is partly forgiven. Another team disputes it, and the exchange is unresolved [39]. The Swedish study fits forgiveness: voters credited the tax cut and did not blame the government for the 2009 slump [3].
- **Strength.** Contested.
- **Mechanic.** During the export slump, blame for pay and jobs is reduced, or growth abroad is shown beside the country's own.
- **Needs.** Showing it is screen only. Reducing blame is a row from growth abroad to approval, which fits today.
- **Between countries.** Tests in Greece and Belgium find that voters who see their government as constrained from outside do **not** judge it more mildly [77].
- **Scenario data or rule.** Data: the size of the row from growth abroad. Rule: none new.
- **Leaning.** Later. Showing the comparison is worth more than the mechanic.

## What differs by country

Six political differences change how such a game plays. Countries are examples of a type, not suggestions for scenarios.

1. **Who can lose office, and when: presidential or parliamentary.** Presidents are elected directly, start with bigger honeymoons and fade faster [72]; their results swing about twice as much [71]. *Examples:* the US, Brazil and Mexico against Germany and Sweden (from memory). *In the game:* a parliamentary government can fall early if partners leave; a president stays, but may face a hostile legislature.
2. **What winning means: majoritarian or proportional.**
   - UK: a majority of seats (412 of 650) on 33.7% of the vote in 2024 [78]. Only 2 of 24 general elections since 1922 gave the leading party a majority of votes [79]. Canada is similar [79].
   - Proportional systems usually end in coalitions; the Netherlands and Belgium are known for long talks to form one [80].
   - Majoritarian countries spend less and have smaller welfare states and deficits; proportional ones have more coalitions, and these spend more [81].

   *In the game:* "more than 50% of votes" fits a two-way race or a run-off. It is wrong for most countries.
3. **How long, and whether the date is fixed.** Three years in Australia, New Zealand and Mexico's lower house, four in Germany and Norway, five in France and Italy [82]. Norway's parliament cannot be dissolved early [83]. In Europe about 40% of elections come early [84]. *In the game:* term length changes everything with a delay: a reform that takes three years cannot pay off in a three-year term.
4. **Who holds the levers: federal or unitary.** Regional and local governments made 76% of public spending in Canada in 2016, against under 8% in Greece and Ireland [85]. Shared power also blurs blame [68]. *In the game:* in a federal country some levers are not the player's, or work through grants.
5. **Which outside rule binds.** By the end of 2024, 122 economies had a fiscal rule; 67 only national ones, 21 only supranational ones and 34 both [86]. On average only about 60% comply [87]. *Examples:* EU members answer to common rules, Switzerland and Chile to their own [87], and countries under an IMF programme to a lender. US states with strict balanced-budget rules cut deeper in recessions [88]. *In the game:* the same mechanic, a limit with a consequence, with other numbers and another enforcer. This extends "Fiscal rules".
6. **Who votes** (V15): turnout by group, and whether voting is compulsory.

**What the voter model already takes from data:** the layers and groups, the share of each combination, every approval row, each group's starting approval, the length of the term, turns per year, the steepness of the vote curve and political capital. All were found in `sim/schema.ts` and the Hungary folder.

**What is fixed in code today:**
- winning means more than half of the votes (`hasWon` in `sim/election.ts`), and the screens state "More than 50%" in their own text;
- 50 is the middle of the support curve;
- everyone votes, and there is one government and no rivals or partners;
- the election comes only at the end of the term.

**What a second scenario would need** (leaning):
1. The winning line as data, for example 50% for a run-off, about 40% for a majoritarian system, or a line that depends on partners. The 40% is an illustration, not a finding. This is the smallest change with the largest effect.
2. Turnout by group as data, with 100% as the default.
3. Its own approval sizes and starting shift. Hungary's were tuned to start at a tie and will not carry over.
4. Later, and only if the scenario calls for it: partners, and an election before the end of the term.

# Part B: design practice

## G1. Depth against complexity

**Verdict.** A new variable earns its place when it changes a decision the player already makes, or creates a new one, and when the player can see that it did. Variables that only make the model more realistic cost attention and give nothing back. The practical test is about what reaches the player's mind, not what is in the code.

- **What the player cannot perceive has no value.** Players build their own model of the game by watching it; anything that never reaches that model is lost. Choose the smallest representation that supports the experience, and compare each new system with not building it (Sylvester) [40]. *Here:* a new variable needs a visible cause, a visible effect and a group that cares, or it stays out.
- **There are three kinds of complexity:** understanding a thing, keeping track of everything on the table, and choosing well. Newcomers are hurt by the first two and do not see the third (Rosewater) [41]. *Here:* prefer new links between known figures to new figures. A 21st variable is tracking; a trade-off between two known ones is strategy.
- **Creep is the normal state.** Each addition is small, but together they raise the entry barrier, while experienced players keep asking for more. The cure was to decide *where* complexity may sit, not to remove it (Rosewater) [41]. *Here:* the nine key figures and the first screen stay simple; depth goes behind a click.
- **Give a thing an obvious use and a hidden deeper one** (Rosewater, "lenticular design") [42]. *Here:* VAT reads as "raises money", and later as "hits the poor through prices".
- **Too much stuff hides decisions.** A rough limit of about twelve options a player can hold in mind (Johnson; a rule of thumb, not a measurement) [43]. *Here:* phase 1 already has 12 policies. The next ones need grouping, or have to appear over time.
- **Clarity outranks cool ideas.** If testers could not grasp an idea it was cut (Ma) [44].
- **Signs of too many knobs (own, from the above):**
  - levers nobody moves in most games;
  - two levers with the same effects;
  - variables whose panel is never opened;
  - causes that all round to "almost nothing";
  - testers who cannot say why they lost.

  The first two can be measured with the headless runner, the last one only with people.

## G2. Events and dilemmas

**Verdict.** Events are the cheapest source of variety, because they add content without adding rules. They work when the state of the country causes them, when the player saw them coming, and when each answer costs something. No source gives a measured best frequency.

- **Events add variety without new rules to learn** (Johnson) [45]. *Here:* a good first step of content growth, as long as events push existing variables through ordinary effects.
- **Structure: trigger, requirements, effects.** When the trigger fires, unsuitable events are dropped and one is drawn from the rest. Events are loosely tied: one leaves a mark that another checks later, so chains arise without a script (Johnson) [45]; short pieces unlocked by tracked values are easy to add to safely (Short) [46]. *Here:* conditions on variables, situations and past choices, written in YAML. The draw uses the seeded generator.
- **Surprise belongs in the event, not in its result.** "The direct result of each of your decisions needs to be clear" (Johnson) [45]. *Here:* each answer shows its direct effects in the preview's present wording.
- **Randomness before a decision is fair, after it is not.** Randomness that arrives too late to plan around works like the unfair kind (Burgun) [47]. Others defend some luck after the decision; see Conflicts. *Here:* announce trouble a turn or two ahead ("exports are weakening"), and let the player prepare.
- **Hidden bad luck looks like cheating.** Fairness is judged by perception, and random events that hurt the player are the riskiest kind (Johnson) [48]. *Here:* show the condition that raised the risk. The panel's sentence on where a situation starts already does this.
- **Set up trouble with hints** and keep few steps between the beats; choices sharpen when they compete for the same scarce thing (Solski) [49]. *Here:* an event that asks for money must compete with the plan of the same turn.
- **A decision is dull if one answer is always taken** or if the choice is random. Good ones depend on the situation, trade short against long term, and last (Meier) [50]. *Test for each dilemma (own):* name a state of the game in which each answer is best. If one answer has none, drop the event.
- **How often?** Too many complex decisions in a row overwhelm, and trivial ones bore (Meier) [50]. One large strategy game turned messages that need no answer into quiet notices, and traced a flood of one event to a missing cooldown [51] (summary only). *Leaning (own):* at most one dilemma per quarter and none in many quarters, so about four to six in 16 turns; every event has a cooldown; news without a choice goes in the "This quarter" box, not in a window.

**Mechanically new for the engine:** an event list with conditions, a draw, a pending choice that belongs to the player's actions (so saves still replay), and one-off or timed pushes. Today's situations cover the conditions and lasting pushes, but not one-off pushes or choices.

## G3. Pacing over 16 turns

**Verdict.** A fixed, known end invites a last-turn spree, and delayed effects make the last turns empty for anything else. Both are present in the game now. The remedies are to make late gifts arrive late, to make the final state count, and to give each third of the term a different question.

- **A known last turn turns into arithmetic.** Moves that are normally poor become strong. A special ban for the last round works but adds a rule and is inelegant (Engelstein) [52]. *Here:* prefer delays that already belong to the model (V8, option 1) to a rule such as "no changes in turn 16".
- **The early game is loved for discovery, and late turns become chores.** Fewer than half of the games of one long-running strategy series were finished. The answer was to break the game into chapters, each with its own freshness (Beach) [53]. *Here (own):* year 1, find out what was inherited; years 2 and 3, reform and trouble; year 4, the campaign. The four budget years are natural chapters, which fits the backlog's "Yearly budget round".
- **Late games get easy because problems stay solved** and voters judge levels, not direction (a developer in this genre; the general lesson only) [54]. *Here:* wear of office (V6), voters who get used to things (V3), and new problems that grow out of old solutions.
- **People handle delays badly.** In a well-known management experiment players ignored what was already on its way, and blamed outside events for swings they had caused themselves (Sterman) [55]. *Here:* a visible list of "still on its way" ("health spending from turn 3: half has arrived") may be the most useful screen addition of all. The engine already knows the numbers.
- **Early mistakes can ruin the later game,** so irreversible early choices need care (Meier) [50].

## G4. Difficulty, balance and reasons to replay

**Verdict.** Expect a dominant strategy; look for it by machine; judge by feel whether it matters. Give difficulty through openly stated starting conditions rather than hidden help, and give a yardstick other than winning.

- **Players optimise the fun away.** One best strategy removes choice, and the best cure is a cost that grows with use. Not every exploit needs fixing: ask whether it drowns out other ways to play (Johnson) [56]. *Here:* the price ladder for large moves already does this within one turn, not across turns.
- **Restricted play:** measure how much a player loses when one option is forbidden or always used (Jaffe and others) [57]. *Here, ready for the balance runs:* for every policy, find the best result with that policy frozen. If freezing one costs a lot, it is too strong; if it costs nothing, it is useless. This is the cheapest test of "raise VAT, pay pensions" and of the last-turn spree.
- **Track picks and wins, and still watch people.** "Numbers are really useful but they're not telling us how things feel." In a solo game options need not be equal, only worth choosing sometimes (Giovannetti) [58].
- **Watch margins, not only wins,** and compare the same figures before and after each change [54].
- **Hidden help breaks the spell once noticed,** and players want to feel progress against a fixed standard. Let them choose the challenge, or add modes that change *how* one plays (Johnson) [59]. *Here:* difficulty as named starts ("inherited debt", "slump ahead"), not a secret multiplier.
- **Grade a game that can always be finished** (Johnson) [59]. *Here:* a report beside the election result: the debt left behind, poverty, pledges kept. A narrow loss with sound finances then means something. Extends "Other endings".
- **Interest dies once the system is mastered** and no longer resists (the "Chick parabola", Johnson) [60]. *Here there is no opponent, so varied starts and seeds have to do that work:* the four growth paths are a beginning, and other scenarios and events add to it.
- **Too little variety in set-ups** is among the classic mistakes of strategy games (Johnson) [43].

## G5. Feedback, explanation and learning

**Verdict.** The game's exact list of causes is its strongest asset, and the literature backs it. Teach at the moment of need, not up front. Claims that budget games teach are mostly unproven.

- **No black boxes.** An interface needs two levels, one that teaches and one for reference (Johnson) [43]. *Here:* a short sentence first, the full list of causes behind it.
- **Lean towards too much information rather than too little,** and always acknowledge a choice; the worst is to "just move on" (Meier) [50].
- **Showing beats describing** (Ma) [44]. *Here:* show a policy's reach on the figures themselves (small arrows while the slider moves) rather than in text only.
- **Tutorials pay only in complex games.** With 45,000 players in three games, they raised play time by up to 29% and progress by up to 75% in the most complex one and did almost nothing in the two simpler ones. Help given at the moment it was needed did better there than a manual up front [61]. *Here:* the game is on the complex side, so short tips in the first turns are worth it, a manual is not.
- **Budget games:**
  - No controlled study of what players learn was found for the best-known one. Its makers report surprise at what policies really cost, and some changed minds at events: anecdotes [62]. They also have players **choose goals before policies**.
  - In an experiment with a city budget, people who started in surplus left it alone, while those who started in deficit did more. A prompt about the leftover surplus changed behaviour, and spending was touched less than revenue [63]. *Here:* the starting position and the wording steer players strongly.
- **Simulation games teach modestly:** gains of about 0.3 standard deviations, better with other instruction, several sessions and groups [64]. *Here:* a look back after the election is the natural place to learn ("what cost you the vote").

## G6. Growing in small releases

**Verdict.** Written practice agrees on principles, not on a proven order; no comparative study was found. The order below is my reading.

- **Keep the majority familiar.** A rule of thumb from a long-running series: one third unchanged, one third improved, one third new (Meier) [65].
- **Ship controversial rules as switches,** test on a separate track, and learn early while there is time (Johnson's postmortem) [66]. The price was heavy: ten big updates pulled the team away from long-term work [66]. *Here:* a new mechanic that can be switched off per scenario in the data can be compared in the balance runs with and without it.
- **Cut ruthlessly** what did not work (Meier) [50]. *Here:* let each round of additions also remove or merge something.
- **Leaning on the order (own):**
  1. Close the known holes: the last-turn spree, doing nothing, what is still on its way.
  2. One new kind of decision: pledges.
  3. Events that use existing variables only.
  4. Depth in one system, public finance: visibility of taxes, benefits with or without an income test, brackets.
  5. Breadth: more policies and groups.
  6. Politics: factions, turnout.

  Breadth comes late because every new policy multiplies the rows to balance, while the first three steps make existing content matter more.
- **What tends to go wrong:** new content while old balance problems stay open, and too many half-finished systems. The sources for this were short blog posts seen only in a summary [67].

## G7. Several countries on one engine

**Verdict.** Share the rules and let the starting data make the difference; then give each country one or two things that really change the plan. Sources here are thin: no study or talk was found on how many scenarios a small team can balance, and none on assumptions of a first scenario leaking into an engine. Those two points are my own reasoning.

- **A common template with local variations.** One large strategy team built the same basic set of political groups for all countries and varied it per country [89] (summary). *Here:* keep common group types (pensioners, public employees, income thirds) so rows can be compared, and let a scenario add, drop or rename groups.
- **A scenario feels different when it breaks a rule, not when its numbers move.** A studio known for uneven factions has each one break at least one major rule, and accepts that the game "will probably not be very well balanced" (de Waubert) [90]. *Here:* a currency the player does not control, a needed partner, a three-year term or a spending rule each changes the plan. A different VAT rate does not. The price: the same source notes that such differences can intimidate newcomers.
- **Test for a re-skin (own):** play the first scenario's best strategy in the second. If it still wins, the second is a re-skin. The headless runner can do this.
- **Generalise from examples, not from guesses.** A rule of a game-studio founder is that generalisation takes three examples (Zimmerman) [91] (summary); another developer warns that early generalisations are "often wrong" and then hard to undo [92]. *Here:* do not build a system for all electoral systems now. Make the winning line data when the second country is chosen, and coalitions when a country needs them.
- **Plain, standard data files pay off.** One series' lead designer argues for non-proprietary formats because others can then build tools, and credits openness to change for its many scenarios (Johnson) [93]. *Here:* YAML and CSV already do this.
- **How first-scenario assumptions leak in (own).** Places to look:
  - text in the screens that states a rule as a fact ("More than 50% wins");
  - ranges and thresholds set around one country's figures, such as a debt crisis level that is normal elsewhere;
  - currency, and units such as billions;
  - "other revenue" and "other spending" lines that hide what is large in another country;
  - approval sizes tuned to one starting point.
- **A cheap guard (own):** a rough second country with real published figures, never released, loaded by the tests. Toyland already plays this part for the engine, but as a made-up country it cannot show whether real figures fit.
- **How many (own guess):** two or three well-tuned countries before more. Each one multiplies the balance runs, the research and the upkeep whenever a mechanic changes. Named starts inside one country ("inherited debt") are cheaper variety.
- **Choose the second country for contrast,** not for likeness: another term length, another winning rule and another outside constraint show the engine's hidden assumptions fastest (own).

# Conflicts between sources

| Question | One side | Other side |
|---|---|---|
| Voters' memory | Election year counts most [4] | First year counted most [3] |
| Losses against gains | Little asymmetry [7] | Only downturns count [8] |
| Budget cycles in old democracies | Vanish [17] | Still found; overall small [14] |
| Budget cycles, rich against poor countries | Larger in developing countries (Philips) | No difference after correcting for publication bias (Mandon and Cazals), both as cited in [14] |
| Taxes or cuts | Taxes cost votes [20] | Cuts bring unrest, taxes do not [21] |
| Honeymoon | None on average in parliamentary systems [9] | Larger for presidents and single-party prime ministers [72] |
| Clear responsibility and the economic vote | Matters [25] | Changes little [70] |
| Outside constraints soften blame | Expected by theory | Not found in Greece or Belgium [77] |
| Trust | Helps some reforms [37] | Almost no causal effect [38] |
| Forgiving shared slumps | Yes | Disputed [39] |
| Luck after a decision | Does not belong in strategy games [47] | Can improve a game if tuned (Brown, summary) |

- **Taxes against cuts may not be a real conflict:** votes and street protest are different reactions, and a game can show both (own).
- **Hidden property tax.** The present abstract says a one-standard-deviation rise in payment through the mortgage *lowers* tax rates by about one standard deviation. A commentary on the first version reports a *rise* of 0.46 mils and a paper that ties lower visibility to higher rates [27]. The paper itself could not be opened. Do not use its sign; the toll study stands on its own.
- **Unrest paper, early draft against print.** The 2011 draft found similar reactions in democracies and autocracies; the summary of the 2020 version says the link appears only in democracies. Use the printed one.

# Unverified

- Papers seen only as abstracts or summaries, which are most of Part A. **Read in part:** Healy and others (Sweden), Ponticelli and Voth, Finkelstein, de Haan and others, Gromadzki and others.
- The 3.7% figure for Hungary comes from a search summary of the paper's abstract; the page refused access. It matters to the game, so check it before use.
- Most of the cross-country part: the sources marked (summary) below. The examples of presidential and parliamentary countries are from memory, as is Mexico's place among them.
- The term lengths come from an encyclopedia list. Canada, given there as four years, was left out because early elections are common.
- No source was found on how many scenarios a small team can balance, or on assumptions leaking from a first scenario.
- Evidence outside Europe, North America and Latin America is thin. Nothing here covers Asia or Africa by itself.
- No size in votes was found for: broken pledges, strikes, wear of office per group, or late gifts in Hungary.
- No evidence on visibility for Hungarian taxes.
- The talks by Meier, Giovannetti and Solski were read as written reports, not watched. Jaffe's method and Sterman's experiment were seen as abstracts or summaries.
- The cooldown and quiet-notice examples [51]: both pages failed to load.
- No source with data on how often events should fire. The four to six per term is my guess.
- That fading and asymmetry can be written with two rows was reasoned from the documentation, not run.

# The ten to look at first (leaning)

1. **Late gifts arrive late** (V8, option 1): a phase-in on approval rows from policies. One data change to test.
2. **"Still on its way" list** (G3): makes delays understandable. Screen only.
3. **Restricted-play runs** (G4): freeze each policy in turn, and find dominant and useless levers before adding more.
4. **Wear of office** (V6): a named slow drift, so doing nothing does not win.
5. **Pledges chosen at the start** (V7): a new kind of decision and a second yardstick.
6. **Strike wave after deep cuts** (V10): well evidenced, nonlinear, about the budget.
7. **Voters who get used to things** (V3): two rows, with item 1.
8. **Events from existing variables,** announced ahead, each answer with a cost (G2).
9. **Visible and hidden taxes** (V12): a rule for every new tax.
10. **End report** (V8 option 3, G4): the bill left to the next government, beside the vote.

None of the ten is tied to one country. For a second country, the winning line and turnout as scenario data come first (What differs by country).

# Warnings: how added depth has made games worse

- **Systems nobody perceives.** Simulation that never reaches the player's own picture of the game has no value, however elaborate [40].
- **Creep.** Every addition was reasonable, and together they kept newcomers out [41].
- **Stuff in place of decisions.** More options, fewer interesting ones [43].
- **Chores.** Decisions that were interesting once become clicks when repeated, and players stop before the end [53].
- **Free, repeatable bargaining.** Players wore themselves out haggling with a system that cost nothing to retry; it was replaced by events [45]. *Here:* the slider plan with a live preview must never show the exact outcome, which is the present rule.
- **Event floods.** Players learn to click them away [51] (weak source).
- **Hidden helpers.** Secret difficulty adjustment covers a fault in the model and breaks trust when found [54] [59].
- **Scripts.** Fixed scenarios take over from the player's own decisions [43]. Event chains should follow from the state of the country.
- **Special rules for the last turn.** They fix one hole and add a rule to learn [52].

# Sources

All looked up on 2026-12-23.

**Voters and politics**
1. Bochsler and Hänni, LSE EUROPP blog on their article: https://blogs.lse.ac.uk/europpblog/2018/05/01/why-voters-in-emerging-democracies-are-more-reliable-than-we-thought (page)
2. Study of eleven Central and Eastern European countries, 2016: https://reference-global.com/download/article/10.1515/pce-2016-0012.pdf (summary)
3. Healy, Persson and Snowberg 2017, Digging into the Pocketbook: https://gup.ub.gu.se/file/208459 (read)
4. Healy and Lenz 2014: https://ideas.repec.org/a/wly/amposc/v58y2014i1p31-47.html and https://news.berkeley.edu/2014/01/28/study-looks-for-reason-solutions-for-voters-short-term-view-of-economic-returns-when-casting-their-ballots (summary)
5. Singer 2011, Who Says "It's the Economy"?, Comparative Political Studies 44: 284–312: https://data.gesis.org/gesiskg/resource/bibsonomy-singer2010economy (summary; the link is a catalogue entry)
6. Bojar and Vlandas 2021: https://journals.sagepub.com/doi/10.1177/0032329221989150 and https://ox.ac.uk/node/5522975 (summary)
7. Park 2019, Punishing without rewards?: https://repository.essex.ac.uk/27767/ (abstract)
8. Public Choice study of over 400 elections: https://link.springer.com/doi/10.1007/s11127-014-0205-z (summary)
9. Müller and Louwerse 2020, the electoral cycle effect: https://ideas.repec.org/a/cup/pscirm/v8y2020i4p795-802_14.html (abstract; the four points and the 25,000 polls from a summary)
10. Naurin, Soroka and Markwat 2019, Asymmetric Accountability: https://api.isr.umich.edu/?p=198685 (summary)
11. Markwat 2021, dissertation on pledges: https://gupea.ub.gu.se/handle/2077/68335 (abstract)
12. Thomson and others 2017, pledge fulfilment: https://ideas.repec.org/a/wly/amposc/v61y2017i3p527-542.html (abstract)
13. Gromadzki, Sałach and Brzeziński 2022, child benefit in Poland: https://ibs.org.pl/app/uploads/2022/01/IBS_WP_2022_02.pdf (read)
14. De Haan, Ohnsorge and Yu 2024, which also reports the reviews by Philips 2016 and by Mandon and Cazals 2019: https://crawford.anu.edu.au/sites/default/files/2025-04/01_2024_de%20Haan_Ohnsorge_Yu.pdf (read)
15. Political budget cycles in Hungary and the Visegrád countries, CEU: https://research.ceu.edu/en/publications/political-budget-cycles-in-hungary-and-the-visegrad-countries/ (summary)
16. Halász 2014, Hungarian state spending: https://ideas.repec.org/a/aka/soceco/v36y2014i2p263-283.html (abstract)
17. Brender and Drazen, new and established democracies: https://www.nber.org/system/files/working_papers/w10539/w10539.pdf, and their later paper: https://www.nber.org/papers/w12190.pdf (summary)
18. Schneider and Troeger 2012, quoting Alt and Lassen 2006 on transparency: https://warwick.ac.uk/fac/soc/economics/research/centres/cage/manage/publications/85.2012_troeger.pdf (read; the finding itself second-hand)
19. Schleiter and Tavits, voter reactions to incumbent opportunism: https://www.politics.ox.ac.uk/publication/voter-reactions-incumbent-opportunism (summary)
20. Alesina, Ciminelli, Furceri and Saponaro, Austerity and Elections: https://ideas.repec.org/p/cpr/ceprdp/18859.html (abstract); the point on good times: https://cepr.org/voxeu/columns/austerity-and-elections (summary)
21. Ponticelli and Voth 2020, Austerity and anarchy: https://www.kellogg.northwestern.edu/faculty/ponticelli/files/Ponticelli_05_AusterityAnarchy_JCEC.pdf (read)
22. Hamann, Johnston and Kelly 2016, electoral effects of general strikes: https://stars.library.ucf.edu/scopus2015/4703 (abstract)
23. Hamann, Johnston and Kelly 2013, concessions: https://stars.library.ucf.edu/facultybib2010/2549 (abstract)
24. Veto players and consolidation in 16 OECD countries; which of two results from the same search carries the finding was not checked: https://link.springer.com/article/10.1007/s11127-016-0373-0 or https://link.springer.com/content/pdf/10.1007/s11127-020-00831-4.pdf (summary)
25. Royed, Leyden and Borrelli 2000, clarity of responsibility: https://ideas.repec.org/a/cup/bjposi/v30y2000i04p669-698_21.html (summary)
26. Finkelstein 2009, E-ZTax: https://economics.mit.edu/research/publications/ez-tax-tax-salience-and-tax-rates (read)
27. Cabral and Hoxby 2012, The Hated Property Tax: https://econpapers.repec.org/RePEc:nbr:nberwo:18514 (abstract, raw text checked); commentary on the first version: https://www.econlib.org/archives/2012/12/the_more-visibl.html (read)
28. Dollery and Worthington 1996, review of fiscal illusion: https://econpapers.repec.org/RePEc:bla:jecsur:v:10:y:1996:i:3:p:261-97 ; the verdict "mixed" as reported in https://www.ifn.se/media/onknutgc/reprint2011-29.pdf (summary)
29. Bremer and Bürgisser, Do citizens care about government debt?: https://research.ceu.edu/en/publications/do-citizens-care-about-government-debt-evidence-from-survey-exper/ (summary)
30. Roth, Settele and Wohlfart, beliefs about public debt: https://www.econ.ku.dk/cebi/publikationer/working-papers/CEBI_WP_05-20.pdf (abstract, from the paper's own text)
31. Roost and Gassmann 2024, targeting in Poland: https://cris.maastrichtuniversity.nl/ws/files/221346865/wp2024-028.pdf (abstract, from the paper's own text)
32. Mettler, the submerged state: https://news.cornell.edu/node/270094 (summary) and https://scholars.org/sites/scholars/files/ssn_key_findings_mettler_on_why_americans_cant_see_government.pdf (read)
33. School and hospital closures in Denmark: https://blogs.lse.ac.uk/europpblog/2023/10/04/how-school-and-hospital-closures-affect-political-support (summary; the figures may come from another paper in the same search)
34. School-closure proposals in Sweden, from the same search; which link carries it was not checked: https://link.springer.com/content/pdf/10.1007/s11109-024-09936-8.pdf (summary)
35. Acute financial hardship and turnout, Germany: https://cambridge.org/core/product/5B5A872CA63098D5B6A3FCC53B9B6C29/core-reader (summary)
36. Friedrich-Ebert-Stiftung 2025, turnout in Central and Eastern Europe: https://library.fes.de/pdf-files/bueros/wien/22217.pdf (summary)
37. Trust and welfare reform, 2023; the link was not matched to the finding with certainty: https://www.cambridge.org/core/product/577784A0A33FA24B4FB17DA7D5C440DB/core-reader (summary)
38. Devine 2024, political trust and redistribution: https://eprints.soton.ac.uk/494806/1/online_version.pdf (summary)
39. Kayser and Peress, Benchmarking across Borders: update and response to Arel-Bundock, Blais and Dassonneville: https://researchconnect.stonybrook.edu/en/publications/benchmarking-across-borders-an-update-and-response/ (summary; the arguments themselves were not seen, and the content of the claim is from memory, unverified)

**Design practice**

40. Tynan Sylvester, The Simulation Dream, 2013: https://tynansylvester.com/2013/06/the-simulation-dream/ (page)
41. Mark Rosewater, New World Order, 2011: https://magic.wizards.com/en/news/making-magic/new-world-order-2011-12-05 (page)
42. Mark Rosewater, Lenticular Design, 2014: https://magic.wizards.com/en/news/making-magic/lenticular-design-2014-03-31 (page)
43. Soren Johnson, 7 Deadly Sins for Strategy Games: https://gamedeveloper.com/game-platforms/opinion-7-deadly-sins-for-strategy-games ; the earlier post with the figure of twelve: https://www.designer-notes.com/?p=40 (page)
44. Justin Ma on interface design, 2018: https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time- (page)
45. Soren Johnson, My Elephant in the Room, part 3: https://www.designer-notes.com/?p=2155 (page)
46. Emily Short, Beyond Branching, 2016: https://emshort.blog/2016/04/12/beyond-branching-quality-based-and-salience-based-narrative-structures/ (page)
47. Keith Burgun, Randomness and Game Design: https://gamedeveloper.com/design/randomness-and-game-design (page)
48. Soren Johnson, Game AI & Our Cheatin' Hearts, 2009: https://gamedeveloper.com/game-platforms/analysis-game-ai-our-cheatin-hearts (page)
49. Przemysław Solski, talk at IGC 2018, report: https://labs.invenglobal.com/articles/6528/igc-2018-empathize-with-numbers-the-process-of-frostpunk-scenario-writing (page)
50. Sid Meier, Interesting Decisions, GDC 2012, report: https://gamedeveloper.com/design/gdc-2012-sid-meier-on-how-to-see-games-as-sets-of-interesting-decisions (page)
51. Developer diaries on event floods: https://admin-forum.paradoxplaza.com/forum/developer-diary/stellaris-dev-diary-368-4-0-changes-part-2.1727417/latest and https://admin-forum.paradoxplaza.com/forum/developer-diary/dev-diary-147-some-words-from-our-game-director.1673686/page-2 (summary; both failed to open)
52. Geoff Engelstein, Phase Transitions, 2023: https://gametek.substack.com/p/phase-transitions (page)
53. Ed Beach on unfinished games: https://gamedeveloper.com/design/firaxis-big-swing-with-civilization-vii-convincing-players-to-actually-finish-their-games (page)
54. Developer blog on balancing longer games, already cited in the voters spec; only its general lessons on balance are used: https://positech.co.uk/cliffsblog/2022/02/24/an-update-on-balancing-democracy-4-for-longer-games (page)
55. Sterman 1989, Misperceptions of Feedback: https://econpapers.repec.org/RePEc:inm:ormnsc:v:35:y:1989:i:3:p:321-339 (summary)
56. Soren Johnson, Water Finds a Crack, 2011: https://www.designer-notes.com/game-developer-column-17-water-finds-a-crack/ (page)
57. Jaffe and others 2012, Restricted Play: https://ojs.aaai.org/index.php/AIIDE/article/view/12513 (summary). It was built for two-player games; using it for a solo game is my adaptation.
58. Giovannetti and Yano on balancing with data: https://gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder (page)
59. Soren Johnson, Designing Games to Challenge Diverse Players, 2010: https://gamedeveloper.com/game-platforms/analysis-designing-games-to-challenge-diverse-players (page)
60. Soren Johnson, AI Fallibility and the Chick Parabola, 2010: https://gamedeveloper.com/game-platforms/analysis-ai-fallibility-and-the-chick-parabola (page)
61. Andersen and others 2012, tutorials: https://grail.cs.washington.edu/projects/game-abtesting/chi2012/ (summary)
62. Lee, Schuele and Sheiner 2019, The Fiscal Ship as a Teaching Tool: https://aeaweb.org/conference/2021/preliminary/paper/si7iE35k (read)
63. Afonso and Mohr 2024, online budget simulations: https://www.sog.unc.edu/blogs/death-and-taxes/designing-public-budgeting-simulations-leveraging-behavioral-insights-enhance-engagement-and (summary; students only)
64. Wouters and others 2013: https://research-portal.uu.nl/en/publications/a-meta-analysis-of-the-cognitive-and-motivational-effects-of-seri/ ; Sitzmann 2011 as reported in a later review (summary)
65. The rule of thirds: https://medium.com/@watsonwelch/sid-meiers-rule-of-thirds-for-sequels-5a1c00ad5ae2 and https://gamedeveloper.com/game-platforms/shirk-sid-meier-s-rule-of-33s-reigns-for-i-civilization-v-i- (summary)
66. Soren Johnson, early-access postmortem: https://www.designer-notes.com/offworld-trading-company-early-access-postmortem/ (page)
67. Short postmortems, for example https://www.wayline.io/blog/roguelike-early-access-retention-postmortem (summary; low authority)

**Added for the international part** (looked up 2026-12-23)

68. Anderson 2006, Economic Voting and Multilevel Governance: https://ideas.repec.org/a/wly/amposc/v50y2006i2p449-463.html (abstract); a later study describes the effect as slight: https://personal.lse.ac.uk/hobolt/Publications/PolBehavior_2013.pdf (summary)
69. Hellwig and Samuels 2008, 75 countries: https://ideas.repec.org/a/cup/bjposi/v38y2008i01p65-90_00.html (abstract)
70. Rules, institutions and the economic vote, West European Politics 2017: https://iro.uiowa.edu/esploro/outputs/journalArticle/Rules-institutions-and-the-economic-vote/9984025664702771 (abstract)
71. Nannestad and Paldam 1999, The Cost of Ruling, working paper: https://repec.econ.au.dk/repec/afn/wp/99/wp99_9.pdf (read). The data end in the 1990s; a 2022 re-test on more countries exists, but its results were not found.
72. Martínez-Gallardo and others 2025, 271 leaders in 40 countries: https://ouci.dntb.gov.ua/works/42BVxKV4 (summary)
73. Cabinets in 17 parliamentary democracies, 1945–1999; which result of the search carries it was not checked, probably https://economics.sas.upenn.edu/sites/default/files/filevault/working-papers/01-041.pdf . A similar 12% for all of Europe since 1945: https://blogs.lse.ac.uk/europpblog/2014/08/13/there-are-important-differences-between-coalition-formation-processes-in-west-european-and-centraleast-european-countries (first: summary; second: page)
74. Chetty, Looney and Kroft, Salience and Taxation: https://www.nber.org/digest/jan08/when-taxpayers-ignore-less-visible-taxes (summary)
75. Bosancianu and Schneider, Welfare States Matter for Democracy: https://openresearch.ceu.edu/server/api/core/bitstreams/1e8076d4-a366-4cec-8da7-de249cc351b2/content (abstract, from the paper's own text)
76. Compulsory voting: https://effectivegov.uchicago.edu/primers/compulsory-voting ; the Austrian study: https://www.cato.org/research-briefs-economic-policy/compulsory-voting-turnout-government-spending-evidence-austria (summary)
77. Kosmidis, Greek survey experiment: https://ora.ox.ac.uk/objects/uuid:06a03d33-a53a-4872-9688-52e66b844872 ; Le Gall and Devine 2022, Belgium: https://eprints.soton.ac.uk/479323/1/Do_perceived_economic_constraints_affect_performance_voting.pdf (summary)
78. Hanretty, single-party majorities on low vote shares: https://www.chrishanretty.co.uk/posts/single_party_majority_limbo/ (page)
79. UK and Canadian elections without a majority of votes: https://wikiwand.com/en/articles/First-past-the-post (summary; which result of the search carries it was not checked)
80. Length of government formation: https://www.pewresearch.org/short-reads/2023/01/25/many-countries-in-europe-get-a-new-government-at-least-every-two-years/ and https://en.wikipedia.org/wiki/Government_formation (summary)
81. Persson and Tabellini 2004: https://econpapers.repec.org/RePEc:aea:aecrev:v:94:y:2004:i:1:p:25-45 (abstract); Persson, Roland and Tabellini 2003: https://haas.berkeley.edu/wp-content/uploads/archive/prt4elrul.pdf (read in part)
82. Term lengths: https://en.wikipedia.org/wiki/List_of_legislatures_by_country (page)
83. International IDEA, Dissolution of Parliament primer: https://www.idea.int/sites/default/files/publications/dissolution-of-parliament-primer.pdf (read in part)
84. University of Limerick paper quoting Schleiter and Tavits: https://citizensassembly.ie/wp-content/uploads/2023/03/FTP-Rory-Costello-PDF-1.pdf (summary; the file refused access)
85. OECD Regions and Cities at a Glance 2018: https://oecd.org/en/publications/2018/10/oecd-regions-and-cities-at-a-glance-2018_g1g94710/full-report/component-46.html (summary)
86. IMF working paper 2025/198, fiscal rules: https://www.imf.org/-/media/files/publications/wp/2025/english/wpiea2025198-source-pdf.pdf.md (summary)
87. IMF staff discussion note 2025/004: https://www.imf.org/-/media/files/publications/sdn/2025/english/sdnea2025004.pdf.md (page)
88. Clemens and Miran on US states: https://mobile.nber.org/conferences/2010/TAPES10/Clemens_Miran.pdf (summary)
89. Developer diary on shared templates: https://www.paradoxinteractive.com/games/victoria-3/news/dev-diary-57-the-journey-so-far (summary)
90. Romain de Waubert, 2018: https://gamedeveloper.com/design/how-imbalance-in-the-i-endless-i-series-led-to-a-new-take-on-the-4x-genre (page)
91. Chris Zimmerman, The Rules of Programming, rule 4: https://oreilly.com/library/view/the-rules-of/9781098133108/ch04.html (summary; the page refused access)
92. A game-engine developer, quoted 2018: https://simonwillison.net/2018/Feb/26/ssygen/ (page)
93. Soren Johnson, posts of 2006 and 2007: https://www.designer-notes.com/category/civ/page/3 (page)
