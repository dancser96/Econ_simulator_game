# Stage 1 build plan: foundations

**Status:** approved on 2026-12-19 and built. What was built, and what differs from this plan, is in `review-guide.md`.
**Related:** `questions.md` (questions 27–30; this plan assumes their defaults), `../../docs/roadmap.md`, `../../CLAUDE.md`.

Temporary file, deleted when the designer closes stage 1.

## What stage 1 delivers

1. Node.js, uv and Python installed on the desktop, with the versions recorded.
2. A project skeleton that type-checks, lints, tests and builds, with nothing in it but a placeholder page.
3. The two hooks: the compaction gate with its context gauge, and keep-awake for Windows.
4. The doc set: doc index, status file, glossary, decision log and the design specs, filled from the stage 0 answers.

No game logic and no game data. Those are stage 2.

## Minor steps

| # | Step | Who does it |
|---|---|---|
| 1.1 | Install the tools | Main thread |
| 1.2 | Project skeleton | Subagent, sonnet |
| 1.3 | Hooks | Subagent, sonnet; the main thread wires and proves them |
| 1.4 | Doc set | Main thread |
| 1.5 | Review and review guide | `code-reviewer` agent (opus), `simplicity-review`, main thread |
| 1.6 | Delete the stage 0 worknotes | Main thread, only if question 29 is answered a |

Steps 1.2 and 1.3 are mechanical work from a complete brief, so they go to the cheaper model. The docs are what the designer reads, so they stay on the main thread. Steps 1.2, 1.3 and 1.4 run in parallel after 1.1; no two of them touch the same file.

### 1.1 Install the tools

- `winget install --id OpenJS.NodeJS.LTS --exact` (Node.js 26 with npm).
- `winget install --id astral-sh.uv --exact`.
- `uv python install 3.14`.
- Record the three versions in `CLAUDE.md` → Dev setup and remove the blocker line.

Files: `CLAUDE.md`.
Check: `node --version`, `npm --version`, `uv --version` and `uv run python --version` each print a version.

### 1.2 Project skeleton

New files:

| File | Purpose |
|---|---|
| `package.json`, `package-lock.json` | Dependencies at exact versions, and the commands below |
| `.npmrc` | `save-exact=true`, so every later install pins its version |
| `tsconfig.json` | TypeScript strict mode; covers `sim/` and `ui/` |
| `vite.config.ts` | Vite with the React plugin, and the Vitest settings |
| `eslint.config.js` | Lint rules, listed below |
| `.prettierrc.json`, `.prettierignore` | Formatter settings |
| `.gitattributes` | Line endings stored as LF, so Windows and cloud sessions produce the same diffs |
| `index.html` | The page Vite serves |
| `ui/main.tsx` | Starts React |
| `ui/App.tsx` | `App(): JSX.Element`, a placeholder page with the working title and one line of text |

Commands (`npm run <name>`): `dev`, `build`, `typecheck`, `lint`, `format`, `test`, and `check`, which runs type check, lint and tests in one go. `check` is what runs after every minor step from now on.

Lint rules beyond the recommended sets:
- every function has an explicit return type and a doc comment;
- inside `sim/`: no import from `ui/` or React, and no `Math.random` or `Date.now`. This turns the separation and determinism rules into errors.

Left out on purpose:
- Any file in `sim/`. Its first file comes with the stage 2 plan.
- The `data/` and `balance/` folders. Git cannot hold an empty folder; each is created with its first file.
- The `sim` runner command (stage 2).
- A test file. `test` runs with "pass when there are no tests" until stage 2 adds the first test and removes that flag; this is noted in the stage 2 row of the roadmap.
- The check workflow on GitHub (stage 2, with the first tests) and the deploy workflow (stage 4).
- React lint rules and browser tests (stage 3).

Check: `npm run check` and `npm run build` pass. A throwaway file that breaks each lint rule above makes `npm run lint` fail, and a throwaway test runs; both files are removed again.

### 1.3 Hooks

New files:

| File | Purpose |
|---|---|
| `.claude/hooks/compact_gate.py` | Port of the other project's file |
| `.claude/hooks/keep_awake.py` | New, Windows only |
| `ruff.toml` | Lint rules for Python: doc comments and type annotations required |

Changed: `.claude/settings.json` gets a `hooks` block with four entries (before each tool call: keep-awake; after each tool call: gauge; before auto-compaction: gate; after compaction: hand the handover back).

`compact_gate.py` keeps the original's functions and signatures: `read_tail`, `measure_requests`, `measure_context`, `find_failed_calls`, `find_last_calls`, `name_checkpoint`, `find_checkpoint`, `gate_compaction`, `print_checkpoint`, `gauge_line`, `name_blind_spot`, `claim_line`, `show_gauge`, `main`. Changes in the port:
- the reminder threshold becomes 225k (question 30);
- wording that belongs to the other project is replaced;
- input and output are read and written as UTF-8, which Windows does not do by default.

