# Stage 3: questions

**Status:** E8 to E35 are answered: rounds 1 and 2 and the review guide's round in `answers.md`, E23 to E27 in `plan.md`. E36 to E40 are answered and in `answers.md`. E41 is open, below. The next free number is E42.
**Related:** `../../docs/roadmap.md` (stages, "Carried into the stage 3 plan"), `../../docs/architecture.md` (what the engine offers), `../../docs/design/README.md` (the specs), `../../CLAUDE.md` (scope line, tech rules).

Temporary file. It holds the open questions, then the choices Claude takes without asking, the cautions and the research. A round moves to `answers.md` when it is answered. The folder is deleted when the designer closes stage 3, after the item-by-item sweep.

How to answer: a number and a letter is enough ("E8 a"). A skipped question takes its default.

## Round 6 (asked 2026-12-23): one question

**E41. Should the voter groups get short names too?** You asked for short names for the figures ("Crime" in place of "Registered crimes per 100,000 people aged 14 and over") and they are built. The eight voter groups were not part of that request, so they are untouched. Five of them are longer than they need to be on a narrow card.

- **(a) Shorten them (default).** Proposed: Pensioners (unchanged), Private employees (now "Employees of private firms"), Public employees (now "Public-service employees"), Business owners (now "Business owners and the self-employed"), Out of work (now "People out of work"), Low income, Middle income, High income (now each with "third"). The old wording moves to the group's description, as it did for the figures. Use this if the cards should read at a glance.
- **(b) Leave them.** Use this if "the self-employed" and "third" must stay in view, because the short form hides who is in the group.

Recommendation: (a), with one caution. "Business owners" drops the self-employed from the name, though they stay in the group; if that bothers you, say "Self-employed and owners" instead. Policy names are already short and stay.

## Engineering choices Claude would take without asking

1. **State: React's built-in `useReducer`,** in the top component. One screen and one game object need no store package (B1).
2. **The React state holds the game, the planned changes and the open panel, and nothing that can be worked out from them.** Totals and differences are computed when drawing, so they cannot go stale.
3. **Charts: hand-written SVG,** one component for a line and one for a bar. The smallest library that fits adds 22 kB to the download, the most convenient one 119 kB (B2).
4. **Styling: plain CSS through CSS modules,** with colours and spacing as variables in one file. CSS modules are part of Vite and keep one component's styles from leaking into another.
5. **Data files are bundled into the page as text** with Vite's `import.meta.glob`. A new country is a new folder and no code (B4).
6. **A save holds the country's folder name, the seed and the list of actions;** loading plays them again. It takes under a millisecond, and an edited data file cannot leave a save whose lists have the wrong length. This replaces the stage 2 choice of saving the full state, which D-100 allows but does not require. The price: after a change to the data files an old save may no longer play back (a change may have become unaffordable); it is then dropped with a message. Object if you would rather keep the full state.
7. **`localStorage` behind the storage module,** with a key that starts with the game's name, because all GitHub Pages sites of one account share one storage (B5).
8. **The seed is drawn in the UI when "New game" is pressed** and shown small on the election screen, so a game can be repeated in the runner.
9. **Four small additions to `sim/`** rather than rules in the UI: the revenue of one tax, the cost of a set of planned changes, "has the player won", and the causes of a change. Each gets a test.
10. **Texts already in the data files reach the screen:** descriptions, the names of choices and voter layers, the start month and the sources. The loader reads or checks them today but drops them.
11. **A relative base path (`./`)** in the build, so the same files work under GitHub Pages and later in a desktop wrapper.
12. **Interface words are English and stand in the components.** Game text is already in the data files (settled). A translation file comes with a second language.
13. **Numbers are rounded by one function in `ui/`,** with a fixed format, so two devices show the same text.
14. **Every change shows a sign and an arrow as well as a colour,** so it reads without telling red from green.
15. **One theme, light, with the system font.** Art is out of scope.

## Cautions

