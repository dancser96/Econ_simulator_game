# Stage 3: the design trial

**Status:** asked for by the designer on 2026-12-23 ("come up with three different design themes for the game, all of them runnable ... from which I can choose tomorrow morning"). Three trial designs were built next to the present screen. The designer played them on 2026-12-23, dropped `paper` and asked for a second round of `control` and `board` ("Second round" below). That round is built. On 2026-12-24 the designer kept both and put the choice off (below). Temporary file, deleted with the folder.
**Related:** [`../../docs/design/screen.md`](../../docs/design/screen.md) (the screen's rules, which every design keeps), [`../../docs/architecture.md`](../../docs/architecture.md) (the screen's code), [`review-guide.md`](review-guide.md), [`../handovers/stage-3.md`](../handovers/stage-3.md).

## The decision of 2026-12-24: both designs stay

The designer's words (question 150, whose option (a) included the choice of a design):

> Default a), but I'd probably want to keep these two designs going forward and see later; there will have to be major changes anyways as more and more stuff gets into the game

So `control` and `board` are both kept, and the steps under "After the choice" wait. The classic screen stays as the plain base too (E42, D-168). Where the text below speaks of the choice or of the design to keep, it was written before this decision.

## What the trial is, and is not

- **It is** different looks and layouts for the same game, now `control` and `board` beside the present screen: the same rules, numbers, texts and actions, shown differently.
- **It is not** new mechanics, new content, new numbers, sound, animation beyond small transitions, or artwork. The scope line of phase 1 puts art polish after "fun to play"; the designer asked for this trial anyway, and it stays inside what a stylesheet and a re-arranged page can do.
- **Nothing is copied** from any existing game, and no design imitates one. `Democracy_4/` is not opened for this.

## How to run a design

- In the browser, on a running dev server: `http://localhost:5173/?design=control` (or `board`, `classic`). A line at the top of every page, "Design trial:", switches between them and keeps the country and the saved game.
- From a terminal: `npm run dev:control`, `npm run dev:board`, `npm run dev:classic`. Vite allows one dev server per project, so stop an older one first.

## How it is built

- `ui/designs.ts` maps a design's name to its four pages: start page, game page, election page and footer. `App` keeps the session, the saving and the scenario loading, shared by every design.
- A design lives in `ui/designs/<name>/`: its own page components and styles, free in layout and markup. It imports the shared logic (`ui/session.ts`, `ui/format.ts`, `ui/quarterNews.ts`, `describePushes`, everything in `sim/`) and never changes it. The present screen is the design `classic` and stays as it is.
- Each design has one test that plays a short game in it. The present screen keeps its full tests.

## Rules every design keeps

1. Everything the classic screen shows or does is reachable: twelve policies with their reach (the part of a slider out of reach is marked), the plan preview, the key figures and "more figures", both layers of voter groups, the quarter's news, every detail panel with its causes and chart, the budget figures, the election page, the start page with "Continue", the footer with its explanations and the credit link.
2. The texts that explain a rule keep their wording (`docs/design/screen.md` → What the screen must explain). Headings and labels may change.
3. It works at a phone's width (380 px) and on a wide screen (1280 px).
4. A change is never shown by colour alone: a sign and an arrow go with it. Text contrast is at least 4.5 to 1.
5. No new package, no web font, no file loaded from another site, no picture. Shapes are hand-written SVG; type comes from the fonts a computer already has.
6. No real party, politician or emblem.

## The three designs

As planned for the first round; what the second round changed is under "Second round" and "As built".

### `paper`: deleted

Dropped by the designer on 2026-12-23: "I love the theme but it doesn't really look like a game".

### `control`: the control room

- **Idea:** the finance ministry's situation room. Everything that matters is on one board, and trouble is visible from across the room.
- **Look:** dark background, light text, figures in a fixed-width face. Green, amber and red carry state, always with an arrow or a sign. Tiles with a thin border, no shadows.
- **Layout:** a top bar with the turn, political capital and a large "Next turn". Below it a grid of tiles: the budget tile shows revenue, spending and interest as one stacked bar with the balance beside it; each key figure is a tile with a big number, its change and a line of its history; each voter group is a meter from 0 to 100 with a mark at 50. Policies sit in a column of compact rows with steppers. The detail panel is a side drawer. An active situation is an alert strip across the top.
- **Feel:** dense and quick to scan; the one for players who like dashboards.

