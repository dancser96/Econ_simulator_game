# Stage 3: answers

**Status:** rounds 1 and 2 (questions E8–E22) the review guide's round (E28–E35) and E36 to E40 were answered on 2026-12-23, and round 6 (E41) and round 7 (E42 to E44) on 2026-12-24. Their outcomes are D-130 to D-144, D-152, D-159 to D-167, D-169 and D-170. E23 to E27 were asked and answered in `plan.md`.
**Related:** `questions.md` (the choices Claude takes, the cautions and the research), `../../docs/design/screen.md` (the spec the answers went into), `../../docs/decisions.md` (the outcomes), `../../docs/roadmap.md` (stages).

Temporary file. The folder is deleted when the designer closes stage 3, after the item-by-item sweep. Each question stands word for word as it was asked, followed by its answer and outcome.

## Round 1, asked 2026-12-23: the first playable screen (questions E8–E21)

Answered on 2026-12-23. The designer's words: "All with defaults, except E13 (option b)".

Stage 3 builds the minimal screen of the scope line: the policy list with adjustable intensity, key figures, voter-group happiness, the budget, political capital, a next-turn button and the election result. Events, dilemmas, art and extra content stay out.

**What the research found, in short**
- The engine runs in a real browser. A small test page loaded Toyland in Chrome, played 16 turns and got the same vote as the command line, to the last digit.
- Hungary's files (`data/hungary/`, written from rounds 1 to 11) load and play. Until round 12 is answered its voters do not react, so the vote stays at exactly 50%.
- The game needs no new package to run. Every package proposed below is for checking the code only (E21).

**E8. Which country does "New game" open?**
Hungary's economy, budget and twelve policies already work in the engine. Its voters, the three situations and the interest rule wait for round 12 of the content chat. Toyland is complete, but its numbers mean nothing.
- a) **Hungary, with Toyland reachable through the web address.** You play the real game at once, with a line on screen saying that voters do not react yet. When round 12 is in the data files, they do, with no change to the screen. Toyland stays for testing the parts Hungary lacks.
- b) **A menu with both.** Fits once there are two countries worth playing. Today it advertises a test dataset.
- c) **Toyland only, until Hungary is complete.** Everything reacts from day one, but you would judge the game on numbers that mean nothing.

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** "New game" opens Hungary, Toyland is reachable through the web address, and the screen says that voters do not react yet. D-130, owned by `docs/design/screen.md`.

**E9. On which screens must it be comfortable to play?**
- a) **Computer first, and it folds into one column on a phone.** The blocks stand side by side on a wide screen and under each other on a narrow one. This costs little if every block is built for it from the start, and much more if added later. The phone version is usable, not polished.
- b) **Computer only.** Slightly quicker. Opening the game on your phone then means zooming and sideways scrolling.
- c) **Phone first.** Right if you will mostly play there. The wide screen then wastes space, and comparing many figures at once is harder.

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** The screen is made for a computer first and folds into one column on a phone. D-131, `docs/design/screen.md`.

**E10. What is on the main screen, and in what order?**
[Decided: the balance, the debt and the interest bill are always on the main screen.]
- a) **One page.** A strip that stays at the top holds the date, the turn (3 of 16), political capital, the balance, the debt, the interest bill and the next-turn button. Below it: policies, then key figures, then voter groups. On a wide screen these are three columns. Details open in a panel when you click something.
- b) **Tabs** for budget, society and voters. Each page is calmer, but you cannot see a policy and its result together. It suits a game with far more content than 12 policies.
- c) **One page with everything open,** all 20 variables and every detail. Nothing is hidden, and nothing stands out.

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** One page: a strip that stays at the top, then policies, key figures and voter groups, with details in a panel. D-132, `docs/design/screen.md`.

**E11. Which figures count as key figures?**
Hungary has 20 simulated variables besides the budget. [Decided: the three collected tax shares show on the tax's own page, not among the key figures. Growth abroad shows as a yearly rate.]
- a) **Nine in view, the rest one click away.** GDP, unemployment, average net earnings, inflation, poverty, share in good health, PISA score, registered crimes and growth abroad. The others sit under "more figures", grouped by theme.
- b) **All of them, grouped by theme.** You miss nothing, but the screen gets long, especially on a phone.
- c) **Only the ones that moved most this turn.** Short, but the list changes every turn and you lose sight of a figure you were watching.