1. **Stage 2 is not closed.** The engine is neither reviewed nor committed, and round 12 is open. Building on it is fine; a requested engine change would touch the screen too.
2. **Hungary cannot be won yet.** With no approval rows the vote is exactly 50% every turn, and exactly half loses. Balance cannot be judged before round 12.
3. **"Runs soon" depends on a thin first slice.** The plan should start with a plain page that plays 16 turns (policies, budget, next turn, result) and add the panel, the "This quarter" box and saving afterwards.
4. **A cause list can fail to add up.** The engine cuts a variable off at the ends of its range but records the full pushes. The panel then needs a line "held at its limit". A list with a missing term reads as a bug.
5. **Approval has a hidden part.** A group's starting approval already contains today's policy levels, and the recorded pushes count from there. The panel must say "since the start of the term".
6. **Budget figures and situations act one turn late.** A crisis that starts this turn moves voters next turn. The "This quarter" box should say "from next quarter".
7. **Shares of GDP move by themselves** when GDP moves. The forint amount is what the player sets, so the share must look secondary.
8. **Three explanations are owed on screen:** inflation does not change the value of money, designed indexes are marked as such (phase 1 has none), and the statistical office is credited.
9. **React runs some code twice while developing,** to expose hidden side effects. The engine is safe because it is pure. The random seed must be drawn in the button's handler, not in the reducer. (from memory, unverified)
10. **Scope pressure to expect:** a network map, news texts, a take-back button, several saves, dark mode, sound, a tutorial. Each is a backlog line, not part of this stage.

## Research

Done 2026-12-23. Tags: (read) = read on the cited page through a summarising tool, so wording is ours; (seen) = seen in the repo or in a command's output; (own) = Claude's judgement or arithmetic; (unverified) = not confirmed.

### A. Inventory

#### A1. What the screen can already get

All (seen) in `sim/`.

| Element | Where it comes from |
|---|---|
| Load a country | `loadScenario(files)` gives `data` and `warnings`; `files` maps file names to text |
| New game, next turn | `startGame(data, seed)`, `advanceTurn(data, state, changes)` |
| Is it over | `isOver(data, state)`; `data.termTurns`, `data.turnsPerYear` |
| Policy list | `data.policies[i]`: `name`, `unit`, `kind`, `positions` |
| Allowed positions | `positions[j]`: `level`, `cost`, `choiceId`; the current one is `history[t].places[i]` |
| Price of one change | `changeCost(policy, from, to)` in `sim/capital.ts` |
| Political capital | `history[t].capital`; `data.capital.perTurn` and `cap` |
| Any figure | `history[t].values[i]`, named by `data.variables[i]` (`name`, `unit`) |
| Budget | `values` at `data.budget.revenue`, `spending`, `interest`, `balance`, `debt` |
| Voter approval | `values[data.voterGroups[g].approval]`; `name` and `layer` of the group |
| Expected vote | `history[t].voteShare`, 0–1; the last one is the election result |
| Situations | `data.situations[s].name`, `history[t].situationsOn[s]` |
| Previous turn | `history[t - 1]`: every turn is kept, so any difference is a subtraction |
| What moved a figure | `history[t].contributions[e]` with `data.effects[e].source` and `.target` |

- **The causes add up.** In a Hungary game with 16 changes, the differences between two turns' contributions matched the change of every ordinary variable to within 6 × 10⁻¹² (seen, one pair of turns checked).
- **A turn takes about 0.03 milliseconds** for Hungary (seen, under Node). Speed is no concern.

#### A2. What is missing

