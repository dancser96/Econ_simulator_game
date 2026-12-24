# Stage 3, the playable screen: build plan

**Status:** approved by the designer on 2026-12-23 ("Approved, all defaults, go ahead and build"). The build is running; its state is in `../handovers/stage-3.md`.
**Related:** `../../docs/design/screen.md` (the spec this plan builds), `questions.md` (the first fifteen engineering choices, the cautions, the research), `answers.md` (E8–E22 word for word), `../../docs/architecture.md` (the engine), `../../docs/roadmap.md`.

Temporary file. It is deleted when the designer closes stage 3.

## In short

- **What gets built:** the page you play on. Policies with sliders, key figures, voter groups, the budget strip, a panel that explains any number, saving, the election screen, and a public link.
- **In what order:**
  0. Before the screen: round 12's rows go into Hungary's data files, so that voters react and the game can be won. It is stage 2's last data work and comes first because step 1 edits the same files.
  1. Ground: the checking tools, four new data fields, and the calculations the screen needs from the engine.
  2. A thin first version that plays all 16 turns, and the workflow for the link. **You can play from here on.**
  3. The rest of the screen.
  4. Claude plays it through, the docs, the review guide.
- **Size:** 4 major steps, 13 minor steps, and step 0 before them. 3 new modules in `sim/` (one of them moved there from `runner/`) and about 21 in `ui/`, most of them small.
- **Who builds:** Opus what is easy to get subtly wrong (engine additions, game state, causes, saving). Sonnet the tooling, plain components, styling and docs. Fable briefs, integrates, verifies and talks to you.
- **New packages for the player:** none. For checking only: the ones you allowed in E21.
- **Left out on purpose:** everything the spec leaves out. See "Left out".

Three words used below:
- A **component** is a function that takes data and returns a piece of the page, like a Python function that returns HTML.
- A **reducer** is one pure function `(old state, action) -> new state`. All changes to the running game go through it, so they can be tested without a page.
- A **CSS module** is a style file whose names apply to one component only, like names local to a Python module.

## Questions

**Answered 2026-12-23, the designer's words: "Approved, all defaults, go ahead and build".** Outcomes:

| Question | Answer | Outcome |
|---|---|---|
| E23 | a | The table of `theme`, `key` and `better` stands as it is |
| E24 | a | "Moved most" is measured by the share of the figure's own range; growth abroad has no range and is never picked |
| E25 | a | The top strip names the quarter being decided, the "This quarter" box the one it reports |
| E26 | a | The box also lists the situations still on |
| E27 | a | The seven spending levers keep their 2024 figures; the totals are 2025's and the gap sits in "other spending" (D-158) |

The questions as asked:

Answer with a number and a letter. A skipped question takes its default.

**E23. Are these headings and good/bad directions right for Hungary's figures?**
[Decided: each variable gets a `theme` (its heading), `key` (one of the nine figures always in view, chosen in E11) and `better` (which way is good news; left out where neither is, and the change then has no colour).]

A variable without a theme does not appear in the figure lists. That is how approvals, the collected tax shares and the two outside indexes stay out of them.

| ID | Name on screen | `theme` | `key` | `better` |
|---|---|---|---|---|
| `gdp` | GDP | Economy | yes | up |
| `growth_abroad_rate` | Growth abroad | Economy | yes | up |
| `inflation` | Inflation | Economy | yes | down |
| `consumption` | Household consumption | Economy | | up |
| `profits` | Company profits | Economy | | up |
| `unemployment` | Unemployment rate | Work and pay | yes | down |
| `net_earnings` | Average net earnings | Work and pay | yes | up |
| `wage_bill` | The wage bill | Work and pay | | up |
| `poverty` | Poverty or social exclusion rate | Living standards | yes | down |
| `gini` | Income inequality (Gini index) | Living standards | | down |
| `housing_costs` | Housing costs too high for the household | Living standards | | down |
| `good_health` | Share rating their health good or very good | Health | yes | up |
| `doctors` | Working doctors per 10,000 people | Health | | up |
| `life_expectancy` | Life expectancy | Health | | up |
| `pisa` | Average PISA score | Education | yes | up |
| `teachers_pay` | Teachers' pay as a share of other graduates' pay | Education | | up |
| `crime` | Registered crimes per 100,000 people aged 14 and over | Public order | yes | down |
| `police` | Police officers per 100,000 people | Public order | | left out |
| `interest_rate` | Interest rate on the debt | Public finances | | down |
| `debt_share` | Debt as a share of GDP | Public finances | | down |
| `revenue`, `spending` | Revenue; Spending without interest | Public finances | | left out |
| `balance` | Budget balance | none (in the strip) | | up |
| `interest`, `debt` | Interest bill; Debt | none (in the strip) | | down |
| `vat_collected`, `income_tax_collected`, `corporate_tax_collected` | VAT, personal income tax, corporate tax really collected | none (on the tax's page) | | up |
| the eight `approval_…` | Approval of … | none (voter groups) | | up |
| `growth_abroad`, `usual_pace` | Economy abroad; The usual pace of growth | none (named only as causes) | | left out |

Three to look at: inflation is "down is good" although falling prices are not good news either; less inequality counts as good, which is a value judgement; police is left without a direction, because it is a means and not an outcome.

- a) **As in the table.** Fits if nothing jumps out; each cell is one word in a data file and can change any time.
- b) **The table with your corrections.** List only the cells to change.
- c) **Colour only for the nine key figures.** Fits if you want fewer value judgements on screen.

