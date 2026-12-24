# Stage 3, the playable screen: review guide

**Status:** the screen is built and waits for the designer's review. Written 2026-12-23, brought up to date 2026-12-24. Temporary file, deleted when the designer closes the stage.
**Related:** [build plan](plan.md), [design trial](design-trial.md), [questions and research](questions.md), [answers](answers.md), [screen spec](../../docs/design/screen.md), [architecture](../../docs/architecture.md), [decision log](../../docs/decisions.md), [handover](../handovers/stage-3.md).

## 1. Verdict

- **What exists:** the game plays in the browser. You move twelve policies, press "Next turn" 16 times and get an election result. The game saves itself. Every step of the plan is built. Two things came on top on 2026-12-23: inflation wears the debt away, and a trial of designs, now in its second round: the classic screen, `control` and `board`.
- **How it was checked:** `npm run check` passed with 33 test files and 297 tests, and `npm run build` worked, when the screen was handed over; the count after the later builds is in [status](../../docs/status.md). Before those builds there were four independent code reviews and three full games played by an agent in real Chrome. They found no wrong number and nothing that blocks play.
- **What is weak:** the check on GitHub failed on its first run (one browser test of `board`, cause not found), so publishing was skipped and the public link is not live; the workflow now keeps the picture of such a failure (E43), unverified until the next push. Only Chrome was tried, and both Hungary games played by an agent were lost, both before inflation wore the debt away. The game is much easier since: doing nothing now ends between 45.3% and 51.6% of the vote. Difficulty is stage 5's subject.
- **What you do to close it:** play a term (section 4) and correct the short names of the figures and the voter groups. You do not have to choose a design: `control` and `board` both stay for now (D-168). Stages 2 and 3 are committed and pushed (7054db4, 2026-12-24); the changes made after that commit are not. Stage 2 was closed on 2026-12-23 and has no review guide any more.

## 2. Assumptions and choices made without asking

Object to any of them.

### The two builds of 2026-12-23

Inflation and the debt ([budget](../../docs/design/budget.md) → Inflation wears the debt away):

- All of the debt is eroded, the part in foreign currency too (you confirmed it in E39).
- The rate is the year's inflation as the game shows it, a quarter of it each turn.
- The interest rate now follows inflation, slowly (E38). A game with no policy change is the same as without that rule, because inflation then stays where it is.
- The debt crisis is now hard to reach, even with large extra spending, so the budget presses much less than before. Its thresholds stay (E40).
- Toyland's debt is not eroded, so its hand-worked test figures stay as they were.
- A Hungary game saved before the change reopens with a lower debt, because a save is replayed from your actions.

The figures, in every design:

- The eighteen short names ("Crime", "Housing burden") are Claude's wording. Correct any of them in [`variables.yaml`](../../data/hungary/variables.yaml); the `description` below the name says how the figure is measured.
- The voter groups' short names (E41, built 2026-12-24) are Claude's wording too. Correct them in [`voters.yaml`](../../data/hungary/voters.yaml), and the names of their approval figures in `variables.yaml`, where the description says who is in the group.
- The chart of a figure with a range shows at least a fifth of that range, so a small move looks small. The fifth is Claude's display constant. Figures without a range (the money of the budget, growth abroad) keep the old scale, the line's own lowest and highest value.

The design trial ([plan](design-trial.md)):

- The trial designs keep every function of the classic screen and every text that explains a rule.
- The classic screen stays the default, and stays as the plain base (E42).
- Each design added a few short texts and display touches of its own (warning lights with a "Near" reading, pictograms and faces, budget pieces that name themselves), and three of them differ from the classic screen. They are listed in the [plan](design-trial.md) under "As built", for you to accept or drop.
- Both trial designs are being code-reviewed (E44, started 2026-12-24). `control`: one blocking finding and five that should be fixed, and the fixes are being applied. `board`: the review is still running.

### What the page says

- **Points.** A change of a percent figure reads "+0.3 pts", because "+0.3%" would look like a relative change.
- **Small causes.** A cause that rounds to nothing reads "almost nothing".
- **Limits.** When a figure is held at the end of its range, one note covers both cases: "A push beyond an end does not count, and a push back must first use it up".
- **A situation that ends** reads "Its effects start to fade next quarter", because effects fade over months.
- **The preview** has one line per figure, with its parts joined: "Inflation: up, at once; then back down, after 12 months", or "then further down". Lines that would read the same are merged.
- **A build-up of one turn** reads "at once". That is what the engine does; no data row has one today.

