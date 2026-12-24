# Stage 5, the balance harness: answers

**Status:** round 1 (E45 to E51), the build plan's questions (E52 to E54) and round 2 (E55, the debt crisis) were answered on 2026-12-24. Their outcomes are D-173 to D-176 and D-178; the designer's order on the income groups, given with the second set, is D-177. The designer approved the build plan (`plan.md`) on 2026-12-24 and the harness is built from it.
**Related:** `questions.md` (the research), `../../docs/roadmap.md` (stages, "Decided for stage 5"), `../../docs/decisions.md` (the outcomes), `../../docs/architecture.md` (the runner).

Temporary file. The folder is deleted when the designer closes stage 5, after the item-by-item sweep. Each question stands word for word as it was asked, followed by its answer and outcome. The research that the round's intro points to stands in `questions.md`.

## The designer's notes on the review guide and the first runs (2026-12-24)

Written after the hand-over of stage 5: harness. The numbers under "Confirmations" answer the four points of the hand-over message: (1) the debt crisis adds exactly 1 point, (2) over 12 months as before, (3) the levels in four named strategies are Claude's draft, (4) the approval rows were not changed for the 60 / 30 / 10 groups.

**What the designer wrote, word for word:**

> Notes on the current landslide strategies:
> - While running away with debt is pretty much what every government does today, it has to be a balancing act somehow, I'm pretty sure markets would massively punish a country running 13% GDP-wise deficits in a year
> - Giveaways during election times is a thing, and I don't have a major issue with it, what could be a balancing act is that if policies are being moved in opposite directions in a short-medium time horizon, voters punish that (and if economic policies, markets too when we have confidence indexes)
>
> Notes on observations/playtests:
> - I'm not super keen to make the game hard already, but yeah, should probably be a bit less easy
> - Because there are so little policies available, one being dominating is not surprising, but will have to be reigned in. Because changing VAT is such a big budgetary decision anyways, the moment we add some scale to change costs not just intra-policy but inter-policy, this will have to change
> - I'm not sure the way you are testing can confidently tell if a policy is redundant, but if yes, than those six policies already being negligible is definitely an issue
> - Repairing the budget costs votes - this is natural, the question is whether when we have more options to redistribute, does that balance out
> - What is the VAT to Inflation multiplier?
>
> Confirmations:
> 1-2. Yes, exactly one point and in 12 months
> 3. It's okay, will review strategies as we move forward
> 4. Change them
>
> Notes:
> - I like this initial version of the balance report already, with some improvements later this will be a useful tool
> - Going forward, let's incorporate some of your ideas on how to make the tests more effective (when I asked the question about it via depth), and also update/create new scenarios based on findings; I see that you have research already on how to look for dominant strategies, let's not delete that
> - Where are the outstanding questions?
>
> What are the next steps now? Can we wrap stage 3 and stage 5 now, what's left of Phase 1? After Phase 1, are we going to work on the content roadmap?

**Outcomes:**

- **Confirmations 1 and 2:** the debt crisis adds exactly 1 point to the interest rate over 12 months. `docs/design/budget.md` → The debt crisis no longer calls it unconfirmed; D-088 stands.
- **Confirmation 3:** the named strategies' levels stay; they are reviewed as the game moves on (`docs/architecture.md` → The modules of `balance/`).
- **Confirmation 4:** the approval rows follow the new group sizes. No number changes before the designer has chosen the rows: a question round is open in `worknotes/approval-rows/questions.md` (content series, from 155).
- **Markets punish a very large deficit; voters and markets punish a policy moved back and forth; change costs that scale across policies:** three ideas for the repair of the budget's pressure, in `docs/roadmap.md` → Backlog, and named as candidates in `docs/content-roadmap.md` → Wave A. Not designed.
- **Difficulty:** "a bit less easy", not hard yet. `docs/content-roadmap.md` → Wave A.
- **Redundant policies:** the test cannot say "redundant" with confidence; what it can and cannot say is in `docs/balance-runs.md` → What it cannot tell. The designer's judgement, if the finding holds: it is an issue.
- **The VAT question:** answered in chat: one point of VAT moves inflation by 0.55 points at once and for one year (`docs/design/economy.md`, row 19).
- **The harness going forward:** the ways to make runs cheaper and the named strategies that follow the findings are in `docs/roadmap.md` → Backlog. Claude read "scenarios" as the named strategies; unconfirmed.
- **The research on searching for dominant strategies is kept:** when the folder is deleted, the research part of `questions.md` moves to `worknotes/content-roadmap/research-5-balance-search.md`, beside the four research files that are kept there.