Recommendation and default: **a**.

**E24. How does the "This quarter" box decide which figures "moved most"?**
[Decided: the box names the three key figures and the two voter groups that moved most (E15).]
Billions of forint, percent and PISA points cannot be compared directly. Voter groups can: they all run from 0 to 100.
- a) **By the share of the figure's own range.** Each variable has a lowest and highest value in the data, and the effect weights already use that range. GDP up by 699 billion is 1% of its range, and so is unemployment up by 0.12 points. Growth abroad has no range in the data, so it is never picked; its change still stands beside it.
- b) **By percent change.** Needs no range, but figures near zero win almost every turn: growth abroad going from 1.4 to 1.2 is a fall of 14%.

Recommendation and default: **a**.

**E25. Which quarter does the strip at the top name?**
[Decided: the strip shows the date and the turn, such as "3 of 16"; the "This quarter" box reports what just happened.]
While you plan, the figures on screen are those at the end of the last quarter, and your changes count in the next one. The strip and the box can therefore mean different quarters.
- a) **The strip names the quarter you are deciding, and the box names the one it reports.** A new game opens on "Turn 1 of 16, Jan–Mar 2026". After next turn the strip says "Turn 2 of 16, Apr–Jun 2026" and the box "This quarter: Jan–Mar 2026".
- b) **Both name the quarter that just ended.** The date then matches the figures, but a new game opens on "turn 0", and the last decision is taken on a page that says 15 of 16.

Recommendation and default: **a**.

**E26. Where do you see that a situation is still going on?**
[Decided: the "This quarter" box lists situations that started or ended (E15).]
Read literally, a debt crisis is announced once and is invisible from the next quarter on, although it keeps acting.
- a) **The box also lists the ones still on,** in one short line: "Still on: Debt crisis".
- b) **Only start and end,** as decided. Shorter, but you have to remember.
- c) **A marker in the top strip.** Always visible, but the strip is already full on a phone.

Recommendation and default: **a**.

**E27. Do the seven spending levers keep their 2024 figures?**
[Decided: the base year is 2025, and a split that stops a year earlier is scaled to it (D-041).]
The levers start at 2024 figures while the budget totals are 2025's, and the gap sits in "other spending". Scaling them would clash with the ranges and pension costs you already decided.
- a) Keep the 2024 figures. The totals stay exact; only the split between the levers and "other spending" is a year old. The placeholder mark goes and the exception is recorded.
- b) Scale them to 2025 (about 8% to 11% up). Closer to the base-year rule, but the ranges, step sizes and pension costs need redoing.

Default: a. The build does not wait for this.

Asked in chat during the build (2026-12-23); the designer's words: "E27 Default".

## Engineering choices

Reported, not asked; object to any. The fifteen in `questions.md` stand.