Recommendation and default: **a**. Swap any of the nine as you like. They are the outcomes voters judge plus the two growth figures; police, doctors and teachers' pay are the means to them.

**Answer:** default (a)

**Outcome:** Nine key figures are in view and the others sit under "more figures", grouped by theme. D-133, `docs/design/screen.md`.

**E12. May the data files gain four fields that only the screen reads?**
The screen must work with any country, so it cannot contain "GDP" or "poverty" in its code. Today the files do not say which figures are key, which belong together, or whether a rise is good news. This changes the file format, so it needs your word.
- `theme` on a variable: the heading it stands under, such as "Health".
- `key: true` on a variable: it belongs to the key figures.
- `better: up` or `down` on a variable: whether a rise is good. It is left out where neither is true, and the change then gets no colour.
- `share_of` in `scenario.yaml`: the variable that money is compared with (GDP for Hungary). [Decided: money also shows its share of GDP, as a smaller second figure.]

The options:
- a) **Add all four.** The simulation ignores them, and the loader checks them like any other field.
- b) **Only `key` and `share_of`.** No headings and no good/bad colours; changes show as a neutral arrow. Fits if you would rather not label a rise as good or bad.

Recommendation and default: **a**. Claude proposes `better` for each variable in the review guide, and you correct it.

**Answer:** default (a)

**Outcome:** The data files get `theme`, `key`, `better` and `share_of`, read only by the screen; Claude proposes `better` per variable and the designer corrects it. D-134, `docs/design/screen.md` until the file format is built.

**E13. How do you change a policy, and when does the change count?**
[Decided: every policy moves in fixed steps, and pensions have three named choices. The engine takes all changes of a turn together.]
- a) **Minus and plus buttons, collected into a plan.** Each press moves one step. The change is marked "planned", can be undone freely, and only counts when you press next turn. A button turns grey when political capital does not reach. Pensions show their three choices as buttons.
- b) **A slider, collected into a plan.** Faster for big moves. It is fiddly on a phone for income tax with its 31 positions, and most of its length would be out of reach at any one time.
- c) **Each change is final at once.** One step less to understand, but a slip of the finger costs political capital.

Recommendation and default: **a**. Holding a button down to run through steps is left out until you miss it.

**Answer:** b

**Outcome:** A policy is changed with a slider, collected into a plan that counts at next turn. D-135, `docs/design/screen.md`; how the slider behaves at its edges is E22.

**E14. What do you see about a planned change before you press next turn?**
[Decided: the drawn path of growth abroad is secret, and no forecast of it is shown.]
- a) **Its price and its direct money.** Political capital, and the change in the yearly balance at today's figures. For VAT +1 point the engine's own formula gives +308 billion forint a year.
- b) **The same, plus what it pushes on.** A short list from the effect rows, with direction and timing but no sizes: "Household consumption: down, builds up over 12 months".
- c) **An exact forecast of next turn,** by running the engine once in secret. Precise, but it turns each turn into trying combinations until the numbers look best. From the second year on it would also give away the secret path one turn early.

Recommendation and default: **b**. The money figure is labelled "at today's figures", because the real result differs: that VAT rise improves the next turn's balance by 278, not 308, as people spend less and evade more.

**Answer:** default (b)

**Outcome:** A planned change shows its price, its money at today's figures and what it pushes on, with no forecast. D-136, `docs/design/screen.md`.

**E15. What tells you what happened after a turn?**
- a) **A change next to every figure, plus a short "This quarter" box.** The box lists the situations that started or ended, the three key figures that moved most and the two voter groups that moved most. It stays until the next turn and needs no click.
- b) **Only the change next to every figure.** Smallest to build. You have to scan the page, and a new debt crisis is easy to miss.
- c) **A report page you must close.** Nobody misses it, but it is 16 extra clicks per game, and it hides the figures it talks about.

