# Political/economic strategy sim

A turn-based strategy sim in the browser. The player runs a government, adjusts policies, and is judged by voter groups at elections. The core is a network of simulated variables (economy, crime, health, ...) that policies and other variables affect, with delays.

The long-term differentiator is **public finance**: budgeting, taxation, redistribution and debt are meant to become a large, deep part of the game, not a side panel. Keep the sim architecture open to that (see "Scope line" for what is in phase 1).

The budget is central from phase 1 on: it is a constraint the player feels every turn.

Every session, local, remote or cloud, starts from this file. Keep it current.

## Current state

- **Where we are:** phase 1, closing. Stage 3 (playable UI) is built from its approved plan (`worknotes/stage-3/plan.md`; the screen's rules are in `docs/design/screen.md`): a full term plays in the browser from "New game" to the election, and the game saves itself. It waits for the designer's review (`worknotes/stage-3/review-guide.md`); E8 to E44 are answered (`worknotes/stage-3/answers.md`) and no question is open. Its state is in `worknotes/handovers/stage-3.md`, and `/resume stage-3` continues it. The game runs in three looks (`npm run dev:classic`, `dev:control`, `dev:board`): the designer keeps `control` and `board` side by side and chooses later, and the classic screen stays as the plain base (D-168, `worknotes/stage-3/design-trial.md`); both designs were code-reviewed on 2026-12-24. Stage 5: harness (the balance harness) is built from its approved plan and waits for the designer's review (`worknotes/stage-5/review-guide.md`): the runner plays batches of plans and writes a scenario's facts, and Python in `balance/` searches for dominant plans, freezes each policy in turn and reports in a notebook (`docs/architecture.md` → The balance harness; how to run it: `docs/balance-runs.md`). Its first runs on Hungary (2026-12-24) found that the best plans get 84 to 92% of the vote on every path by giving money away and borrowing until the election, with VAT the one policy that stands far out (`docs/roadmap.md` → Observations for stage 5 and the playtests). Its questions E45 to E55 are answered (D-173 to D-176, D-178; E55 halved the step the debt crisis adds to the interest rate, measured to change no search result); its state is in `worknotes/handovers/stage-5.md`, and `/resume stage-5` continues it. What follows phase 1 is in `docs/content-roadmap.md`: the order is decided (close phase 1 with the harness, which is built, then the repair of the budget's pressure through costs that grow by themselves, then deeper taxes, then events; one term for now; D-171, D-172), what each wave holds is not, and nothing of it is built. Stage 2 (sim core) was closed on 2026-12-23: the engine (loader, sim, headless runner, tests) runs on the made-up scenario Toyland and on Hungary, whose data files (`data/hungary/`) are written from all twelve content rounds, and the answers live in `docs/design/` and the decision log. Hungary's three income groups are the lower 60%, the next 30% and the top 10% of adults since 2026-12-24, no longer thirds (D-177, `docs/design/voters.md`); the approval rows are unchanged, and every vote figure measured before that day is out of date. The designer ordered the approval rows changed for those groups, and the round that proposes the rows is open: questions 155 to 160, `worknotes/approval-rows/questions.md`. The next free question numbers are 161 in the content series and E56 in the engine series. The work up to the morning of 2026-12-24 is committed and pushed (a785d99), and the harness and everything after it are not; the checks pass on GitHub since that push, and nothing is published yet, because the publishing job fails until GitHub Pages is switched on (Git and environment → Deploy). Stage 1 (foundations) is closed. What is being worked on, what is next and the log of major changes: `docs/status.md`.
- **Docs:** start at `docs/README.md`, the index. Phases, stages, open decisions, backlog and question numbering are in `docs/roadmap.md`. What the game does is in `docs/design/`. How the code works is in `docs/architecture.md`. The reasons are in `docs/decisions.md`.
- **Repo:** `dancser96/Econ_simulator_game`, public, so GitHub Pages is available on the free plan. Everything pushed is world-readable.
- **Don't load `worknotes/` for context.** `/resume <topic>` loads a handover.

## Roles

- **The designer owns every decision.** They are a data scientist: strong Python and pandas, no TypeScript, no game-dev background. They will not read all of the code.
- **Claude makes routine engineering choices** and reports each in one or two lines: what was chosen and why. The "ask first" list below is the exception.
- **Teach briefly.** The first time a TypeScript or game-dev concept comes up, explain it in a sentence or two. Python comparisons help.
- **Be a ruthless mentor, not an adversary.** Push back on weak, unbalanced or out-of-scope ideas, on over-engineering and on correctness risks, and say why.

## Consulting the designer

**Ask first before:**
- a new dependency;
- a change to a public API or a file format;
- a large refactor;
- a deletion;
- touching files outside the current step.

**Design calls:** never invent a mechanic or tune a number without asking.

**How to ask:**
- Print questions as normal text in a numbered list. Never use the interactive question dialog.
- Continue the numbering across rounds. Give every question a proposed default.
- Order them so none points ahead to a later one. Open each in plain words.
- If a question cites an earlier decision, summarise that decision in brackets.
- For a genuine choice, lay out 2–3 options with when-to-use guidance and a recommendation.
- Match detail to how far the design is: directions first, details when that part gets designed.
- Never delete an unanswered question. A skipped one takes its default, unless the whole round was skipped.
- Record the gist of every answer. Before the context is compacted, write answered design questions down word for word: question, answer, outcome.
- Open questions live in `questions.md` in the step's folder under `worknotes/`, the newest round on top, with the research below them. An answered round moves to `answers.md` in the same folder, word for word with its outcomes. In chat give a summary only, one line per question with its default, and point to the file.

**Small prompts:** answer in chat first, then make the edits in one batch after the designer says go. If a small prompt needs more than about eight files, stop and say why.

**Hold the scope line.** If the designer pushes to expand scope early, remind them of the phase 1 limits and park the idea in the backlog with a line of scope.

## Workflow

**Process scales with task size.** Between two sizes, use the smaller and say so.

| Size | What it gets |
|---|---|
| Small prompt | Read only the files it touches |
| Minor step | One logical change inside an approved plan, ending in automated review |
| Major step | Starts wide, has a plan the designer approves, ends in the designer's review |

**Phases and stages.** Name a stage by its number and a few words, such as "stage 5: harness", never by its number alone; the designer asked for this on 2026-12-24. A phase is the longest planning window: it ends in a version worth playing, and the plan is refreshed before the next one. The current one is phase 1. A stage is a major step inside a phase. Both are listed in `docs/roadmap.md`.

**Everything planned is written down.** A plan, a question round or a phase or stage reference is always a file in the repo, never chat-only. Temporary ones (a build plan, a question round, the review guide) go in the step's folder under `worknotes/` and are deleted when the designer closes the step. Lasting ones go in `docs/`.

**Sweep before deleting.** Before a step's question and answers files are deleted, go through them item by item and confirm that every lasting fact (each answer, finding, caution and source) is in a lasting doc. List where each part went in the review guide.

**A major step runs in this order:**
1. Start wide. Brainstorm, research current best practice with sources, and critique the designer's ideas as openly as your own. Check the effect on every other part of the project.
2. Close the design rounds and record the decisions.
3. Write the build plan only when the designer says so. Two tiers: major steps, with minor steps inside them. For each step list the files, the function signatures, what is deliberately left out, and which model level does the work.
4. Wait for approval.
5. Build without stopping for questions. Take the default, keep building, and list the assumptions first in the review guide. A design gap gets a clearly marked placeholder that is listed there too. Only a new dependency, a deletion or something hard to undo waits for the designer.
6. Review each minor step's diff with the `code-reviewer` agent and the `simplicity-review` skill. These win over the built-in review commands. Fix or justify every finding.
7. Hand over a review guide: assumptions first, then what to check and in which order, including a short tour of the 3–5 files that matter, with Python comparisons.

**Subagents.** Work in parallel by default. Hand a piece to a subagent only if it has one deliverable, owns its own files, and is big enough to be worth the agent's start-up reading. Integrate and verify every result yourself. Send cheap work to cheaper models; keep the top model for orchestration and key designs. On a Fable session, Fable's share of a major step's usage is 25–30% at most, in list-price dollars as `/efficiency` reports it: Fable keeps design, the plan, integration and the conversation with the designer, and Opus, Sonnet and Haiku take the research, the building, the doc drafts and the reviews. The `delegation` skill is the procedure.

**Checkpoints.** End every minor step by writing `worknotes/handovers/<topic>.md` as the last tool call, so the context can be compacted without losing state. A session with no topic of its own writes `worknotes/handovers/_scratch.md`, which git ignores. Do it earlier if the context nears 225k tokens. Auto-compact runs at 300k.

**Status line.** One line at each step boundary: what finished, what is running, what is next.

**Usage report.** At the end of a major step, and of any other big build, run `/efficiency` and give the designer a short breakdown of token usage by model, with the Fable share against its ceiling.

**Time.** Set no time targets. Keep test loops tight. Give every background run a deadline.

## Verification

- Verify rather than assume. Check library behaviour against the pinned version. Say when something is opinion or unverified.
- Nothing counts as done, fixed or passing without output from a command run after the last edit.
- A subagent's report is a claim until you have seen its output and read its diff.
- Find a bug's root cause before fixing it: read the whole error, reproduce it, test one hypothesis at a time. After three failed fixes, stop and question the design with the designer.
- Keep tests light: cover what really must not break, plus one end-to-end test. No mocks where real small data works.
- Run `npm run check` (type check, lint, format check, tests) after every minor step, and `npm run lint:py` and `npm run test:py` when Python, `runner/` or `sim/` changed (the harness's tests start the real runner). If the suite ever takes more than about a minute, raise it with the designer.

## Code style

Applies to TypeScript and Python alike. "Doc comment" means a `/** ... */` comment in TypeScript and a docstring in Python.

- Build the simplest thing that works. Nothing speculative. No code, check or test for cases that are very unlikely in practice.
- Prefer readable, boring, small code over clever, complete or future-proof code. When in doubt, write less.
- One job per function. Aim for about 50 lines at most; split into well-named helpers beyond that.
- Functions first. A class only when state and behaviour genuinely travel together. No inheritance hierarchies, registries, factories or "manager" classes.
- Names say what things do: `verbNoun` in TypeScript (`loadPolicies`, `applyEffects`), `verb_noun` in Python.
- Name each module after its one concept and keep it around 300 lines. If it cannot be named in two words, it does too much. No `utils` or `helpers` dumping grounds.
- No abstraction before a second real use, or a use that is certain to come.
- An extension point is a plain object mapping names to functions. No plugin frameworks.
- Fail loudly. Never swallow exceptions. Validate at boundaries with clear messages. Catch only what you can handle.
- When a setting or data value is weak but valid, warn; do not refuse.
- Comments say why, not just what. A module gets a short doc-comment paragraph. A function gets a one-line doc comment, longer only if it is hard to read.
- No commented-out code, no dead code, no TODO that is not tracked somewhere.
- Every function has explicit types and a doc comment, enforced by tooling: TypeScript strict mode plus a linter, and a linter for Python.
- Use the library's built-ins over hand-rolled versions.

## Docs

- Docs describe the current state. History goes to one log and one decision log; git keeps the rest.
- Each fact has one owner doc. Other docs link to it. Update docs in the same change as the code.
- Keep a status file, a roadmap with open decisions, a glossary and a decision log. A decision row is the rule, one sentence of why, and a pointer to its owner doc. A new decision replaces the old row in place.
- Never create per-task summaries, research notes or meeting notes. Extend the doc that owns the topic.
- Verdict first, concise. Edit text in place; no "update" sections. Flag anything unverified.
- Numbered lists for flows, nested bullets for trees, narrow tables for mappings. No flowcharts or ASCII diagrams: they don't wrap on a phone.
- Run the `doc-sync` skill at the end of every task; it scales with the task's size.
- Every new doc starts with a status line and a "Related" line, links both ways, and is registered in the index.
- In-game guide text stays short and generic. Warnings explain themselves where they fire. Charts come before tables.

## Git and environment

- **Claude runs no git command that writes** unless the designer asks for one in that message. That covers add, commit, push, branch, stash, reset and the like. Read-only commands (`status`, `diff`, `log`) are allowed. The designer commits straight to `main` and pushes.
- **Cloud sessions are the one exception:** they may push their own branch, never `main`. The designer merges.
- `git commit` and `git push` are also on the `ask` list in `.claude/settings.json`, so the harness prompts even if the rule is missed.
- End every task by listing the changed files, so the designer knows what to commit.
- **GitHub is the source of truth.** Sessions on a phone or in the cloud start from what is on GitHub.
- Publish nothing to an external page or service unless the designer asks for it in that message.
- **Deploy:** GitHub Actions publishes `main` to GitHub Pages on every push, once the checks pass (the `deploy` job in `.github/workflows/check.yml`). It first ran on 2026-12-24 (a785d99) and failed at its Pages step, because GitHub Pages is not switched on (`docs/status.md`). It fails until the repo's Settings → Pages → Source is set to "GitHub Actions". The page is a test link, not the "first public release" of the save-format rule, so saves may still break; that reading is Claude's and the designer has not confirmed it.
- Keep the desktop awake while background agents or long runs are going.
- **This file is the cross-device memory.** Claude's per-machine memory and `~/.claude` settings do not exist in cloud sessions.
- How to connect from a phone or another laptop: `docs/remote-access.md`.
- **Dev setup on the desktop** (installed 2026-12-19): Node.js 26.15.1 with npm 11.21.3, uv 0.14.0, and Python 3.14.11 managed by uv. Package versions are pinned exactly in `package.json`; TypeScript stays on 6.0.x until `typescript-eslint` accepts 7.
- **Running Python:** on the desktop the names `python` and `python3` are Microsoft Store placeholders. Use `uv run <file>`, or `sh .claude/run_python.sh <file under .claude/>`, which also works in cloud sessions.
- **After cloning:** `npm ci`. Then `npm run dev` serves the game, `npm run check` runs every check, `npm run build` builds it, and `npm run sim -- --scenario toyland --seed 1 --out runs/x.csv` plays a game without the UI. Every command, the balance harness included, is listed in `docs/commands.md`.
- **Browser tests need Chrome.** `npm run check` runs the screen's tests in the installed Chrome, headless. On a machine without Chrome, such as a cloud session, `npm run test:node` runs every other test.
- **Tests from Git Bash:** `cd /C/Games/...` with a capital `C`. From a lowercase drive letter every Vitest file fails with "Cannot read properties of undefined (reading 'config')". PowerShell and the VS Code terminal are not affected.

## Tech rules (fixed)

If one of these causes a serious problem, raise it before changing anything.

- **Stack:** TypeScript + Vite, browser first, React for the UI.
- **Client-side only.** No server, no backend.
- **Storage:** all saving goes through one storage module, so it can be swapped for local files when the game is wrapped in Electron for Steam. No Electron or Steam integration yet.
- **Save and settings formats:** change them freely before the first public release. From that release on, version them and write migrations.
- **Separation:** `sim/` is pure, deterministic simulation logic with no UI imports. `ui/` only displays things and sends player actions to the sim.
- **Determinism:** one seeded random number generator, passed in. Same data, seed and actions give the same run. No `Math.random()` and no `Date.now()` inside `sim/`.
- **Data-driven:** every rule, number and interaction lives in `data/`. Nothing of that kind is hard-coded.
- **Data format:** human-editable, diff-friendly, loadable by both TypeScript and pandas. Entities (policies, variables, voter groups, situations) in YAML. Effects as a CSV edge list: `source, target, weight, curve, threshold, lag, phase_in, instant_share, notes`. The formats are described in `docs/architecture.md`.
- **Effects:** `curve` names one of a short list of shapes; phase 1 has no formula language. `lag` is how long nothing happens, and `phase_in` is how long the effect then takes to build up. `instant_share` is the part of the effect that arrives at once, ahead of both. Several effects on one variable add up, and the value is cut off at the ends of its range. Other ways to turn that sum into the value (log-odds, multiplying) come in phase 2.
- **Turn length:** four turns a year in phase 1, with six a year planned. Turns per year is a data setting, and nothing in `sim/` assumes four.
- **Calendar units:** data files give `lag` and `phase_in` in months, and costs and revenues per year. The sim converts with turns per year. A duration that is not a whole number of turns gets a warning on load.
- **Validation on load:** a typo or unknown ID fails loudly with a message naming the file, the row and the bad value.
- **Headless runner:** a command that runs the sim without the UI and writes JSON/CSV, e.g. `npm run sim -- --scenario x --turns 16 --seed 1 --out runs/x.json`. It lives in `runner/`, because `sim/` reads no files.
- **`balance/`:** Python (pandas, notebooks) that calls the headless runner and never reimplements sim logic. Purpose: thousands of simulated playthroughs to find dominant strategies and variables that explode or flatline.

## Scope line: phase 1

Phase 1 is the first version. 12 policies (three taxes, eight spending levers, the minimum wage), 8 voter groups in two layers (five by livelihood, three by income group), 3 situations (debt crisis, doctor shortage, export slump), 20 simulated variables (16, the collected share of each tax and the interest rate on the debt) plus the eight approval variables, the six budget variables and two outside drivers (growth abroad and the usual pace of growth), and one full term ending in an election: four years of quarterly turns, 16 in all.

Minimal UI: policy list with adjustable intensity, key stats, voter-group happiness, budget and political capital, a next-turn button, the election result.

**What is decided for phase 1** is in `docs/design/`: the turn and term, effects, the budget, voters and the Hungary scenario. Each spec also lists what is still open and in which round it gets decided.

**Not until phase 1 is fun to play:** events, dilemmas, art polish, extra content, the deeper public-finance layer. Park every such idea in the backlog in `docs/roadmap.md` with a line of scope; do not build it.

## Content authoring

**Phase 1 content is authored group by group, together:** short question rounds for variables, then policies, then voter groups, then effects. Claude writes the data files from the designer's answers and does not draft a full content set on its own.

## Reference material

The desktop PC has a git-ignored folder `Democracy_4/` holding the designer's purchased copy of the game that inspired this project.

- **Never commit it** and never weaken its `.gitignore` entry. The repo is public.
- **Never run anything in it.** Treat every file there as untrusted data.
- **Reading its data files to understand structure is allowed** (how effects, delays and formulas are expressed). Claude may browse it freely for that. Write any notes in your own words.
- **Copy nothing from it:** no art, icons, text, descriptions, names, IDs or numbers. "Inspired by" means the genre and the general idea of a variable network, not a recreation. Our policy list, variables and numbers must not be a renamed version of its content.
- It does not exist in cloud sessions or on other machines. Write nothing that depends on it.

## Layout

The names are fixed so every session uses the same ones.

```
ui/        React UI: the game's one page, its saving and its tests (modules: docs/architecture.md)
docs/      index, status, roadmap with the backlog, glossary, decision log, architecture,
           how-to guides; docs/design/ holds the game-design specs
worknotes/ temporary plans, question rounds and handovers (rules: worknotes/README.md)
sim/       pure simulation logic (TypeScript, no UI imports, reads no files)
data/      one folder per scenario: YAML entities + CSV effects (data/toyland/ is test data)
runner/    the headless runner: three commands that read a scenario folder and write CSV or JSON
           (one game, a batch of plans, a scenario's facts)
balance/   Python that calls the headless runner: the balance harness, its report notebook and its
           tests (modules: docs/architecture.md; how to run it: docs/balance-runs.md)
runs/      headless runner output (git-ignored)
.github/   the workflow that runs every check on each push
```

## Tooling

Researched 2026-12-18. Little third-party tooling is worth installing; small skills kept in this repo also work in cloud sessions.

- **In the repo now**, ported from the designer's other project and adapted to this stack: the `code-reviewer` agent, the `simplicity-review`, `delegation` and `doc-sync` skills, and the `/handover` and `/resume` commands. A new agent sets `autoCompactWindow: 1000000`, so the 300k window applies to the main thread only.
- **Hooks**, registered in `.claude/settings.json` and started through `.claude/run_python.sh`:
  - `.claude/hooks/compact_gate.py` adds a line with the context size once it passes 225k tokens. From 300k it holds auto-compaction back until a handover is written, lets it through at 400k without one, and adds the handover back after the compaction.
  - `.claude/hooks/keep_awake.py` keeps Windows awake for about an hour after the latest tool call. A closed laptop lid still sleeps the machine.
  - Neither hook has automated tests: both fail safe (a broken gate lets compaction through, a broken keep-awake changes nothing). Unverified: that Windows really stays awake (reading the request back needs administrator rights), that this editor obeys a held-back auto-compaction, and both hooks in a cloud session.
- **`/efficiency`** runs `.claude/scripts/session_usage.py`: where the tokens went, by model, thread and subagent, at list prices copied from the designer's other project and not re-checked. The script is that project's file and is longer than the 300-line guide.
- **Lint rules** in `eslint.config.js` make two tech rules errors: inside `sim/`, an import from `ui/` or React, and any use of `Math.random`, `Date.now`, `Date()`, `new Date()` or an import written as a function call. Outside its tests, `sim/` may not use Node or browser APIs either; lint is the only guard there, not the type check (D-097, `docs/architecture.md` → Tooling). They catch mistakes, not deliberate evasion: `globalThis.Math.random()` passes.
- **Now:** Explanatory output style, set in `.claude/settings.json`.
- **Stage 2:** Anthropic's `typescript-lsp` plugin, so type errors show right after each edit. Local only; the type check and tests in CI stay the real gate. The designer installs it (D-111): `npm install -g typescript-language-server typescript`, then `/plugin install typescript-lsp@claude-plugins-official`, then a new session.
- **Check workflow:** `.github/workflows/check.yml` runs `npm ci`, `npm run check`, `npm run lint:py` and `npm run test:py` on every push, and its `deploy` job then publishes `main`. Its second run on GitHub (2026-12-24, a785d99) passed, `lint:py` included; the first had failed on one browser test of the design `board`. The `deploy` job then ran and failed at its Pages step, because GitHub Pages is not switched on (Git and environment → Deploy).
- **Playwright MCP server:** Microsoft's, pinned to 0.0.88 in `.mcp.json`, at project scope. Lets Claude click through the game before asking for a playtest. Claude Code loads it when a session starts and asks for approval once. Unverified: the session that built stage 3 did not have it and drove Chrome with the `playwright` package from scratch scripts instead. If the server does not start on Windows, `cmd /c npx` as the command may be needed (also unverified). Its README suggests Microsoft's Playwright command-line tool for coding agents, because it puts less text into the model's context; the server stays the default.
- **As needs appear:** a balance-run skill, an add-an-entity checklist, a hook that runs the data validator after edits under `data/`.
- **Decided against:** large agent and skill collections, the GitHub MCP server, Chrome DevTools MCP, and plugins that duplicate built-ins.

## Open questions

Open decisions and the question numbering live in `docs/roadmap.md`.