1. **The country comes from the address:** `?scenario=toyland`, Hungary without it. An unknown name shows a message that lists the valid ones.
2. **"Continue" ignores the address.** It opens the country named in the save. There is one slot, so starting Toyland overwrites a Hungary save after its first turn.
3. **Replaying a save uses the runner's own loop.** `runner/playRun.ts` is already exactly "seed + actions in, game out" and imports only from `sim/`. It moves to `sim/playRun.ts`, the runner imports it from there, and the old file is deleted. Your approval of this plan covers that deletion.
4. **The causes list has one line per source, not per effect row.** VAT has two rows onto inflation (up at once, down again after a year); you see one line, "VAT", with their sum. The plan preview keeps the rows apart, because there the timing is the point.
5. **Figures without effect rows** get a sentence in place of the causes, naming the figures they are worked out from, each clickable: the debt, the interest bill, the debt share. Growth abroad says that it comes from outside the country.
6. **A spending lever shows two amounts.** The slider shows the level you set, in 2025 terms. Below it stands what it costs now, with the 1.5% yearly trend, and that cost's share of GDP. [Decided in the budget spec: the level is in 2025 terms, the cost carries the trend.]
7. **Revenue and spending in total** stand under "Public finances" in "more figures", because the strip holds only the balance, the debt and the interest bill.
8. **Rounding:** 1,000 and above in whole numbers, below that one decimal; a variable with the unit `share` shows as a percent (0.709 becomes 70.9%). A change that rounds to nothing shows "no change".
9. **Tests run in two groups, in one command.** Vitest's `projects` setting separates "node" (everything that exists now, plus the screen's pure functions) from "browser" (files ending in `.browser.test.tsx`). `npm run check` runs both. A new script `npm run test:node` runs the first group alone, for a machine without Chrome, such as a cloud session.
10. **The browser test uses the installed Chrome** instead of a download. The desktop has it, and GitHub's machines list it as preinstalled. The check on GitHub then gets no download step.
11. **Publishing is a second job in `check.yml`,** not a second workflow. It runs only on `main` and only after the checks pass, so a broken version never replaces a working page.
12. **The credit and the "voters do not react yet" note come in step 2,** because the page can be public from then on.
13. **A new game does not touch the old save until its first turn is played,** so "New game" needs no "are you sure".

## What the engine gains

Exact signatures, checked against the code as it stands. All are pure functions in `sim/`, each with a test. `record` is one turn of the game; a "place" is a position in a policy's list of allowed levels.

**New fields in `sim/model.ts`** (step 1.2). Text that a file does not give is `null`.

| Type | New fields |
|---|---|
| `VariableText`, which every variable has | `description: string \| null`, `source: string \| null`, `theme: string \| null`, `key: boolean`, `better: 'up' \| 'down' \| null` |
| `Policy` | `description: string \| null`, `source: string \| null` |
| `PolicyPosition` | `choiceName: string \| null` |
| `Situation` | `description: string \| null` |
| `GameData` | `startMonth: string`, `shareOf: number` (position of the variable), `voterLayers: { id: string; name: string }[]` |

**`sim/budget.ts`** (step 1.3)

```ts
/** What one tax brings in: headline rate times collected share times tax base. */
export function taxRevenue(policy: Policy, place: number, values: number[]): number;

/** What one spending lever costs in a turn, with the spending trend. */
export function leverCost(data: GameData, policy: Policy, place: number, turn: number): number;

/** One line of the budget; `policy` is null for "other revenue" and "other spending". */
export interface BudgetLine { policy: number | null; amount: number }

/** The lines that add up to a turn's revenue and spending, in a fixed order. */
export function listBudgetLines(
  data: GameData,
  record: TurnRecord,
): { revenue: BudgetLine[]; spending: BudgetLine[] };
```

- `sumTaxes` calls `taxRevenue`. The formula in `computeBudget` stays as it is, so the recorded run does not change.
- The balance needs no function: its lines are the revenue lines, the spending lines as minuses, and the interest bill. The change of a line is the difference of two calls.

**`sim/plan.ts`** (new, step 1.3): a plan before it is played. `places` holds one planned place per policy.

```ts
/** The political capital a whole plan costs. */
export function planCost(data: GameData, from: number[], places: number[]): number;

/** The plan as the list of changes `advanceTurn` takes. */
export function listChanges(data: GameData, from: number[], places: number[]): PolicyChange[];

/** The lowest and highest place a policy can reach with this much capital. */
export function findReach(
  policy: Policy,
  from: number,
  capital: number,
): { lowest: number; highest: number };

/** How much a plan changes the yearly balance, with every other figure as it stands today. */
export function directMoney(data: GameData, record: TurnRecord, places: number[]): number;

/** One thing a planned change pushes on; the three delays are the effect row's own, in turns. */
export interface Push {
  target: number;
  direction: 'up' | 'down';
  lagTurns: number;
  phaseInTurns: number;
  instantShare: number;
}

/** What moving one policy pushes on, one entry per effect row that really moves. */
export function listPushes(data: GameData, policy: number, from: number, to: number): Push[];
```

