# Handover: stage-1
_Written: 2026-12-19 08:45 · last commit: 6424ca8_

## Goal
Phase 1, stage 1 (foundations): tools installed, a project skeleton that checks and builds, the hooks and usage report, and the doc set filled from the stage 0 answers. No game logic or data.

## State
- Done: every build step of `worknotes/stage-1/plan.md` (1.1 to 1.6), including the code review with its fixes and the simplicity review. `npm run check`, `npm run build` and `npm run lint:py` pass after the last edit. The stage 0 worknotes were swept and deleted.
- In progress: nothing.
- Not started: the designer's review of stage 1, guided by `worknotes/stage-1/review-guide.md`.
- Uncommitted files: everything since `6424ca8`. New: `package.json`, `package-lock.json`, `.npmrc`, `tsconfig.json`, `vite.config.ts`, `eslint.config.js`, `.prettierrc.json`, `.prettierignore`, `.gitattributes`, `index.html`, `ui/`, `ruff.toml`, `.claude/run_python.sh`, `.claude/hooks/`, `.claude/scripts/`, `.claude/commands/efficiency.md`, `docs/README.md`, `docs/status.md`, `docs/glossary.md`, `docs/decisions.md`, `docs/design/`, `worknotes/stage-1/`, `worknotes/handovers/stage-1.md`. Edited: `CLAUDE.md`, `docs/roadmap.md`, `docs/remote-access.md`, `worknotes/README.md`, `.claude/settings.json`. Deleted: `worknotes/stage-0/`, `worknotes/handovers/stage-0.md`.

## Decisions in that chat (not yet in an owner doc)
None. Questions 27–30 are D-027 to D-030; the usage-report rule is D-031; both new working rules are in `CLAUDE.md` → Workflow.

## Open questions (with the designer's latest leaning)
None asked. Open decisions OD-02 to OD-04 are in `docs/roadmap.md` for the content rounds. Next question number: 31.

## Running agents
None. One `keep_awake.py --keep` process may be running; it ends by itself an hour after the last stamp refresh.

## Next steps
1. The designer restarts VS Code once, reviews stage 1 and commits. After the restart, check that the hooks work: the stamp `%TEMP%\claude_keep_awake.stamp` refreshes after a tool call and exactly one `keep_awake.py --keep` process exists.
2. On the designer's word that stage 1 is closed: mark it done in `docs/roadmap.md` and `docs/status.md`; sweep `worknotes/stage-1/questions.md` item by item (rule in `CLAUDE.md` → Workflow), then delete `worknotes/stage-1/`.
3. Stage 2 (sim core) starts wide: the points "Carried into the stage 2 plan" in `docs/roadmap.md`, the "Open" tables of the five specs in `docs/design/`, then the content rounds (variables, policies, voter groups, effects). No build plan before the designer says so.

## Gotchas
- Until VS Code restarts, this PC's running sessions cannot see uv or Node on PATH, and the registered hooks fail harmlessly on every tool call. In Bash start with `export PATH="/c/Program Files/nodejs:$LOCALAPPDATA/Microsoft/WinGet/Packages/astral-sh.uv_Microsoft.Winget.Source_8wekyb3d8bbwe:$PATH"`.
- `python` and `python3` are Microsoft Store placeholders on this PC. Use `uv run --no-project <file>` or `sh .claude/run_python.sh <file under .claude/>`.
- A broken `.claude/settings.json` silently disables all its settings: validate the JSON after any edit.
- Not verified: that Windows really stays awake (`powercfg /requests` needs administrator rights); that this editor obeys a held-back auto-compaction; the hooks in a cloud session.
- `sim/` has no type-check settings of its own yet: the type checker refuses an empty folder. It is the first thing to add when `sim/` gets its first file.
- Never use the question dialog; Claude runs no git command that writes; copy nothing from `Democracy_4/`.

## Read first
1. `CLAUDE.md`
2. `docs/status.md`
3. `worknotes/stage-1/review-guide.md`
4. `docs/roadmap.md`
