# Political/economic strategy sim

A turn-based strategy sim in the browser. The player runs a government, adjusts policies, and is judged by voter groups at elections. The core is a network of simulated variables (economy, crime, health, ...) that policies and other variables affect, with delays.

The long-term differentiator is **public finance**: budgeting, taxation, redistribution and debt are meant to become a large, deep part of the game, not a side panel. Keep the sim architecture open to that (see "Scope line" for what is in phase 1).

The budget is central from phase 1 on: it is a constraint the player feels every turn.

Every session, local, remote or cloud, starts from this file. Keep it current.

## Current state

- **Where we are:** phase 1, stage 0 (the design questions), in progress. No code yet. All its questions (11–26) are answered: `worknotes/stage-0/questions.md`.
- **Exists:** this file, `docs/roadmap.md`, `docs/remote-access.md`, `worknotes/README.md`, `.gitignore`, and the tooling under `.claude/`.
- **Next:** the designer closes stage 0, then stage 1 starts with its build plan. No code before that plan is approved. Phases, stages, open decisions, backlog and question numbering: `docs/roadmap.md`.
- **Blockers:** Node.js and Python are not installed on the desktop PC (checked 2026-12-18).
- **Repo:** `dancser96/Econ_simulator_game`, public, so GitHub Pages is available on the free plan. Everything pushed is world-readable.
- The status file, glossary, decision log and doc index (see "Docs") are created in stage 1. Until then this section is the status, and the answered design questions stay in `worknotes/stage-0/questions.md`.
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
- A question round lives in one file under `worknotes/`, with its research and its answers. In chat give a summary only, one line per question with its default, and point to the file.

**Small prompts:** answer in chat first, then make the edits in one batch after the designer says go. If a small prompt needs more than about eight files, stop and say why.

**Hold the scope line.** If the designer pushes to expand scope early, remind them of the phase 1 limits and park the idea in the backlog with a line of scope.

## Workflow

**Process scales with task size.** Between two sizes, use the smaller and say so.

| Size | What it gets |
|---|---|
| Small prompt | Read only the files it touches |
| Minor step | One logical change inside an approved plan, ending in automated review |
| Major step | Starts wide, has a plan the designer approves, ends in the designer's review |

**Phases and stages.** A phase is the longest planning window: it ends in a version worth playing, and the plan is refreshed before the next one. The current one is phase 1. A stage is a major step inside a phase. Both are listed in `docs/roadmap.md`.

**Everything planned is written down.** A plan, a question round or a phase or stage reference is always a file in the repo, never chat-only. Temporary ones (a build plan, a question round, the review guide) go in the step's folder under `worknotes/` and are deleted when the designer closes the step. Lasting ones go in `docs/`.

**A major step runs in this order:**
1. Start wide. Brainstorm, research current best practice with sources, and critique the designer's ideas as openly as your own. Check the effect on every other part of the project.
2. Close the design rounds and record the decisions.
3. Write the build plan only when the designer says so. Two tiers: major steps, with minor steps inside them. For each step list the files, the function signatures, what is deliberately left out, and which model level does the work.
4. Wait for approval.
5. Build without stopping for questions. Take the default, keep building, and list the assumptions first in the review guide. A design gap gets a clearly marked placeholder that is listed there too. Only a new dependency, a deletion or something hard to undo waits for the designer.
6. Review each minor step's diff with the `code-reviewer` agent and the `simplicity-review` skill. These win over the built-in review commands. Fix or justify every finding.
7. Hand over a review guide: assumptions first, then what to check and in which order, including a short tour of the 3–5 files that matter, with Python comparisons.

**Subagents.** Work in parallel by default. Hand a piece to a subagent only if it has one deliverable, owns its own files, and is big enough to be worth the agent's start-up reading. Integrate and verify every result yourself. Send cheap work to cheaper models; keep the top model for orchestration and key designs. The `delegation` skill is the procedure.

**Checkpoints.** End every minor step by writing `worknotes/handovers/<topic>.md` as the last tool call, so the context can be compacted without losing state. A session with no topic of its own writes `worknotes/handovers/_scratch.md`, which git ignores. Do it earlier if the context nears 225k tokens. Auto-compact runs at 300k.

**Status line.** One line at each step boundary: what finished, what is running, what is next.

**Time.** Set no time targets. Keep test loops tight. Give every background run a deadline.

## Verification

- Verify rather than assume. Check library behaviour against the pinned version. Say when something is opinion or unverified.
- Nothing counts as done, fixed or passing without output from a command run after the last edit.
- A subagent's report is a claim until you have seen its output and read its diff.
- Find a bug's root cause before fixing it: read the whole error, reproduce it, test one hypothesis at a time. After three failed fixes, stop and question the design with the designer.
- Keep tests light: cover what really must not break, plus one end-to-end test. No mocks where real small data works.
- Run the whole test suite and the type check after every minor step. If the suite ever takes more than about a minute, raise it with the designer.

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
- **Deploy:** GitHub Actions publishes `main` to GitHub Pages on every push (stage 4).
- Keep the desktop awake while background agents or long runs are going.
- **This file is the cross-device memory.** Claude's per-machine memory and `~/.claude` settings do not exist in cloud sessions.
- How to connect from a phone or another laptop: `docs/remote-access.md`.
- **Dev setup:** Claude installs Node.js LTS and uv with winget when stage 1 starts. uv manages Python for `balance/`. Record the installed versions here afterwards.