| Need | State today | Smallest fix |
|---|---|---|
| Cost of all planned changes | `chargeChanges` sums them but throws when they cost too much | Sum `changeCost` in a small function |
| Direct money effect of a plan | `computeBudget` can be called with planned `places` | A function comparing two calls |
| Revenue of one tax | `sumTaxes` is private and returns the total | Split out and export the inner formula |
| Cost of one lever now | `positions[].cost` is before the trend; `trendIndex[turn]` holds the trend | Multiply in one exported function |
| Share of GDP | Nothing says which variable is GDP; only the debt has a share | `share_of` (E12) |
| Key figures, themes, good or bad | No field | E12 |
| Names of choices | In `policies.yaml`; `buildPolicies.ts` keeps only `choiceId` | Pass the name through |
| Names of voter layers | In `voters.yaml`; a group keeps only the layer's ID | Pass the name through |
| Descriptions and sources | Allowed by the schema, dropped by `buildGameData.ts` | Pass them through |
| Start month | In `scenario.yaml`; `GameData` lacks it | Pass it through |
| "More than half wins" | By design no function says who won | One function in `sim/election.ts` |
| Causes of a change | Raw contributions only | One function: group by target, subtract, add the cut-off line |
| Causes of a budget figure | No contributions: these are sums | A list of budget lines |
| Reading files | `sim/` takes text; `runner/readFolder.ts` needs Node | `import.meta.glob` in `ui/` (B4) |
| Save and load | None; the state is plain data (D-100) | The storage module |
| A seed | `sim/` may not use `Math.random`; the lint rule covers `sim/` only | Draw it in `ui/` |
| Country's ID in a save | `GameData` holds the display name only | The UI knows the folder name |

**The loader in a browser.** The architecture doc lists this as never tried. A throwaway page outside the repo, built with Vite 8.4.4 from copies of `sim/` and `data/toyland/`, was opened in headless Chrome 158. It loaded all six files with no warnings and played seed 2 to a vote of 0.4759588544387326, the same as Node. `localStorage` returned the saved state unchanged. (seen) The same page in headless Edge printed nothing, for a reason not looked into; Firefox, Safari and phones were not tried. (unverified)

**Hungary's files** were being written by another agent during this research. As read, they hold 38 variables, 12 policies, 63 effect rows, 3 situations and 8 voter groups, and load without warnings. The vote is 0.500 on every turn of a do-nothing game. (seen)

#### A3. Already decided, so not asked again

| Decision | Where |
|---|---|
| React in the browser, no server | D-001 |
| One storage module for all saving | D-002 |
| `ui/` only displays and sends actions; no rules in it | D-003 |
| Forint a year as the main figure; the share of GDP smaller next to it, on the balance, the debt, every spending lever, every tax's revenue and the two totals | D-043, `docs/design/budget.md` |
| The balance, the debt and the interest bill on the main screen | `docs/design/budget.md` |
| A tax's own page shows its collected share; it is not a key figure | `docs/design/budget.md`, `docs/design/scenario.md` |
| Growth abroad shown as a yearly rate; the path is secret; no forecast | D-047, D-048, D-059 |
| Fixed steps for every policy; controls must work on a phone | D-056 |
| Starting figures stored as published; the screen rounds | `docs/design/scenario.md` |
| The screen says that inflation does not change the value of money | `docs/design/scenario.md` |
| Designed indexes are marked and explained on screen; phase 1 has none | D-039 |
| A credits screen with "Source: HCSO / ksh.hu" and a working link | `docs/design/scenario.md` |
| Game text is English and lives in the data files | `docs/design/scenario.md` → Language |
| More than half the vote wins | `docs/design/README.md` |
| In-game guide text is short; warnings explain themselves where they fire; charts before tables | `CLAUDE.md` → Docs |
| Save formats may change freely before the first public release | `CLAUDE.md` → Tech rules |

Carried into this stage by the roadmap: the layout of the share of GDP, the "what moved this number" list, lint rules for React, a test in a browser, the save module, and the loader's first run in a browser.

- **A question of wording.** If the game is on a public link (E20), "before the first public release" needs a reading. Claude's: a test link is not a release, and saves may still break. (own)

### B. Technology

Versions are from the npm registry on 2026-12-23. Pinned here: React 19.3.1, Vite 8.4.4, Vitest 5.1.2, ESLint 10.17.0. Sizes are from Claude's own test builds with Vite 8.4.4, compressed (gzip), on top of React's 68 kB. (seen)