- `directMoney` is the balance of two `computeBudget` calls subtracted, both with the record's values, turn and debt.
- `listPushes` runs the row's curve at both levels. A threshold row that stays below its threshold is therefore not listed, and the direction is right for a negative weight.

**`sim/causes.ts`** (new, step 1.3)

```ts
/** What moved a variable between two turns: one part per source, the largest first. */
export interface Causes {
  parts: { source: Effect['source']; amount: number }[];
  /**
   * The part of the change the range cut off, or, when the variable comes back from its limit, the
   * push that was first used up there; usually 0.
   */
  heldAtLimit: number;
}

/** Splits an ordinary variable's change between two turns into its causes. */
export function explainChange(
  data: GameData,
  before: TurnRecord,
  after: TurnRecord,
  variable: number,
): Causes;
```

- "Since last turn" compares with the turn before, "since the start" with turn 0, where every contribution is 0.
- `heldAtLimit` is the real change minus the sum of the parts: what the range cut off, or, when the variable comes back from its limit, the push that was first used up there. Floating-point dust, in it and in the parts, counts as 0. The test drives a Toyland variable into its limit and checks that the list still adds up.

**`sim/election.ts`** (step 1.3)

```ts
/** Says whether a vote share wins: more than half. */
export function hasWon(voteShare: number): boolean;

/** Says whether anything moves any voter group's approval; if not, the vote never changes. */
export function votersReact(data: GameData): boolean;
```

**`sim/playRun.ts`** (moved, step 1.3): `playRun(data, seed, actions, turns): GameState`, unchanged.

## The modules of `ui/`

Pure functions, tested without a browser:

| Module | One concept | Step |
|---|---|---|
| `scenarios.ts` | The data folders bundled into the page | 2.1 |
| `session.ts` | The running game: reducer and state | 2.1 |
| `format.ts` | Numbers, money, shares, changes and dates as text | 2.1 |
| `quarterNews.ts` | What the "This quarter" box reports | 3.3 |
| `storage.ts` | The one storage module; tested in the browser | 3.4 |

Components, each with its own `.module.css` file where it needs styles:

| Module | Shows | Step |
|---|---|---|
| `App.tsx` | The right page: start, game or election. Holds the reducer | 2.1 |
| `StartPage.tsx` | "New game", later "Continue" | 2.1, 3.4 |
| `GamePage.tsx` | The strip, the three columns, the panel | 2.2 |
| `TopStrip.tsx` | Date, turn, capital, balance, debt, interest bill, next turn | 2.2 |
| `PolicyList.tsx` | One row per policy: name, slider, money, planned change | 2.2 |
| `PolicySlider.tsx` | The one slider, for all twelve policies | 2.2 |
| `ChangeMark.tsx` | A change with sign, arrow and colour | 2.1 |
| `PageFooter.tsx` | The credit and the fixed explanations | 2.2, 3.4 |
| `ElectionPage.tsx` | The result, later the account of the term | 2.2, 3.4 |
| `KeyFigures.tsx` | The key figures and "more figures" | 2.2, 3.1 |
| `VoterGroups.tsx` | Approvals by layer and the expected vote | 2.2, 3.1 |
| `DetailPanel.tsx` | The panel for one figure or policy | 3.2 |
| `LineChart.tsx` | One line, turn 0 to now, as SVG | 3.2 |
| `CauseBars.tsx` | A list of amounts with small bars | 3.2 |
| `PlanPreview.tsx` | Price, money and pushes of the plan | 3.3 |
| `QuarterBox.tsx` | The "This quarter" box | 3.3 |

`theme.css` holds the colours and spacing as variables.

## Steps

- Every minor step ends with `npm run check`, the `code-reviewer` agent, the `simplicity-review` skill and the handover.
- **Parallel** marks steps that run at the same time because they own different files.

### 0. Round 12 into Hungary's files

Opus. Parallel with 1.1 only; 1.2 and 1.3 wait for it.

[Decided in the content chat's round 12: the approval rows, what the three situations do, the interest rule on the debt and the deficit (D-149), a gentle vote curve (D-145), and one common shift of every group's starting approval so that the vote starts at a tie (D-148).]

