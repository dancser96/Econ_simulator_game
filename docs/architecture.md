# Architecture

**Status:** the simulation engine runs from the command line and in the browser, where a full term can be played and is saved. It is tested against Toyland, a made-up scenario. Hungary's data is in `data/hungary/`, written from all twelve content rounds and the later inflation row of the interest rule (D-169) and the approval rows for the 60 / 30 / 10 income groups (D-179): 133 effect rows, approval reacts and the situations act. The files hold no placeholder; the spending levers keep their 2024 figures by decision (D-158). The balance harness, in Python, plays thousands of games through the runner and reports on them.
**Related:** [docs index](README.md), [design specs](design/README.md) (what the game does), [glossary](glossary.md), [decision log](decisions.md), [`../CLAUDE.md`](../CLAUDE.md) (tech rules, code style).

The engine is a set of pure functions. It reads six data files, checks them, and plays a game one turn at a time; every turn adds one record to a list. The same data, seed and player actions give the same output file, byte for byte. This doc owns how the code works, the engine, the screen and the balance harness; what the rules are and why belongs to the design specs.

To write data files, read [The data files](#the-data-files) and [Loading](#loading-errors-and-warnings). To run a game, or many, read [The runner](#the-runner). For the balance runs, read [The balance harness](#the-balance-harness). For the UI, read [The screen's code](#the-screens-code). To change something, start at [Recipes](#recipes).

## The shape

| Folder | Holds | May import |
|---|---|---|
| `sim/` | The rules, as pure functions | Itself, `yaml`, `zod`, `csv-parse` |
| `runner/` | The three commands: read files, play, write files | `sim/`, `zod`, Node's file functions |
| `data/` | One folder per scenario | Nothing: it is data |
| `ui/` | The screen, in React | `sim/`, `react`, `zod`; `data/` as bundled text |
| `balance/` | The balance harness, in Python | `pandas`, `numpy`; in the notebooks `matplotlib`. It reaches the game only by starting the runner |

`sim/` reads no files, because the same loader has to run in a browser (D-095). Tests sit next to the code as `*.test.ts`. The path of data through the engine:

1. `runner/readFolder.ts` reads the files of a scenario folder as text.
2. `readScenario` turns the text into checked raw objects that mirror the files.
3. `buildGameData` turns those into `GameData`, the form the sim computes with.
4. `startGame` gives a `GameState` that holds turn 0.
5. `advanceTurn` returns a new state with one more record, once per turn.
6. `runner/output.ts` writes the state as JSON or CSV.

In the browser, `ui/scenarios.ts` takes the place of step 1 and the [screen](#the-screens-code) the place of step 6.

A **pure function** returns a new value and changes nothing it was given; it reads no file, clock or hidden random generator. An earlier state therefore stays valid after a turn is played.

## The modules

TypeScript in one paragraph: an **interface** is the declared shape of an object, like a `TypedDict`. `number[]` is a list of numbers, and `Record<string, T>` is a `dict[str, T]`. `A | null` is `Optional[A]`. **zod** is the pydantic of TypeScript: one schema both checks a value and gives its type. A `!` after a lookup tells the type checker that the entry exists, because the loader has already checked it. Modules are in `sim/` unless the table says otherwise.

| Module | Concept | Main exports |
|---|---|---|
| **Loading** | | |
| `loadScenario.ts` | The one entry point for loading | `loadScenario` |
| `readScenario.ts` | Text in, checked raw objects out | `readScenario` |
| `parseFiles.ts` | Text to objects, with line numbers | `parseYamlFile`, `parseEffectsCsv` |
| `schema.ts` | The shape of each file | One schema per file, `EFFECT_COLUMNS`, the `Raw…` types |
| `checkData.ts` | Checks across fields and files | `checkData` |
| `checkEffects.ts` | Checks on effect rows | `checkEffects`, `listSameTurnEdges`, `findSourceRange` |
| `checkVoters.ts` | Checks on voter groups | `checkVoters` |
| `findings.ts` | What the checks share | `Findings`, `FilePlaces` (where in a file an entity sits), `requireOrdinary`, `requireUniqueIds`, `warnPartTurns` |
| `dependencyOrder.ts` | The order variables are computed in | `orderVariables`, `findLoop` |
| `buildGameData.ts` | Raw objects to `GameData` | `buildGameData` |
| `buildPolicies.ts` | A policy's list of positions | `buildPolicy` |
| **Playing** | | |
| `model.ts` | The shapes of game data and state | `GameData`, `GameState`, `TurnRecord`, `PolicyChange` and their parts |
| `game.ts` | A game from start to election | `startGame`, `advanceTurn`, `isOver` |
| `calendar.ts` | Months, turns, yearly growth | `monthsToTurns`, `isWholeTurns`, `monthsBetween`, `buildGrowthIndex`, `buildDriverSeries` |
| `curves.ts` | The named shapes | `CURVES`, `scaleToRange`, `clamp` |
| `random.ts` | The seeded generator | `createRandom`, `nextRandom`, `drawPath` |
| `effects.ts` | Delays and contributions | `readPolicyPast`, `applyCurve`, `delaySignal`, `effectContribution`, `computeNetwork` |
| `budget.ts` | The money of one turn | `computeBudget`, `findErosion`, `findOtherLines`, `taxRevenue`, `leverCost`, `listBudgetLines` |
| `derived.ts` | Figures worked out from others | `computeDerived` |
| `situations.ts` | On and off | `switchSituations` |
| `election.ts` | Approval and votes | `voteShareOf`, `estimateVote`, `findStartingApproval`, `hasWon`, `votersReact` |
| `capital.ts` | What a change costs | `changeCost`, `resolveChange`, `findPolicy`, `refuseRepeats`, `chargeChanges`, `earnCapital` |
| `playRun.ts` | One game from a list of actions | `playRun` |
| **For the screen and the batch** | | |
| `plan.ts` | A plan before it is played: its cost, its reach, what the capital pays for, its direct money, what it pushes on | `planCost`, `listChanges`, `findReach`, `fitChanges`, `directMoney`, `listPushes` |
| `causes.ts` | What moved a variable between two turns | `explainChange` |
| **In `runner/`** | | |
| `run.ts` | The command that plays one game | None |
| `batch.ts` | The command that plays many plans | None |
| `playPlan.ts` | A plan: read from a line, played to the election | `readPlans`, `playPlan` |
| `findSeed.ts` | The first seed that draws a given path | `findSeed` |
| `facts.ts` | The command that writes a scenario's facts | `toFactsJson` |
| `reportErrors.ts` | How all three commands end on an error | `reportErrors` |
| `readFolder.ts` | A folder to text | `readScenarioFolder` |
| `output.ts` | A finished run, or one row of a batch, to text | `toRunCsv`, `toRunJson`, `toResultRow`, `RESULT_COLUMNS`, `listTurnColumns`, `listTurnRows` |
| `testScenario.ts` | For tests only: Toyland and the recorded changes | `data`, `changes`, `ACTIONS_FILE` |

## The two forms of a scenario

- **The raw form**, `RawScenario` in `sim/schema.ts`, mirrors the files: IDs and months. The checks use it, so that messages speak the author's language.
- **The resolved form**, `GameData` in `sim/model.ts`, holds positions in lists and turns. Everything after loading uses it.

**Lists, not objects keyed by ID.** Everything is kept in file order and refers to other things by position (D-099), like a numpy array next to a list of column names. Adding decimals in another order can change the last digit. Two exceptions: a player's action names its policy by ID, and a voter group carries its layer's ID as a label.

`GameState` is plain data and survives `JSON.stringify` (D-100), although a [save](#saving) holds only the seed and the actions. It holds:

- `seed`, and `random`, the generator's four integers. Nothing reads `random` after the one draw at the start; it is kept so that a later draw continues the same sequence.
- `path`: which path was drawn, as a position in `GameData.paths`.
- `actions`: one list of changes per played turn.
- `history`: one `TurnRecord` per turn, with `history[t]` being turn t. A record holds:
  - `places`: each policy's place, a position in its list of allowed `positions`.
  - `values`: every variable's value.
  - `situationsOn`: true or false per situation.
  - `contributions`: what each effect row added to its target, in the target's units, before any cut-off.
  - `capital`: the political capital held going into the next turn.
  - `voteShare`: the vote, 0–1, if the election were held at the end of this turn.

## The data files

A scenario is one folder under `data/` with exactly the six file names below. The examples are excerpts from `data/toyland/`, a country made up to exercise every part of the engine, with silly names so that nobody mistakes a figure for a real one (D-033). Rules for all files:

- Durations are in months; money is per year, and the debt is an amount.
- An ID is a lowercase letter followed by `a`–`z`, `0`–`9` or `_`. Variables, policies and situations share one set of IDs.
- Quote a unit of `"%"` (a bare `%` is a YAML error) and months (`"2026-01"`).
- An unknown field is an error. A field is required unless marked optional.
- `description`, `source` and `read` (the date a figure was read) are optional text on variables and policies; a situation takes only `description`. The engine ignores them. All but `read` are passed on in `GameData` for the screen, with null for a text not given.
- A `description` is read by the player. It names no size that stands in `effects.csv`, because it would go stale there. A situation's text also shows after the situation has ended, so it says "while it lasts" (E36).

### `scenario.yaml`

```yaml
name: Toyland
credit:
  - text: Every figure here is made up.
  - text: Toyland is a test country.
start: "2026-01"
share_of: harvest
turns_per_year: 4
term_years: 4
capital: { start: 4, per_turn: 4, cap: 12, unit_share: 0.1 }
vote_steepness: 1
budget:
  interest_rate: loan_rate
  spending_trend: 1.5
  other_revenue_follows: harvest
paths:
  - id: calm
    chance: 0.4
    growth: { weather_abroad: [1.0, 1.0, 1.2, 1.2] }
```

| Field | Meaning |
|---|---|
| `credit` | Optional list of lines, each a `text` (required, not empty) and an optional `url` (an http or https address). The screen shows each line as a paragraph at the foot of every page; with a `url` the whole line is a link that opens in a new tab. Without `credit` it shows nothing. The engine ignores it |
| `start` | The month in which turn 1 begins |
| `share_of` | The ordinary variable that the screen compares money with, such as GDP. The engine ignores it |
| `capital` | Political capital at the `start`, arriving `per_turn`, and the most that can be held (`cap`) |
| `capital.unit_share` | The share of a policy's range that counts as one unit when a change is priced |
| `vote_steepness` | How sharply support turns into votes, above 0 |
| `budget.interest_rate` | The ordinary variable that holds the interest rate on the debt, % a year |
| `budget.spending_trend` | Growth of all spending except interest, % a year |
| `budget.other_revenue_follows` | The ordinary variable that "other revenue" moves with, one for one |
| `budget.debt_eroded_by` | Optional: the ordinary variable, a yearly rate in %, that wears the debt away, such as `inflation`. Left out, nothing does. Hungary sets it, Toyland does not. The loader does not check that the variable's unit is % |
| `paths.chance` | The path's probability; all chances add up to 1 |
| `paths.growth` | Per external variable, one growth figure in % per year of the term. The first year must be the same on every path |

### `variables.yaml`

```yaml
- id: harvest
  name: Harvest
  kind: ordinary
  unit: coins
  min: 700
  max: 1500
  start: 1000
  theme: Fields
  key: true
  better: up
  description: Everything the country grows in a year.
  source: Counted by the goats
- { id: debt, name: Debt, kind: accounting, unit: coins, start: 700 }
- id: debt_share
  name: Debt per harvest
  kind: derived
  unit: "%"
  formula: share
  of: debt
  over: harvest
  min: 20
  max: 120
  theme: Purse
  better: down
```

| Kind | What it is | Fields besides `id`, `name`, `unit` |
|---|---|---|
| `ordinary` | Moved by effect rows, cut off at its range | `start`, `min`, `max` |
| `external` | An outside driver, set by the drawn path | `start`, `min`, `max`, `growth_before_start` (% in the year before the game) |
| `accounting` | A budget figure | `start`; optional `min`, `max` |
| `derived` | Worked out from other figures by a named formula | `formula`, `of`, and `over` for `share`; optional `min`, `max` |

Three more fields are optional on every kind. Only the screen reads them (D-134):

| Field | Meaning |
|---|---|
| `theme` | The heading the figure is listed under. Without one it is in no list of figures. Headings appear in the order they first come up in the file |
| `key` | `true` for a figure that is always in view; `false` if left out |
| `better` | `up` or `down`: which direction is good news. Left out where neither is |

- The five accounting IDs are fixed and all required: `revenue`, `spending` (without interest), `interest`, `balance`, `debt`. Their `start` is the published figure.
- Except on ordinary variables, `min` and `max` cut nothing off. They are the scale on which effect rows read the figure, and for an outside driver or a derived figure also the range behind its [chart](#the-chart-and-the-cause-bars). An accounting or derived variable needs them when it is a source.
- A voter group's approval is an ordinary variable. Its `start` is the neutral value, and for Hungary also one common shift of −2.58, so that the vote starts at a tie (D-148); the engine works out [where approval starts](#where-approval-starts).

### `policies.yaml`

```yaml
- id: cheese_tax
  name: Cheese tax
  kind: tax
  unit: "%"
  min: 10
  max: 30
  step: 1
  start: 20
  neutral: 17
  base: cheese_sales
  collected_share: cheese_tax_share
  price_raise: 3
  price_lower: 2
  was: { level: 18, until: "2025-07" }
```

| Field | Meaning |
|---|---|
| `kind` | `tax` brings in money, `spending` costs money, `free` does neither |
| `min`, `max`, `step` | The range and the size of one step. Levels are counted from `start`, so an end that the steps miss cannot be set |
| `neutral` | The level at which a voter group counts the policy as neither high nor low |
| `base` | Tax only: the ordinary variable the revenue scales with |
| `collected_share` | Tax only: the ordinary variable that holds the part really collected, 0–1 |
| `price_raise`, `price_lower` | Political capital for moving one unit up or down |
| `was` | Optional: the level before a recent change, and the month in which today's level took over |

- **A numeric spending policy's level is its yearly cost**, before the spending trend.
- **A policy with named choices** is always `spending`. In place of `min`, `max` and `step` it has `choices`, a list of at least two, from less to more, each like `{ id: one_day, name: One day, cost: 30 }` with its full yearly cost. `start`, `neutral` and `was.level` name a choice. As an effect source, a choice counts as its place in the list: 0, 1, 2. One unit of price is one choice.

### `voters.yaml`

```yaml
layers:
  - id: trade
    name: Trade
    groups:
      - { id: bakers, name: Bakers, approval: approval_bakers }
combinations:
  - { groups: [bakers, hill_folk], share: 30 }
```

`approval` names an ordinary variable. `combinations` has one row for every combination of one group per layer, in any order inside `groups`. `share` is a percent of adults, used as a weight.

### `situations.yaml`

```yaml
- { id: debt_panic, name: Debt panic, reads: debt_share, on_above: 85, off_below: 80 }
```

`reads` names a variable of any kind. The levels are `on_above` with `off_below`, or `on_below` with `off_above`. What a situation does is written as effect rows with its ID as the source.

### `effects.csv`

```csv
source,target,weight,curve,threshold,lag,phase_in,instant_share,notes
nap_time,approval_bakers,-8,threshold,40,,,,Threshold curve on a policy: nothing until 40 minutes
debt_panic,loan_rate,1.5,linear,,,6,0.5,A situation to the interest rate
```

What the columns mean is in [effects](design/effects.md) → The effects file. The engine adds:

- `threshold` is in the source's own units. The `threshold` curve requires it and no other curve takes it (D-101).
- The header must be exactly the line above. A note that contains a comma needs double quotes.
- An empty `lag`, `phase_in` or `instant_share` means 0.
- The source is a policy, a situation or a variable of any kind. The target is an ordinary variable only: a budget or derived figure is worked out, so a row pushes what it is worked out from (D-106).

## Loading: errors and warnings

1. **Shapes.** Each file is checked on its own: fields present, types right, values allowed.
2. **Checks across files.** They run only if every shape is right.

Within a pass, all problems are thrown together as one error with one line each (D-098), such as `variables.yaml, line 12: min: expected a number, got "ten"`. A missing field has no line, so its message points at the entity it belongs to. In the CSV, the header is row 1.

An **error** is something the sim cannot run with. A **warning** is valid data that is probably not what the author meant; the runner prints it and plays on. When there are errors, the warnings are not shown.

**Errors in the first pass**

| Message | Cause |
|---|---|
| `missing file` | One of the six files is not in the folder |
| The YAML parser's own text, then `got` and the line | Broken YAML, or `Map keys must be unique` for a field given twice |
| `missing` | A required field or cell is absent |
| `unknown field` | A field the schema does not know |
| `expected a number` (or `text`, `a whole number`, `true or false`, `a list`, `a map`) | Wrong type |
| `expected one of …` | An unknown kind, formula, curve or `better` |
| `expected an ID (a lowercase letter, then a-z, 0-9 or _)` | A badly formed ID |
| `expected a month like "2026-01"` | A badly formed month |
| `expected a number above 0` | `step`, `unit_share` or `vote_steepness` is 0 or less |
| `expected a whole number above 0` | `turns_per_year` or `term_years` is 0 or less |
| `expected a number that is not negative` | A chance, price, choice cost, combination share or capital setting is below 0 |
| `expected at least two choices` (or `one group`, `one layer`) | A list that is too short |
| `expected kind tax, spending or free, with min, max and step; or kind spending with choices` | A policy that fits neither shape |
| `a situation has either on_above and off_below, or on_below and off_above` | A mixed pair of levels |
| `expected the columns …` | The CSV header differs |
| `expected 9 cells, got …` | A CSV row with too many or too few cells |
| The CSV parser's own text | Broken CSV, such as a stray quote |
| `expected a duration in months that is not negative` | A negative `lag` or `phase_in` |
| `expected a share from 0 to 1` | `instant_share` outside 0–1 |

**Errors in the second pass**

| File | Message | Cause |
|---|---|---|
| Any | `unknown ID "…"` | A reference to nothing |
| Any | `"…" is not an ordinary variable (…)` | `share_of`, a budget setting, tax base, collected share, approval or effect target of another kind |
| Any | `duplicate ID "…", also at …` | Repeated among variables, policies and situations, or within paths, choices, layers or groups |
| scenario | `the chances add up to …, expected 1` | |
| scenario | `"…" is not an external variable` | Growth figures for something else |
| scenario | `expected … yearly figures, got …` | Fewer figures than years in the term |
| scenario | `path "…" starts "…" with …, but path "…" with …` | The first year differs between paths |
| variables, policies | `… is not below the max of …` | The range is empty or reversed |
| variables, policies | `… is outside the range … to …` | A start, `neutral` or `was` level outside its range |
| variables | `an accounting variable is one of …` | An accounting ID that is not one of the five |
| variables | `the accounting variable "…" is missing` | |
| variables | `a formula cannot read another derived variable, "…"` | |
| variables | `yearly_growth needs an external variable, "…" is …` | |
| policies | `"…" is not before the start, "…"` | `was.until` is not before the game |
| policies | `unknown choice "…"` | `start`, `neutral` or `was.level` names no choice |
| voters | `repeated combination "…"`, `missing combination "…"` | |
| voters | `expected one group per layer, got "…"` | |
| situations | `… is on the wrong side of the off level, …` | It would switch off before it switches on |
| effects | `"…" needs a min and a max to be a source` | An accounting or derived source without a scale |
| effects | `only the threshold curve takes one, got … on "…"` | |
| effects | `missing, and the curve is "threshold"` | |
| effects | `expected at least … and below …, got …` | The threshold is outside the source's range |
| effects | `same-turn loop … ; one of its rows needs a lag and no instant share` | Variables that need each other's value of the same turn |

**Warnings**

| File | Message | Cause |
|---|---|---|
| scenario | `… is above the cap of …` | The player starts with more political capital than can be held |
| scenario | `expected … yearly figures, got …` | More figures than years; the rest is unused |
| scenario | `path "…": the growth figures take "…" to …, outside its range of … to …` | Rows that read the driver stop responding there |
| variables | `a key figure without a theme is in no list of figures` | `key: true` and no `theme` |
| variables | `may divide by zero, "…" has no min above 0` | The `over` of a `share` |
| variables | `… is not the interest rate times the debt, …` | Published interest is off by more than 0.1% |
| variables | `… is not revenue minus spending minus interest, …` | The published balance is off by more than 0.1% of revenue |
| variables | `the policies bring in more than the published revenue, … against …` | "Other revenue" would be negative |
| variables | `the policies cost more than the published spending, … against …` | "Other spending" would be negative |
| policies | `… cannot be reached from … in steps of …` | The starting level does not lie on the steps from `min` |
| policies, effects | `… months is not a whole number of turns at … turns a year` | A `lag`, a `phase_in` or the age of a `was` change |
| voters | `the shares add up to …, not 100` | More than 0.2 away |
| situations | `the on level equals the off level, …` | The situation may flicker |
| effects | `… does nothing without a lag or a phase-in` | An instant share with nothing to split |
| effects | `identical to row … ("…" to "…")` | Equal in every column but the notes |

## The order of a turn

`advanceTurn` in `sim/game.ts` does eight things.

1. **The player's changes** are checked and charged. First, so that they act in the turn they are made.
2. **The outside drivers** take this turn's figure from the drawn path. They depend on nothing inside the country, and the network reads them.
3. **The network**: every ordinary variable, each after the ones it needs. The budget needs this turn's tax bases and interest rate.
4. **Money**: revenue, spending, interest on the debt the turn opened with, the balance, what inflation wears off the debt, the debt.
5. **The derived figures**, worked out from the budget and the network.
6. **The situations** switch on or off. They may watch any figure, so all figures must be final.
7. **The vote estimate**, as if the election were held at the end of this turn.
8. **New political capital** arrives. Last, because it can be spent from the next turn on.

**Turn 0** is the starting position: every figure as in the data, approval and derived figures worked out, situations checked once with all of them off before. Played turns run from 1 to `term_years × turns_per_year`; after the last one, `advanceTurn` refuses to go on. The last record's `voteShare` is the election result. It wins if it is more than half the vote (`hasWon` in `sim/election.ts`); the rule is in [voters](design/voters.md).

**Reading one turn late (D-105).** Accounting variables, derived variables and situations are known only at the end of a turn. An effect row reads them as they stood at the end of the turn before, and the row's own lag comes on top. Policies, external and ordinary variables are read in the same turn.

**Loops** between ordinary variables are allowed if at least one row in the loop has a lag and no instant share. A phase-in alone does not help, because its first part arrives at once.

## The screen's code

`ui/` draws the game and sends the player's actions to `sim/`; it holds no game rule. What the player sees is owned by [screen](design/screen.md). Two words: a **component** is a function from data to a piece of the page, and a **reducer** is one pure function `(old state, action) -> new state`. A **CSS module** (`X.module.css` beside `X.tsx`) holds styles whose names apply to that file only; `theme.css` holds the colours and spacing.

**No package for state, charts or styling.** One screen and one game object need only React's `useReducer`; the two charts, a line of at most 17 points and a bar, are small enough to draw by hand; CSS modules come with Vite, and plain CSS can be read without learning a framework. Take `recharts` if hover, zoom or several axes are ever wanted.

Turned down. Sizes are compressed, from Claude's own test builds of 2026-12-23, on top of React's 68 kB:

| Option | Why not | Would fit |
|---|---|---|
| `zustand` (0.5 kB) | One game object needs no store | Many distant parts that change separate pieces of state |
| `uplot` (22 kB) | No official React component | Thousands of points |
| `chart.js` (60 kB), `recharts` (119 kB) | Large for two simple charts | Many chart types |
| Tailwind, Mantine (sizes not measured) | A framework to learn, for a few own components | Many forms, menus and dialogs |
| Fetching the data files while running | A browser cannot list a folder, and loading can fail | Players who add countries without a build |
| IndexedDB | More work to use, and a save is tiny | Large or many saves |
| `jsdom` with Testing Library, for the tests | It does no layout and can pass where a real browser fails | A machine without a browser |

Sources, all read through a summarising tool on 2026-12-23: React on [reducers](https://react.dev/learn/scaling-up-with-reducer-and-context) and on [not storing what can be calculated](https://react.dev/learn/choosing-the-state-structure); Vite on [CSS modules and `import.meta.glob`](https://vite.dev/guide/features); Vitest on [testing in a real browser](https://vitest.dev/guide/browser/why); [uPlot](https://github.com/leeoniya/uPlot).

### The modules of `ui/`

| Module | One concept |
|---|---|
| **Without a page** | |
| `session.ts` | The running game and the reducer `updateSession`; `findPolicyReach`; `Detail`, what has its panel open: a `'variable'`, `'policy'` or `'situation'` |
| `scenarios.ts` | The data folders, bundled into the page |
| `storage.ts` | The one storage module: `saveGame`, `readSave`, `deleteSave` |
| `format.ts` | Numbers, money, shares, changes, dates and policy settings as text |
| `quarterNews.ts` | What the "This quarter" box reports |
| **Pages** | |
| `main.tsx` | The browser entry point; loads the design the address asks for |
| `App.tsx` | Which page shows; holds the reducer, saves and continues |
| `StartPage.tsx` | "Continue" and "New game" |
| `GamePage.tsx` | The layout of a running game |
| `ElectionPage.tsx` | The result and the account of the term |
| `PageFooter.tsx` | The scenario's `credit` lines, with their links, and the fixed explanations, under every page |
| **On the game page** | |
| `TopStrip.tsx` | Country, turn, capital, the money figures, the next-turn button |
| `QuarterBox.tsx` | The "This quarter" box |
| `PolicyList.tsx` | One row per policy |
| `PolicySlider.tsx` | The one control for all policies |
| `PlanPreview.tsx` | Price, money and pushes of the plan; exports the pure `describePushes`, and `PushList`, which the policy's panel shares |
| `KeyFigures.tsx` | The key figures and "More figures"; `FigureRow` and `FigureChange`, reused by the strip and the voters |
| `VoterGroups.tsx` | The expected vote and the approvals |
| `ChangeMark.tsx` | A change with sign, arrow and colour; `findTone` says whether a change is good news, bad news or neither |
| **The detail panel** | |
| `DetailPanel.tsx` | The panel for one figure, policy or situation; one sentence of a situation's start and end serves its own panel and the watched figure's |
| `LineChart.tsx` | One figure from turn 0 to now, as SVG; `readRange` and `findChartWindow` give its vertical scale |
| `CauseLists.tsx` | What moved an ordinary variable |
| `CauseBars.tsx` | A list of amounts with small bars on both sides of a zero line |
| `BudgetFigure.tsx` | The budget lines, or what the debt and interest bill come from; for the debt also what moved it in the latest turn |
| `FigureLink.tsx` | Names that open a panel |
| **The design trial (temporary)** | |
| `designs.ts` | The names of the designs and how each is loaded; `readDesignName` |
| `DesignTrial.tsx` | The "Design trial:" line of links at the top of the page |
| `designs/control/`, `designs/board/` | One trial design each |

### The chart and the cause bars

What the player sees, and why, is in [screen](design/screen.md) → What moved this number.

- **`readRange(variable)`** gives a figure's `min` and `max`. It gives null for the five budget figures, whatever the file says, and for a derived figure without both ends.
- **`findChartWindow(values, range)`** gives the values at the bottom and the top of the chart. The height is the larger of the line's own spread and `WINDOW_SHARE` (0.2) of the range. `WINDOW_SHARE` is a display constant in `LineChart.tsx`, not a rule of the game, so it is not in `data/`. Without a range the window is the line's lowest and highest value.
- **The window is centred on the line, then pushed back inside the range.** A derived figure is never cut off, so its line may leave the range; the window then stretches to hold the whole line.
- **Who uses them:** the panel's chart in every design, and the small history lines of the design `control`.
- **`CauseBars`** scales its bars to the largest amount that is written as a number. A cause written "almost nothing" gets no bar. The colour comes from `findTone` through the attribute `data-tone` (`good`, `bad` or `plain`), so a design can restyle it.

### The design trial (temporary)

The game runs in three looks. `control` and `board` are both kept for now, and the choice between them is put off (D-168). What each looks like, where it differs from the classic screen and what the designer still has to judge is in [screen](design/screen.md) → The two trial designs.

- **A design is four page components**: start page, game page, election page and footer. `App` gives each design the same props, and the session, the saving and the loading are shared.
- **`classic` is the first screen**, the files in `ui/` itself, and the default. It stays as the plain base (E42): most of the browser tests run on it, and both designs reuse its parts, such as the detail panel, the chart and the cause bars. `control` and `board` each have a folder in `ui/designs/`, loaded only when asked for, so that one design's styles do not reach another.
- **To open one:** `?design=<name>` in the address, a link in the "Design trial:" line, or `npm run dev:classic`, `dev:control` or `dev:board`. Vite allows one development server per project, so stop the last one first. An unknown name shows a message with the valid ones.

**Rules every design keeps**

1. It changes looks and layout, never a rule, a number or a mechanic. It imports the shared logic (`session.ts`, `format.ts`, `quarterNews.ts`, `describePushes`, all of `sim/`) and never changes it. A figure the logic does not give is reported, not worked out in the design.
2. Everything the classic screen shows or does can be reached, and the texts that explain a rule keep their wording ([screen](design/screen.md) → What the screen must explain). Headings and labels may differ.
3. It works at a phone's width (380 pixels) and on a wide screen (1280 pixels).
4. A change is never shown by colour alone, and text has a contrast of at least 4.5 to 1. The measured values stand at the top of `control.css` and `board.css`.
5. No new package, web font, file from another site or picture: shapes are hand-written SVG, and type comes from the fonts a computer already has.
6. No real party, politician or emblem, and nothing copied from an existing game.

**State.** Both were code-reviewed on 2026-12-24 and the findings fixed (E44). Each has browser tests of its own that play a short game; the classic screen keeps the full ones.

**The price of two designs:** from the first content wave on, every new piece of screen is built twice, three times with classic. Claude therefore advises choosing one before that wave's screen work.

**Weak spots in the code**

- Each design copies small pieces of display code that the classic components keep to themselves: the money line of a policy, the slider's labelled stops, the quarter's sentences, the election's table.
- Both restyle the shared detail panel and the shared list of pushes (`PushList`) from outside, so a change to their markup can break the look.
- `board`: a budget piece shows its name only where it fits, judged by an assumed letter width (`BudgetBars.module.css`). The icons of the themes are tied to Hungary's theme names in `pictograms.tsx`; an unknown theme gets a neutral shape.
- Not seen: `control` on a computer without the Bahnschrift font.

**To end the trial, once the designer names the design to keep and what to take from the other:**

1. Put the chosen design's files in place of the classic ones and port the full tests.
2. Delete `ui/designs/`, `designs.ts`, `DesignTrial.tsx` with its styles, the tests of both, the three `dev:<name>` scripts, the `design` prop of `App` and `choosePage` in `main.tsx`.
3. Bring this section, [screen](design/screen.md) and [commands](commands.md) in line.

### How state flows

1. `scenarios.ts` takes the text of every file under `data/` into the page at build time (`import.meta.glob`) and loads the one the address asks for with `loadScenario`.
2. The session holds the game (scenario folder, `GameData`, `GameState`, the planned place of each policy) and the open panel.
3. Every change to the session goes through `updateSession`. A planned place is cut off at what political capital reaches (`findPolicyReach`, over `findReach` in `sim/plan.ts`), so a plan is always affordable and next turn never refuses.
4. Components work out everything else from their props while drawing. The only state outside the reducer is `App`'s one-line notice about the save.
5. The seed of a new game is drawn in `App`, not in the reducer, which must stay pure: React runs it twice during development.

### Saving

- There is one slot, for all scenarios (D-166).
- A save is the scenario's folder name, the seed and the list of actions, not the game state. It sits in `localStorage` under `econ-simulator-game:save`, and its content is checked with zod when read.
- `App` saves after every played turn, in the handler that wraps `dispatch`, because the reducer must stay pure.
- "Continue" loads the saved country and replays the actions with `playRun` (`sim/playRun.ts`, also the runner's loop). A save that no longer plays is deleted, and the page says so in one sentence.
- If the browser refuses to save, the game goes on and the page says that it is not being saved.
- The browser's store holds [about 5 MiB per site](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria). With cross-site tracking prevention on, Safari may delete it after seven days of browser use without a visit to the site, which matters on an iPhone.

## The formulas

**Months to turns** (`monthsToTurns`): `months × turns_per_year ÷ 12`, rounded to the nearest turn (halves up). A duration above zero is at least one turn.

### Curves

In `sim/curves.ts`. The source, and the threshold with it, is first scaled: `x = (value − min) ÷ (max − min)`, kept within 0 and 1.

| Curve | Output | Reads as |
|---|---|---|
| `linear` | `x` | Every step counts the same |
| `diminishing` | `1 − (1 − x)²` | The first steps count most |
| `accelerating` | `x²` | Each further step counts more |
| `threshold` | 0 up to the threshold `h`, then `(x − h) ÷ (1 − h)` | Nothing until a level is passed |

Every curve gives 0 at 0 and 1 at 1, so a weight always means "how far the target moves when the source crosses its whole range".

### One effect row

`delaySignal` and `effectContribution` in `sim/effects.ts`. With `s` the curve's output per turn:

```text
delayed(t)      = mean of s over the turns t − lag − j, for j = 0 … max(phase_in, 1) − 1
signal(t)       = instant_share × s(t) + (1 − instant_share) × delayed(t)
contribution(t) = weight × (signal(t) − signal(0))
```

In pandas, the first line is `s.shift(lag).rolling(max(phase_in, 1)).mean()`, where `s` starts enough turns before turn 0 to fill the window.

- With a lag of two turns and a phase-in of four, a change in turn 3 shows nothing in turns 3 and 4; then a quarter arrives in each of turns 5 to 8.
- Subtracting the signal at turn 0 keeps every starting figure exact (D-050). A row whose source never moved adds exactly 0, and so does a situation that is on from turn 0, until it switches off.
- **Only a policy has a past.** With `was`, the earlier level holds up to the turn of the change, so the part that has not arrived by turn 0 keeps arriving (D-049). Every other source counts as having always stood at its turn 0 value.

**The value of an ordinary variable** is `start + sum of its contributions`, kept within `min` and `max`. `computeNetwork` takes the sum afresh from the start each turn. The cut-off applies to the value and not to the recorded contributions, so for a variable at the end of its range they add up to more than it moved.

### The budget

`computeBudget` in `sim/budget.ts`. Amounts are per year:

```text
tax revenue   = rate ÷ 100 × collected share × tax base, summed over the taxes
other revenue = its amount at turn 0 × (followed variable ÷ its start)
revenue       = tax revenue + other revenue
spending      = (costs of the spending policies + other spending) × trend index
interest      = interest rate ÷ 100 × debt at the start of the turn
balance       = revenue − spending − interest
erosion       = eroding rate ÷ 100 × debt at the start of the turn, or 0 without debt_eroded_by
debt          = debt at the start of the turn − (balance + erosion) ÷ turns_per_year
```

- **The published totals come out exactly.** On load, `findOtherLines` sets "other revenue" and "other spending" to what the policies leave uncovered (D-104). Other revenue then follows the variable that the scenario names (D-103).
- **The interest rate is an ordinary variable**, moved by effect rows like any other (D-102).
- **The erosion** is worked out by `findErosion`, which the debt's panel and the runner call too. It is not one of the budget variables. Why the rule exists and what it does to the game is in [budget](design/budget.md) → Inflation wears the debt away (D-167).

### Growth and the outside drivers

`buildGrowthIndex` in `sim/calendar.ts` serves the drivers and the spending trend. Within a year the index rises in equal steps:

```text
index at step k of a year = index at the year's start × (1 + growth ÷ 100 × k ÷ turns_per_year)
```

It has grown by exactly the year's figure at the year's last turn. `buildDriverSeries` puts one year of history in front, worked back from `growth_before_start`. In a year of zero growth the index stands still exactly, with no rounding dust, so a situation that switches on below zero does not start on a path that only touches zero.

### Derived figures

`computeDerived` in `sim/derived.ts` knows two formulas (D-107):

- `share`: `of ÷ over × 100`.
- `yearly_growth`: `(index now ÷ index one year earlier − 1) × 100`. It glides from one year's figure to the next and reaches the year's figure in its last turn.

**Situations** (`switchSituations`). With `on_above` 85 and `off_below` 80: off turns to on when the value is above 85, and on turns to off when it is below 80. A value exactly at a level changes nothing. `on_below` and `off_above` are the mirror image. As an effect source, a situation is 1 or 0.

### Political capital

`changeCost` in `sim/capital.ts`, per policy and per turn:

```text
x    = size of the move ÷ (range × unit_share); for named choices, the number of choices moved
cost = price for that direction × x × (x + 1) ÷ 2, rounded up, at least 1
held = min(cap, held − spent + per_turn)
```

A change to the level a policy already has costs nothing. `chargeChanges` refuses the whole set of changes if it costs more than the capital held, if a policy or a level does not exist, or if a policy appears twice. The rule and its table of examples are in [turn](design/turn.md).

### The vote

`voteShareOf` and `estimateVote` in `sim/election.ts`. A combination's support is the average approval of its groups. With `k` the steepness:

```text
d     = (support − 50) ÷ 50
g(z)  = z ÷ √(1 + z²)
share = 0.5 + 0.5 × g(k × d) ÷ g(k)
```

Support 0 gives no votes, 50 gives half and 100 gives all; a higher `k` is steeper around 50. At support 60, the share is 64% with `k` = 1 and 82% with `k` = 4. The total is the average over the combinations, weighted by their shares. There is one steepness per scenario, and the shares are divided by their sum (D-109).

### Where approval starts

`findStartingApproval` in `sim/election.ts`, once on load, over the rows from policies to that approval:

```text
start = common start + sum of weight × (signal(0) − curve(neutral level)), kept within min and max
```

The common start is the `start` in `variables.yaml`: the neutral 50, plus the scenario's common shift if it has one. Hungary's shift is −2.58, which makes it 47.42 (D-148); Toyland has none.

Without `was`, `signal(0)` is the curve at today's level, whatever the row's delays; this is the rule in [voters](design/voters.md). With `was`, **only the part of the change that has arrived by turn 0 is in the start**, and the network delivers the rest; otherwise the missing part would count twice (D-108).

### For the screen

- **What moved a variable** (`explainChange` in `sim/causes.ts`, ordinary variables only). Contributions are running totals since turn 0, so a row's part between two turns is the difference of the two, and rows of one source are added up. `heldAtLimit` is the real change minus the sum of the parts: what the range cut off, or the push first used up when the variable comes back from its limit. Parts and a remainder smaller than 1e-9 of the variable's range are floating-point dust and are dropped.
- **Reach** (`findReach` in `sim/plan.ts`): the lowest and highest place whose price the capital covers.
- **Direct money** (`directMoney`): the balance of two `computeBudget` calls on the latest figures, with and without the planned places.
- **Pushes** (`listPushes`): the effect rows from the policy whose curve gives another output at the new level, each with its direction and delays.

## Randomness and determinism

- The generator is `sfc32`: four 32-bit integers and integer arithmetic. The caller passes the state in and gets the next one back, so nothing is hidden.
- A game makes **one draw**, in `startGame`: which path the outside drivers follow. The seed decides nothing else. Toyland's seeds 1, 2, 3 and 14 give calm, hailstorm, drizzle and sunny.

| Forbidden in `sim/` | Enforced by |
|---|---|
| `Math.random`, `Date.now`, `Date()`, `new Date()` | Lint, tests included |
| Imports from `ui/` or React, and `import(…)` written as a call | Lint, tests included |
| The common Node modules and the common Node and browser globals, such as `node:fs`, `process`, `console`, `document` | Lint, tests excepted (D-097); the full list is in `eslint.config.js` |
| `Math.exp`, `Math.log`, powers: their last digit can differ between browsers (D-096) | Nothing, only the rule |

Source for the last row: the language standard leaves the last digit of `exp`, `log` and powers to each engine, https://tc39.es/ecma262/multipage/numbers-and-dates.html (read 2026-12, not re-opened since).

## The runner

Three commands, each started from the repo's root: `npm run sim` plays one game, `npm run batch` plays many, and `npm run facts` describes a scenario.

### One game

```bash
npm run sim -- --scenario toyland --seed 1 --out runs/x.csv
```

| Option | Meaning |
|---|---|
| `--scenario` | Required. The folder name under `data/` |
| `--seed` | Required. A whole number; write a negative one as `--seed=-1` |
| `--out` | Required. Ending in `.csv` writes CSV, anything else JSON. Folders are created and an existing file is overwritten. `runs/` is git-ignored |
| `--turns` | Optional. Turns to play, from 0 to the whole term, which is the default |
| `--actions` | Optional. A JSON file with the player's changes. Without it, nothing is changed all game |

**The actions file** has one list of changes per turn, the first for turn 1. `to` is a level or the ID of a named choice: `[[{ "policy": "bridge_repairs", "to": 55 }], [], [{ "policy": "festival_days", "to": "none" }]]`. The `actions` of a [save](#saving) have the same form, so with its seed a game played in the browser can be replayed here. Copying them out of the browser was not tried.

**Errors**, in all three commands, print a message without a stack trace, end with exit code 1 and write no file. A refused change names its turn, and a figure that is not finite names its turn and column.

**The CSV** has one row per turn, turn 0 included, so a 16-turn term has 17 rows. Its columns are `turn`, `capital`, `vote_share`, then one per policy (level or choice ID), variable and situation (1 or 0), by ID. Read it with `pd.read_csv("runs/x.csv", index_col="turn")`. It carries no seed and no path name.

**The JSON** holds the whole run: `scenario`, `seed`, `path`, `turnsPerYear`, `warnings`, `actions`; the ID lists `policies`, `variables`, `situations` and `effects` (`source` and `target` per row); and `turns`, one entry per turn with `turn`, `capital`, `voteShare`, `debtErosion` (what inflation wore off the debt, as a yearly amount; null at turn 0; not in the CSV) and the lists `levels`, `values`, `situationsOn` and `contributions`, parallel to the four ID lists. What each effect row added, per turn:

```python
run = json.load(open("runs/x.json", encoding="utf8"))
rows = pd.MultiIndex.from_frame(pd.DataFrame(run["effects"]))
moved = pd.DataFrame([t["contributions"] for t in run["turns"]], columns=rows)
```

The notebook `balance/explore_run.ipynb` does this for you: it plays a game through the runner, builds one table per kind of figure and charts what moved a variable.

### Many games: the batch

```bash
npm run batch -- --scenario toyland --plans runs/plans.jsonl --out runs/results.csv --turns-out runs/turns.csv
```

It plays every plan in one process, because starting the program is nearly all of a single game's time (D-173). `--turns-out` is optional, the rest is required.

**The plans file** has one JSON object per line (the format is called JSON lines; `pd.read_json(..., lines=True)` reads it):

```json
{"id":"a","path":"calm","actions":[[{"policy":"cheese_tax","to":30},{"policy":"bridge_repairs","to":55,"partly":true}],[]]}
```

- `id` may hold letters, digits, `_`, `-` and `.`. Repeated IDs are not refused; results are told apart by `id` plus `path`.
- `path` names the path to play. The batch finds the first seed from 1 to 1000 that draws it, so any row can be replayed with `npm run sim`.
- `actions` is the list of an actions file, one list of changes per turn. Missing turns at the end mean no changes.
- `partly` is optional: the change goes as far towards its level as the capital allows (D-178).

**What the capital does not pay for is left out.** `fitChanges` in `sim/plan.ts` goes through a turn's changes in the order listed:

1. A `partly` change is shortened to what the remaining capital reaches (`findReach`).
2. A change that moves nothing is dropped, and nothing reports it: the policy is already at that level, or a `partly` change cannot move a single step yet.
3. A change that costs more than what is left is **skipped** and reported with its price. A later, cheaper one can still be made.
4. Any other change is made, and its price comes off what is left.

**The results file** has one row per game. An empty cell means none, so read it with `keep_default_na=False`.

| Column | Meaning |
|---|---|
| `id`, `path`, `seed` | The plan, its path, and the seed that replays the game |
| `vote_share`, `won` | The election result, 0–1, and 1 or 0 |
| `changes` | The changes made, as `turn:policy:level:cost` separated by `\|`; the level is the one reached |
| `skipped` | The changes skipped, in the same form |

**The per-turn table** (`--turns-out`) is the CSV of one game with `id` and `path` in front, for all games below each other.

**Only an unaffordable change is skipped; any other fault stops the whole batch.** An unknown policy, path or level, a policy changed twice in a turn, more turns than the term has, or a figure that is not finite gives `Plan "a": …`. A line that is not a valid plan gives `Line 3 of the plans: …`, and so does an empty file. Both files are written only after the last game.

### The facts of a scenario

```bash
npm run facts -- --scenario toyland --out runs/facts.json
```

This is what the harness must know before it can plan, so that Python neither reads the data files nor repeats a rule (D-178):

- `scenario`, `turns`, and `paths` with their chances;
- `policies`: ID, the allowed `levels` from lowest to highest, and the `start`;
- `variables`: ID, `kind`, `min` and `max` (null where there is none);
- `effects`: `source`, `target` and `strength` of every row from one variable to another.

**`strength`** is the largest share of the target's range that the row adds per share of the source's range: `weight ÷ target's range × the curve's steepest slope`, without the sign. Delays are ignored, because they only spread a push over time. **Its blind spot:** rows from policies and situations are not listed, and neither is what the budget's own code links, so a loop such as debt → interest rate → interest bill → debt does not show.

## The balance harness

`balance/` plays thousands of games and looks for strategies that beat all others, policies that do not matter, and variables that explode or never move. It is Python on top of the batch and the facts commands and repeats no game logic. How to start a run, read its report and compare two runs is in [balance runs](balance-runs.md). This section owns D-173 to D-176 and D-178.

A plan is judged by its **share of the vote on each growth path**, with winning or not beside it (D-174): where most plans win, winning alone tells too little.

### The modules of `balance/`

| Module | Concept |
|---|---|
| `runner_calls.py` | The only module that starts the runner: `load_facts`, `play_plans`, `play_many` (over several processes), `play_turns`; also `read_changes`, which turns a `changes` cell back into a plan, and `hash_inputs` |
| `plans.py` | Building plans: every single move, every fast move, random plans, a plan without one policy or one turn |
| `named_strategies.py` | Eight hand-written strategies |
| `climbing.py` | One search: `climb` |
| `restricted_play.py` | The search with each policy frozen in turn, and `measure_losses` |
| `checks.py` | Stuck figures, largest moves, loop strength |
| `run_sizes.py` | How much the quick and the full run play |
| `balance_run.py` | The command that plays a whole run and writes its tables |
| `balance_report.ipynb` | The report: reads one run's folder and draws it |
| `explore_run.ipynb` | Not part of a run: one game in detail |

**The named strategies are inputs to the analysis, not game rules.** They read like players ("cut taxes", "gifts late") and are followed before and after a data change. Their policies and levels are Hungary's, so a scenario that lacks one of those policies gets doing nothing only.

**The levels in four of them are Claude's draft:** `raise_corporate_tax` (corporate tax 15%), `raise_income_tax` (20%), `shift_from_vat` (corporate tax 15%, VAT 22%, income tax 20%) and `repair_then_gifts` (corporate tax 15%, income tax 20%, then the gifts). The designer asked for strategies that raise the low taxes and cut VAT (E54). The reasons at the time: 15% was judged to bring in almost all that corporate tax can, and 20% is halfway from today's income tax of 15% to its neutral 25%. The runs have since measured more corporate tax revenue at 20% than at 15% ([roadmap](roadmap.md) → "Observations for stage 5 and the playtests"), so the first reason is weak. The designer keeps the levels for now and reviews the strategies as the game moves on (2026-12-24).

### One run

`balance_run.py` plays these parts and writes each as a table to `runs/balance/<scenario>-<size>/`, over the last run of the same scenario and size:

1. It asks for the facts, takes the fingerprint and deletes the old `run.json`.
2. `named.csv`: doing nothing and the named strategies.
3. `classes.csv`: two small classes of plans, played in full (D-175). `single` is every level of every policy in every turn, without the moves that were skipped. `fast` is one or two policies moved to a level as fast as the capital allows, pairs in both orders, because the first one named gets the capital first.
4. `random.csv`: random plans. Each turn has 0, 1 or 2 `partly` changes.
5. `climbs.csv`: the search, one row per climb, with the policy that was frozen or `nothing`.
6. `turns.csv`: every turn of the hand-written plans, each path's best plan and 200 random plans.
7. `run.json`: scenario, size, seed, date, fingerprint and minutes.

Every part is played on every path. **A folder without `run.json` holds an unfinished run,** and the report refuses it.

**The fingerprint** is a hash, a short code worked out from file contents: change one byte and it differs. It covers the scenario's files and every `.ts` file of `sim/` and `runner/` that is not a test; the runner counts because it picks the seeds and fits the plans. The report warns when it no longer matches. It covers neither the Python code nor the installed packages. Unverified: that two machines get the same fingerprint from the same commit.

### The search

About 10^72 different plans are possible over 16 turns, so they cannot all be played. (An estimate by sampling, Knuth's method; good to a few powers of ten.)

**A climb** is hill climbing: start from a plan, and at each step

1. make 200 changed versions of it, each with one to three random edits: add a change, drop one, shift one to a neighbouring level, or shift one to a neighbouring turn;
2. play them all in one start of the runner;
3. move to the best one if it is **at least as good** as the current plan. "At least", and not "better", lets a climb cross flat ground.

**Why 200 at a time:** one at a time would start the runner about 20,000 times per climb. Climbs of 20,000 games with 1, 20, 50, 100 and 200 tries per step ended equally well (steady path, 12 climbs each: the best at 79.7 to 80.1% of the vote, the worst at 76.2 to 77.3%; measured before the income groups changed).

The climb goes on from the plan that was **really played**, read back from the `changes` cell, so changes that the capital did not pay for do not pile up.

**Restricted play** asks what a policy is worth: how much worse is the best plan if the policy may never be touched? Per path:

1. Free climbs from random plans, with every policy allowed.
2. For each policy, climbs that never touch it. A quarter start from the best free plan with that policy taken out, the rest from random plans.
3. The **loss** is the best vote of all climbs on that path minus the best with the policy frozen. A frozen plan is also open to the free search, so it counts for the best of all, and no loss is negative.
4. The **spread** is the standard deviation of the frozen climbs from random plans. The others share one starting plan and end close together, which would make the search look more exact than it is.
5. A loss that is not above the spread is marked: it cannot be told from zero.

**Chance.** One seed serves the whole run, and every job gets its own seed derived from it before any job starts (numpy's `SeedSequence.spawn`). The same seed gives the same tables, whatever the number of processes.

### The two sizes

| | quick | full |
|---|---|---|
| Random plans | 500 | 2,000 |
| Free climbs per path | 12 | 24 |
| Climbs per frozen policy and path | 4 (3 from random plans) | 8 (6 from random plans) |
| Steps per climb | 20 | 100 |
| Changed plans per step | 200 | 200 |
| Games in Hungary's search | about 1 million | about 9.6 million |
| Time for Hungary on the desktop (2026-12-24, nothing else running) | 4.3 minutes | 32.5 minutes |

A run uses as many processes as the machine has logical processors, 28 on the desktop. They are processes and not threads, because editing plans in one Python process would hold up the rest.

### The checks

- **Stuck** (`share_stuck`): the share of turns, turn 0 included, that a figure spends at or past an end of its range. An ordinary variable is cut off there. A derived one is not, so it can run past its range; effect rows then read nothing more from it.
- **Flat** (`largest_moves`): a figure's largest move from its start in any game, as a share of its range. The report lists figures below 1%; that is a line for the chart, not a judgement.
- **Loops** (`loop_strength`): the largest absolute eigenvalue of the matrix of `strength`. Below 1, a push around the loops among the effect rows dies out; at 1 or more it **may** run away.

Only variables with a `min` and a `max` are checked for the first two.

### Python packages

`pyproject.toml` names the four packages (pandas, numpy, matplotlib, ipykernel) and the Python version, and `uv.lock` pins everything under them, like `package-lock.json` (D-176). Commit the two together. `uv run --locked <file>` installs what is missing and refuses a lock file that is out of date. `npm run test:py` runs the harness's tests; `npm run check` does not include them.

Turned down:

| Package | Why |
|---|---|
| pytest | Nicer tests, not needed: the tests use Python's own `unittest` |
| pyarrow | Smaller and faster files, but CSV is fast enough |
| scipy | Its optimisers expect smooth numbers, not lists of policy steps |
| tqdm | Progress bars, not needed |
| PyYAML | The facts command makes it unnecessary; reading the YAML in Python would write the rules twice |

### Limits of the harness

- **The best plan found is a lower bound on the best possible.** A better plan may exist, so finding no dominant plan never proves that there is none.
- **Losses lean upward.** Each compares the best of many climbs with the best of a few. Read the search's own miss beside them: the best of all climbs minus the best free climb, which the report prints.
- **The quick size's spread comes from 3 climbs,** so it is a weak guide to what is noise.
- **`skipped` is always empty for `partly` changes,** so it does not show whether a target was reached. A drawn plan is not the played plan either; the `changes` cell is.
- **`loop_strength` is not a loop's real gain.** It ignores signs, takes each curve at its steepest, and has the blind spot of [`strength`](#the-facts-of-a-scenario). Loops through the budget or a situation have to be judged from the games.
- **The per-turn table is built in memory,** which is why it holds only some of the random plans.
- **The search's cost** is paths × (free jobs + policies) × climbs per job × steps × tries, with 3 free jobs. It grows with every policy and path, and each game takes longer with more turns. Once events draw random numbers, it also grows with the number of seeds per plan.
- **More processes help only up to about 14.** A search job on Hungary played 964 games a second in one process, 3,802 in 7, 4,581 in 14 and 4,631 in 28 (2026-12-24, nothing else running). Node takes 97% or more of a step; Python and the files take about a tenth of a second of a four-second job, and starting Node and loading the data about 0.2 of the 0.75 seconds that 800 games take. The desktop has 20 cores under its 28 logical processors, and past 14 processes Node waits instead of computing. Unverified: that memory handling causes the waiting. Giving Node more room for new objects (`NODE_OPTIONS=--max-semi-space-size=64`) made 28 bare batches 30% faster; it was not tried on a real search and is not set anywhere. The free jobs, 3 per path and 12 over the four paths, run first and leave 16 processes idle.
- **Cloud sessions are untested.** Unverified: that uv fetches Python 3.14 and the locked packages there, and how fast a run is.
- **No balance run is made on GitHub,** only the harness's tests. GitHub's machines are small, and their speed for this was not measured.

Ways to keep runs affordable as the game grows, none of them built:

- keep the runner alive between steps;
- stop a climb that no longer improves;
- screen policies with the cheap classes before searching;
- keep a set of best plans and replay it after each change;
- more tiers of run size.

### Sources

What the harness's design was checked against, and how far each source was read. The research itself, with its measurements of the search, is kept in `worknotes/content-roadmap/research-5-balance-search.md`.

1. A. Jaffe, *Understanding Game Balance with Quantitative Methods*, 2013: [thesis](https://digital.lib.washington.edu/researchworks/handle/1773/22797) (read in parts) and the [2012 paper](https://ojs.aaai.org/index.php/AIIDE/article/view/12513) (summary only). The source of restricted play.
2. García-Sánchez and others, [*Automated Playtesting in Collectible Card Games using Evolutionary Algorithms*](https://iris.polito.it/handle/11583/2706329), 2018 (summary only).
3. de Mesentier Silva and others, [*Evolving the Hearthstone Meta*](https://arxiv.org/abs/1907.01623), 2019 (read in parts).
4. Mouret and Clune, [*Illuminating search spaces by mapping elites*](https://ar5iv.labs.arxiv.org/html/1504.04909), 2015 (read through a tool's summary).
5. Schadd and others, [*Single-Player Monte-Carlo Tree Search*](https://dke.maastrichtuniversity.nl/m.winands/documents/CGSameGame.pdf), 2008 (read in parts).
6. [*Predicting Game Engagement and Difficulty Using AI Players*](https://arxiv.org/abs/2107.12061), 2021 (abstract only).
7. de Mesentier Silva and others, [*Exploring Gameplay With AI Agents*](https://arxiv.org/abs/1811.06962), 2018 (abstract only).
8. [Interview with the makers of Slay the Spire](https://gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder), Game Developer (read through a tool's summary).

- **Caution against automatic tuning,** from source 3: its first tuner reached near-perfect balance by changing almost everything, which no designer could use. The authors then added "as few changes as possible" as a second goal.
- One search found no developer's account of machine-played balance tests for a political or 4X strategy game.

## Tests

43 TypeScript test files with 341 tests (`npm run check`), and 22 Python tests in four files (`npm run test:py`), as of 2026-12-24.

| Test files | What they pin |
|---|---|
| One per small module in `sim/` | Each formula against hand arithmetic, on tiny made-up data |
| `sim/readScenario.test.ts`, `sim/loadScenario.test.ts` | Toyland loads cleanly; each kind of mistake gives its message with the right line |
| `sim/buildGameData.test.ts` | IDs, durations, positions and starting figures land in the right places |
| `sim/game.test.ts` | Two turns against 17 results worked out by hand, independently of the code; changes charged and recorded |
| `sim/plan.test.ts` | Besides the screen's parts: what `fitChanges` keeps is always accepted by `chargeChanges` at the same cost |
| `runner/batch.test.ts` | A batch game equals the one-game command's from the same seed; an unaffordable change is reported with its price; an unknown policy stops the batch and names the plan |
| `runner/facts.test.ts` | Toyland's facts are those of its files; `strength` against hand arithmetic |
| `runner/output.test.ts` | The two formats agree; a figure that is not finite is refused |
| `runner/wholeGame.test.ts` | On every path to the election, also at six turns a year: values in range, start plus contributions, the debt sum. Also the same first year on every path, and a game saved halfway that plays on to the same end |
| `runner/hungary.test.ts` | Hungary loads, turn 0 shows the published totals and tax revenues, a do-nothing game on every path reaches the election |
| `runner/recordedRun.test.ts` | One whole game against `runner/recorded/toyland-run.csv`, and the real command writing the same file |
| `ui/*.test.ts` | The screen's pure parts: the reducer, the texts of numbers and of pushes, the chart's window, the quarter's news, the bundled scenarios |
| `ui/*.browser.test.tsx` | In a real browser: a Toyland term played to the election, a detail panel, the save and "Continue", the change mark, the cause bars, a short game in each trial design |
| `balance/test_harness.py` | The runner called from Python: both tables agree, a `changes` cell replays to the same game, a pool gives the same table as one start |
| `balance/test_plans.py` | The classes are complete on Toyland, a frozen policy is never touched, the named strategies play on Hungary |
| `balance/test_search.py` | A very short search on Toyland: never worse than doing nothing, no loss below zero, the same seed gives the same table; the loss and spread rules on a hand-written table |
| `balance/test_checks.py` | The three checks on small made-up tables, and on one the runner wrote |

**The screen's tests are thin.** In a review on 2026-12-23, 12 things were broken on purpose and the tests caught 4. Tests for the election page, the figures and the old save were added afterwards; the count was not repeated.

**Figures that must not be bent.** `sim/game.test.ts` holds figures worked out by hand; if one fails, find the cause and do not change the figure. Toyland's `loan_rate` maximum (6) and `bridges` minimum (37) are set so that a test game reaches the end of a range; without that, a broken cut-off passes the end-to-end tests.

**The recorded run** plays seed 2, the hailstorm path, with the changes in `runner/recorded/toyland-actions.json`; all three situations switch on. It shows that numbers changed, not that they are right. For several kinds of fault it is the only end-to-end catch, so read the difference before you accept it. After a deliberate change to the engine or to Toyland, record it again with `npx vitest run runner/recordedRun.test.ts -u`.

**`@vitest/browser-playwright` requires exactly Vitest's version,** so the two are upgraded together.

**Two groups, one command** (`vite.config.ts`): "node" is every test except `ui/**/*.browser.test.tsx`, and "browser" is those files, in the installed Chrome without a window. `npm run check` runs both, so it needs Chrome. On a machine without it, `npm run test:node` runs the first group alone. The test folders in `vite.config.ts` are an explicit list, so that nothing under `Democracy_4/` can run as a test.

## Tooling

**Import `csv-parse` only as `csv-parse/browser/esm/sync`.** The ordinary path builds for the browser without a warning and then fails when it runs, because it needs `Buffer`, which only Node has. Package versions are pinned in `package.json`.

**Node runs the TypeScript files directly.** It strips the types and checks nothing, so `npm run sim` can start with type errors in the code; `npm run typecheck` finds them. The code therefore uses no syntax that needs translating (no `enum`, no constructor shorthand), and imports carry their `.ts` ending.

**Three type-check settings files**, all run by `npm run typecheck`: `tsconfig.json` covers all TypeScript code under the bundler's import rules, with the types of Node and `vite/client`; `tsconfig.sim.json` (`sim/` without its tests) and `tsconfig.runner.json` (`runner/` and the sim's tests) prove that the imports work in plain Node.

**Lint keeps `sim/` pure, not the type check** (D-097). The type files of `csv-parse` bring Node's types with them, so `process` and `console.log` pass the type check inside `sim/`. Lint also demands a return type and a doc comment on every function, and applies the React hooks rules to `ui/`.

**The check on GitHub** (`.github/workflows/check.yml`) runs `npm run check`, `npm run lint:py` and `npm run test:py` on every push and pull request. `setup-uv` is pinned to a full version because it publishes no moving `v10` tag; its cache is keyed on `uv.lock` and `pyproject.toml`. GitHub uses Linux. When a step fails, a step after `npm run check` uploads `.vitest/attachments`, where Vitest saves the picture of a failed browser test, as the artifact `failed-browser-tests` of the run. Unverified: that the pictures arrive, because no browser test has failed there since the step was added.

- **It passes since its second run, on 2026-12-24 (commit a785d99),** the Python lint included: Chrome and uv work on GitHub's machines. The harness's tests pass there too, since 50fa4ac.
- **A design with a sticky top strip needs `scroll-padding-top`,** as `board.css` has. Without it, the click on a card's name in `board.browser.test.tsx` timed out on the first run (commit 7054db4): Playwright retries a click at other scroll positions, which put the card under the resting pointer, where its hover lift kept it moving, or left the name under the strip. It showed on the desktop only with the page slowed down.
- **The publishing job fails on every push** (first run a785d99, last seen 4976d01), at `actions/configure-pages` with "Get Pages site failed … Not Found": GitHub Pages is not switched on for the repo ([screen](design/screen.md) → Publishing).

**`npm run check` does not check Markdown:** `.prettierignore` skips `*.md` and `docs`.

**Publishing** is a second job of that workflow, `deploy`: on a push to `main`, after the checks pass, it runs `npm run build` and publishes `dist/` to GitHub Pages (D-157). `vite.config.ts` sets `base: './'`, so the page also works from a subfolder. Until Settings → Pages → Source is "GitHub Actions", expect the job to fail on every push to `main`. The upload and publishing steps are therefore still unverified, and the public link is not live. After the switch, start the failed run again under Actions, or push. The address should then be `https://dancser96.github.io/Econ_simulator_game/` (unverified).

## Recipes

After each one, run `npm run sim -- --scenario <name> --seed 1 --out runs/x.csv` to load the data. After a code change, or a change to Toyland, also run `npm run check`.

**Add a variable**
1. Add an entry to `variables.yaml`, with a `theme` if the screen should list it.
2. Add the rows that move it, and the rows it moves, to `effects.csv`. Nothing complains about a variable that no row touches.
3. For a voter group's approval, name it in `voters.yaml`.

**Add a policy**
1. Add an entry to `policies.yaml`, with its two prices and its neutral level.
2. For a tax, add its collected share to `variables.yaml` and name it, together with the base, in the policy.
3. Add its effect rows to `effects.csv`. Nothing complains about a policy without any.
- The published totals stay the same: the new money comes out of "other revenue" or "other spending". The loader warns if that turns negative.

**Add an effect row**
1. Add a line to `effects.csv`. The weight is in the target's units, for the source's whole range.
2. If the source is an accounting or derived variable, give that variable a `min` and a `max`.

**Add a situation**
1. If it watches a figure that does not exist yet, add a derived variable to `variables.yaml`.
2. Add an entry to `situations.yaml`.
3. Add rows with its ID as the source to `effects.csv`; the weight is the full push while it is on.

**Add a derived formula**
1. Add its name to `FormulaName` in `sim/model.ts` and its function to `FORMULAS` in `sim/derived.ts`.
2. Add its shape, and its name in the message, to `derivedSchema` in `sim/schema.ts`.
3. Say which inputs it accepts in `checkFormulaInput` in `sim/checkData.ts`.
4. If it has a field besides `of` and `over`, add that to `DerivedVariable` and to `buildVariable` in `sim/buildGameData.ts`.
5. Add a test to `sim/derived.test.ts`.

**Add a curve**
1. Add its name to `CurveName` in `sim/model.ts` and its function to `CURVES` in `sim/curves.ts`: 0 at 0, 1 at 1, plain arithmetic only.
2. Add its name to `effectSchema` in `sim/schema.ts`, and to the test in `sim/readScenario.test.ts` that pins the list. The curve tests cover every entry of `CURVES` by themselves.

## Left out on purpose

The harness has no search for one plan that is good on every path, no class of three or more policies moved together, and no choice of a game by its seed: the paths are all the chance there is until events draw random numbers.

Other kinds of search, and when they would come:

- **Evolutionary search,** which mixes good plans with each other: only if climbs keep getting stuck.
- **A map of the best plan per style of play** (MAP-Elites): a good second step, for the question "how many ways to win are there?"
- **Tree search** (Monte Carlo): fits poorly. One turn has thousands to millions of possible moves, so the tree is very wide and only 16 turns deep.
- **Reinforcement learning:** fits poorly. It needs a large package, training and tuning, and pays when the game reacts or contains chance, which this one hardly does.

Measures not built:

- how results react to one data value, because each value costs a search of its own;
- the loss from being forced to use a policy;
- the vote weighted by the paths' chances;
- how often good plans use a policy;
- how often each situation comes on.

A field that marks a designed index (D-039) comes with the first such variable; until then the loader refuses it as an unknown field. Early endings, events and turnout are in the backlog in the [roadmap](roadmap.md).

## Known limits

- A `share` divides by its `over` variable. The loader only warns when that variable has no `min` above 0.
- The variable named by `other_revenue_follows` must not start at 0. This is not checked; revenue then stops being a finite number, and the runner refuses to write the run.
- In a YAML file with syntax errors, messages stop at the first one that is not a duplicate key.
- A scenario ID equal to `turn`, `capital` or `vote_share` cannot be written as CSV and gives an error. In the batch's per-turn table, an ID equal to `id` or `path` would also collide, and nothing checks that.
- The runner looks for `data/` in the folder it is started from, so start it from the repo's root. `npm run sim` can choose the path only through the seed; the batch takes the path's name.
- What the balance harness cannot tell is under [Limits of the harness](#limits-of-the-harness).
- After an edit to the data files or to the engine's rules, an old save that still plays replays with the new numbers, so its past figures differ from what the player saw. A Hungary save from before D-167 reopens with a lower debt. The cure is a fingerprint of the data in the save; it is not built.
- The screen's dates come out right only when the turns of a year are whole months (`turns_per_year` 1, 2, 3, 4, 6 or 12). The loader does not check this.
- **The screen was tried only in Chrome on the desktop,** phone widths included. Not tried: Firefox, Safari, a real phone. The line "held at its limit" never came up in a played game; a test covers it.
- The page's main script is 527 kB (build of 2026-12-24), over Vite's warning line of 500 kB. In a test build React, the engine with its three parsers and Toyland's data came to 155 kB compressed, so they are probably most of it (own).
- On Windows, Vitest fails every test file when its working folder has a lowercase drive letter (`c:\…`). In Bash, use `cd /C/…`.
- Toyland proves the machinery, not the game. On Hungary, the first balance runs found no flat figure and no loop among the effect rows that can run away; loops through the budget or a situation are not covered by that number ([roadmap](roadmap.md) → "Observations for stage 5 and the playtests").
- The data format was fixed before the real effect rows were written. It is free to change until the first public release.