Added after the play-through, because a new player could not have known them:

- More than 50% wins.
- Political capital grows by 4 a turn, up to 12 (read from the data).
- The grey part of a slider is out of reach this turn.
- A spending lever's cost now includes its yearly growth.
- The panel of a figure that a situation watches says where the situation starts and ends. For the debt crisis: 85% and 80% of GDP.
- The preview names three reasons why the real result differs: people and firms react, spending grows by itself, the interest bill follows the debt. It also says that only direct effects are listed.
- "Continue" names the country and the turn.
- The chart's ends read "Start" and the latest months.

### After your answers to E28 to E35

- The credit is a list of lines in `scenario.yaml`, each with an optional link, not one text as E28 said: a text alone cannot carry the link that KSH asks for. You confirmed the shape in E37.
- A policy's panel shows the step from where the policy stands now, not from what you plan, and one step down when it is at the top.
- The preview's closing remark is not repeated in the panel.
- A situation's name stays plain text in the "This quarter" box and in the watched figure's panel.
- The words "On now", "Off now" and "Set from outside. No policy moves it." are Claude's.
- Toyland's credit and situation texts are made up.
- Hungary's five descriptions stand as Claude wrote them; you confirmed them in E36.

### Numbers and rounding

- **Rounding dust.** A cause smaller than a billionth of a figure's range counts as zero. The largest dust seen was 1e-16 of the range, the smallest real amount 1e-6.
- **0.1 off.** Changes are rounded from exact values, so a change can differ by 0.1 from the two rounded figures beside it.
- **Decimals.** Money under 1,000 shows one decimal ("196.0 billion forint"), while a slider's setting shows "196".
- **Turn 0** is named as the quarter before the start: Oct–Dec 2025.
- **Dates break at 5 or 8 turns a year.** 4 and 6 are fine.

### Layout

- The "This quarter" box is under the top strip. The plan preview is on top of the second column.
- On a wide screen the whole second column (the preview and the key figures) stays in view and scrolls by itself, while the policies scroll with the page. A preview that stayed in view alone covered the key figures.
- Names inside the preview's lines are links, not buttons, because a browser cannot wrap a button's words with the words around it. They do the same thing.
- The open panel lies over the right part of a wide page. On a narrow one it covers everything below the strip.
- The setting stands above the slider.
- On a phone (380 pixels wide) the strip is 136 to 163 pixels tall.
- Revenue and spending, under "More figures", also show their share of GDP.
- On the election page the debt is a row among the key figures.
- The page jumps to the top after "Next turn", "New game" and "Continue"; the results used to land out of view.

### Saving

- It happens where the button press is handled, not in the function that computes the new state. That function must stay pure (section 5).
- "Continue" shows whenever a save exists. A broken save is reported when you press it, then deleted.
- A finished game is saved too.
- A browser that blocks storage behaves as if there were no save. The game goes on, and the page says that it is not being saved.

### Left out on purpose

