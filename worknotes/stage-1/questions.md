# Stage 1: questions

**Status:** round 1 (questions 27–30) was answered on 2026-12-19. No question is open. Claude took the four answers as approval of the build plan.
**Related:** `plan.md` (the build plan these feed), `../../docs/roadmap.md` (question numbering).

Temporary file. Its outcomes move to the decision log when stage 1 is built; the folder is deleted when the designer closes stage 1.

## Round 1

**27. May these tools be added?**
[Rule: no new dependency without asking. TypeScript, Vite, React and Vitest are already fixed in the tech rules; the rest is new.]

| Tool | What it does | Python comparison |
|---|---|---|
| TypeScript 6.0.x | Type checker | mypy or pyright |
| Vite 8 | Dev server and build | none needed in Python |
| React 19, `react-dom` | The UI library | a plotting or app library |
| `@vitejs/plugin-react` | Lets Vite build React files | a plugin of the build tool |
| Vitest 5 | Test runner | pytest |
| ESLint 10, `@eslint/js`, `typescript-eslint` 8 | Linter and its TypeScript support | `ruff check` |
| `eslint-plugin-jsdoc` | Makes a missing doc comment a lint error | ruff's docstring rules |
| Prettier 3 | Formatter | `ruff format` or black |
| `@types/react`, `@types/react-dom`, `@types/node` | Type descriptions for those libraries | `types-*` stub packages |
| ruff, run through `uvx` at a pinned version | Lints the two Python hook files now and `balance/` in stage 5 | itself |

All are development tools except React, which ships in the game. Versions are pinned exactly and recorded in the lock file.

- **a. All of them.**
- **b. Without Prettier.** One tool fewer; formatting then differs from file to file and shows up in diffs.
- **c. Without ruff until stage 5.** The two hook files are then checked by review only.

Default: **a**.

One version is deliberately not the newest. TypeScript 7 is out, but `typescript-eslint` accepts only versions below 6.1, so the plan pins the newest 6.0.x. Moving to 7 later is a version bump.

**28. Where does the status live once the status file exists?**
[Rule: each fact has one owner doc; other docs link to it. `CLAUDE.md` is loaded in every session; the status file is not.]

- **a. The status file owns it.** `docs/status.md` holds the state of every stage and the log of major changes. `CLAUDE.md` → Current state shrinks to three lines: where we are, what is next, a link. The "Decided for phase 1" list in `CLAUDE.md` moves to `docs/design/` and is replaced by a link; the scope limits and the tech rules stay in `CLAUDE.md`, which owns them. Use when the one-owner rule should hold without exception.
- **b. `CLAUDE.md` keeps a copy of the decided list.** Every session sees the design decisions without opening another file. Two places to update on every design change.

Default: **a**.

**29. May `worknotes/stage-0/` and `worknotes/handovers/stage-0.md` be deleted at the end of stage 1?**
[Rule: a deletion needs the designer's word. A closed step's folder is deleted only after its lasting facts are in their owner docs.]

Stage 1 moves every answer, the research findings and the sources into the decision log and `docs/design/`. The review guide will list where each part went.

- **a. Yes, as stage 1's last minor step,** after the move has been checked.
- **b. Not yet.** You delete them yourself after your review of stage 1.

Default: **a**.

**30. Which context sizes should the compaction hook use?**
[Rule in `CLAUDE.md`: checkpoint earlier if the context nears 225k tokens; auto-compact runs at 300k.]

The hook is ported from your other project. There it reminds once at 200k, holds auto-compaction back from 300k until a handover is written, and lets it through without one at 400k.

- **a. Remind at 225k, hold from 300k, let through at 400k.** The reminder matches the rule in `CLAUDE.md`; the other two are your other project's values.
- **b. Other values.** Name them.

Default: **a**.

## Round 1: answers

Word for word, 2026-12-19.

- **27.** "Default". Outcome: **a**, all the tools.
- **28.** "Default". Outcome: **a**, the status file owns the status and `CLAUDE.md` links to it and to `docs/design/`.
- **29.** "Yes, you can delete it, but as a rule, always sweep the question/answer list before deleting and make sure all important information is baked into "permanent" docs". Outcome: **a**, plus a standing rule, recorded in `CLAUDE.md` (Workflow) and `worknotes/README.md`: before a question-and-answer file is deleted, go through it item by item and confirm each lasting fact is in a lasting doc.
- **30.** "Default". Outcome: **a**, remind at 225k, hold from 300k, let through at 400k.

The designer's note, word for word: "As you could have ported from the other project, at the end of bigger builds, do give me a summary breakdown on model token usage." Outcome: a standing rule in `CLAUDE.md` (Workflow); the other project's `session_usage.py` script is ported in step 1.3 of the plan.

## What was checked

Checked on 2026-12-19. **registry** = read from the package registry or winget. **file** = read in your other project's files. **own** = Claude's reasoning, not tested.

- Node.js LTS in winget is 26.15.1 (`OpenJS.NodeJS.LTS`); uv is 0.14.0 (`astral-sh.uv`). Neither is installed yet. (registry)
- Newest versions: Vite 8.4.4, React 19.3.1, Vitest 5.1.2, ESLint 10.17.0, `typescript-eslint` 8.76.0, `eslint-plugin-jsdoc` 65.8.7, Prettier 3.10.3, TypeScript 7.1.2. All accept Node 26. (registry)
- `typescript-eslint` 8.76.0 requires TypeScript `>=4.8.4 <6.1.0`; its pre-release does not lift that. (registry)
- Python 3.15 came out in October 2026; 3.14 is one year old and supported until 2030. The plan uses 3.14. (registry)
- The compaction hook in your other project is one Python file of 268 lines using only the standard library. It runs as three hooks: before an auto-compaction, after a compaction, and after each tool call. (file)
- That project's keep-awake hook is a shell script around the macOS `caffeinate` command, so it cannot be ported. Windows needs its own: a small Python script that calls the Windows `SetThreadExecutionState` function. (file; the Windows design is own)
- On Windows the hook file needs two changes the Mac never needed: read and write UTF-8 explicitly, and a way to start Python that also works in cloud sessions. Both are tested during the build. (own)
