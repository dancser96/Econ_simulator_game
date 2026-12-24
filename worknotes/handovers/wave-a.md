# Handover: wave-a
_Written: 2026-12-24, about 15:40, by the chat that built stage 5: harness and closed phase 1 · last commit: 4976d01 "Phase 1 pre-final" (pushed; everything listed under "Not committed" came after it)_

## Goal
Phase 2 starts with **wave A, "the budget presses again"** (`docs/content-roadmap.md` → Wave A): the repair of the budget's pressure. It is a major step and starts wide (`CLAUDE.md` → Workflow): brainstorm, research, a design round with the designer, and only then a plan. Its first job is to refresh the plan for the phase (`docs/roadmap.md` → Phases). Nothing of it is designed or built.

## State
- **Phase 1 is closed (2026-12-24).** The designer closed stage 3: playable UI and stage 5: harness with the words "Both can be closed after saving all important items to docs and roadmap". Both folders were swept into `docs/` first.
- **The closing is finished.** Nothing of it is left for the new chat.
- **The approval rows follow the 60 / 30 / 10 income groups** (questions 155 to 165, D-179; `docs/design/voters.md` → The approval rows, `docs/design/budget.md` → The interest rule). In `data/hungary/`: the low group's VAT row −31, its new income tax row −15 and pay row 20 (partner −18.1); `balance_share` runs from −15% to +2%; four curved deficit rows (15 / 15 / 20 / 15 on low, middle, high, business owners); debt rows −4 / −4 / −24; the common shift is −2.58 (start 47.42). 133 effect rows, 53 of them approval rows.
- **What a quick run on the new rows found** (seed 1; before → after): doing nothing 50.0 / 51.5 / 48.4 / 46.7 → 49.7 / 51.7 / 47.3 / 44.6% (steady / upswing / slowdown / downturn); best plan found 85.7 / 87.2 / 83.4 / 78.7 → 83.7 / 84.4 / 81.8 / 76.6%; random plans that win 53 / 61 / 38 / 20 → 45 / 58 / 28 / 11%; raising the income tax, steady, 43.5 → 42.0%. **The landslide survives, and repairing the budget got harder.** The best plans accept a deficit of about 10% of GDP because gifts bring more. Both runs are kept, git-ignored: `runs/balance/hungary-quick-before-rows` and `runs/balance/hungary-quick`.
- **Every vote figure in `docs/roadmap.md` → Observations is from before the new rows;** its first bullet says so and gives the new quick-run figures. No full run was played on the new rows.
- **`worknotes/approval-rows/` is still there.** Its questions are all answered and its facts were written into `voters.md` and `budget.md` by the agent that applied the rows, but nobody has swept it item by item, and the designer has not closed the step. Sweep it (`CLAUDE.md` → Sweep before deleting) and ask for the word before deleting.
- The balance harness works and is the yardstick for every wave: `docs/balance-runs.md`, `docs/commands.md`. A quick run takes about 4.5 minutes, a full one 32.5.

## The designer's notes for wave A, word for word (2026-12-24)
On the first balance runs, in which the best plans found win with 84 to 92% by giving money away and borrowing until the election:
- "While running away with debt is pretty much what every government does today, it has to be a balancing act somehow, I'm pretty sure markets would massively punish a country running 13% GDP-wise deficits in a year"
- "Giveaways during election times is a thing, and I don't have a major issue with it, what could be a balancing act is that if policies are being moved in opposite directions in a short-medium time horizon, voters punish that (and if economic policies, markets too when we have confidence indexes)". Later: "Punishing policies moved back and forth will not help for as long as the game is one election long, but will if it's more, as one has to rebalance after pre-election spending"
- "I'm not super keen to make the game hard already, but yeah, should probably be a bit less easy"
- "Because there are so little policies available, one being dominating is not surprising, but will have to be reigned in. Because changing VAT is such a big budgetary decision anyways, the moment we add some scale to change costs not just intra-policy but inter-policy, this will have to change"
- "I'm not sure the way you are testing can confidently tell if a policy is redundant, but if yes, than those six policies already being negligible is definitely an issue"
- "Repairing the budget costs votes - this is natural, the question is whether when we have more options to redistribute, does that balance out"
- "I like this initial version of the balance report already, with some improvements later this will be a useful tool"
- "Going forward, let's incorporate some of your ideas on how to make the tests more effective (when I asked the question about it via depth), and also update/create new scenarios based on findings; I see that you have research already on how to look for dominant strategies, let's not delete that" (Claude read "scenarios" as the named strategies; unconfirmed. The research is kept: `worknotes/content-roadmap/research-5-balance-search.md`.)
- On the debt crisis (E55): the step on the interest rate is "exactly one point and in 12 months"; a more extreme, spiralling crisis may come later.
- On the middle group (158): "the 75th percentile of a Hungarian earner is less than median of an average EU citizen as per PPP so 60-90th percentile is nowhere near rich people, they are actually the bang average middle class"
- On the deficit and the debt (159): "the yearly deficit (per GDP) has a non-linear (exponential) hit across all income groups (slightly more for higher income possibly, maybe business owners, later to educated) while the cumulative GDP debt should have a small general impact, much more only on the high-income people"