Recommendation and default: **a**. The box uses fixed sentences with figures filled in. Written news stories would be new content, which the scope line keeps out.

**Answer:** default (a)

**Outcome:** Every figure shows its change and a "This quarter" box sums up the turn. D-137, `docs/design/screen.md`.

**E16. Do you see the expected election result during the game?**
The engine works out every turn what share of the vote you would get today.
- a) **Yes, every turn, to one decimal,** next to the eight groups' approval. You can learn which changes win votes, which is what a first playable version must let you judge.
- b) **Only the groups' approval.** The election keeps its tension. You would have to guess how eight approvals add up through fifteen combinations.
- c) **A rough label,** such as "likely to lose". A middle way, but its limits would be new numbers to tune.

Recommendation and default: **a**. Hiding it later is a one-line change.

**Answer:** default (a)

**Outcome:** The expected vote is shown every turn, to one decimal. D-138, `docs/design/screen.md`.

**E17. How much of "what moved this number" is in the first version?**
The engine records what every effect row added every turn, so the list below is exact, not an estimate.
- a) **A detail panel for any figure you click.** It has one line chart from the start of the term to now, and a list of causes with small bars: how much each one moved the figure since last turn, and since the start. For the balance, revenue and spending the list shows the budget lines instead, because those are sums.
- b) **The chart only.** You see that crime rose but not why. Smaller, but it leaves out what the engine was built to explain.
- c) **The panel, plus a chart of every cause over time and a map of the whole network.** Attractive, but beyond the scope line. Your notebook already charts the causes over time.

Recommendation and default: **a**. The network map goes to the backlog if you want it.

**Answer:** default (a)

**Outcome:** A clicked figure opens a panel with its line chart and its causes, or its budget lines for the sums. D-139, `docs/design/screen.md`.

**E18. What happens to a game when you close the page?**
[Decided: all saving goes through one storage module.]
- a) **It saves itself after every turn, in one slot.** Opening the page offers "Continue" and "New game". The save lives in that one browser: a game started on the computer does not appear on the phone.
- b) **Several named saves.** Useful for comparing strategies. It needs a screen to list, name and delete them.
- c) **No saving.** A term is only 16 turns, but a closed tab loses it.

Recommendation and default: **a**. There is no button to take a turn back; that would make political capital meaningless.

**Answer:** default (a)

**Outcome:** The game saves itself after every turn into one slot, with no way to take a turn back. D-140, `docs/design/screen.md`.

**E19. What does the election screen show?**
[Decided: you win with more than half the vote.]
- a) **The result and a short account of the term.** Won or lost, your share of the vote, the approval of the eight groups at the start and at the end, the same for the key figures and the debt, and a "New game" button.
- b) **Only won or lost, with the share.** The quickest to build, but you leave without knowing which voters decided it.
- c) **A full analysis,** with the fifteen voter combinations and charts of the whole term. Better once the game is fun enough to replay for a higher score.

Recommendation and default: **a**. The result is written in words as well, because a share of 49.96% would show as "50.0%" and still lose.

**Answer:** default (a)

**Outcome:** The election screen gives the result, also in words, and a short account of the term. D-141, `docs/design/screen.md`.

**E20. Do you want a link to play from, before stage 4?**
Stage 4 of the roadmap is publishing the game on GitHub Pages. It is one small workflow file and one setting, so it can be done as soon as there is something to click.
- a) **Pull it into this stage, right after the first version that plays 16 turns.** You can then play from the phone, and every push updates the link. Stage 4 disappears from the roadmap.
- b) **At the end of this stage.** Nobody sees a half-finished page, but you test on the desktop only until then.
- c) **Leave it as stage 4.** The game then runs only on a computer with the project installed.

Recommendation and default: **a**. It needs two things from you: committing and pushing the work so far, and choosing "GitHub Actions" once under the repo's Settings → Pages. Anyone with the address can open the page, so the credit to the statistical office must be on it from the first day.

**Answer:** default (a)

**Outcome:** Publishing on GitHub Pages moves into stage 3, right after the first version that plays 16 turns. D-142, `docs/design/screen.md`.