- Files: `data/hungary/effects.csv`, `variables.yaml`, `situations.yaml`, `scenario.yaml`, `runner/hungary.test.ts`; the engine handover.
- Every number comes from the specs (`docs/design/voters.md`, `budget.md`, `economy.md`, `scenario.md`). None is invented; a number a spec does not give stays a marked placeholder and is listed in the review guide.
- The four `# PLACEHOLDER (round 12)` marks go. The fifth, the spending levers at their 2024 figures, stays: it waits for your call in the content chat. (settled as E27)
- **If a rule needs engine code** that the loader and the sim do not have (the common shift of D-148 and the deficit as a share of GDP in D-149 are the two candidates), the agent stops before writing it and reports what is missing. A change that only carries out a recorded decision is then built in this step; anything that would need a new rule comes to you first.
- Tests: the vote moves when a policy moves; doing nothing starts at a tie (D-148); the turn-0 totals still match the published figures.
- Afterwards the `code-reviewer` agent compares every new row with the specs, as it did for rounds 1 to 11.
- Left out: tuning. Whether the term is too hard or too easy is stage 5's question.

### 1. Ground

**1.1 Tooling.** Sonnet. Parallel with 1.2.

| File | Change |
|---|---|
| `package.json`, `package-lock.json` | The four dev packages of D-143 at their pinned versions; the script `test:node` |
| `vite.config.ts` | `base: './'`; the two test groups; Chrome through `playwright({ launchOptions: { channel: 'chrome' } })`, headless |
| `tsconfig.json` | `"types": ["node", "vite/client"]`, which covers `import.meta.glob` and CSS modules. No fourth settings file: the other two override `types` and stay as they are |
| `eslint.config.js` | The React hooks plugin's recommended rules, for `ui/` only |
| `.mcp.json` (new) | The Playwright MCP server, pinned to 0.0.88 |
| `ui/App.browser.test.tsx` (new) | The placeholder page renders. It proves the setup; 2.2 replaces it |

- `check.yml` stays unchanged here, because Chrome is preinstalled on GitHub's machines. If the first run there disagrees, the fix is one line: `npx playwright install --with-deps chrome`.
- Left out: other browsers, screenshot comparison, a coverage report.

**1.2 The four fields and the dropped texts.** Opus. After step 0, parallel with 1.1. Needs E23; takes the table as it stands if unanswered.

| File | Change |
|---|---|
| `sim/schema.ts` | `theme`, `key`, `better` optional on every kind of variable; `share_of` required, at the top level of `scenario.yaml` |
| `sim/checkData.ts` | `share_of` must name an ordinary variable |
| `sim/model.ts`, `buildGameData.ts`, `buildPolicies.ts` | The new fields of the table above |
| `data/hungary/variables.yaml`, `scenario.yaml` | The values of E23; `share_of: gdp` |
| `data/toyland/variables.yaml`, `scenario.yaml` | Made-up values; `share_of: harvest` |
| `docs/architecture.md` | The fields in "The data files" and the new error messages |
| Tests | One test that each text and field arrives; one per new error; made-up data in `sim/budget.test.ts`, `derived.test.ts` and `effects.test.ts` gets the new fields |

- It edits the same Hungary files as step 0, which is why it runs after it. Only this chat writes under `data/`.
- Left out: a flag for designed indexes (phase 1 has none), the `read` dates.

**1.3 Engine additions.** Opus. After 1.2.

- Files: `sim/budget.ts`, `sim/plan.ts`, `sim/causes.ts`, `sim/election.ts`, `sim/playRun.ts`, their tests; the import line in `runner/run.ts`, `runner/testScenario.ts` and the four test files that use `playRun`; `runner/playRun.ts` deleted.
- Tests besides the ones named above:
  - `planCost` equals what `chargeChanges` charges.
  - `findReach` stops exactly where one more step costs too much.
  - `directMoney` for Hungary's VAT plus one point is about 308 billion.
  - The budget lines add up to revenue and spending on every turn.
  - `hasWon(0.5)` is false.
- Left out: a forecast of the next turn (D-136).

### 2. First playable version

**2.1 The game behind the page.** Two agents in parallel, after 1.3.

*Part A, Opus:* `ui/scenarios.ts`, `ui/session.ts`, `ui/App.tsx`, `ui/StartPage.tsx`, `ui/main.tsx`, tests.