#### B1. State handling

| Option | Adds | Fits when |
|---|---|---|
| `useReducer`, passed down as props | 0 | One screen, one game object |
| The same with React context | 0 | Values have to pass through many layers of components |
| `zustand` 5.1.1 | 0.5 kB, one package | Many distant parts change separate pieces of state |

- React's guide shows a reducer with context for a complex screen, once passing values down gets tedious: https://react.dev/learn/scaling-up-with-reducer-and-context (read)
- It also advises against storing what can be calculated while drawing: https://react.dev/learn/choosing-the-state-structure (read)
- `zustand` accepts React 18 and later. (seen, npm)
- **Recommendation:** `useReducer`. The engine's `advanceTurn` already has a reducer's shape: old state and action in, new state out. (own) New packages: none.

#### B2. Charts

| Option | Adds | Fits when |
|---|---|---|
| Hand-written SVG | about 0 | Few, simple charts of 17 points |
| `uplot` 1.6.32 | 22 kB with its CSS | Thousands of points |
| `chart.js` 4.6.3 | 60 kB | Standard charts drawn on a canvas |
| `recharts` 3.11.3 | 119 kB | Many chart types written as React components |

- `recharts` accepts React 19 (seen, npm). Its latest release is of 29 November: https://github.com/recharts/recharts/releases (read)
- `uplot` has no official React component, only a third-party wrapper, and calls its documentation unfinished: https://github.com/leeoniya/uPlot (read). Its npm entry last changed in March 2025. (seen)
- **Recommendation:** SVG by hand. The game needs a line of at most 17 points and a horizontal bar. (own) New packages: none. Turn to `recharts` if hover, zoom or several axes are ever wanted.

#### B3. Styling

| Option | Adds | Fits when |
|---|---|---|
| Plain CSS with CSS modules | 0 | A small set of own components |
| `tailwindcss` 4.3.5 | A build-time package | Someone fluent in its class names writes the markup |
| `@mantine/core` 9.9.1 | A large set of ready components | Many forms, menus and dialogs |

- Vite treats any file ending in `.module.css` as a CSS module, with nothing to install: https://vite.dev/guide/features (read)
- **Recommendation:** CSS modules. The game has buttons, lists and one panel, and you can read plain CSS without learning a framework. (own) The sizes of the other two were not measured.

#### B4. Getting the data files into the page

| | `import.meta.glob` with `?raw` | `fetch` from `public/` |
|---|---|---|
| How | Vite copies the files' text into the page while building | The browser downloads the files when the game starts |
| New country | A new folder under `data/`, then a build | A new folder, plus a list of countries kept somewhere, because a browser cannot list a folder |
| GitHub Pages path | Nothing to do | Every address must include the base path |
| Failure cases | None while running | Loading and network errors to handle |
| Fits when | A few small countries | Players add countries without a build |

- `import.meta.glob` takes `query` and `eager` options, and its arguments must be written out literally, not built from variables: https://vite.dev/guide/features (read; that page is for 8.4.2)
- `public/` files are copied as they are and referenced from the root: https://vite.dev/guide/assets (read)
- The test page used `import.meta.glob('../data/*/*.{yaml,csv}', { query: '?raw', import: 'default', eager: true })`, and it works in the built page. (seen)
- React, the engine with its three parsers and Toyland's text come to 155 kB compressed. (seen)
- **Recommendation:** `import.meta.glob`. New packages: none.

#### B5. Saving

| What is saved | Size as JSON |
|---|---|
| Toyland, full state, 16 turns, no changes | 12.6 kB |
| Hungary, full state, 16 turns, no changes | 16.5 kB |
| Hungary, full state, a change every turn | 24.5 kB |
| Seed and empty action lists | 0.07 kB |
| The runner's output file for Toyland (indented) | 26.5 kB |