**E21. May Claude add the packages for checking the screen?**
None of them reaches the player; they run only while building. A new package needs your word.

| Package | What it does |
|---|---|
| `eslint-plugin-react-hooks` 7.1.1 | Catches common React mistakes while Claude writes |
| `@vitest/browser-playwright` 5.1.2, `vitest-browser-react` 2.3.0, `playwright` 1.66.1 | Run one automatic test in a real browser: start a game, change a policy, play to the election |
| `@playwright/mcp` 0.0.88 | Lets Claude open the game, click through it and take screenshots before asking you to play. A settings file, not a package of the project |

- a) **All of them.** The end-to-end test runs in a real browser. Its cost is a slower start of the test run.
- b) **The first and the last row only.** Claude clicks through the game by hand, and no automatic test covers the screen. A later change could break it unnoticed.
- c) **A simulated browser in place of the second row** (`jsdom` with `@testing-library/react` and `@testing-library/dom`). Starts faster and needs no browser, but it does no layout and can pass where a real browser fails.

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** All the listed packages and the Playwright MCP server may be added, at the versions in the table. D-143, owned by `CLAUDE.md` → Tooling once installed.

## Round 2, asked 2026-12-23: the slider's details (question E22)

Answered on 2026-12-23. The designer's words: "E22 default, go ahead and write the plan. Also, like for pensions, the slider does not have to hide the names, the stops should display them as they would display numbers (see reference game)."

**E22. How does the slider behave where it gets awkward?**
[Decided in round 1: a policy is changed with a slider, the change is collected into a plan and only counts at next turn (E13 b). Every policy moves in fixed steps, and pensions have three named choices.]
Three details follow from the slider:
- **Positions political capital does not reach.** The slider shows the policy's whole range. The part you cannot afford this turn is shaded, and the handle stops at its edge. That part shrinks as you plan other changes.
- **Single steps.** A small minus and a small plus button stand at the two ends of the slider. Income tax has 31 positions, so on a phone one position is about a fingertip's tenth wide; the arrow keys also move one step on a computer.
- **Pensions.** Their three named choices stay three buttons. A slider with three stops would hide the names.

The options:
- a) **All three as described.**
- b) **A bare slider everywhere,** with no end buttons and three stops for pensions. Less on screen, but single steps are hard to hit on a phone.

Recommendation and default: **a**.

**Answer:** default (a) for the shaded range and the end buttons; the third detail changed: pensions use the slider too, with three stops, and each stop shows its name where a number would stand.

**Outcome:** The slider shows the policy's whole range, the part political capital does not reach this turn is shaded and the handle stops at its edge, and a small minus and a small plus button stand at the two ends. One kind of control serves all twelve policies. Only the general pattern of labelled stops is taken from the reference game; nothing is copied from it. D-152, owned by `docs/design/screen.md`.

## Engineering choices: stand

The 15 engineering choices listed in `questions.md` were shown with this round and not objected to, so they stand. Choice 6 (a save holds the scenario's folder name, the seed and the actions, and loading plays them again) was pointed out to the designer twice; it is D-144. None of the others has a decision row.

## The review guide's round, asked 2026-12-23: what the play-through left open (questions E28–E35)

Answered on 2026-12-23. The designer's words: "E28-E35 will all go with default."

**E28. Should each country bring its own credit line?**
[Decided: the statistical office is credited on the page from the first day (E20).]
The footer says "Source: HCSO / ksh.hu", with Eurostat and the OECD. That text is fixed in the code, so it also stands under Toyland, whose numbers are made up.
- a) **A `credit` text in `scenario.yaml`,** shown as given. Fits if more countries will come. It changes a file format, which is why it is asked.
- b) **Leave it.** Fits if Toyland stays the only other country and is only for testing.

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** `scenario.yaml` gets an optional `credit` text, shown as given in the footer; the fixed credit lines leave the code. D-159, owned by `docs/architecture.md` (the file format) and `docs/design/screen.md`.