## Tech rules (fixed)

If one of these causes a serious problem, raise it before changing anything.

- **Stack:** TypeScript + Vite, browser first, React for the UI.
- **Client-side only.** No server, no backend.
- **Storage:** all saving goes through one storage module, so it can be swapped for local files when the game is wrapped in Electron for Steam. No Electron or Steam integration yet.
- **Save and settings formats:** change them freely before the first public release. From that release on, version them and write migrations.
- **Separation:** `sim/` is pure, deterministic simulation logic with no UI imports. `ui/` only displays things and sends player actions to the sim.
- **Determinism:** one seeded random number generator, passed in. Same data, seed and actions give the same run. No `Math.random()` and no `Date.now()` inside `sim/`.
- **Data-driven:** every rule, number and interaction lives in `data/`. Nothing of that kind is hard-coded.
- **Data format:** human-editable, diff-friendly, loadable by both TypeScript and pandas. Entities (policies, variables, voter groups, situations) in YAML. Effects as a CSV edge list: `source, target, weight, curve, lag, phase_in, notes`.
- **Effects:** `curve` names one of a short list of shapes; phase 1 has no formula language. `lag` is how long nothing happens, and `phase_in` is how long the effect then takes to build up. Several effects on one variable add up, and the value is cut off at the ends of its range. Other ways to turn that sum into the value (log-odds, multiplying) come in phase 2.
- **Turn length:** four turns a year in phase 1, with six a year planned. Turns per year is a data setting, and nothing in `sim/` assumes four.
- **Calendar units:** data files give `lag` and `phase_in` in months, and costs and revenues per year. The sim converts with turns per year. A duration that is not a whole number of turns gets a warning on load.
- **Validation on load:** a typo or unknown ID fails loudly with a message naming the file, the row and the bad value.
- **Headless runner:** a command that runs the sim without the UI and writes JSON/CSV, e.g. `npm run sim -- --scenario x --turns 40 --seed 1 --out runs/x.json`.
- **`balance/`:** Python (pandas, notebooks) that calls the headless runner and never reimplements sim logic. Purpose: thousands of simulated playthroughs to find dominant strategies and variables that explode or flatline.

## Scope line: phase 1

Phase 1 is the first version. About 10 policies, 5 voter groups, 3 situations, 15–20 simulated variables, and one full term ending in an election: four years of quarterly turns, 16 in all.

Minimal UI: policy list with adjustable intensity, key stats, voter-group happiness, budget and political capital, a next-turn button, the election result.

**Decided for phase 1** (stage 0; the full record is `worknotes/stage-0/questions.md` until `docs/design/` exists):
- The budget is a constraint felt every turn. Every policy has a cost or a revenue, and the balance, the debt and the interest bill are on the main screen.
- High debt raises the interest rate gently. Past a visible threshold it starts a debt-crisis situation, which is one of the three situations.
- The player starts with an inherited deficit and sizeable debt.
- Voters are five separate blocs, each with a population share and an approval level.
- Only the election ends the game; more than half the vote wins.
- Political capital is simple: a fixed amount per turn, savable up to a cap, and each change costs by its size.
- The setting is Hungary. It is one scenario's data; nothing about a country goes into code.
- Hungary's starting figures are real: official statistics for one base year, rounded, each with its source and year in the data file. The structure is simplified, and effect weights are designed, not estimated.
- No real parties or politicians. The voter blocs are social groups, not party bases.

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

## Planned layout

Created in stage 1; listed here so every session uses the same names.

```
sim/       pure simulation logic (TypeScript, no UI imports)
ui/        React UI
data/      YAML entities + CSV effects
balance/   Python analysis that calls the headless runner
docs/      status, roadmap with the backlog, glossary, decision log, how-to guides
           docs/design/ holds the game-design specs (turn structure, budget model, voter model)
worknotes/ temporary plans, question rounds and handovers (rules: worknotes/README.md)
runs/      headless runner output (git-ignored)
```

## Tooling

Researched 2026-12-18. Little third-party tooling is worth installing; small skills kept in this repo also work in cloud sessions.

- **In the repo now**, ported from the designer's other project and adapted to this stack: the `code-reviewer` agent, the `simplicity-review`, `delegation` and `doc-sync` skills, and the `/handover` and `/resume` commands. A new agent sets `autoCompactWindow: 1000000`, so the 300k window applies to the main thread only.
- **Stage 1:** two hooks. One shows the context size and holds auto-compaction until a checkpoint is written; one keeps Windows awake during long runs. Both need Python installed first.
- **Now:** Explanatory output style, set in `.claude/settings.json`.
- **Stage 2:** Anthropic's `typescript-lsp` plugin, so type errors show right after each edit. Local only; the type check and tests in CI stay the real gate.
- **Stage 3:** Microsoft's Playwright MCP server, pinned to a fixed version, at project scope. Lets Claude click through the game before asking for a playtest.
- **As needs appear:** a balance-run skill, an add-an-entity checklist, a hook that runs the data validator after edits under `data/`.
- **Decided against:** large agent and skill collections, the GitHub MCP server, Chrome DevTools MCP, and plugins that duplicate built-ins.

## Open questions

Open decisions and the question numbering live in `docs/roadmap.md`.