### `board`: the cabinet table

- **Idea:** a board game about a budget. The player's hand is a set of policy cards; the table shows the money and the voters.
- **Look:** light and friendly: soft background, white rounded cards, a few saturated colours (one per group of policies), large touch targets, chunky numbers. Small original pictograms drawn in SVG for the groups of policies and voters (plain shapes: a coin, a cross, a book, a shield).
- **Layout:** across the top, the budget as a balance: one bar of revenue against one of spending and interest, the gap coloured, the debt beside it. Political capital is a row of tokens, with the ones a plan would spend shown hollow. Policies are cards in a grid, each with a notched track for its levels and big minus and plus buttons. Voters are a strip of one hundred small figures filled to the expected vote, with a card per group beneath. The quarter's news is a short stack of cards. The election page fills the strip figure by figure up to the result.
- **Feel:** playful and tactile; the most game-like of the three.

## As built (2026-12-23): what to accept or drop

Each design has its test, which plays a short game. `npm run check` passes after the second round (40 test files, 323 tests), and so does the build. Not seen: Firefox, Safari, a real phone, and `control` on a computer without the Bahnschrift face.

### First round, what is left of it

Things a design added that the classic screen does not have. Each is a display choice, none is a new rule or number; say which to keep.

- **New short texts** (the texts that explain a rule are unchanged):
  - `control`: "No change yet. Move a policy to see its price and what it pushes on.", one line on the start page, the group headings "Taxes", "Spending", "Rules".
  - `board`: "You hold the budget. The voters hold the election.", "Nothing is planned for this turn. Press plus or minus on a card.", "Dashed line: Debt crisis starts above 85.0%" (the name and the figure come from the data).
- **`control`: warning lights.** Each situation has a light with its figure and threshold. It reads "Near" in amber while the figure lies between the situation's two thresholds in the data. A light, and the strip of an active situation, open that situation's panel.
- **`control`: jump links** on a phone (Policies, Plan, Figures, Voters), and in tiles a change leaves out the unit already shown with the figure.
- **`board`: pictograms and faces.** A tax gets a coin; any other policy takes the theme of the figure it pushes hardest in the effect rows; an unknown theme gets a neutral block. A group's face bends its mouth with its approval. The debt tower has a dashed line at the debt crisis's threshold.

Known weak spots:

