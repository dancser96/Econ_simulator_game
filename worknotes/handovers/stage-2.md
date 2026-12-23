# Handover: stage-2
_Written: 2026-12-23, after round 7 was answered and the engine build was handed to its own chat · last commit: 3e0b99d_

## Goal
Phase 1, stage 2 (sim core), the **content track**: the question rounds that settle the voter groups, the situations and the effect rows. The engine is built in another chat, topic `stage-2-engine` (`worknotes/handovers/stage-2-engine.md`). The designer's words: "Now in a separate chat I'll start building the engine ... this chat remains to continue the remaining rounds".

## State
- Done: rounds 1 to 7 (questions 31–89) answered and in the lasting docs as D-033 to D-084 (next ID D-085). The main thread read the round 7 rows, the capital block in `docs/design/turn.md`, `docs/design/voters.md` and the situation list in `scenario.md`; `npm run check` exited 0 after the last edit (it does not check markdown: `.prettierignore` skips it). Round 7 is word for word at the top of `worknotes/stage-2/answers.md`. `CLAUDE.md` describes the two chats and has the new scope line (8 voter groups, the three situations named).
- In progress: round 8 in `worknotes/stage-2/questions.md`. Questions 90 to 95 are written (what each group cares about; where approval starts; the debt crisis trigger and effects; the doctor shortage; the export slump). Question 96, the fifteen shares, waits for the look-up; the line `ROUND8_SHARES_PLACEHOLDER` marks its place. The status line of that file still says "being written".
- Not started: the effect rows (two or three rounds, by theme), the interest rule and thresholds.
- Uncommitted files: everything from stage 2 (`git status`), plus the new `worknotes/handovers/stage-2-engine.md`.

## Who owns what (two chats)
This chat owns `docs/design/*.md`, `worknotes/stage-2/questions.md`, `answers.md` and this handover. The engine chat owns `sim/`, `data/`, the runner, tests, configs, `worknotes/stage-2/plan.md` and `review-guide.md`. Shared files (`CLAUDE.md`, `docs/status.md`, `roadmap.md`, `decisions.md`, `glossary.md`, `README.md`) are edited small and in place, re-read right before each edit; a new decision takes the next ID from the header of `decisions.md` at that moment. This chat writes nothing under `data/`. The engine chat numbers its questions E1, E2 and so on.

## Decisions in that chat (not yet in an owner doc)
None. Two readings of answer 87 that Claude took and reported, both in `turn.md` and `answers.md`: two pension months in one turn follow the same ladder (15 and 24, out of reach); the data holds two prices per policy and the one and a half is only how the starting values were set.

## Open questions (with the designer's latest leaning)
Round 8, not yet shown to the designer, defaults in brackets:
- 90 what each group cares about (a: the proposed list, about 35 approval rows; the high third rewards a smaller deficit)
- 91 where approval starts (a: every group at 50; a tie loses)
- 92 what sets off the debt crisis (a: debt above 85% of GDP, off below 80%)
- 93 what the debt crisis does (a: interest steps up and every group's approval falls; no push on GDP)
- 94 the doctor shortage (a: on below 40, off above 42; good health pushed down, pensioners' and public-service employees' approval falls)
- 95 the export slump (a: on below 0, off above 1%; unemployment up, profits down, no direct approval row)
- 96 the fifteen shares, and who counts as out of work: to be written from the look-up

## Running agents
- A Sonnet look-up of the voter groups: head counts of the five livelihood groups, how each is spread over the income thirds, turnout by group, and a proposed 5 × 3 table. It writes `research_L_voters.md` in the session scratchpad. When it reports: read the file, check its arithmetic, append it to `questions.md` as research section L (under a new heading "Research for round 8"), write question 96 from it in place of the placeholder, set the status line to "round 8 (questions 90–96) is open", set the numbers in `docs/roadmap.md` and `docs/status.md` (next question 97), and give the designer the one-line-per-question summary. If the scratchpad file is gone in a new session, run the look-up again.

## Next steps
1. Finish round 8 as described under "Running agents".
2. When the designer answers: move round 8 to the top of `answers.md` (IDs from the header of `decisions.md`), propagate through an Opus docs agent that owns `docs/design/` and edits the shared docs in place.
3. Then the effects rounds, theme by theme: the budget and taxes first (evasion weights from research section K, the ranges of the three collected shares), then work and pay, services, and approval rows. A last pass covers the interest rule and the thresholds.
4. `/efficiency` at the end of stage 2 for this chat, with the Fable share against the ceiling.

## Gotchas
- The Fable ceiling applies: research, doc drafts and reviews go to Opus and Sonnet; show the routing table before spawning. Question rounds are written on the main thread.
- Never use the question dialog; Claude runs no git command that writes; copy nothing from `Democracy_4/`.
- The designer's rules of thumb are guides unless they say "rule" (answer 71). Where an answer can be read two ways and touches an earlier decision, ask again with options (answers 72 and 84).
- Anything that changes engine code (a new kind of trigger, a new column, a new curve) must be told to the engine chat: add it to `worknotes/handovers/stage-2-engine.md` under Gotchas and to the roadmap's "Carried into the stage 2 plan".
- Claude's own arithmetic, unchecked: the debt reaching 85% of GDP in about the third year if nothing changes; what a one-point tax rise loses of its gain; business support as 770; the pension twelfth (475).
- From memory, not looked up: that Hungary's debt peaked near 80% of GDP since 2005; that Hungarian pensions rise with prices by law.
- Not confirmed: whether the public works money sits inside Eurostat's unemployment group.
- `python` and `python3` are Microsoft Store placeholders on this PC: use `uv run --no-project <file>`.
- A Bash `cd` into a subfolder moves the session's working directory: `cd` to the repo root in every command.
- `worknotes/stage-2/` is not yet tracked by git, so an edit there cannot be undone with git.

## Read first
1. `CLAUDE.md`
2. `docs/status.md`
3. `worknotes/stage-2/questions.md`: round 8 and the lists of Claude's choices
4. `worknotes/stage-2/answers.md`: "Round 7: answers" first
5. `docs/design/voters.md`, `docs/design/scenario.md` (the situation list), `docs/design/effects.md`