```ts
// scenarios.ts
/** The folder names under data/, in alphabetical order. */
export const SCENARIO_NAMES: string[];
/** Loads a bundled scenario; an unknown name throws an error that lists the valid ones. */
export function openScenario(name: string): GameData;
/** The scenario the web address asks for, or Hungary. */
export function readScenarioName(search: string): string;

// session.ts
export interface Game {
  /** The scenario's folder name, which a save needs. */
  scenario: string;
  data: GameData;
  state: GameState;
  /** Per policy, the planned place; equal to the current one where nothing is planned. */
  plannedPlaces: number[];
}
export interface Detail { kind: 'variable' | 'policy'; index: number }
export interface Session { game: Game | null; detail: Detail | null }
export type SessionAction =
  | { type: 'openGame'; scenario: string; data: GameData; state: GameState }
  | { type: 'planPolicy'; policy: number; place: number }
  | { type: 'nextTurn' }
  | { type: 'showDetail'; detail: Detail | null };
/** The reducer: returns the session after one action. */
export function updateSession(session: Session, action: SessionAction): Session;
```

- `openGame` serves both "New game" and "Continue"; the button's handler makes the state. The seed is drawn there, a whole number from 1 to 999,999, short enough to retype for the runner.
- `planPolicy` cuts the wanted place off at `findReach`, with the capital that the other planned changes leave. A plan is therefore always affordable, and next turn never needs to refuse.
- Undoing a change is planning the current place.
- `App` takes the scenario's name as an input, so a test can open Toyland without changing the address.
- Tests: planning clamps, planning one policy shrinks another's reach, next turn empties the plan, 16 turns end the game.

*Part B, Sonnet:* `ui/format.ts`, `ui/ChangeMark.tsx`, `ui/theme.css`, tests.

```ts
/** A figure with the decimals its size calls for, without its unit. */
export function formatNumber(value: number): string;
/** A figure with its unit; the unit "share" becomes a percent. */
export function formatFigure(value: number, unit: string): string;
/** A change with its sign, or "no change" when it rounds to nothing. */
export function formatChange(change: number, unit: string): string;
/** An amount as a percent of the variable that money is compared with. */
export function formatShareOf(data: GameData, amount: number, values: number[]): string;
/** The months a turn covers, such as "Jan–Mar 2026". */
export function formatPeriod(data: GameData, turn: number): string;
/** A policy's setting: "27%" or "A 13th month". */
export function formatPlace(policy: Policy, place: number): string;
```

- Left out: saving, the election screen.

**2.2 The playable page.** Sonnet, with the slider and the test reviewed most closely. After 2.1.

- Files: `GamePage`, `TopStrip`, `PolicyList`, `PolicySlider`, `PageFooter`, `ElectionPage` and plain first versions of `KeyFigures` and `VoterGroups`, with their styles; `ui/App.browser.test.tsx`.
- **The slider:**
  1. It is the browser's own range control, one stop per allowed place, so the arrow keys move one step.
  2. The part outside `findReach` is shaded, and the handle stops at the edge.
  3. A minus and a plus button of about 44 pixels stand at the two ends.
  4. The value beside it reads "27%" or "27% → 29%". Pensions show "A 13th month" in the same spot.
- `KeyFigures` lists the key figures and `VoterGroups` the approvals and the expected vote, without changes or headings.
- The plan's total price stands next to the political capital in the strip.
- The footer has "Source: HCSO / ksh.hu" with a working link and names Eurostat and the OECD. The note that voters do not react yet shows only while `votersReact` is false.
- `ElectionPage` says won or lost in words, with the share and "New game".
- One width folds the three columns into one.
- **The browser test:** open Toyland, press "New game", move a policy with its plus button, see the price, try to go past the shaded edge, press next turn until the election, read the result.
- Left out: the panel, the preview, the "This quarter" box, saving.

**2.3 The public link.** Sonnet. After 2.2.

- File: `.github/workflows/check.yml` gains a `deploy` job: build, then GitHub's own actions `configure-pages`, `upload-pages-artifact` and `deploy-pages`. It alone gets the permission to publish.
- Checked locally: `npm run build`, then `npx vite preview --base /Econ_simulator_game/`, so the page is served from a subfolder as on GitHub.
- It goes live only after your three actions (see "What the designer does"). Claude publishes nothing.