- On a phone the plan comes after all twelve policies in every design, as in classic.
- Each design copies a few small pieces of display code that the classic components keep to themselves (the money line of a policy, the slider's labelled stops, the quarter's sentences, the election's table). That is the trial's price; after the choice only one copy stays.
- `control` and `board` restyle the shared detail panel and plan preview from outside, so a change to those components' markup can break their look.
- Both designs were code-reviewed on 2026-12-24 (E44) and the findings fixed. Left as they are, for the designer to judge: in `board`, whether a budget piece shows its name assumes a letter width, and the icons of the themes are tied to Hungary's theme names in code; in `control`, an active situation shows in three places, and the white outline of a picked budget piece is faint against amber and pink.

### Second round, as built

What was asked for and built is under "Second round" below. On top of that, each design added or changed the following. Say which to keep.

**`control` added**
- New labels: "Point at a piece of the bars, or tap it, to see what it is.", "Open", "Your taxes", "Your spending", "Active situations", "Situations that are off", "What it pushes on".
- Previous and next buttons that step through the budget's pieces on a phone.
- A colour per kind of policy: taxes orchid, spending blue, rules violet.

**`board` added**
- New texts: "Choose a piece of a bar to see what it is.", "Tap again to open.", "Situations that are off", "On".

**Open: three differences from the classic screen.** The screen spec is not changed; the designer accepts or drops each.
1. `control` says once, in the Spending heading, "Costs now, with their yearly growth". The spec repeats "with its yearly growth" on every spending lever ([screen](../../docs/design/screen.md) → Changing a policy).
2. `board` has no "Still on: …" line in the quarter's news, because its banner shows an active situation ([screen](../../docs/design/screen.md) → After a turn).
3. `board` leaves the share of GDP and the change out beside the interest bill and the balance in its budget card, because the top strip shows them.

**Weak spots**
- `control`: with three planned changes the lower half of the budget falls below a screen 850 px high.
- `board`: the banner of an active situation pushes the first row of policies partly below the first screen. The top strip is about 200 px high on a phone. The two smallest spending pieces are slivers in the bar.

## Second round (asked for on 2026-12-23)

The designer played the three and answered, word for word:

> Let's remove the paper option, I love the theme but it doesn't really look like a game. Let's do one iteration of the other two versions, whereas I'll tell you what I like in them and you can maybe feed off the info on each other as well.
>
> Control
> - The theme is too dark, let's try with a slightly lighter version
> - Top banners with the first two rows are amazing
> - The budget shown in its cell is amazing, however it really only gives proper info it hovering over (or clicking on) the bar pieces display what it is
> - For now, it's good to display all events, but only active ones should be on the top, inactive ones on the bottom
> - Showing effect breakdowns with current colors is not understandable
>
> Board:
> - A lot of the layout, the colorfulness is great, however for now it looks a bit like a website from the 2000s
> - Top banner, budget and most moved looks good, but the clickable links don't look good and the budget while tries to show breakdown, it is not very readable in current format
> - Policy categorization is good, with the colors as well, this is definitely a direction we'll move towards
>
> General:
> - Naming of variables have to be shortened, like "Registered crimes per 100,000 people aged 14 and over" should just be "Crime" and the description of measure could be what it currently is
> - Range value (any percentages, like inflation, unemployment) click-on charts should not have their ranges just by (min, max) of series, because this shows all of them as the same "extremes" even though they might move by just a little

What is built from it:

- **`paper` is deleted** (the designer's call): its folder, its name in `ui/designs.ts` and the `dev:paper` script.
- **Shared, for every design:**
  - **Short names.** Eighteen of Hungary's figures get a short display name (the IDs stay): Unemployment, Net earnings, Wage bill, Consumption, Poverty, Inequality, Housing burden, Doctors, Good health, Teachers' pay, PISA score, Crime, Police, VAT collected, Income tax collected, Corporate tax collected, Interest rate, Profits. Where the old name said how the figure is measured, it becomes the first sentence of the figure's description, so the file format does not change. The names are Claude's wording, for the designer to correct. The budget figures, the approval figures, the two outside drivers, the policies and the voter groups keep their names.
  - **The chart's scale.** A figure that has a range in the data is drawn on a window of at least a fifth of that range, centred on the line and kept inside the range, and the two labels are the window's ends. A small move then looks small. The fifth is Claude's choice of a display constant. Figures without a range (the money of the budget) keep the old scale. The small history lines in the tiles follow the same rule.
  - **The effect breakdown.** The bars get a line at zero, a colour by good or bad, and one line of legend.
- **`control`:** a lighter theme; the top two rows stay as they are; every piece of the budget bars names itself on hover, focus and tap, and opens its policy; active situations at the top, the others at the bottom; a readable effect breakdown; from `board`, a colour per kind of policy.
- **`board`:** a present-day look (no underlined text links, lighter borders and shadows, calmer background); the budget as two bars on one scale with the gap as the deficit, from `control`, with pieces that name themselves; all three situations shown, active ones at the top; the policies higher on the page.

## Left out

- Dark and light variants of one design, settings, a design picker for players: the trial ends with one design.
- Changes to the engine, the data or the shared UI logic. If a design needs a figure the logic does not give, it says so in its report instead of working it out in its own way.

## After the choice

1. The designer names the design to keep, and what to take from the others.
2. The chosen design's files replace the classic ones in `ui/`, with the full tests ported; the other design, the trial line and the `dev:<name>` scripts are deleted.
3. `docs/design/screen.md` and `docs/architecture.md` are brought in line.