**E29. What should the button say on the last turn?**
At turn 16 of 16 it still says "Next turn". Your last plan still acts before the vote, and nothing says so.
- a) **"Hold the election"** on the last turn. Fits if the end should not come as a surprise.
- b) **Leave it.** One label all game; the strip already says "16 of 16".

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** On the last turn the button reads "Hold the election". D-160, owned by `docs/design/screen.md`.

**E30. Should the "This quarter" box skip very small moves?**
[Decided: it names the three key figures that moved most, measured by the share of their own range (E15, E24).]
In a quiet quarter "Figures that moved most" lists trivia, such as registered crimes up 0.2 on 2,267.
- a) **Leave it** until playtests show whether it bothers you.
- b) **A minimum share of the range,** below which nothing is listed. Fits if it already bothers you; it is one more number to tune.

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** The "This quarter" box stays as it is; whether small moves bother is a question for the playtests. D-161, owned by `docs/design/screen.md`.

**E31. Should a policy's panel say what the policy affects?**
Today you see that only after planning a change, in the preview.
- a) **List its direct pushes for one step up,** in the preview's wording. Fits if you want to compare policies before touching a slider.
- b) **Leave it.** The panel stays short, and planning a change costs nothing and can be undone.

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** A policy's panel lists its direct pushes for one step up, in the preview's wording. D-162, owned by `docs/design/screen.md`.

**E32. Should every name in a list of causes open an explanation?**
A situation's name opens nothing. Nor do the two outside drivers when they appear as causes. "The usual pace of growth" is the confusing one: it raised unemployment by 1.0 point in a played game. Its description in the data says "Stands for ordinary growth. The player need not see it", but the player does see it. The three situations have no description at all.
- a) **Situations and both drivers get a panel** with their description from the data. You write or correct those texts in a short content round.
- b) **Leave them as plain text.** Fits if you would rather not write texts now.

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** Situations and the two outside drivers get a panel with their description from the data; `situations.yaml` gets an optional `description`. The texts are asked in E36. D-163, owned by `docs/design/screen.md`.

**E33. Should the game page show the country's name?**
Only the start page and the election page do.
- a) **In the strip, on a wide screen only.** On a phone the strip is already tall.
- b) **Leave it.** Fits while Hungary is the only real country.

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** The country's name stands in the strip on a wide screen. D-164, owned by `docs/design/screen.md`.

**E34. When should the panel work properly from the keyboard?**
Escape does not close it, and the keyboard focus does not move into it.
- a) **Later:** a backlog item, an accessibility pass before a wider release.
- b) **Now.** Fits if you play with the keyboard yourself.

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** Keyboard handling of the panel is a backlog item, for an accessibility pass before a wider release. D-165, owned by `docs/roadmap.md`.

**E35. One save for all countries, or one each?**
[Reported in the plan as an engineering choice: there is one slot, so a Toyland turn overwrites a Hungary save.]
"Continue" now names the country and the turn, so you see what you would open.
- a) **Keep one slot.** Fits while Toyland is only a test country.
- b) **One slot per country.** Fits once two countries are worth playing.

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** One save slot stays. D-166, owned by `docs/architecture.md` (Saving).

## After the review guide's round, asked 2026-12-23: the new texts and the credit's shape (questions E36 and E37)

Answered on 2026-12-23. The designer's words: "E36 and E37 defaults."

**E36. Are these five descriptions right?**
[Decided: situations and the two outside drivers get a panel that shows their description from the data, and you write or correct those texts (E32).]
The three situations had no description, and the two outside drivers had one written for the data file, not for the player. The texts below are in the data files now, so the new panels are not empty when you play. They name no number, because the numbers live in `effects.csv` and would go stale here. A situation's text also stands in its panel after the situation has ended, under "Off now", so each says "while it lasts". The panel of an outside driver adds "Set from outside. No policy moves it." below the text. Correct any of them; a text you do not mention stays.