Where these live: `docs/roadmap.md` → Backlog (markets punish a very large deficit; a policy moved back and forth; change costs that scale between policies; balance runs that stay affordable and strategies that follow the findings; a spiralling debt crisis), `docs/content-roadmap.md` → Wave A (candidates, "a bit less easy"), `docs/balance-runs.md` → What it cannot tell (redundant policies).

## Claude's leanings for wave A's first question round (not decisions, nothing designed)
The evidence is in `docs/roadmap.md` → "Observations for stage 5 and the playtests".
1. **Should a deficit cost votes before the election?** It does now (D-179), and the measurement says it is not enough: even one and a half times the chosen strength left the best plans found at 75 to 85%. What the measurements point to instead: the low group's six rows still sized for the poorest third (shrinking all seven to the mix lowered the best plans by about 6 points), the last turn's deficit that no row reads, and markets (the designer's note).
2. **Should a debt crisis that starts in the last turn count at the election?** Leaning: yes, in some form. The best plans found start it exactly in turn 16, when it costs nothing (its effects arrive one turn later, D-105).
3. **Should inflation drop so much for a year after a VAT cut?** Leaning: make it smaller for cuts. One point of VAT moves inflation by 0.55 points for a year, alike for rises and cuts, and the evidence is solid for rises only (`docs/design/economy.md` → Cautions).
4. **Do six policies need a reason to matter?** Corporate tax, business support, health, education, housing support, public order cannot be told from zero when frozen alone. Leaning: look at health and education first, and only after the budget presses. The test cannot say "redundant".
5. **The named strategies:** the designer keeps the levels for now. Leaning: add one that spends and borrows like the best plans found, so that each wave can be judged against it.
6. **Budget figures reach approval one turn late,** so spending in turn 16 escapes every row on the balance. Whatever brake wave A builds has to deal with that.

## Open questions
- No numbered question is open. Questions 155 to 165 are answered (`worknotes/approval-rows/answers.md`, word for word).
- Next free numbers: 166 (content series), E56 (engine series), D-180 (decision log).
- **The scope line for phase 2 is not set.** `CLAUDE.md` → Scope line still gives phase 1's limits, with a note that they hold until the designer sets phase 2's scope; that reading is Claude's. Ask at the start of wave A.
- Unconfirmed readings of Claude's: "scenarios" in the designer's note meant the named strategies; a test link is not the "first public release".
- Owed by the designer (also in `docs/status.md`): switch on GitHub Pages (Settings → Pages → Source: "GitHub Actions"); corrections to the short names; the three differences and added texts of the trial designs, and a choice between `control` and `board` before the first wave's screen work (Claude's advice); whether a test link counts as the "first public release" of the save-format rule; the word to close `worknotes/approval-rows/`; whether to delete three broken git-ignored scripts (`runs/hu_verify.mjs`, `runs/r12-check.mjs`, `runs/r12-more.mjs`).

## Gotchas
- From Git Bash: `cd /C/Games/Economics_Simulator/Econ_simulator_game` with a capital C, or every Vitest file fails.
- `python` and `python3` are Store placeholders on the desktop: `uv run --locked python <file>`.
- Never edit `data/<scenario>/` while a balance run is playing. Try values on a copy: `cp -r data/hungary runs/<name>`, then `--scenario ../runs/<name>`; its tables land in `runs/runs/<name>-<size>/`.
- `prettier` skips every `.md`, so it proves nothing for docs; check links by script.
- The designer commits while Claude works: check `git log` before saying what is committed.
- **Usage:** in the build chats of phase 1 Fable's share was 36 to 52% against the ceiling of 25 to 30% (the last chat: 50%), each time because one chat ran too long on a large context. Start a new chat from the handover at every step boundary, and have long files read by an agent that returns the conclusion (`delegation` skill).
- Never use the question dialog; run no git command that writes; publish nothing unless the designer asks in that message. Name stages in words. Keep the Insight boxes.

## Not committed
Everything after 4976d01, unless `git log` shows a newer commit: the approval rows in `data/hungary/effects.csv` and `variables.yaml`; the closing and audit edits in `docs/` (15 files) and `CLAUDE.md`; `worknotes/README.md`; `worknotes/approval-rows/` (`questions.md`, new `answers.md`); new `worknotes/content-roadmap/research-5-balance-search.md`; this handover; and the deletions of `worknotes/stage-3/`, `worknotes/stage-5/` and their two handovers. Checks on that state (2026-12-24, 15:32): `npm run check` exit 0 (43 files, 341 tests), `npm run lint:py` clean, `npm run test:py` 22 tests OK.

## Read first
1. `CLAUDE.md` (Current state), `docs/status.md`.
2. `docs/content-roadmap.md` → The verdict, Wave A, What the designer decided.
3. `docs/roadmap.md` → "Observations for stage 5 and the playtests", Backlog.
4. `docs/balance-runs.md`; `docs/architecture.md` → The balance harness (only when a run is needed).
5. `worknotes/approval-rows/` while it exists.