- Keyboard focus is not managed: Escape does not close the panel (E34, in the [roadmap](../../docs/roadmap.md)'s backlog), and when plus or minus turns grey under the focus, the focus is lost.
- No hover texts, because phones have none.
- Tests in Firefox, in Safari and on a phone.

### Housekeeping

- **Three scratch scripts are broken:** `runs/hu_verify.mjs`, `runs/r12-check.mjs` and `runs/r12-more.mjs` import a file that moved. Git ignores them. Deleting them is your call.
- **Size.** The page is one script of 552 kB (167 kB zipped), over the build tool's 500 kB warning line. What fills it was not looked into.
- **An old development server** from 2026-12-19 was found running on port 5173. It was left alone.
- **Order of work.** Steps 3.2 and 3.3 were built alongside 2.2, and 2.3 before it, because they own separate files.
- **Three more files than planned:** the detail panel was split into `CauseLists.tsx`, `BudgetFigure.tsx` and `FigureLink.tsx`.
- **On `main`, a newer push no longer cancels a run in progress,** so publishing is never cut off halfway.
- **A departure from the workflow:** the reviewer applied the simplicity checklist; the `simplicity-review` skill was not run separately.

## 3. Questions

E28 to E35 are answered with their defaults (2026-12-23). They stand word for word, with their outcomes, in [`answers.md`](answers.md), under "The review guide's round"; the outcomes are D-159 to D-166. E36 and E37, their follow-ups, were answered the same day, also with the defaults.

E38 to E40, on inflation and the debt, were answered on 2026-12-23 with the defaults: the interest rate follows inflation (E38, D-169), all of the debt is eroded (E39), and the debt crisis's thresholds stay (E40).

E41, on short names for the voter groups, was answered on 2026-12-24 with the default and is built (D-170).

E42 to E44, on the classic screen, the picture of the failed test and the code review of both designs, were answered on 2026-12-24 with the defaults; they stand in [`answers.md`](answers.md), under "Round 7".

**No question of this guide is open.**

## 4. What to check, in which order

### Start it

```
npm run dev
```

Open the address it prints. For the test country, add `?scenario=toyland` to the address.

### Click through a first game

The numbers below are Hungary's and hold for every new game, because the first year is the same on every path.

1. **Press "New game".** The strip says "Turn 1 of 16, Jan–Mar 2026", political capital is 4 and the expected vote is 50.0%.
2. **Look at the sliders.** The grey part is what 4 points do not reach. VAT reaches 24% to 29%.
3. **Look at pensions.** Its stops carry names. It cannot move in turn 1: one choice up costs 5.
4. **Raise VAT to 28% with the plus button.** It costs 2, and the grey part of the other sliders grows.
5. **Read "Your plan".** The balance improves by 308.5 "at today's figures". Below that stand direction and timing, without sizes. Is that enough to decide on?
6. **Press "Undo".** The 2 points come back. Then plan VAT at 28% again.
7. **Press "Next turn".** The box reports January to March, while the strip already says April to June. The balance improved by about 169, not 308.5: that gap is what the preview's closing sentence explains.
8. **Click "Consumption"** (under "More figures"). You see a chart, then the causes since last quarter and since the start. Read the bars: left of the line pushed it down, right of it pushed it up, green is good news and red bad. Click the cause "VAT": the panel changes to it.
9. **Open one panel of each other kind:** the balance (budget lines), the debt (step 21), a voter group (its causes), health (cost now), "Debt as a share of GDP" (where the debt crisis starts and ends).
10. **Check the colours.** Do green and red feel right for each figure?
11. **Reload the page in the middle of the game.** "Continue" names Hungary and the turn. Pressing it brings back the same figures.
12. **Play to the end.** Watch how a situation is announced, and whether "Still on" is enough of a reminder.
13. **Read the election page.** Can you tell which voters decided it? The seed is in small print.
14. **Try phone width:** F12, then the device toolbar (Ctrl+Shift+M), 380 pixels wide. Try the plus and minus buttons and a panel.
15. **Open `?scenario=nowhere`.** A message lists the valid names.
16. **Click a policy's name.** Its panel lists "One step up would push:" with direction and timing. For a policy at its top level it says "One step down would push:".
17. **Click a cause that is a situation or an outside driver** ("The usual pace of growth" among the causes of unemployment). A situation shows "On now" or "Off now", its description and where it starts and ends; a driver shows its chart, its description and "Set from outside. No policy moves it."
18. **Compare a wide and a narrow window.** The top strip names Hungary on the wide one only.
19. **Read the footer.** Under Hungary it ends with the two source lines, and "Source: HCSO / ksh.hu" is a link; under Toyland (`?scenario=toyland`) it ends with two made-up lines.
20. **Play to turn 16.** The button reads "Hold the election".
21. **Open the debt's panel in a Hungary game, after at least one turn.** Under "What moved it since last quarter" stand two lines, what the deficit added and what rising prices took off. Together they give the change of the debt, up to 0.1 of rounding. The sentence above them links to Inflation.
22. **Read the first lines of the footer.** Money is in constant prices, and "The debt is the one exception: it is owed in the money of the day, so rising prices wear it away." Under Toyland the second sentence is missing.
23. **Open the panel of a figure that moved a little,** such as unemployment after a few turns. The line should look nearly flat, and the two labels should be further apart than the figure moved.

### Compare the designs (optional)

Both `control` and `board` stay for now, so nothing has to be chosen here.

Run them one at a time (Vite allows one development server per project, so stop the last one with Ctrl+C):

```
npm run dev:classic
npm run dev:control
npm run dev:board
```

Or start one and switch with the "Design trial:" links at the top of the page.

1. **Play a quarter in each:** move a policy, read the preview, press "Next turn", open a panel.
2. **Try each at phone width** (step 14).
3. **Hover over a piece of the budget bars** in `control` and `board`, or tap it. It should name itself. A click, or a second tap, opens its panel if it has one.
4. **Open a figure with several causes in each** and read the bars.
5. **Note what you like and what bothers you in each.** The [plan](design-trial.md) → "Second round, as built" lists what to accept or drop.

### Correct a colour or a heading

[Decided in E23: the table of headings and good/bad directions was approved as proposed.] If one feels wrong in play, change it in [`variables.yaml`](../../data/hungary/variables.yaml):

- `better: up` or `down` sets the colour. Without the line there is no colour.
- `theme` is the heading.

The three to look at are inflation (down counts as good), inequality (less counts as good) and police (no direction).

### What is unverified, and how you can check it

| Unverified | How to check |
|---|---|
| The publishing job on GitHub | The steps below, once the check passes |
| A real phone | Open the public link on yours |
| Firefox and Safari | Open the link there and play a few turns |
| The Playwright server in `.mcp.json` on Windows (it lets Claude click through the game) | Start a new Claude Code session and approve it when asked |
| Chrome in a cloud session | `npm run test:node` runs the tests that need no browser |
| "Held at its limit" in a real game | It never came up in a played game; a test and a reading of the code cover it |
| A Toyland situation on screen | None started in the played game |

**The public link:**

1. On GitHub, open Settings → Pages and choose "GitHub Actions" as the source. Until then the publishing job is expected to fail on every push to `main`.
2. The check must pass first. Its first run, on the push of 2026-12-24, failed on one browser test, `ui/designs/board/board.browser.test.tsx`: a click timed out. It does not happen on the desktop, and the cause is not found. Chrome itself works on GitHub's machines.
3. After a push whose check passes, open the run under Actions. If publishing ran before step 1, start it again there. The repo and the page are public.
4. The address should be `https://dancser96.github.io/Econ_simulator_game/`.

### How far to trust the checks

| Review | Verdict | Main result |
|---|---|---|
| Engine additions | Approve with fixes, done | Reach, price, direct money and budget lines matched a played turn over 9,600 random turns |
| Panel, preview, box | Changes needed: 2 blocking, both fixed | An untrue sentence about ended situations; moves that showed "no change" took places in the box |
| The page's core | Approve | No unaffordable plan in 89,563 random actions over 1,600 games |
| Figures, saving, election page | Approve | 800 random games replayed exactly from their save; 1,878 comparisons with the engine, no mismatch |

- **The automatic tests are thinner than the reviews.** In the last review, 12 things were broken on purpose and the tests caught 4. Tests for the election page, the figures and the old save were added afterwards.
- **The slider's test could not fail at first.** It does now when the slider is dead.
- **The play-through used scripts** in real Chrome, not the Playwright server.

## 5. A tour of four files

**[`ui/session.ts`](../../ui/session.ts): the running game**
- It holds everything the page remembers: the game, the planned places and the open panel. A "place" is a position in a policy's list of allowed levels.
- There are four actions: open a game, plan a policy, next turn, show a panel. All go through `updateSession`.
- A wanted place is cut off at what political capital reaches, so a plan is always affordable.
- **The idea:** `updateSession` is a reducer, a pure function from old state and action to new state. The page is redrawn from the result.
- **In Python:** `session = update_session(session, action)`, which returns a new dict and never changes the old one. A whole game is `functools.reduce(update_session, actions, START_SESSION)`.

**[`sim/plan.ts`](../../sim/plan.ts): a plan before it is played**
- It answers four questions: what does the plan cost, how far can a policy move, what does it do to the balance, what does it push on.
- `directMoney` computes the budget twice on today's figures, with and without the plan, and subtracts.
- `listPushes` runs each effect row's curve at the old and the new level. A row that gives the same output twice is not listed.
- **The idea:** nothing is forecast. The other figures stand still.
- **In pandas:** `budget(df, planned) - budget(df, current)` on one and the same `df`. In economics: ceteris paribus.

**[`sim/causes.ts`](../../sim/causes.ts): what moved a number**
- The engine records, every turn, what each effect row has added since the start.
- `explainChange` takes two turns, subtracts, and adds up the rows that share a source.
- What is left over is "held at its limit". Dust is dropped.
- **The idea:** the records are running totals, so one turn's part is a difference.
- **In pandas,** with one row per turn and one column per effect row: `contributions.diff()` for the last turn, then `.T.groupby(source).sum()`. "Since the start" needs no difference, because turn 0 is all zeros.

**[`ui/PolicySlider.tsx`](../../ui/PolicySlider.tsx): the one control for all twelve policies**
- It is the browser's own range input, with one stop per place, a button at each end and a shaded background.
- Up to four places, every stop has a label, which is how pensions show their names. Above that, only the two ends do.
- **The idea:** the slider remembers nothing. It draws the place it is given and reports the place you want; `session.ts` decides. If the answer is "not that far", the handle goes back.
- **In Python:** `draw_slider(policy, current, planned, reach, on_plan)`, where `on_plan` is a function passed in, like `key=` in `sorted`.

**Saving** is in two places: [`storage.ts`](../../ui/storage.ts) writes and reads, [`App.tsx`](../../ui/App.tsx) decides when. A save holds the country, the seed and your actions, not the figures. "Continue" plays them again and gets the same game, because the engine is deterministic.

## 6. How the games went: input for balancing (stage 5)

One game each, so these are observations, not findings to fix now. All Hungary games here were played before inflation wore the debt away, so their debt, crises and votes no longer hold; the new figures for doing nothing are in [budget](../../docs/design/budget.md) → Inflation wears the debt away.

| Game | Vote | Debt, % of GDP | What happened |
|---|---|---|---|
| Hungary, taxes raised to repair the budget, giveaways in the last three turns (seed 292400) | 29.4%, lost | 91.7% | Export slump from turn 6, debt crisis in turn 12 |
| Same seed, doing nothing | 33.0%, lost | 103.4% | Debt crisis |
| Hungary, small spending cuts and some VAT, giveaways from turn 12 (seed 783611) | 47.4%, lost | 84.0% | No debt crisis; doctor shortage in turn 12 |
| Same seed, doing nothing | 36.4%, lost | 95.2% | Debt crisis |
| Toyland (seed 660516) | 53.3%, won | 78.5% | None |

- **Repair through taxes scored worse than doing nothing.** Small spending cuts avoided the crisis and still lost.
- **Late giveaways pay at once.** The vote rose from 41.8% to 47.4% in the last three turns. A 14th month of pension in turn 16 adds about 12 points of approval among pensioners. This is a candidate for a dominant strategy.
- **After the debt crisis starts,** the interest bill rises by about 460 to 580 billion a turn.
- **The last expected vote is not the result,** because the final plan still acts: 26.7% became 29.4%, and 44.7% became 47.4%.
- **The preview's amount is not the next change of the balance.** In one turn 1 it said +743.5 and the balance moved by +582.0. Of the gap of 161, 144 was spending growing by itself.

**To look at your own game in pandas:** the save's `actions` have the same form as the runner's actions file, so a finished game can be replayed with `npm run sim` and its `--actions` option. The seed alone repeats only growth abroad, not your decisions. Copying them out of the browser was not tried.

## 7. To close the stage

1. **Play a term** and go through section 4.
2. **Glance at section 8.** Every lasting fact of the question and answer files now has a home in the docs, so the folder can be deleted. One item there is a reading of a rule that needs your nod (the test link is not the "first public release").
3. **Commit and push** what changed since 7054db4, after switching Pages on. Stage 2, the ground this stage stands on, was closed on 2026-12-23 and has no review guide any more.
4. **Say that the stage is closed.** Only then is `worknotes/stage-3/` deleted.

**What comes next** ([roadmap](../../docs/roadmap.md)): stage 4, deployment, was folded into this one. Stage 5 is the balance harness: Python that plays many games through the runner and looks for dominant strategies and runaway figures. Section 6 is its first input.

## 8. The sweep

Every item of [`questions.md`](questions.md) and [`answers.md`](answers.md), plus E23 to E27 from the [plan](plan.md), and where its lasting part lives. Each place was opened and read. "Screen" is the [screen spec](../../docs/design/screen.md), "Architecture" the [architecture doc](../../docs/architecture.md).

### Missing or out of date

Nothing is missing any more. The sweep first found 15 facts that were in no lasting doc and two stale statements; all are placed now, and the tables below name where. The last two went into `CLAUDE.md`, and the first of them is a reading you have not confirmed:

| # | What | Where it lives now |
|---|---|---|
| 2 | How "before the first public release" is read: a test link is not a release, so saves may still break. Claude's reading, never confirmed by you; object if you read it differently | [`CLAUDE.md`](../../CLAUDE.md) → Git and environment, the Deploy line |
| 11 | If the Playwright server does not start on Windows: `cmd /c npx`. Its makers suggest their command-line tool for coding agents | [`CLAUDE.md`](../../CLAUDE.md) → Tooling, the Playwright line |

### The questions

| Item | Lives in |
|---|---|
| E8 country that opens | D-130; Screen → Which country opens |
| E9 devices | D-131; Screen → Devices and layout |
| E10 one page | D-132; same section |
| E11 nine key figures | D-133; Screen → Key figures |
| E12 four data fields | D-134; Screen → Key figures; Architecture → The data files |
| E13 slider and plan | D-135; Screen → Changing a policy |
| E14 preview, no forecast | D-136; Screen → Before next turn |
| E15 "This quarter" box | D-137; Screen → After a turn |
| E16 expected vote | D-138; Screen → Expected vote |
| E17 detail panel | D-139; Screen → What moved this number |
| E18 saving | D-140; Screen → Saving |
| E19 election page | D-141; Screen → Election screen |
| E20 public link | D-142; Screen → Publishing |
| E21 checking packages | D-143; `CLAUDE.md` → Tooling |
| E22 the slider's edges | D-152; Screen → Changing a policy |
| E23 headings and directions | D-153; the values in `data/hungary/variables.yaml`; the three judgements: Screen → Key figures |
| E24 "moved most" | D-154; Screen → After a turn |
| E25 which quarter | D-155; Screen → Devices and layout |
| E26 situations still on | D-156; Screen → After a turn |
| E27 levers at 2024 figures | D-158; [Scenario](../../docs/design/scenario.md) → Decided |

### The engineering choices in `questions.md`

| Choice | Lives in |
|---|---|
| 1 `useReducer`, 3 own SVG, 4 CSS modules | Architecture → The screen's code, the reasons too |
| 2 nothing stored that can be worked out | Architecture → How state flows |
| 5 data bundled as text | Architecture → How state flows |
| 6 what a save holds | D-144; Architecture → Saving |
| 7 `localStorage` with a prefix | D-144; Screen → Saving |
| 8 seed drawn on "New game" | Screen → Saving; Architecture → How state flows |
| 9 additions to `sim/` | Architecture → The modules; For the screen |
| 10 texts passed to the screen | Architecture → The data files |
| 11 relative base path | Architecture → Tooling |
| 12 English words in the code, 13 one rounding function, 14 sign and arrow, 15 one light theme | Screen → Looks and words |

### The cautions

| Caution | Lives in |
|---|---|
| 1 stage 2 not closed | [Status](../../docs/status.md) |
| 2 Hungary cannot be won before round 12 | Settled: the rows are in |
| 3 a thin first version first | Done; nothing lasting |
| 4 causes that do not add up | Screen → What moved this number; Architecture → For the screen |
| 5 hidden part of approval | Screen → What moved this number |
| 6 one turn late | Screen → After a turn; D-105 |
| 7 shares move by themselves | Screen → What the screen must explain |
| 8 three explanations owed | Same section. The credit: Scenario → Decided |
| 9 React runs code twice | The opening comment of `ui/session.ts` |
| 10 scope pressure | Screen → Left out; [Roadmap](../../docs/roadmap.md) → Backlog |

### The research

| Part | Lives in |
|---|---|
| A1, A2 what the engine offers and lacked | Built; Architecture → The modules |
| A2 the loader in a browser | Architecture → Status line; the browser tests |
| A3 earlier decisions | Already in the decision log |
| A3 reading of "public release" | Still to add: `CLAUDE.md`, the lead adds it |
| B1 state, B2 charts, B3 styling | Architecture → The screen's code (the reasons and the `recharts` size; no links) |
| B4 data in the page | Architecture → How state flows |
| B5 saving | D-144; the browser's limits: Architecture → Saving |
| B6 tests | D-143; Architecture → Tests, the version rule too |
| B6 Playwright server | `CLAUDE.md` → Tooling; the Windows note: `CLAUDE.md`, the lead adds it |
| B7 phone | D-131; Screen → Devices and layout |
| B8 packages | D-143; `package.json` |
| B9 GitHub Pages | D-157; Architecture → Tooling; Screen → Publishing |
| C1 before a change | D-135, D-136, D-152; sources: [Design index](../../docs/design/README.md) → Sources |
| C2 after a turn | D-137; Screen → Looks and words; sources: Design index → Sources |
| C3 why did it move | D-139; Screen → What moved this number; sources: Design index → Sources |
| C4 what was not found | Design index → Sources |