1. **Debt crisis:** "Lenders lose trust in the state's finances when the debt grows too large. While it lasts, the interest rate on the debt climbs, and support is lower in every voter group."
2. **Doctor shortage:** "Too few doctors are working for the care people need. While it lasts, health worsens, and support is lower among pensioners and public employees."
3. **Export slump:** "The economy abroad shrinks, and foreign buyers order less. While it lasts, unemployment rises and firms' profits fall, on top of what slower growth abroad already does."
4. **Economy abroad:** "The size of the EU's economy, 2025 = 100. Hungary sells much of what it makes there, so growth abroad lifts growth at home."
5. **The usual pace of growth:** "The growth of an ordinary year, the same every year. As a cause it marks what only keeps pace: pay that rises as fast as usual wins no support, and growth at the usual pace creates no new jobs. Only growth above or below it shows as a gain or a loss."

Default: **all five as written**.

**Answer:** default

**Outcome:** the five texts stand as written in `data/hungary/situations.yaml` and `data/hungary/variables.yaml`. No new decision row: the panels are D-163.

**E37. Is the shape of the credit in `scenario.yaml` right?**
[Decided: each country brings its own credit, a text in `scenario.yaml`, shown as given (E28).]
A text alone cannot carry a link, and KSH asks for a working link to ksh.hu when the credit is shown online (`docs/design/scenario.md`). The first build of E28 lost the link the footer had; a review caught it. It is built now as option a.
- a) **A list of lines, each with an optional link:** `- text: 'Source: HCSO / ksh.hu'` with `url: https://www.ksh.hu` below it. The whole line is the link. Fits if a line never needs a link in the middle of its words.
- b) **One text, plus a separate field** that names the words to turn into a link and the address. Keeps the credit a single text, at the price of a check that the words occur in it.

Recommendation and default: **a**.

**Answer:** default (a)

**Outcome:** the credit stays a list of lines, each with an optional link. D-159, owned by `docs/architecture.md`.

## After the first play, asked 2026-12-23: inflation and the debt (questions E38 to E40)

Answered on 2026-12-23. The designer's words: "E38 to E40 defaults."

You found in play that the debt share rose with a deficit of 2.7% of GDP and inflation at 5.5%. It was a recorded simplification, not a slip in the code: money is in constant prices, and `budget.md` warned that "nothing erodes" the debt. It is fixed in the narrow way: each quarter the debt also falls by inflation times the debt, a quarter of the yearly rate at a time. Hungary's `scenario.yaml` switches it on with one line, `debt_eroded_by: inflation`; deleting the line gives the old behaviour back. Nothing else was changed: no weight, no threshold. The evidence is in `docs/design/budget.md` → Evidence → "Inflation and the debt".

**What it does to the game, measured with no policy change:**

| Path | Debt crisis, old rule | Debt crisis, new rule | Debt after 16 turns, new | Vote, old | Vote, new |
|---|---|---|---|---|---|
| Steady | turn 10 | never | 77.4% of GDP | 36.4% | 49.6% |
| Upswing | turn 11 | never | 74.6% | 38.5% | 51.6% |
| Slowdown | turn 9 | never | 80.5% | 34.4% | 47.5% |
| Downturn | turn 8 | never | 83.5% | 33.0% | 45.3% |

So the game is much easier: the debt crisis (on above 85% of GDP) was the main thing that punished doing nothing, and it no longer comes. On the upswing path a player who does nothing now gets more than half the vote. The three questions below are about that.

**E38. Should the interest rate on the debt follow inflation?**
[Decided: the interest rate is a variable moved by effect rows: the debt's share and the balance push it, and the debt crisis adds 2 points (questions of round 12).]
Today no row links inflation to the rate, so higher inflation cuts the debt and costs only voter approval. In reality lenders ask for more when prices rise, and Hungary's inflation-linked bonds pay it back within a year. Hungary's average rate rose by about 0.3 points for each point of inflation in 2022 to 2024, one to two years later; for today's debt, which is less inflation-linked, a rough repricing model gives 0.2 to 0.5 (own arithmetic of the research, no study gives a clean figure).
- a) **Add one row: inflation → interest rate, 0.3 points per point of inflation, built up over 24 months** (in the file: weight 8.1 over inflation's range of 27 points, phase-in 24). One more point of inflation then takes about 0.6 points of GDP off the debt and adds about 0.2 to the interest bill once built up. Fits if inflation should not be a free way out of debt.
- b) **No row.** Fits if you want to see the plain rule in play first. Inflation then helps the budget more than the evidence supports.
- c) **A stronger row, 0.5 per point.** The top of the range; closer to 2022 to 2024, when more of the debt was inflation-linked.