## Round 2, asked 2026-12-24 during the build: the debt crisis (question E55)

Opened on 2026-12-24, during the build of stage 5: harness, and answered the same day.

**What the designer wrote** (2026-12-24, word for word, after Claude's note that the debt crisis touches approval and the budget but not the economy):

> On your note about debt crisis: If the rising debt is already being punished by higher interest rates, the event itself should not give additional punishment I think; there could be later a more extreme version of this (spiraling), but this is not that yet.

**What the debt crisis does today** (`data/hungary/situations.yaml`, `data/hungary/effects.csv` rows 65 to 68 and 116 to 123):
- It starts when the debt passes 85% of GDP and ends below 80%.
- While it lasts, approval is 8 points lower in every one of the eight voter groups. Measured on 2026-12-24, that is about 10.7 points of the vote.
- The interest rate steps up by 2 points on top of the interest rule, building up over 12 months.
- The interest rule itself, with or without a crisis: one more point of GDP in debt adds 0.08 points to the rate, building up over 24 months. A higher rate reaches voters only through the budget: a balance better by one point of GDP is worth about 0.19 points of the vote.

**E55. Should the debt crisis stop lowering approval, so that debt is punished through the interest rate alone?**

[The debt crisis and its sizes were decided for phase 1 in the budget spec, `docs/design/budget.md` → "The debt crisis"; whether the budget presses enough was left to be watched in the balance runs of stage 5 (question E40).]

| Option | What changes | When to choose it |
|---|---|---|
| A. Leave it for now | Nothing during stage 5: harness. The harness plays Hungary as it is and, on a copy outside the game's data, without the eight approval rows; the decision is taken on those two reports | If the budget must keep some bite until the costs that grow by themselves are built (the next step after the harness, D-171) |
| B. Drop the approval rows, keep the step in the rate | The crisis means "lenders ask 2 points more", nothing else | If the double punishment is wrong in itself and the weaker pressure is acceptable until the repair of the budget's pressure |
| C. Drop both | The crisis becomes a warning on the screen with no effect of its own | If the interest rule alone should carry all of it |

- **Claude's recommendation and the default: A.** The reasoning in the designer's note is sound: two punishments for one cause count the same thing twice. But inside one term the interest rule is slow and small, so without the approval rows debt is nearly free: a plan can borrow for four years and face the voters before the bill arrives. The first search already finds plans with 84 to 90% of the vote; taking away the one thing that punishes borrowing would push the same way. That is an opinion until the two reports exist.
- **The more extreme version (a spiral)** is parked in the backlog of `docs/roadmap.md`, not built.
- Whatever is chosen, no number changes before the harness's first report: it is the "before" picture.

**The designer's answer** (2026-12-24, word for word):

> E55. No, it can absolutely lower approval, however I think 2-point step up in the interest rate is quite harsh, especially that we are not even modelling true ways of how slowly interest rate changes actually increase debt given long-dated bonds; this itself shouldn't be more that 1 percent increase in interest rate

**Outcome.**
- The eight approval rows of the debt crisis stay as they are. None of the options A to C was taken as written: the designer's earlier note was about the step in the interest rate, not about approval.
- **The step that the debt crisis adds to the interest rate goes from 2 points to 1** (the row `debt_crisis,interest_rate` in `data/hungary/effects.csv`). Claude reads "shouldn't be more than 1 percent" as exactly 1 point and leaves the 12 months over which the step builds up unchanged; the designer has not confirmed either reading.
- The designer's reason: the game applies a rate change to the whole debt at once, while real debt is in long-dated bonds and reprices slowly, so a 2-point step overstates the cost.
- When: after the first real runs of the harness have finished, because every search step reads the data files afresh and a change during a run would mix two games. Those runs are the "before" picture; a quick run on a copy with the step at 1 point is the "after".
- Where it lands: the size in `docs/design/budget.md` → "The debt crisis"; the decision row D-088 gets the reason; the measured figures of games in which the crisis is on are worked out again.
- The more extreme version (a spiral) is parked in the backlog of `docs/roadmap.md`, not built.

## The build plan's questions, asked 2026-12-24 (E52–E54)

Answered on 2026-12-24. Each question stands word for word, with its options and tables, in `plan.md` → Questions, followed there by its answer and outcome. The designer's message, word for word:

> E52. I have not valuable input on this, you design the batch testing as you see fit
> E53. Yes
> E54. repair_with_vat should be dropped; a few potential strategies should include raising currently low taxes (income and/or corporate), potentially decreasing VAT to help the poor.
>
> One major change you should do before this harness testing: Change Low-Middle-High income population share to 60%, 30% and 10%, it is much more realistic and we'll have to see where votes go from here.

**E52. Is this the right shape for the batch's two files?**

**Answer:** "I have not valuable input on this, you design the batch testing as you see fit"

**Outcome:** Claude's call, and it is the default (a): plans in as JSON lines, results out as one CSV row per game, a change may carry `"partly": true` ("go as far towards this level as the capital allows"), and on request a second CSV holds every turn of every game. D-178. Nothing is built.

**E53. May the runner get a small third command that writes down a scenario's basic facts?**

**Answer:** "Yes"

**Outcome:** (a): a third runner command writes a scenario's facts as one JSON file, read by the game's own loader; no YAML package for Python. D-178. Nothing is built.

**E54. Are these the named strategies you want to follow over time?**

**Answer:** "repair_with_vat should be dropped; a few potential strategies should include raising currently low taxes (income and/or corporate), potentially decreasing VAT to help the poor."

**Outcome:** eight strategies: `cut_services`, `gifts_late`, `cut_taxes` and `help_the_poor` as asked; new `raise_corporate_tax` (to 15%), `raise_income_tax` (to 20%) and `shift_from_vat` (corporate tax to 15%, VAT down to 22%, income tax to 20%); `repair_then_gifts` now repairs with those two taxes in place of VAT. `repair_with_vat` is dropped. The levels of the new and the changed strategy are Claude's draft, not the designer's figures. The list with its reasons is in `plan.md` under E54. No decision row: the list is an input to the analysis, not a rule of the game. Nothing is built.

**The designer's order: the income groups become 60%, 30% and 10% of adults.**

**Outcome:** done in the data on 2026-12-24, before any harness run. D-177; the owner doc is `../../docs/design/voters.md`.
- The fifteen shares were estimated again by Claude: from the split by thirds, each livelihood group's two known points were joined by a straight line on the normal-distribution scale and read at the 60th and 90th percentile, then scaled until rows and columns added up. Low / middle / high, % of adults: pensioners 19.6 / 6.4 / 1.3, private employees 20.1 / 12.9 / 3.3, public employees 8.0 / 5.1 / 1.3, business owners 2.7 / 2.7 / 2.2, out of work 9.6 / 2.9 / 1.9.
- Corrected the same day on the designer's word: "Shift some of the out of work high income to business owners, also make private employees a little bit \"richer\" than public ones". The cells are now, low / middle / high: private employees 19.5 / 13.2 / 3.6, public employees 8.6 / 4.8 / 1.0, business owners 2.2 / 2.5 / 2.9, out of work 10.1 / 3.1 / 1.2; pensioners as above. The amounts are Claude's. The figures below moved by 0.01 at most.
- The common shift of starting approval went from −4.83 to −0.11, so that the vote still starts at a tie (D-148): 49.998% at turn 0 in the engine.
- The approval rows are unchanged. They were written for thirds.
- Measured after it, with the real engine (the main thread's throwaway script; it first reproduced the old figures): doing nothing gets 50.0% (steady), 46.7% (downturn), 48.4% (slowdown) and 51.5% (upswing), against 49.6, 45.3, 47.5 and 51.6 with thirds. At turn 1 on the steady path: VAT to 23% +6.57 points of vote (+4.43 with thirds), VAT to 30% −4.76 (−3.16), family benefits +300 bn +2.44 (+1.55), income tax to 20% −5.46 (−6.48), corporate tax to 14% −0.67 (−1.33). One point of GDP on the balance is worth about 0.2 points of vote through the high income group (0.7 with thirds).
- `npm run check` after the change: exit 0, 41 test files, 333 tests.

## Round 1, asked 2026-12-24: the balance harness (questions E45–E51)

Answered on 2026-12-24. The designer's words: "E45 to E51 defaults". This closes the design round of stage 5. The build plan is written only when the designer says so (`../../CLAUDE.md` → Workflow).

Asked 2026-12-24. Questions of direction only; the build plan follows your answers, when you say so. How to answer: a number and a letter is enough ("E45 a"). A skipped question takes its default. The research below is one agent's work: its figures were measured with the real engine in scratch scripts and are not repeated by the main thread.

**Three findings to know first**

- A seed only picks one of four growth paths, so one plan has exactly four different games. "Thousands of games" therefore means thousands of plans.
- The game is easy to win today. In the research's test, 61% of random plans won on the steady path, and the best plan found got 76% of the vote. The line "Nobody has won Hungary yet" in the roadmap is from before inflation wore the debt away.
- A simple search is noisy. Twelve searches of the same problem ended between 70.3% and 76.2%, which is as large as the effect of freezing a policy. The harness has to report that spread beside every result.

**E45. May the runner get a batch command?** Today the runner plays one game per start, and nearly all of that time is the start: about 420 ms to start, about 1 ms to play. [The tech rules say the runner writes JSON or CSV and that `balance/` never reimplements sim logic.] A change to the runner's command line or output needs your word.

- **(a) Yes: a second command that reads a file of plans and writes one file of results (default).** The existing one-game command and its two formats stay as they are. The batch's output carries the seed and the path's name on every row, a game can be chosen by path name, and the file includes what each change cost, so that Python never has to copy the cost formula. About 370 times faster; 10,000 games took 11 seconds in a prototype. Use this.
- **(b) No change: Python starts many one-game processes at once.** Nothing to build in TypeScript. Fits up to about 10,000 games, which is too few for restricted play done properly.

Recommendation: (a).

**Answer:** default (a)

**Outcome:** the runner gets a batch command beside the one-game command, which stays as it is with its two formats. The batch reads a file of plans and writes one file of results. Each row carries the seed and the growth path's name, a game can be chosen by path name, and the output includes what each change cost. D-173. Nothing is built.

**E46. In a batch, what happens to a change the player could not afford?** Today one such change stops the whole run with an error, which is right for a single game.

- **(a) The change is skipped, the game goes on, and the output says which changes were skipped (default).** Every random plan then becomes a playable game, which keeps the search simple. Use this.
- **(b) The whole plan is refused and reported, and the batch goes on.** Stricter: a result always belongs to exactly the plan that was asked for. The search must then know the prices before it proposes anything.

Recommendation: (a). The plan that was really played is in the output either way.

**Answer:** default (a)

**Outcome:** in a batch, a change the player cannot afford is skipped, the game goes on, and the output says which changes were skipped. D-173. Nothing is built.

**E47. What is the yardstick: winning, or the share of the vote?**

- **(a) The share of the vote, on each of the four paths, with the win rate beside it (default).** Winning is too coarse when most plans win.
- **(b) Winning only.** Use this only if the margin should not matter.

Recommendation: (a).

**Answer:** default (a)

**Outcome:** the yardstick is the share of the vote on each of the four growth paths, with the win rate beside it. D-174. Nothing is built.

**E48. What does the harness play first?** There are about 10^72 possible plans, so everything beyond the small classes needs a search.

- **(a) Three things (default):** every plan of the small classes, played in full with no search noise (do nothing; one move in one turn; one or two policies moved to a level as fast as capital allows; a gift in the last turn); restricted play, the best result with each policy frozen in turn, found by random plans and many hill climbs side by side; and a short hand-written list of named strategies, such as "repair the budget with VAT" or "spend everything late", that can be compared before and after a change to the data.
- **(b) Only the small classes and the named strategies.** Cheap and exact, but it cannot answer "what is the best result without this policy".
- **(c) (a) plus strategies that react to the game** ("raise VAT when the deficit passes x"). They gain little today, because only the path differs between games and the first year is the same on every path. Use this once events exist.

Recommendation: (a). An evolutionary search replaces the hill climbs only if they keep getting stuck.

**Answer:** default (a)

**Outcome:** the harness first plays (1) every plan of the small classes in full: do nothing, one move in one turn, one or two policies moved to a level as fast as capital allows, a gift in the last turn; (2) restricted play: the best result with each policy frozen in turn, found by random plans and many hill climbs side by side; (3) a short hand-written list of named strategies. Strategies that react to the game wait for events. D-175. Nothing is built.

**E49. What does the first report show?**

- **(a) A small one (default):** the vote by path for doing nothing and for the best plan found; how random plans do; what freezing each policy costs, with the spread of the search beside it; the gain from a gift in the last turn; figures stuck at an end of their range and figures that never move; and the check for loops of effects, which found none near one. One notebook, charts before tables.
- **(b) Every measure the research lists,** including how the result reacts to each data value. Use this later: each of those costs a search of its own.

Recommendation: (a).

**Answer:** default (a)

**Outcome:** a small first report in one notebook, charts before tables: the vote by path for doing nothing and for the best plan found; how random plans do; what freezing each policy costs, with the spread of the search beside it; the gain from a gift in the last turn; figures stuck at an end of their range and figures that never move; the check for loops of effects. D-175. Nothing is built.

**E50. How long may a full balance run take?** Restricted play done properly is about 12.5 million games: about 36 minutes on this desktop with all its processors, about 4 hours on one.

- **(a) Two sizes (default):** a quick run of a few minutes for routine use after a data change, and a full run of about half an hour on demand, before a wave is judged.
- **(b) Only a quick run.** The freeze losses then stay rough.

Recommendation: (a).

**Answer:** default (a)

**Outcome:** two sizes of run: a quick one of a few minutes after a data change, and a full one of about half an hour on demand. D-175. Nothing is built.

**E51. May the repo record its Python packages?** Nothing in the repo says that the notebook needs pandas, numpy, matplotlib and ipykernel, so a cloud session starts without them. No new package is wanted.

- **(a) A `pyproject.toml` with a lock file in the root (default).** Two new files; `uv` installs from them on any machine.
- **(b) A `requirements.txt` in `balance/`.** Smaller, but pins only what it lists.
- **(c) Leave it.** The harness then runs on the desktop only.

Recommendation: (a).

**Answer:** default (a)

**Outcome:** a `pyproject.toml` with a lock file in the repo's root records the Python packages (pandas, numpy, matplotlib, ipykernel; no new package). D-176. Nothing is built.