After this step you get a short note: `npm run dev`, and what works so far. It is not a formal review.

### 3. The rest of the screen

3.1, 3.2 and 3.3 run in parallel, each on its own files. A Sonnet agent then connects the panel, the preview and the box in `GamePage.tsx`, and Fable reads that diff. 3.4 follows.

**3.1 Figures and voters.** Sonnet.
- Files: `KeyFigures`, `VoterGroups`, `TopStrip`, `PolicyList` and their styles.
- The change beside every figure, coloured by `better`; the share of GDP as the smaller, paler second figure on the balance, the debt, the levers, the taxes' revenue and the two totals (D-043); "more figures" by theme, in the order the themes first appear in the file; the voter groups under their layers' names.
- Every figure and policy name becomes a button that opens the panel.
- Left out: sorting and filtering.

**3.2 The detail panel.** Opus.
- Files: `DetailPanel`, `LineChart`, `CauseBars` and their styles, with a browser test for one panel.

| Clicked | Below the chart |
|---|---|
| An ordinary variable | Causes since last turn and since the start; "held at its limit" when it is not zero |
| An approval | The same, with the sentence that causes count "since the start of the term" |
| Revenue, spending, balance | The budget lines with their amounts and changes |
| The debt, the interest bill, a derived figure | The sentence of engineering choice 5 |
| A policy (no chart) | Description and source; a tax's collected share and revenue, a lever's cost now |

- A cause can be clicked and replaces the panel's content. The two outside indexes are plain text.
- Left out: hover effects, a chart of the causes over time, the network map.

**3.3 The plan preview and the "This quarter" box.** Sonnet; Opus reviews the wording of the timing against the effect rows.
- Files: `PlanPreview`, `QuarterBox`, `quarterNews.ts` with tests, styles.

```ts
/** What happened in the last turn, ready to be put into sentences. */
export interface QuarterNews {
  started: number[];
  ended: number[];
  stillOn: number[];
  figures: { variable: number; change: number }[];
  groups: { group: number; change: number }[];
}
/** Compares the last two turns; null before the first turn is played. */
export function findQuarterNews(data: GameData, history: TurnRecord[]): QuarterNews | null;
```

- The preview shows, per planned change, its price, its money "at today's figures" and its pushes in words: "Household consumption: down, builds up over 12 months". Turns become months through the scenario's turns per year.
- A figure or group that did not move is not listed. Situations and budget figures carry "from next quarter".
- Left out: sizes of the pushes, written news.

**3.4 Saving, the election screen, the explanations.** Opus. After 3.1–3.3.
- Files: `storage.ts`, `App`, `StartPage`, `ElectionPage`, `PageFooter`, the browser test.

```ts
export interface SavedGame { scenario: string; seed: number; actions: PolicyChange[][] }
/** Saves the game; returns false when the browser refuses. */
export function saveGame(game: SavedGame): boolean;
/** Reads the save; null when there is none. Throws when its content is not a save. */
export function readSave(): SavedGame | null;
/** Deletes the save. */
export function deleteSave(): void;
```

- The key is `econ-simulator-game:save`. The content is checked with zod, the library the loader already uses.
- "Continue" loads the country and calls `playRun` with as many turns as there are action lists. If anything fails, the save is deleted and the page says so.
- If saving is refused (private window, full storage), the game goes on and the page says that it is not being saved.
- The election screen shows approvals, key figures and the debt at the start and the end, and the seed in small print.
- The footer explains that money is in constant prices, so inflation does not change it, and why a share of GDP can move by itself.
- The browser test now also closes the page's content and opens it again, presses "Continue" and finds the same result. A test cannot reload its own page, so the real reload is checked in 4.1.

### 4. Close

**4.1 Claude plays it.** Opus, with the Playwright MCP server. A whole Hungary game and a Toyland game, wide and at phone width, a real reload in the middle, screenshots. What it finds is fixed here, or listed in the review guide if it needs a decision.

**4.2 Docs.** Sonnet drafts, Fable reads. Files:
- `docs/architecture.md`: the UI, the storage module, the new `sim/` modules, the two test groups, the deploy job; the "never run in a browser" limit goes.
- `docs/design/screen.md`: E23 to E26.
- `CLAUDE.md`: layout, tooling, current state.
- `docs/status.md`, `docs/roadmap.md` (stage 4 folds into stage 3), `docs/glossary.md`, `docs/decisions.md`.