Recommendation and default: **a**. It is not built yet, because it is a new number.

**Answer:** default (a)

**Outcome:** one row, inflation → interest rate, 0.3 points per point of inflation, built up over 24 months, is in `data/hungary/effects.csv`. D-169, owned by `docs/design/budget.md` (The interest rule).

**E39. Should inflation wear away the whole debt, or a share of it?**
The rule as built erodes all of it. About 29% of Hungary's debt is in foreign currency, which forint inflation does not erode as such. Checked against 2022 to 2025, eroding the whole debt overstates the fall of the debt share by 0.7 to 3.7 points of GDP a year; eroding about 76% to 82% of it would have matched those four years. In the game the whole-debt rule adds 0.9 points of GDP to the debt share in the first year and 0.7 to 0.8 a year after that, when nothing changes (measured on the steady path); reality in 2025 was +0.9, and the Commission expects 77.3% for 2026 with a far larger deficit than the game's.
- a) **The whole debt, as built.** One rule, no extra number. Against b, the debt share ends each year about 0.7 points of GDP lower at today's inflation (own arithmetic: a fifth of 4.4% of a debt of 76% of GDP).
- b) **80% of it:** one more number in `scenario.yaml`. The research's leaning; closest to the check against 2022 to 2025.
- c) **70% of it, "the part owed in forint":** also one more number, and the easiest to explain on the page.

Recommendation and default: **a** for now. The difference between the three is small next to E40, and a share can be added in a few lines when the balance runs ask for it.

**Answer:** default (a)

**Outcome:** all of the debt is eroded, as built. It confirms D-167, owned by `docs/design/budget.md` (Inflation wears the debt away).

**E40. What should press on the budget, now that doing nothing no longer ends in a debt crisis?**
[Decided: the debt crisis switches on above 85% of GDP and off below 80%; the budget is meant to be a constraint the player feels every turn.]
With the new rule a player can also raise spending a good deal before the crisis is in reach. The interest rule still makes borrowing dearer, but slowly.
- a) **Leave every threshold, and look at it in your next games and in the balance runs (stage 5).** Fits because any new threshold picked tonight would be a guess, and E38 already changes the picture.
- b) **Lower the debt crisis's thresholds** (for example on above 80%, off below 76%), so that the slowdown and downturn paths reach it again. A retuned number without playtest evidence.
- c) **A second situation: the EU's deficit procedure**, switched on by a deficit above 3% of GDP for some time. `budget.md` already holds the facts under "Rules that limit borrowing in reality". It is new content and a new mechanic, so by the scope line it belongs in the backlog until phase 1 is fun to play.

Recommendation and default: **a**. If the next games feel too easy, c is the realistic lever, and it would need a small design round.

**Answer:** default (a)

**Outcome:** the debt crisis's thresholds stay; the pressure of the budget is watched in the designer's next games and in the balance runs (stage 5). D-087 stays, with its reason brought up to date; owned by `docs/design/budget.md` (The debt crisis).

## Round 6, asked 2026-12-23: short names for the voter groups (question E41)

Answered on 2026-12-24. The designer's words: "E41. Default".

**E41. Should the voter groups get short names too?** You asked for short names for the figures ("Crime" in place of "Registered crimes per 100,000 people aged 14 and over") and they are built. The eight voter groups were not part of that request, so they are untouched. Five of them are longer than they need to be on a narrow card.

- **(a) Shorten them (default).** Proposed: Pensioners (unchanged), Private employees (now "Employees of private firms"), Public employees (now "Public-service employees"), Business owners (now "Business owners and the self-employed"), Out of work (now "People out of work"), Low income, Middle income, High income (now each with "third"). The old wording moves to the group's description, as it did for the figures. Use this if the cards should read at a glance.
- **(b) Leave them.** Use this if "the self-employed" and "third" must stay in view, because the short form hides who is in the group.

