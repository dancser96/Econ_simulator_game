# Screen

**Status:** built in stage 3: playable UI, which the designer closed on 2026-12-24.
**Related:** [design index](README.md), [turn.md](turn.md) (political capital and the order of a turn), [budget.md](budget.md), [voters.md](voters.md) (approval and the election), [architecture](../architecture.md) (what the engine offers), [decision log](../decisions.md), [roadmap](../roadmap.md).

This spec owns what the player sees and does in phase 1.

For now the game also runs in [two trial designs](#the-two-trial-designs) beside this one, both kept (D-168). What the screen shows, does and explains holds in every design; the layout and the looks described here are the classic design's.

## What the screen is

The minimal screen of the scope line in [`../../CLAUDE.md`](../../CLAUDE.md): the policies, key figures, voter groups, budget, political capital, a next-turn button and the election result. The balance, the debt and the interest bill are always in view ([budget.md](budget.md)).

## Which country opens

- "New game" opens Hungary. Toyland is reachable through the web address (`?scenario=toyland`), for testing (D-130). An unknown name shows a message that lists the valid ones.
- When no effect row reaches any approval variable, the screen says that voters do not react yet. It reads this from the data, not from the country's name (D-130). Hungary's voters do react.

## Devices and layout

- A computer comes first. On a narrow screen the blocks fold into one column; the phone version is usable, not polished (D-131).
- There is one page. A strip that stays at the top holds the date, the turn (such as 3 of 16), political capital, the balance, the debt, the interest bill and the next-turn button (D-132). On the last turn the button reads "Hold the election" (D-160). On a wide screen the strip also names the country; on a narrow one it does not (D-164).
- The strip names the quarter being decided, and the "This quarter" box the one it reports: a new game opens on "Turn 1 of 16, Jan–Mar 2026"; after next turn the strip says "Turn 2 of 16, Apr–Jun 2026" and the box "This quarter: Jan–Mar 2026" (D-155).
- Beside those the strip shows the turn's months, the price of the plan, the share of GDP of the three money figures and their last change.
- The "This quarter" box sits under the strip. Below it come the policies, then the key figures with the plan's preview above them, then the voter groups: three columns on a wide screen (D-132).
- A click on the name of a figure or a policy, or of a situation among the causes, opens the detail panel. It lies over the right part of a wide screen, and covers the page below the strip on a narrow one. Escape does not close it and the keyboard focus does not move into it; that is in the [roadmap](../roadmap.md)'s backlog (D-165). For the same pass: when a plus or minus button turns grey under the keyboard focus, the focus is lost.
- Under every page stands a footer: two explanations (constant prices, with the debt as the exception, and shares that move by themselves) and, where the country's data has one, its `credit` lines as given, one paragraph each, a line with an address as a link (D-159; format in [architecture](../architecture.md)).
- Nothing appears only on hover, and the minus and plus step buttons are about 44 pixels, for touch.
- After next turn, "New game" and "Continue" the page jumps to the top.
- The strip also says how political capital grows and its cap ("+4 a turn, at most 12").

## Key figures

- Nine are in view: GDP, unemployment, net earnings, inflation, poverty, good health, PISA score, crime and growth abroad. The rest sit under "more figures", grouped by theme (D-133).
- A tax's collected share shows on the tax's own page, not among the key figures ([budget.md](budget.md)). Growth abroad shows as a yearly rate (D-048).
- A figure has a short name, such as "Crime". How it is measured is in its description, which stands in its panel: "Registered crimes per 100,000 people aged 14 and over" (D-170).
- A voter group has a short name too, such as "Business owners". Who is in it is in the description of its approval figure: "Business owners and the self-employed" (D-170).

The screen must work with any country, so four fields in the data files tell it what it may not assume (D-134). Only the screen reads them; [architecture](../architecture.md) owns their format.

| Field | Where | Says |
|---|---|---|
| `theme` | a variable | the heading it stands under, such as "Health" |
| `key` | a variable | it belongs to the key figures |
| `better` | a variable | `up` or `down`: which way is good news. Left out where neither is, and the change gets no colour |
| `share_of` | `scenario.yaml` | the variable money is compared with: GDP for Hungary |

For Hungary the headings are Economy, Work and pay, Living standards, Health, Education, Public order and Public finances. The values, `better` among them, are Claude's proposal, approved as proposed (D-153). A variable without a `theme` does not appear in the figure lists, and the designer can correct any cell in the data file.

Three of the approved values are value judgements: lower inflation counts as good although falling prices are not good news either, less inequality counts as good, and police has no direction, because it is a means and not an outcome.

## Changing a policy

- A policy is moved with a slider, in its fixed steps (D-056, D-135).
- Changes are collected into a plan. A planned change can be undone freely and counts only when the player presses next turn (D-135).
- The slider shows the policy's whole range. The part political capital does not reach this turn is shaded, and the handle stops at its edge; other planned changes leave less within reach (D-152).
- A small minus and a small plus button at the two ends move one step, as the arrow keys do on a computer (D-152).
- Pensions use the slider too, with three stops, and each stop shows its name where a number would stand (D-067, D-152). One kind of control serves all twelve policies.
- A line above the policies says that the grey part of a slider is out of reach of political capital this turn.
- A spending lever shows two amounts: the slider the level set, without the spending trend ([budget.md](budget.md)), and the line below what it costs now, "with its yearly growth", and that cost's share of GDP.

## Before next turn: the preview

A planned change shows (D-136):
1. Its price in political capital.
2. The change in the yearly balance, labelled "at today's figures". The real result differs, because behaviour moves too: after a VAT rise people spend less and evade more.
3. What it pushes on, from the effect rows: direction and timing, no sizes, such as "Consumption: down, builds up over 12 months".

Each figure pushed gets one line that joins its parts in the order they start: "Inflation: up, at once; then back down, after 12 months", or "then further down" for the same direction. With more than one change, the price and the money of all of them follow.

- The preview's closing sentences give three reasons why the real result differs (people and firms react, spending grows by itself, the interest bill follows the debt) and say that only direct effects are listed.
- On a wide screen the preview and the key figures below it stay in view and scroll on their own.

There is no exact forecast of the next turn. It would turn each turn into trying combinations until the numbers look best, and from the second year on it would give away the secret path of growth abroad a turn early (D-136, D-059).

## After a turn

- Every figure shows its change (D-137). A change of a percent figure reads in points ("+0.3 pts"), and one that rounds to nothing reads "no change".
- A "This quarter" box lists the situations that started or ended, the three key figures that moved most and the two voter groups that moved most. It needs no click and stays until the next turn (D-137).
- The box has no smallest move worth listing, so in a quiet quarter it can name very small ones; whether that bothers is for the playtests (D-161).
- "Moved most" is measured by the share of the figure's own range in the data. Growth abroad has no range, so it is never picked; its change still stands beside it (D-154). A move that rounds to "no change" is never listed.
- The box also lists the situations still on, in one line such as "Still on: Debt crisis" (D-156).
- The box uses fixed sentences with figures filled in. There are no written news stories (D-137).
- Budget figures and situations act one turn late ([turn.md](turn.md)): a crisis that starts now moves voters next turn. For a situation that starts, the box says "It acts from next quarter"; for one that ends, "Its effects start to fade next quarter", because an effect with a phase-in fades over months (D-137).

## Expected vote

The share of the vote the player would get today is shown every turn, to one decimal, next to the eight groups' approval (D-138).

The page states that more than 50% wins the election.

## What moved this number

Clicking a figure, a policy or a situation opens a detail panel (D-139). There are two levels only, the page and one panel: a cause clicked in the panel replaces its content.

A figure's panel:

- A line chart from the start of the term to now.
- A list of causes with small bars: how much each moved the figure since last turn, and since the start of the term. The engine records every effect row's part, so the list is exact. It has one line per source, the largest first, and a cause that rounds to nothing reads "almost nothing". Every source opens its own panel when clicked, situations and outside drivers included (D-163).
- The bars start from a line at zero in the middle: a push down goes left, a push up goes right. Green is a push in the good direction and red one in the bad direction; a figure without a good direction has grey bars. One line below says: "Bars left of the line pushed it down, bars right of it pushed it up." A cause that reads "almost nothing" has no bar.
- For the balance, revenue and spending the list shows the budget lines instead, because those are sums.
- The debt, the interest bill and a derived figure, growth abroad among them, get a sentence that says what they are worked out from.
- The debt's panel also names inflation, as a link: "Inflation moves it too: rising prices wear the debt away." From the first played turn it shows "What moved it since last quarter" in two lines that add up to the change of the debt, such as "The deficit added …" and "Rising prices took … off". A scenario whose debt is not eroded shows neither the sentence nor the second line.
- An outside driver's panel says "Set from outside. No policy moves it." in place of causes (D-163).
- The chart's vertical axis does not start at zero; the values at its top and bottom are written beside it. The line's ends are labelled "Start" and the latest quarter's months.
- A figure that has a range in the data is drawn on a window of at least a fifth of that range, centred on the line, so that a small move looks small. The window stays inside the range, unless the line itself leaves it, as a share of GDP can. The fifth is Claude's choice of a display constant.
- A figure without a range (the money of the budget, growth abroad as a rate) is drawn between its own lowest and highest value. A move too small to show in the written figures is then drawn as a flat line.
- The panel of a figure that a situation watches says where the situation starts and ends.

A situation's panel has its name, "On now" or "Off now", its description from the data and the sentence with its start and end thresholds (D-163). The situation's name opens nothing in the "This quarter" box or in the watched figure's panel.

A policy's panel has no chart. It has:
- Its description and source.
- A tax's revenue and collected share, or a lever's cost now.
- What it pushes on directly for one step up from where it stands now, in the preview's wording, under "One step up would push:". At the top level it shows one step down, under "One step down would push:" (D-162). The step is from the current level, not the planned one.

Two things keep the list honest (D-139):
- A variable is cut off at the ends of its range while the recorded pushes are not, so the list then has a line "held at its limit", with the note "A push beyond an end does not count, and a push back must first use it up".
- A group's starting approval already contains today's policy levels, so the panel says that an approval's causes count "since the start of the term".

## Saving

- The game saves itself after every turn, into one slot. The page opens on "New game", and on "Continue" whenever a save exists. The save stays in that one browser (D-140).
- "Continue" names the saved country and the turn (or the election).
- "Continue" opens the saved country, whatever the address says. "New game" leaves the old save until its first turn is played.
- A broken save is reported when "Continue" is pressed. A browser that refuses to save does not stop the game, and the page says that it is not being saved.
- A save holds the scenario's folder name, the seed and the list of actions, and loading plays them again (D-144).
- After a change to the data files an old save may no longer play back; it is then dropped with a message (D-144).
- The save goes through the storage module (D-002), into `localStorage` under a key that starts with the game's name, because all GitHub Pages sites of one account share one storage (D-144).
- The seed is drawn when "New game" is pressed and shown small on the election screen, so a game can be repeated in the runner.
- There is no button to take a turn back, which would make political capital meaningless (D-140).

## Election screen

- Won or lost, the share of the vote, the approval of the eight groups at the start and at the end, the same for the key figures and the debt, and a "New game" button (D-141).
- The result is also written in words, because a share of 49.96% shows as "50.0%" and still loses (D-141, D-021).

## Publishing

- The game is published as a GitHub Pages link (D-142).
- The publishing job has not succeeded yet: on its first run, 2026-12-24, it failed because GitHub Pages is not switched on ([architecture](../architecture.md) → Tooling). The designer chooses "GitHub Actions" once under the repo's Settings → Pages.
- Anyone with the address can open the page, so the credit to the statistical office is on it from the first day (D-142).

## What the screen must explain

- Money shows in forint a year, with the share of GDP as a smaller second figure (D-043). A share moves when GDP moves, even if the player touches nothing, and the forint amount is what the player sets, so the share must look secondary.
- Inflation does not change the value of money (D-037), except for the debt (D-167). The footer says: "The debt is the one exception: it is owed in the money of the day, so rising prices wear it away." It leaves the sentence out for a scenario whose debt is not eroded.
- A designed index is marked and explained; phase 1 has none (D-039).
- The statistical office is credited, "Source: HCSO / ksh.hu", through Hungary's `credit` lines (D-159). The line is a link to ksh.hu, which meets the office's request for a working link online ([scenario.md](scenario.md)).

## Looks and words

- Interface words are English and stand in the screen's code; game text comes from the data files (D-044).
- One function rounds all numbers, so two devices show the same text. Figures of 1,000 and more are whole, smaller ones have one decimal; a policy's setting shows only the decimals it has.
- A change is rounded from the exact values, so it can differ by 0.1 from the two rounded figures beside it.
- Every change shows a sign and an arrow as well as a colour.
- One light theme with the system font.

## The two trial designs

The rules both keep, how to open them, their weak spots in the code and how the trial ends are in [architecture](../architecture.md#the-design-trial-temporary). A third, `paper`, was dropped after the first round: the designer loved the theme, but it did not look like a game.

**`control`, the control room.** Everything that matters on one board, for players who like dashboards.
- Slate background, light text, figures in a fixed-width face. Green, amber and red are kept for state; taxes are orchid, spending blue, rules violet.
- A top bar, then tiles: the budget as stacked bars, each key figure with its change and a line of its history, each voter group as a meter from 0 to 100. The policies are a column of compact rows, and the detail panel is a side drawer.
- Each situation is a warning light with its figure and threshold. It reads "Near" while the figure lies between the situation's two thresholds in the data.
- On a phone it has jump links, and previous and next buttons for the pieces of the budget.

**`board`, the cabinet table.** A board game about a budget, the most game-like of the looks.
- A light table with white cards, a colour per kind of policy, and small pictograms drawn for it.
- Policies are cards with a notched track, political capital a row of tokens, the voters a crowd of one hundred figures filled to the expected vote. A win shows at least 51 of them. A group's face bends its mouth with its approval.
- The debt is a tower with a dashed line where the debt crisis starts.

**In both** the pieces of the budget bars name themselves when pointed at or tapped, and those that have a panel open it with a click or a second tap. Active situations stand at the top, the others at the foot.

What the designer liked, for any later round (2026-12-23): in `control` the top bar with the first two rows, and the budget in its tile; in `board` the layout, the colours and above all the policies grouped by kind with a colour each, "definitely a direction we'll move towards". The complaints of that round are built in: `control` was too dark, `board` looked like a website from the 2000s, budget pieces did not say what they were.

**Differences from this spec,** for the designer to accept or drop:
1. `control` says "Costs now, with their yearly growth" once, in the Spending heading, and not on every lever.
2. `board` has no "Still on: …" line in the quarter's news, because a banner shows an active situation.
3. `board` leaves out the share of GDP and the change beside the interest bill and the balance in its budget card, because the top strip shows them.

Each also added a few short labels and texts of Claude's, such as "You hold the budget. The voters hold the election." on `board`.

**Weak spots on screen**
- On a phone the plan comes after all twelve policies, in every design.
- `control`: an active situation shows in three places. The white outline of a picked budget piece is faint against amber and pink. With three planned changes the lower half of the budget falls below a screen 850 pixels high.
- `board`: the banner of an active situation pushes the first row of policies partly below the first screen. The top strip is about 200 pixels high on a phone, and the two smallest spending pieces are slivers.

## Left out of phase 1's screen

A network map, charts of every cause over time, news texts, a take-back button, several saves, dark mode, sound and a tutorial. These are in the [roadmap](../roadmap.md)'s backlog.

Two smaller ones are not: holding down plus or minus to run through the steps, which nobody has missed yet because the slider makes the big moves; and folding small causes into "other causes", which needs a cut-off, while a list is about a dozen lines at most.

## Still open

- The wording of the short names, which is Claude's. The designer corrects any of them in `data/hungary/variables.yaml` (figures) and `data/hungary/voters.yaml` (voter groups; the names of their approval figures are in `variables.yaml`). "Business owners" leaves the self-employed out of the name although they are in the group; "Self-employed and owners" is the alternative.
- Which of the two trial designs to keep, the three differences and the added texts (The two trial designs, above).
