# Status

**Status:** phase 1, stage 1 (foundations) is built and waits for the designer's review. Updated 2026-12-19.
**Related:** [docs index](README.md), [roadmap](roadmap.md) (the state of every stage, open decisions, backlog), [`../CLAUDE.md`](../CLAUDE.md).

## Now

- **Built:** the tools are installed, the project skeleton checks and builds, the hooks and the usage report are in place, and the doc set is filled from the stage 0 answers.
- **Waiting for the designer:** the review of stage 1, guided by `../worknotes/stage-1/review-guide.md`, and one restart of VS Code so the hooks find the newly installed tools.
- **Next:** stage 2 (sim core). It starts wide: the open points listed in the design specs that belong to the stage 2 plan, then the content rounds for variables, policies, voter groups and effects.
- **Blockers:** none.

## What exists

- A placeholder page (`npm run dev`), with no game logic and no game data.
- `npm run check`: type check, lint, format check and tests. There are no tests yet.
- The design directions for phase 1, in [design/](design/README.md). No content is authored.

## Log of major changes

| Date | Change |
|---|---|
| 2026-12-18 | Kickoff: working rules in `CLAUDE.md`, the remote-access guide, the review and delegation tooling |
| 2026-12-19 | Stage 0 closed: design questions 11–26 answered |
| 2026-12-19 | Stage 1 built: Node.js, uv and Python installed; project skeleton; compaction and keep-awake hooks; usage report; doc set |
