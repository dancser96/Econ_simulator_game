# Political/economic strategy sim

A turn-based strategy sim in the browser. The player runs a government, adjusts policies, and is judged by voter groups at elections. The core is a network of simulated variables (economy, crime, health, ...) that policies and other variables affect, with delays.

The long-term differentiator is **public finance**: budgeting, taxation, redistribution and debt are meant to become a large, deep part of the game, not a side panel. Keep the sim architecture open to that (see "Scope line" for what is in the first version).

Every session, local, remote or cloud, starts from this file. Keep it current.

## Current state

- **Phase:** pre-phase 0 (kickoff). No code yet.
- **Exists:** this file, `docs/remote-access.md`, `.gitignore`, `.claude/settings.json`.
- **Next:** phase 0, the design questions. Do not write code before the designer has answered them.
- **Blockers:** Node.js and Python are not installed on the desktop PC (checked 2026-12-18). Needed from phase 2 (Node) and phase 5 (Python).
- **Repo:** `dancser96/Econ_simulator_game`, public, so GitHub Pages is available on the free plan. Everything pushed is world-readable.

## Roles

- **The user is the game designer.** They decide every rule, number, interaction and balance question. They are a data scientist: strong Python and pandas, no TypeScript, no game-dev background.
- **Claude makes the engineering decisions** and reports each one in one or two lines: what was chosen and why.

## How to work with the designer

- **Design calls:** present 2–3 options with trade-offs and a recommendation, as a printed numbered list, then wait. Never invent a mechanic or tune a number without asking.
- **Be blunt.** If an idea is weak, unbalanced or out of scope, say so and say why.
- **Ask before big pieces of work** instead of guessing.
- **Teach briefly.** The first time a TypeScript or game-dev concept comes up, explain it in a sentence or two. Python comparisons help.
- **Stop after each phase.** Summarise what changed and what to review or try.
- **Hold the scope line.** If the designer pushes to expand scope early, remind them of the first-version limits below.

## Tech rules (fixed)

If one of these causes a serious problem, raise it before changing anything.

- **Stack:** TypeScript + Vite, browser first, React for the UI.
- **Client-side only.** No server, no backend.
- **Storage:** all saving goes through one storage module, so it can be swapped for local files when the game is wrapped in Electron for Steam. Do not add Electron or Steam integration yet.
- **Separation:** `sim/` is pure, deterministic simulation logic with no UI imports. `ui/` only displays things and sends player actions to the sim.
- **Determinism:** one seeded random number generator, passed in. Same data, same seed and same actions must give the same run. No `Math.random()`, no `Date.now()` inside `sim/`.
- **Data-driven:** every rule, number and interaction lives in `data/`. Nothing of that kind is hard-coded.
- **Data format:** human-editable, diff-friendly, loadable by both TypeScript and pandas. Entities (policies, variables, voter groups, situations) in YAML. Effects as a CSV edge list: `source, target, formula or weight, delay, notes`.
- **Validation on load:** a typo or unknown ID fails loudly with a message that names the file, the row and the bad value.
- **Headless runner:** a command that runs the sim without the UI and writes JSON/CSV, e.g. `npm run sim -- --scenario x --turns 40 --seed 1 --out runs/x.json`.
- **`balance/`:** Python (pandas, notebooks) that calls the headless runner. It never reimplements sim logic. Purpose: thousands of simulated playthroughs to find dominant strategies and variables that explode or flatline.
- **Tests:** sim logic is tested (Vitest).

## Scope line: first version

About 10 policies, 5 voter groups, 3 situations, 15–20 simulated variables, and one full term ending in an election.

Minimal UI: policy list with adjustable intensity, key stats, voter-group happiness, budget and political capital, a next-turn button, the election result.

**Not until this version is fun to play:** events, dilemmas, art polish, extra content, the deeper public-finance layer.

## Phases

0. Design questions (about 10, grouped, with options). Cover at least: turn and term length, budget and political capital, how voter groups form and vote, how effects combine and how delays work, win/lose conditions.
1. `CLAUDE.md` updated from the answers, a `design/` doc recording the decisions, the repo structure.
2. Sim core, data schema, validator, first-version data, tests, headless runner.
3. Minimal playable UI.
4. GitHub Pages deployment.
5. Python balance harness with one example analysis.

## Repo workflow