Recommendation: (a), with one caution. "Business owners" drops the self-employed from the name, though they stay in the group; if that bothers you, say "Self-employed and owners" instead. Policy names are already short and stay.

**Answer:** default (a)

**Outcome:** built on 2026-12-24. The groups are named Pensioners, Private employees, Public employees, Business owners, Out of work, Low income, Middle income and High income in `data/hungary/voters.yaml`. A voter group has no description field in the file format, so the old wording went into the `description` of each group's approval figure in `data/hungary/variables.yaml`. Those figures are now named "Approval of private employees", "Approval of public employees", "Approval of business owners", "Approval of people out of work" (unchanged) and "Approval of the low income group", the same for middle and high. The short wording is Claude's; the designer corrects it in those two files. `npm run check` passed after the edit (40 test files, 323 tests). D-170, owned by `docs/design/screen.md`.

## Round 7, asked 2026-12-24: what keeping two designs leaves open (questions E42–E44)

Answered on 2026-12-24. The designer's words: "E42 to E44 defaults".

**E42. What happens to the classic screen?** You decided to keep `control` and `board` side by side and to choose later [question 150: the screen will change a lot anyway as content is added]. The classic screen is the third one, the plain first version. Most of the screen's browser tests run on it, and both designs reuse its parts (the detail panel, the chart, the cause bars).

- **(a) Keep it as the plain base (default).** Nothing changes. It costs nothing while no screen work is done, which is the case for the balance harness. Use this for now.
- **(b) Delete it now.** Its four pages go, and the six browser tests that play on them move to one of the two designs. That is a refactor with nothing to show for it on screen. Use this only if a third look in the list bothers you.

Recommendation: (a). The real cost of two designs comes later: from wave A on, every new piece of screen is built twice, three times with classic. I would ask you to choose one before the first wave's screen work is built.

**Answer:** default (a)

**Outcome:** the classic screen stays as the plain base, and nothing is built. Decision D-168 already covers it, so it gets no new row.

**E43. May the workflow keep a picture of a failed browser test?** The first run of the checks on GitHub failed on one test of the design `board`: a click on a policy card's name was blocked by the strip at the top, after the card had kept moving for over a second. It passes on the desktop, and four attempts to reproduce it here failed, so the cause is not found. While the check fails, nothing is published.

- **(a) Add one step to the workflow that uploads the test's screenshot when a test fails (default).** Vitest already takes the picture. The step uses GitHub's own `actions/upload-artifact`, and only `.github/workflows/check.yml` changes. You push, I read the picture, and the fix follows the evidence. Use this to find the cause.
- **(b) Leave it red for now.** The public link stays off. Use this if the link does not matter until a design is chosen.

Recommendation: (a). I would not change the test or the design on a guess.

**Answer:** default (a)

**Outcome:** built on 2026-12-24. `.github/workflows/check.yml` has a step after `npm run check` that runs only when a step failed and uploads `.vitest/attachments`, where Vitest saves the picture of a failed browser test, with `actions/upload-artifact@v7` as the artifact `failed-browser-tests`. Unverified until the next push: that the pictures arrive. A routine engineering choice, so no decision row; described in `../../docs/architecture.md` → Tooling.

**E44. Should both designs get a code review now?** The review was planned for the one design that is kept, so neither `control` nor `board` has had one; both are checked by screenshots, one played turn and one short browser test each. Both are now on `main` and stay for a while.

- **(a) Review both now (default):** one reviewer per design, findings fixed or justified. Use this since they stay.
- **(b) Wait until one is chosen.** Use this if the choice is likely before the first wave. The loser's review would be wasted.

Recommendation: (a). The failed test on GitHub is in one of them, and a review may also find its cause.

**Answer:** default (a)

**Outcome:** both designs are being code-reviewed on 2026-12-24. `control`: one blocking finding (a bar drawn for causes written "almost nothing") and five that should be fixed; the fixes are being applied. `board`: the review is still running.