All (seen). Round 12 adds about 40 rows, so expect the full state to stay well under 100 kB. (own)

- `localStorage` holds up to 5 MiB per site; the page must catch the error when it is full: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria (read)
- IndexedDB allows far more, and is asynchronous and more work to use. It fits large or many saves.
- **Safari may delete a save.** With cross-site tracking prevention on, it removes data written by scripts after seven days of browser use without a visit to the site (same page, read). This matters for playing on an iPhone.
- Storage belongs to the web address's host. Every project page of one GitHub account shares `<owner>.github.io`, so keys need a prefix. (own, from the address form in B9)
- **Recommendation:** `localStorage`. New packages: none.

#### B6. Tests and Claude's own clicking

| | Vitest browser mode | jsdom with Testing Library |
|---|---|---|
| Packages | `@vitest/browser-playwright`, `vitest-browser-react`, `playwright` | `jsdom`, `@testing-library/react`, `@testing-library/dom` |
| Runs in | A real browser | An imitation inside Node |
| Strength | Real layout and clicks | Quick start, no browser needed |
| Weakness | Slower start | Can pass where a browser fails |

- Packages and settings: https://vitest.dev/guide/browser/ (read, for 5.1.2). Trade-offs, including the slower start: https://vitest.dev/guide/browser/why (read)
- Existing tests can stay in Node beside one browser group, through Vitest's `projects` setting: https://vitest.dev/guide/projects (read). The exact settings for a browser group were not tried. (unverified)
- `@vitest/browser-playwright` 5.1.2 requires exactly Vitest 5.1.2, so the two are upgraded together. (seen, npm)
- Playwright can use an installed Chrome or Edge in place of its own download of a few hundred megabytes: https://playwright.dev/docs/browsers (read). GitHub's check would need an install step or a preinstalled Chrome. (unverified)
- `eslint-plugin-react-hooks` 7.1.1 accepts ESLint 10 (seen, npm). React recommends its `recommended` preset, which needs no React Compiler: https://react.dev/blog/2025/10/07/react-compiler-1 (read)

**What the one test does:** start Toyland with a fixed seed, plan one change, see its price, play 16 turns, read the result, reload the page and find the game again. The arithmetic of the screen is tested in Node. (own)

**The Playwright MCP server**
- The package is `@playwright/mcp`, 0.0.88 on npm. It needs Node 20 or newer. Useful options: `--browser` (`chrome`, `msedge`), `--isolated`, `--headless`, `--viewport-size`, `--device`, `--output-dir`: https://github.com/microsoft/playwright-mcp (read)
- Project scope means a file `.mcp.json` in the repo's root, committed. Claude Code asks for approval before first use in an interactive session: https://code.claude.com/docs/en/mcp (read)
- A likely content, not tried (unverified):

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp@0.0.88", "--isolated", "--browser", "chrome"]
    }
  }
}
```

- Native Windows may need `cmd /c npx` as the command. The pages read did not settle it. (unverified)
- **Worth weighing:** its own README says coding agents may do better with Microsoft's Playwright command-line tool plus skills, because it puts less text into the model's context (same page, read). `CLAUDE.md` names the MCP server, so that stays the default.
- It does not replace the automatic test: it helps Claude look, and nothing runs it on a push. (own)

#### B7. Phone support

- **Now:** a column layout that folds at one width, buttons large enough for a thumb, and no information that appears only on hover. A few lines of CSS and a habit. (own)
- **Later:** every hover text, wide table and side panel has to be redesigned. (own)
- The accessibility guideline asks for touch targets of at least 24 by 24 CSS pixels, with some exceptions: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html (read). Claude would use about 44 for the step buttons. (own)
- `index.html` already has the line that phones need to scale a page. (seen)

#### B8. New packages under the recommendations

| For | Packages |
|---|---|
| The game itself | None |
| Checking | `eslint-plugin-react-hooks`, `@vitest/browser-playwright`, `vitest-browser-react`, `playwright` |
| Claude's tools | `@playwright/mcp`, through `.mcp.json` |

#### B9. Publishing on GitHub Pages

- Vite's guide has a ready workflow: install, build, upload `dist`, deploy: https://vite.dev/guide/static-deploy (read)
- The page's address is `https://<owner>.github.io/<repository>/`: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages (read)
- The files must therefore know they are in a subfolder. The guide sets `base` to `/<repository>/`. A relative base (`./`) also exists, for when the path is not known: https://vite.dev/guide/build (read). The test page was built with `./`, but served from the root, not from a subfolder. (seen)
- The owner picks "GitHub Actions" as the source under Settings → Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site (read)
- The existing check workflow has never run on GitHub (seen, `docs/architecture.md`). It should pass there once before a second workflow is added. (own)
- **Recommendation:** pull it forward (E20). It is one file, it adds no package, and it is the only way to play on a phone without the desktop.

