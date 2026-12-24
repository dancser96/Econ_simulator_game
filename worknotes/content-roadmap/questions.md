# Content roadmap: questions

**Status:** questions 150 to 154 are open, asked 2026-12-23. The next free number in the content series is 155.
**Related:** `../../docs/content-roadmap.md` (the proposal these questions are about), `../../docs/roadmap.md` (phases, stages, the backlog), the four research files in this folder, `../../CLAUDE.md` (the phase 1 scope line).

Temporary file. An answered round moves to `answers.md` in this folder, word for word with its outcomes. The research files stay until their candidates are authored into the design specs.

How to answer: a number and a letter is enough ("150 a"). A skipped question takes its default.

These are questions of direction only. Which items a wave holds, and every number, is asked when that wave is designed.

## Round 1 (asked 2026-12-23)

**150. Is phase 1 closed before any new content is built?** You wrote that the main goal of phase 1, playable and fun, is achieved. Three parts of phase 1 are still open: your choice between the two designs, your review of stage 3, and the balance harness (stage 5: Python that plays thousands of games through the runner; not started). [The scope line says that events, dilemmas, extra content and the deeper public-finance layer wait "until phase 1 is fun to play".] Whether it is fun is your call, and you have played it; the three open parts are not.

- **(a) Close all three first (default).** The harness's first job is to play the game with one policy frozen at a time, which shows which levers matter. Use this if each wave should be measured: without the harness a wave can be shown to make the game bigger, but not better.
- **(b) Pick the design and review, then build the harness together with the first wave.** Use this if new content matters more than a clean "before" measurement. The harness's first figures then describe a game that is already changing.
- **(c) Start content now and build the harness later.** Not recommended. Today one path is won by doing nothing, and new levers would hide that instead of repairing it.

Recommendation: (a). It also means the first commit happens before more is piled on: nothing of stages 2 and 3 is committed yet.

**151. Should the first wave repair the pressure, before anything new is added?** Since inflation wears the debt away, the debt crisis is hard to reach, and doing nothing gets 45 to 52% of the vote and wins on the upswing path. A pension gift in the last turn wins votes at once. The proposal's wave A answers both: an earlier cliff (a junk rating), an outside deficit rule, wear of office, gifts that arrive late, and a report at the end on the bill left behind.

- **(a) Yes, wave A first (default).** Use this if a game that can be won by doing nothing bothers you more than a short policy list.
- **(b) Content first, repair later.** Use this if the next playtests should feel new. The risk: every new lever is balanced against a budget that does not press, and is balanced again afterwards.

Recommendation: (a). One caution from the research: most of wave A presses on votes, and only the junk rating presses on the budget itself. Question 153 is about that.

**152. After the repair: deeper taxes, or events?** Wave B adds taxes that differ in who pays (enforcement, an employer payroll tax, a low-earner credit and a top rate, sector taxes, duties, a property tax). It needs no new engine logic. Wave C adds events and hard choices (a hole in the budget at mid-year, an energy shock, a strike, a drought). It needs a new mechanic in the engine.

- **(a) Taxes first (default).** Cheap, and it deepens what makes this game different. Use this if public finance is the point. The risk: six more levers of a kind the player already knows.
- **(b) Events first.** More work and more to test, but it adds surprise and a reason to play again, and later waves reuse the mechanic. Use this if the game feels predictable after wave A. One of the four research files argues for this order, because each new policy multiplies the rows to balance.

Recommendation: (a), kept small, and swapped for (b) if wave A plays well but every game feels the same.

**153. How should the budget press: with cliffs, or with costs that grow by themselves?**

- **(a) Cliffs first (default):** a junk rating and a deficit rule, as situations. Easy to read, and they fit today's data files. Use this to start. The weakness: a careful player never meets them, and the deficit rule would only reward getting out, because Hungary starts above its limit and a situation that is already on at the start pushes on nothing until it ends.
- **(b) Costs that grow by themselves,** such as pensions that rise with prices and wages. They press every turn and are closer to real budgets. They need new engine logic, so they need their own plan.
- **(c) Both at once.** Use this only if the first balance runs show that cliffs alone do not bite.

Recommendation: (a), then (b) if the balance run after wave A still shows a slack budget.

**154. One term, or more?** Much of what makes spending interesting pays off after the election: investment, training, childcare. In a game of 16 turns a sensible player ignores all of it.

- **(a) One term, with an end report that values what is left behind (default).** Cheap, keeps a game short, and builds on wave A's report. Use this first.
- **(b) A second term.** Slow policies then pay inside the game. The ranges, the voters and the balance must all hold for 32 turns, so it is a large step of its own.

Recommendation: (a). Wave D, spending with a future, will show whether a report is enough of a reason to invest.