`keep_awake.py`:
- `refresh_stamp() -> bool`: touches a stamp file; returns whether a keeper has to be started (at most every five minutes).
- `start_keeper() -> None`: starts this file again as a detached background process.
- `keep_awake() -> None`: the keeper. Takes a lock file so only one runs, tells Windows to stay awake, and ends when the stamp is older than an hour. The display may still turn off.
- `main() -> int`: does nothing outside Windows, so cloud sessions are unaffected.

Left out on purpose:
- Automated tests for the hooks. Both fail safe: a broken gate lets compaction through, a broken keep-awake changes nothing. They are checked by hand, and the commands are listed in the review guide.
- Keeping the laptop awake with the lid closed. No hook can do that.

Check:
- `uvx ruff check .claude/hooks` is clean.
- A made-up hook input piped into `compact_gate.py` gives the expected result for each of the three events: held back without a handover, let through with one, handover printed after compaction.
- After a real tool call the keeper process exists, and `powercfg /requests` lists it.
- One real tool call shows the hooks fire in this editor.

### 1.4 Doc set

New files:

| File | Owns |
|---|---|
| `docs/README.md` | The doc index: every doc, what to read it for, reading order |
| `docs/status.md` | State of each stage; the one log of major changes |
| `docs/glossary.md` | One meaning per term: phase, stage, turn, term, policy, intensity, variable, effect, curve, lag, phase-in, response, situation, voter bloc, approval, political capital, scenario and the budget terms |
| `docs/decisions.md` | Decision log: the rule, one sentence of why, the owner doc. Filled from questions 5 and 11–30 and the fixed tech rules |
| `docs/design/README.md` | Index of the specs; the design principles and the genre evidence behind them |
| `docs/design/turn.md` | Turn and term length, calendar units, political capital |
| `docs/design/effects.md` | The effects file, curves, lag and phase-in, how effects add up, what phase 2 adds |
| `docs/design/budget.md` | The budget as a per-turn constraint, debt and interest, the debt crisis, the starting position, how tax revenue works |
| `docs/design/voters.md` | The five blocs, approval, the election |
| `docs/design/scenario.md` | Hungary as data, the sourcing rule, no real politics |

Each spec has three parts: what is decided, what is still open and in which round it gets decided, and the evidence with its sources. The evidence is the research from `worknotes/stage-0/questions.md`, with its read/snippet marks kept.

Changed:
- `CLAUDE.md`: Current state shrinks and links to the status file; the "Decided for phase 1" list is replaced by a link to `docs/design/` (question 28); the layout and tooling sections are brought up to date.
- `docs/roadmap.md`: the three items left for the content rounds become open decisions OD-02 to OD-04 (policy intensity as slider or steps; language of the game text; base year for Hungary's figures). The engineering choices left for the stage 2 plan are noted in the stage 2 row.
- `docs/remote-access.md`: a "Related" link to the index.

Left out on purpose:
- Anything not yet decided. A spec says "open" and names the round; it does not guess.
- An architecture doc. There is no code to describe; it is written with the stage 2 plan.
- Decision rows for the working rules of questions 1–10, except question 5. `CLAUDE.md` owns those rules and already states them.

Check: every doc under `docs/` is in the index and has a status line and a "Related" line; a search finds no stage 0 answer, finding or source that exists only in `worknotes/stage-0/`.

### 1.5 Review and review guide

- `code-reviewer` on the skeleton and the hooks, then `simplicity-review`. Every finding is fixed or justified.
- `worknotes/stage-1/review-guide.md`: assumptions first, then what to check and in which order, with a short tour of the files that matter and Python comparisons.
- `doc-sync`, then the handover.

### 1.6 Delete the stage 0 worknotes

Only if question 29 is answered a: remove `worknotes/stage-0/` and `worknotes/handovers/stage-0.md` after the check in 1.4 has passed.

## What needs you

1. **A Windows prompt.** The Node.js installer asks for administrator rights once. uv and Python install without it.
2. **Possibly one restart of VS Code.** A running session does not see newly installed programs. Claude calls them by full path to avoid this; if that fails, Claude says so and you restart.
3. **Commits.** Claude lists the changed files at the end; you commit.

## Assumptions and risks

- **How the hooks start Python on Windows is not verified.** The other project uses `python3 <file>`, which works on a Mac and in cloud sessions. On this PC it works only if uv's Python is found under that name. First choice: make that work, so one command serves the desktop and the cloud. Fallback: a launcher script of a few lines that tries `python3`, then `python`, then `uv run`.
- **The hook behaviour is taken from your other project,** where it runs on a Mac. That an auto-compaction can be held back the same way in this editor on Windows is tested in step 1.3, not assumed.
- **Cloud sessions:** the project skeleton works there after `npm ci`. The keep-awake hook does nothing there. If Python is missing in a cloud container, the gate is off there and compaction behaves as it does today.
- **Exact versions** are fixed at install time and recorded in `package-lock.json`. If two packages turn out not to fit together, Claude takes the newest set that does and reports it.
- **Vite and Vitest run TypeScript without the TypeScript package,** so pinning TypeScript 6.0.x affects only the type check and the linter. From Claude's knowledge of earlier versions; checked during 1.2.