**4.3 Hand-over.** Opus drafts, Fable reads. `worknotes/stage-3/review-guide.md` with the assumptions first, a list of things to click, and a tour of `session.ts`, `plan.ts`, `causes.ts` and `PolicySlider.tsx` with Python comparisons; the item-by-item sweep of the questions and answers; `/efficiency` with the Fable share against its 25–30% ceiling.

## Left out

| What | Why |
|---|---|
| Network map, charts of causes over time, news texts, take-back, several saves, dark mode, sound, tutorial | The spec leaves them out; all are backlog |
| Forecast of the next turn | D-136 |
| Folding small causes into "other causes" | Needs a cut-off nobody has asked for; the list is about a dozen lines at most |
| Hover texts | They do not exist on a phone |
| Tests in Firefox, Safari and on a phone | One real browser covers what must not break. You try your phone through the link |
| Holding down plus or minus to run through steps | Not missed yet; the slider does big moves |
| Recognising that data changed under a save | See the risks |

## Risks and unverified facts

**Risks**
- **A save can change its past.** After an edit to the data files, an old save is dropped only if a change in it no longer works. If it still plays, it replays with the new numbers, and the figures of past turns differ from what you saw. During balancing that will happen often. Acceptable for a test link; the cure is a fingerprint of the data in the save.
- **Round 12 may need engine code.** Step 0 writes its rows first. The screen needs no change for new rows, but the common shift of starting approval (D-148) or the deficit as a share of GDP (D-149) may need a few lines in `sim/`, in a module that 1.3 also edits. That is why 1.3 waits for step 0.
- **The Playwright server may need a new session.** Claude Code loads the servers of `.mcp.json` when a session starts. Step 4.1 may therefore run after `/resume stage-3` in a new chat. The automatic browser test does not depend on it.
- **Stage 2 is not reviewed or committed,** and the check workflow has never run on GitHub. A failure there blocks the link, by design.
- **Phone:** a slider position for income tax is a few pixels wide. The plus and minus buttons are the answer, and 4.1 looks at it.

**Checked while writing this plan**
- `npm run check` passes: 215 tests in under a second of test time.
- The `vite/client` setting type-checks `import.meta.glob` and a CSS module, with the versions in `package.json`.
- Vitest 5.1.2's own type files have `projects` with `extends`; `vite preview` has `--base`.
- The versions of the five checking packages exist on npm and accept React 19, Vitest 5.1.2 and ESLint 10.
- Without player changes, on seed 2, the recorded causes add up exactly in both countries and no variable hits its limit.

**Read in documentation, not tried here**
- The two test groups side by side, and `channel: 'chrome'` through `launchOptions` (vitest.dev).
- Chrome is preinstalled on GitHub's Ubuntu 24.04 and 26.04 machines (their published software lists).
- The publishing actions: checkout 7, setup-node 7, configure-pages 6, upload-pages-artifact 5, deploy-pages 5 (Vite's guide). It sets `base` to the repository's name; we use `./`.
- `reactHooks.configs.flat.recommended` is the name of the lint preset (the plugin's readme on its main branch, not version 7.1.1).

**Unverified**
- That `import.meta.glob` works inside Vitest's Node group. If not, `scenarios.ts` is tested in the browser group.
- That React puts the range control's handle back when the reducer refuses a place. The browser test checks it.
- That the development server and the browser test accept `base: './'`.
- That installing `playwright` downloads no browser by itself.
- How much slower `npm run check` gets with a browser. It is measured in 1.1 and raised with you if the suite passes about a minute.
- Whether Windows needs `cmd /c npx` in `.mcp.json`. The page read did not say.
- That a cloud session has Chrome. `npm run test:node` is the fallback.

## What the designer does

1. **Now:** approve this plan and answer E23 to E26, or say "defaults".
2. **When Claude Code first asks:** approve the Playwright server from `.mcp.json`. If it never asks, start a new chat with `/resume stage-3` before step 4.
3. **After step 2, for the link:**
   1. Commit and push.
   2. On GitHub, under Settings → Pages, choose "GitHub Actions" as the source, once.
   3. Look at the run under Actions. If the publishing job ran before you changed the setting, start it again there.
4. **At the end:** play a term, follow the review guide, correct any `better` that feels wrong, and close the stage.
