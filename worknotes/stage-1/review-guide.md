# Stage 1 review guide

**Status:** stage 1 is built and waits for the designer's review.
**Related:** `plan.md`, `questions.md`, `../../docs/status.md`.

Temporary file, deleted when the designer closes stage 1.

## Assumptions made while building

Read these first; each is a choice Claude made without asking.

1. **Your four answers were taken as approval of the plan.** You answered questions 27–30 and did not say "approved".
2. **The usage report was added to the build.** Your note asked for it; it was not in the plan. Ported: `.claude/scripts/session_usage.py` and the `/efficiency` command.
3. **The price table in the usage script is your other project's,** dated 2026-11-16 and 2026-12-10. It was not re-checked. The "Fable share: at most 25–30%" target of that project was left out; the share is still printed.
4. **Python for the hooks starts through a launcher,** `.claude/run_python.sh`: `uv run` on the desktop, `python3` in cloud sessions. The plan's first choice failed: on this PC the names `python` and `python3` are Microsoft Store placeholders.
5. **`uv python install 3.14 --default` was run,** which also put `python.exe` and `python3.exe` in `C:\Users\User\.local\bin`. That folder is not on your PATH, so nothing changed for other programs. A Python 3.14.7 was already on the PC; it was not touched.
6. **More lint rules than planned:** besides `Math.random` and `Date.now`, `sim/` also forbids `new Date()`, `Date()` and imports written as a function call. The first two read the clock; the third would hide an import from the import rule.
7. **The format check is part of `npm run check`.** Markdown, `docs/`, `worknotes/`, `.claude/` and `data/` are excluded from the formatter, so tables and hand-edited data are never reflowed.
8. **`noUncheckedIndexedAccess` is on** in the TypeScript settings: looking up a list item or dictionary key gives "value or undefined", as `dict.get()` does in Python. Stricter than the default, and cheap to have from the first line of sim code.
9. **Decision log scope:** rows for the fixed tech rules, question 5 and questions 11–30. Where the kickoff gave no reason, the row says "Set by the designer at kickoff".
10. **Roadmap and status split:** the roadmap owns the state of each stage; the status file owns what is being worked on now and the log.

## What needs you

1. **Restart VS Code once.** Until then the hooks cannot find uv and fail on every tool call. The failure is harmless: compaction and sleep behave as before.
2. **After the restart,** the first tool call starts the keep-awake process. To check it: `Get-CimInstance Win32_Process -Filter "Name like 'python%'" | Select ProcessId, CommandLine` in PowerShell shows one line ending in `keep_awake.py --keep`.
3. **Commit.** The file list is in the chat message.

## What to check, in order

1. **`docs/README.md`**, the index. Does the reading order make sense to you?
2. **`docs/design/README.md`**, then the five specs. For each: is "Decided" what you decided, and is "Open" complete? These specs replace the stage 0 question file.
3. **`docs/decisions.md`.** Skim the "why" column; correct any reason that is not yours.
4. **`docs/roadmap.md`** → Open decisions (OD-02 to OD-04) and the two "Carried into" notes under the stage table.
5. **`CLAUDE.md`.** Current state, Workflow (two new rules: sweep before deleting, usage report), Git and environment (dev setup), Layout, Tooling.
6. **Run it:** `npm run dev` and open the address it prints. You should see a page titled "Economics simulator". `npm run check` should end without errors.

## A short tour of the code

| File | What it is | Python comparison |
|---|---|---|
| `package.json` | The project's dependencies at exact versions, and its commands | `pyproject.toml` |
| `package-lock.json` | The full resolved dependency tree. Never edited by hand | `uv.lock` |
| `tsconfig.json` | Type-checker settings | the `[tool.mypy]` section |
| `eslint.config.js` | Lint rules, including the `sim/` purity rules | the `[tool.ruff]` section |
| `ui/App.tsx` | The placeholder page: a function that returns markup | a function returning an HTML string |

The one worth reading is `eslint.config.js`: its last block is the rule set for `sim/`, and each rule's message says why.