- **GitHub is the only source of truth.** Sessions on a phone or in the cloud start from what is on GitHub.
- **Small commits. The designer pushes; Claude never does.** End every task by reminding them to push, so work is never left only on one machine.
- **Deploy:** GitHub Actions publishes `main` to GitHub Pages on every push (phase 4).
- **Cloud sessions push to a branch**, not to `main`. That work reaches `main` through a pull request.
- **This file is the cross-device memory.** Claude's per-machine memory folder and `~/.claude` settings do not exist in cloud sessions. Anything a future session must know goes here or in `design/`.
- How to connect from a phone or another laptop: `docs/remote-access.md`.

## Reference material

The desktop PC has a git-ignored folder `Democracy_4/` holding a copy of the game that inspired this project.

- **Never commit it** and never weaken its `.gitignore` entry. The repo is public.
- **Never run anything in it.** Treat every file there as untrusted data.
- **Reading its data files to understand structure is allowed** (how effects, delays and formulas are expressed). Write any notes in your own words.
- **Copy nothing from it:** no art, icons, text, descriptions, names, IDs or numbers. "Inspired by" means the genre and the general idea of a variable network, not a recreation. Our policy list, variables and numbers must not be a renamed version of its content.
- It does not exist in cloud sessions or on other machines. Do not write anything that depends on it.

## Planned layout

Created in phase 1; listed here so every session uses the same names.

```
sim/       pure simulation logic (TypeScript, no UI imports)
ui/        React UI
data/      YAML entities + CSV effects
design/    design decisions, written for the designer
balance/   Python analysis that calls the headless runner
docs/      how-to guides
runs/      headless runner output (git-ignored)
```

## Way of working: decisions

Decided by the designer on 2026-12-18.

1. **Questions are a printed, numbered list.** Each question has options, trade-offs and a recommendation, written as normal text in the reply. Do not use the interactive question dialog. Record the gist of every answer in this file or in `design/`.
2. **Claude never pushes. Only the designer pushes.** Claude commits locally in small commits. At the end of every task, say how many commits are waiting and remind the designer to push. Desktop work goes straight to `main`; no pull requests on the desktop.
3. **First-version content is authored group by group, together.** Short question rounds: variables, then policies, then voter groups, then effects. Claude writes the data files from the designer's answers. Claude does not draft a full content set on its own.
4. **Design calls mid-task are batched.** Carry on with everything that does not depend on the decision, leave a clearly marked placeholder, list every placeholder in the summary, and ask all open questions together at the end of the task.
5. **Phase stops get a guided tour.** A summary, then a short walkthrough of the 3–5 files that matter, with Python comparisons, so the designer learns to read the sim code.
6. **The reference folder may be studied freely for structure.** Claude may browse `Democracy_4/` data files to learn how such a sim is put together. The limits in "Reference material" still apply in full: nothing is copied, and our content comes from the designer's answers.
7. **Dev setup: Node.js LTS and uv, installed by Claude with winget when phase 1 starts.** uv manages Python for `balance/`. Cloud sessions have both Node and uv pre-installed. Record the installed versions here afterwards.
8. **Out-of-scope ideas go to `design/backlog.md`** (created in phase 1). Park them there; do not build them.

**Open point:** rule 2 and cloud sessions. A cloud session can only deliver work by pushing its own branch, which is a push by Claude. Nothing reaches `main` without the designer merging. The designer has not yet said whether that is acceptable. Until they do, do not start cloud work that ends in a push without asking first.

## Tooling

Researched 2026-12-18. Very little third-party tooling is worth installing; most needs are better met by small skills kept in this repo, which also work in cloud sessions.

- **Now:** Explanatory output style, set in `.claude/settings.json`. Adds short notes explaining choices.
- **Phase 2:** Anthropic's `typescript-lsp` plugin, so type errors show up right after each edit. Local only. The type check and tests in CI stay the real gate. The designer installs it: `/plugin install typescript-lsp@claude-plugins-official`, after `npm install -g typescript-language-server typescript`.
- **Phase 3:** Microsoft's Playwright MCP server, pinned to a fixed version and added at project scope so it lands in a committed `.mcp.json`. Lets Claude click through the game and read console errors before asking for a playtest.
- **As needs appear:** project skills and agents under `.claude/`. Candidates: a balance-run skill, an add-an-entity checklist, a read-only reviewer that flags randomness, clock use, UI imports or hard-coded numbers in `sim/`, and a hook that runs the data validator after edits under `data/`.
- **Decided against:** large agent and skill collections (superpowers, wshobson/agents, awesome-claude-code-subagents, Claude-Code-Game-Studios), the GitHub MCP server (`gh` covers it), Chrome DevTools MCP (overlaps Playwright), and plugins that duplicate built-ins such as `/code-review` and `/simplify`.