### C. Interface patterns

From general sources on interface and game design. No specific game's screens were used as a model. Direct research on budget games was thin: one post-mortem and no usability study.

#### C1. Before a change: what will it cost?

- **Prevent the error, do not report it.** Usability guidelines ask for designs that remove error-prone situations, and for a clear way out of an unwanted action: https://www.nngroup.com/articles/ten-usability-heuristics/ (read). Here: a button that cannot be afforded is grey, and a planned change can be undone (E13).
- **Show the price where the choice is made.** The same source prefers visible options to things the user must remember. One developer moved action costs directly under the action buttons for this reason: https://chadius.itch.io/fell-desert/devlog/1026061/version-00053-action-point-cost-under-the-action-buttons (from a search extract, page not opened)
- **Show the running total next to the parts.** The top strip shows capital left and the planned balance while you plan. (own) The project's budget spec notes that three budget games share this pattern, with each option's cost next to a running debt path. (seen, `docs/design/budget.md`)
- **Give the arguments per option.** A budget game with over 160 policy options showed pros, cons and sources for each; about 80,000 of 112,000 players finished it: https://www.gamedeveloper.com/game-platforms/postmortem-getting-serious-with-i-budget-hero-i- (read). This supports the list in E14 b but does not prove that the list caused it.

#### C2. After a turn: what changed?

- **People miss changes away from where they look.** Advice: group changes in one place, and do not let several animations compete: https://www.nngroup.com/articles/change-blindness-definition/ (read). Some thirty numbers change at once here, so a mark beside each is not enough (E15).
- **Important events must be announced.** A strategy-game design article says they should never happen without the player noticing: https://www.gamedeveloper.com/design/ui-strategy-game-design-dos-and-don-ts (read). Here: a situation switching on or off comes first in the box.
- **Colour alone is not enough:** https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html (read). Hence the sign and the arrow.
- **Good is not the same as up.** Falling unemployment is good news, so the colour needs a direction per variable (E12). (own)

#### C3. Why did it move?

- **Two levels, not three.** Show the few important things first and the rest on request; designs with more than two levels usually work badly: https://www.nngroup.com/articles/progressive-disclosure/ (read). Here: the page and one detail panel. A cause in the panel can be clicked and replaces the panel's content; no second panel opens.
- **Keep details in one fixed place.** The strategy-game article above advises against scattering information over the screen. (read)
- **A breakdown must be complete.** Players notice when a listed sum leaves a term out (from a search extract of a forum thread, page not opened: https://forums.civfanatics.com/threads/sukritacts-simple-ui-adjustments.695023/page-5). Hence the line "held at its limit" (caution 4).
- **Order causes by size, and fold the small ones** into "other causes" with their sum. (own)
- **Two time spans.** "Since last quarter" answers "what just happened"; "since the start" answers "what have I done". Both come from the same recorded numbers. (own)

#### C4. What was not found

- No study of whether an exact forecast helps or harms a policy game. The argument in E14 c is Claude's judgement.
- No evidence on hiding or showing a vote estimate (E16). Also a judgement.