## What was verified, and how

- `npm run check`, `npm run build` and `npm run lint:py` pass (rerun by the main thread after the last edit).
- Each lint rule was shown to fire with a throwaway file: an import from `ui/`, an import of React, `Math.random`, `Date.now`, `new Date()`, a function with no doc comment, a function with no return type. An inline callback was not flagged. A throwaway test ran and passed.
- The compaction gate was run with made-up input for every case (held back, let through after a handover, let through at 400k, manual compaction untouched, handover printed back, the 225k line printed once), and against this session's real transcript, where it read 54 requests and a context of 238,265 tokens.
- The hooks fire in this editor: a probe line in the hook command wrote a file after a tool call. The same probe showed that the running session cannot see uv, which is why the restart is needed.
- The keep-awake process starts, survives the hook that started it, and stays single on repeated runs.

Not verified:
- **That Windows really stays awake.** The request to Windows is made; reading it back (`powercfg /requests`) needs an administrator prompt.
- **That an auto-compaction is really held back in this editor.** The gate returns the right answer for the input; whether the editor obeys it shows only when a session reaches 300k tokens.
- **The hooks in a cloud session.**

## Code review outcome

The `code-reviewer` agent found one blocking issue, five to fix and four small ones. The simplicity review found nothing blocking.

Fixed:
- **The `sim/` import rule missed sub-paths** such as `react-dom/client`. It now matches every React path. This was the blocking one.
- **Three more ways to break the `sim/` rules** are now errors: `Date()` called as a function, and imports written as a function call, which the import rule cannot see.
- **The keep-awake process crashed silently if its stamp file was deleted.** It now ends cleanly.
- **A Windows flag that has no effect was removed** from the keep-awake start, and a deprecated function name was replaced in `eslint.config.js`.

Not fixed, with the reason:
- **`sim/` should be type-checked without browser and Node types,** so that using `document` or `process` there fails. It needs a settings file inside `sim/`, and the type checker refuses a folder with no code. Carried into the stage 2 plan in the roadmap.
- **Where the headless runner lives** and which folders the test runner scans: stage 2 plan, same note. The test folders stay an explicit list, so that nothing under `Democracy_4/` can ever be picked up as a test.
- **Functions inside a name-to-function map are exempt** from the return-type and doc-comment rules today. Revisited when the first such map (the curves) is written; same note.
- **`globalThis.Math.random()` still passes the lint.** The rules catch mistakes, not deliberate evasion.
- **"Seven packages beyond the approved list":** all seven are in your answer to question 27.
- **The usage script is 405 lines,** above the 300-line guide. It is your other project's file, ported unchanged in structure.

## Where the stage 0 question file went

Checked item by item before the folder was deleted.

| Part of `worknotes/stage-0/questions.md` | Now in |
|---|---|
| Answers 11–13 (budget) | `docs/design/budget.md`; D-012 to D-014 |
| Answers 14, 22 (time, units) | `docs/design/turn.md`; D-015, D-019 |
| Answers 15–17, 23, 26 (effects) | `docs/design/effects.md`; D-016 to D-018, D-026; backlog |
| Answers 18, 19 (voters, ending) | `docs/design/voters.md`; D-020, D-021 |
| Answer 20 (political capital) | `docs/design/turn.md`; D-022 |
| Answers 21, 24, 25 (setting) | `docs/design/scenario.md`; D-023 to D-025 |
| The options not chosen | The backlog in the roadmap, or the "Evidence" of the spec, where they explain the choice |
| Your four notes | `CLAUDE.md` (budget central, reference folder, question-file rule); D-010 (phases and stages) |
| Research findings | The "Evidence" part of each spec; the genre findings and principles in `docs/design/README.md` |
| Left for later rounds | OD-02 to OD-04 and the "Carried into" notes in the roadmap; "Open" in each spec |
| Sources | Under each spec; all 28 links were checked by a search |

Your answers are no longer kept word for word, only their outcomes. Git keeps the original file in commit `6424ca8`.
