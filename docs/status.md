# Status

**Status:** phase 1, stage 2 (sim core): question rounds 1 to 7 are answered, round 8 is being written, and the engine is built in a separate chat on the designer's go. Updated 2026-12-23.
**Related:** [docs index](README.md), [roadmap](roadmap.md) (the state of every stage, open decisions, backlog), [`../CLAUDE.md`](../CLAUDE.md).

## Now

- **Working on:** stage 2 (sim core), in two chats.
  - The content chat: round 8 (from question 90: the group shares, what each group cares about, what the situations do) is being written.
  - The engine chat: builds the engine on the designer's go, starting from `../worknotes/handovers/stage-2-engine.md`.
- **Answered so far:** rounds 1 to 7, with their outcomes in the [decision log](decisions.md) (D-033 to D-084). Open questions are in `../worknotes/stage-2/questions.md`, settled rounds in `../worknotes/stage-2/answers.md`.
- **Waiting for the designer:** the go for the engine build.
- **Next:** round 8 goes to the designer, then the effects round; the engine build runs alongside (two tracks, D-033).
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
| 2026-12-19 | Stage 1 built and closed: Node.js, uv and Python installed; project skeleton; compaction and keep-awake hooks; usage report; doc set |
| 2026-12-19 | Stage 2 started; a ceiling of 25–30% set for the Fable share of usage (D-032) |
| 2026-12-19 | Stage 2 question round 1 answered (questions 31–43, D-033 to D-045) |
| 2026-12-19 | Stage 2 question round 2 answered (questions 44–59, D-046 to D-055): growth abroad, the 16 variables, the collected share of each tax |
| 2026-12-20 | Stage 2 question round 3 answered (questions 60–64, D-056 to D-061): fixed policy steps, `instant_share`, four paths of growth abroad with chances, the ranges; settled rounds move to `answers.md` |
| 2026-12-23 | Stage 2 question round 4 answered (questions 65–70, D-062 to D-068): the middle-third rule for ranges, the spending trend, a collected share that falls as the rate rises, the list of twelve policies |
| 2026-12-23 | Stage 2 question round 5 answered (questions 71–79, D-062 amended, D-069 to D-075): the collected shares become variables, much wider tax ranges, the make-up and steps of the spending levers, the pension rule, the minimum wage as a share of the average wage, a capital cost that grows with the size of a change |
| 2026-12-23 | Stage 2 question round 6 answered (questions 80–86, D-076 to D-081): the spending trend of 1.5%, wider ranges for four spending levers, how a change is priced in political capital, five voter groups by livelihood, approval as an ordinary variable, no turnout |
| 2026-12-23 | Stage 2 question round 7 answered (questions 87–89, D-082 to D-084): the political-capital formula, eight voter groups in two layers, the three situations. The engine build is handed to a separate chat |
