# Handover: stage-5
_Written: 2026-12-24, by the chat that closed the content roadmap's questions · last commit: 7054db4 "First playable version" (pushed; today's edits are not committed)_

## Goal
Phase 1, stage 5: the balance harness. Python (pandas, notebooks) in `balance/` that calls the headless runner, plays thousands of games and finds dominant strategies and variables that explode or flatline; it never reimplements sim logic (`CLAUDE.md` → Tech rules). A major step (`CLAUDE.md` → Workflow). The designer decided on 2026-12-24 that it comes before any new content (question 150, D-171). Its first job: restricted play, one policy frozen at a time (`docs/content-roadmap.md` → "Before any wave").

## State
**Updated 2026-12-24, midday (newest). The plan is with the designer; the next message to expect is their approval and their answers to E52 to E54.** The state of stage 3, the code reviews and the GitHub check is in `worknotes/handovers/stage-3.md`, checkpoint 15. Last check by the main thread, after every code change of the day: `npm run check` exit 0, 41 test files, 333 tests, and the build passes (08:30); only docs and worknotes changed after it.
- **The wide start is done and the design round is closed.** Research: `worknotes/stage-5/questions.md` (one Opus agent; its figures are scratch measurements with the real engine, not repeated by the main thread). Round 1, E45 to E51, was answered with the designer's words "E45 to E51 defaults": `worknotes/stage-5/answers.md`, D-173 to D-176, `docs/roadmap.md` → "Decided for stage 5". In short: a batch command in the runner beside the one-game command; an unaffordable change is skipped and reported; the yardstick is the vote share on each of the four growth paths; first the small classes of plans in full, restricted play by search and a short list of named strategies; a small first report; a quick and a full run; `pyproject.toml` with a lock file.
- **The designer said "Go ahead, write the stage 5 plan"** (2026-12-24). An Opus agent is drafting `worknotes/stage-5/plan.md` from a frame of five major steps: (1) the runner's batch command, (2) the Python packages on record and a `test:py` script, (3) the harness modules in `balance/`, (4) the first report and the first real run on Hungary, (5) docs and handover. Its "Questions" block starts at E52 (expected: the list of named strategies, the batch's file formats, whether Python tests join `npm run check`).
- **The draft exists: `worknotes/stage-5/plan.md`** (about 480 lines, 14 minor steps in 5 major ones), written by the Opus agent. The main thread has read its summary, questions, choices, steps, risks and routing (not the signature block, lines 106 to 275), corrected its status line and its line on the GitHub check, and put it to the designer on 2026-12-24. It waits for the designer's approval; `CLAUDE.md`, `docs/status.md` and `docs/roadmap.md` say so. Its questions, all with default (a): E52 the batch's file formats, including a change marked `"partly": true` ("go as far as the capital allows"); E53 a small third runner command that writes a scenario's facts as JSON, because Python has no YAML reader and PyYAML would be a new package; E54 six named strategies. Next free number E55. The agent's departures from the frame: no price table (skipping plus `partly` replaces it); the batch finds a seed that draws the wanted path, so `sim/` needs no path option; `test:py` beside `lint:py`, outside `npm run check`; a full run with 8 climbs per frozen case, calculated at about 33 minutes on 16 processes and a quick run at about 5 (both unverified); a step 4.3 for the economy table the roadmap carries into stage 5. Its scratch search found a plan with 80.1% of the vote on the steady path, so every "best" is a lower limit.
- **Nothing is built.** Building starts only after the designer approves the plan.

## Next steps
1. If `worknotes/stage-5/plan.md` is missing or unfinished, draft it again from the frame above and `worknotes/stage-5/answers.md`.
2. Done on 2026-12-24: the main thread read the plan's signature block (lines 106 to 275) and checked its pointers into the code, and they hold (`changeCost` at `sim/capital.ts` line 10, the whole-turn refusal at line 53, the lookup and the changed-twice check inside `chargeChanges`, `findReach` at `sim/plan.ts` line 45, `findSeed` in `runner/testScenario.ts`, `toRunCsv` in `runner/output.ts`). One point to settle while building, told to the designer: `WORKERS = 16` in `run_sizes.py` is fixed to the desktop; take the machine's processor count instead (`os.cpu_count()`).
3. On the designer's answers to E52 to E54: record them in `worknotes/stage-5/answers.md` and in the plan's Questions block, with decision rows from D-177 where a rule is decided.
4. On approval: build without stopping (`CLAUDE.md` → Workflow, step 5), with the `delegation` skill.

## Open questions
- E52 the batch's file formats with `"partly": true`, default (a); E53 a facts command in the runner instead of the package PyYAML, default (a); E54 six named strategies (`repair_with_vat`, `cut_services`, `gifts_late`, `repair_then_gifts`, `cut_taxes`, `help_the_poor`), default (a). Next free: E55.
- Finding told to the designer with the plan: in the plan agent's scratch games `gifts_late` got 54.7% on the steady path and `repair_with_vat` 48.7% against 49.6% for doing nothing, so late gifts win and repair loses, as the roadmap's older observation said.

## Gotchas
- From Git Bash: `cd /C/Games/Economics_Simulator/Econ_simulator_game` with a capital C, or every Vitest file fails.
- `python` and `python3` are Store placeholders on the desktop: use `uv run <file>`.
- "Carried into the stage 5 plan" and "Observations for stage 5" in `docs/roadmap.md` list what earlier stages left for this one (the runner's CSV carries no seed and no path name; a warning for loops of effects; the economy's test table).
- The budget hardly presses since inflation wears the debt away: doing nothing gets 45 to 52% of the vote and wins on the upswing path. The harness's first figures should confirm or correct this.
- Fable's share of a major step stays under 25 to 30%: research, building, doc drafts and reviews go to Opus, Sonnet and Haiku (`delegation` skill).
- Never use the question dialog; run no git command that writes; publish nothing unless the designer asks in that message.

## Read first
1. `CLAUDE.md`: Workflow, Consulting the designer, Tech rules (headless runner, `balance/`), Code style.
2. `worknotes/stage-5/questions.md`, in full.
3. `docs/roadmap.md`: the stage table, "Carried into the stage 5 plan", "Observations for stage 5 and the playtests".
4. `docs/architecture.md`: the runner and its output.
5. `docs/content-roadmap.md`: "Before any wave" and wave A.
