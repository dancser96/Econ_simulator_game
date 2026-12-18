# Handover: stage-0
_Written: 2026-12-18 · last commit: 947c8c6_

## Goal
Phase 1, stage 0: get the designer's answers to the design questions the sim core depends on, and record them as decisions. No code before that.

## State
- Done: research; all three rounds (questions 11–26) answered and recorded word for word; phase/stage rename; backlog with a line of scope per item, one item assigned to phase 2.
- In progress: nothing. Waiting for the designer's word that stage 0 is closed.
- Not started: the stage 1 build plan; the content rounds (variables, policies, voter groups, effects).
- Uncommitted files: `CLAUDE.md`, `docs/roadmap.md`, `docs/remote-access.md`, `.claude/skills/doc-sync/SKILL.md`, `worknotes/stage-0/questions.md`, `worknotes/handovers/stage-0.md`.

## Decisions in that chat (not yet in an owner doc)
- None missing. Outcomes are in `CLAUDE.md` (Scope line → "Decided for phase 1"; Tech rules → Data format, Effects, Turn length, Calendar units) and word for word in `worknotes/stage-0/questions.md`.
- The decision log and `docs/design/` do not exist until stage 1. Move the outcomes there then, and backfill a row for question 5 (one doc tree).

## Open questions (with the designer's latest leaning)
None. The next question number is 27.

## Running agents
None.

## Next steps
1. Ask nothing more for stage 0. When the designer closes it, mark stage 0 done in `docs/roadmap.md` and `CLAUDE.md`.
2. Write the stage 1 build plan in `worknotes/stage-1/` only when the designer says so. It covers: the doc set (status file, glossary, decision log, doc index, `docs/design/`), the repo structure, Node.js LTS and uv via winget, the two hooks.
3. Stage 1 moves the stage 0 outcomes into the decision log and `docs/design/`; `worknotes/stage-0/` is deleted only on the designer's word.

## Gotchas
- Never use the interactive question dialog. A question round lives in the worknotes file; chat gets one line per question with its default and a pointer.
- Claude runs no git command that writes. The designer commits.
- "Phase" means the long window (phase 1 = the first version). The old phases 0–5 are stages 0–5.
- Phase 1 effects: `curve` per effect, plain addition per variable, cut off at the range ends. The `logistic` and `exponential` responses are phase 2; do not build them now.
- The scope line holds: about 10 policies, 5 voter groups, 3 situations, 15–20 variables. A budget model takes about five of the variable slots (Claude's estimate).
- Copy nothing from `Democracy_4/`: no names, text or numbers. Structure only.

## Read first
1. `CLAUDE.md`
2. `worknotes/stage-0/questions.md`
3. `docs/roadmap.md`
