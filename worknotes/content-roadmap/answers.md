# Content roadmap: answers

**Status:** round 1 (questions 150 to 154) was answered on 2026-12-24. Its outcomes are D-168 (replaced in place), D-171 and D-172.
**Related:** `questions.md` (the open questions; none now), `../../docs/content-roadmap.md` (the doc the answers went into), `../../docs/decisions.md` (the outcomes), `../../docs/roadmap.md` (phases, stages, the backlog).

Temporary file. Each question stands word for word as it was asked, followed by its answer and outcome.

## Round 1, asked 2026-12-23: the direction after phase 1 (questions 150 to 154)

**150. Is phase 1 closed before any new content is built?** You wrote that the main goal of phase 1, playable and fun, is achieved. Three parts of phase 1 are still open: your choice between the two designs, your review of stage 3, and the balance harness (stage 5: Python that plays thousands of games through the runner; not started). [The scope line says that events, dilemmas, extra content and the deeper public-finance layer wait "until phase 1 is fun to play".] Whether it is fun is your call, and you have played it; the three open parts are not.

- **(a) Close all three first (default).** The harness's first job is to play the game with one policy frozen at a time, which shows which levers matter. Use this if each wave should be measured: without the harness a wave can be shown to make the game bigger, but not better.
- **(b) Pick the design and review, then build the harness together with the first wave.** Use this if new content matters more than a clean "before" measurement. The harness's first figures then describe a game that is already changing.
- **(c) Start content now and build the harness later.** Not recommended. Today one path is won by doing nothing, and new levers would hide that instead of repairing it.

Recommendation: (a). It also means the first commit happens before more is piled on: nothing of stages 2 and 3 is committed yet.

**Answer, the designer's words:** "Default a), but I'd probably want to keep these two designs going forward and see later; there will have to be major changes anyways as more and more stuff gets into the game"

**Outcome:** (a), with a change. Phase 1 is closed before new content is built: the review of stage 3 and the balance harness (stage 5) come first. The choice of a design is no longer part of that. `control` and `board` are both kept and the choice is put off, because the screen will change a lot anyway as content is added. Whether the classic screen is deleted is not decided; it stays for now, because the shared browser tests run on it. D-168 (replaced in place), owned by `docs/architecture.md` (The design trial), and D-171, owned by `docs/content-roadmap.md`.

**151. Should the first wave repair the pressure, before anything new is added?** Since inflation wears the debt away, the debt crisis is hard to reach, and doing nothing gets 45 to 52% of the vote and wins on the upswing path. A pension gift in the last turn wins votes at once. The proposal's wave A answers both: an earlier cliff (a junk rating), an outside deficit rule, wear of office, gifts that arrive late, and a report at the end on the bill left behind.

- **(a) Yes, wave A first (default).** Use this if a game that can be won by doing nothing bothers you more than a short policy list.
- **(b) Content first, repair later.** Use this if the next playtests should feel new. The risk: every new lever is balanced against a budget that does not press, and is balanced again afterwards.

Recommendation: (a). One caution from the research: most of wave A presses on votes, and only the junk rating presses on the budget itself. Question 153 is about that.

**Answer, the designer's words:** "Option a"

**Outcome:** (a). The first wave after phase 1 repairs the budget's pressure (wave A). D-171, owned by `docs/content-roadmap.md`.

**152. After the repair: deeper taxes, or events?** Wave B adds taxes that differ in who pays (enforcement, an employer payroll tax, a low-earner credit and a top rate, sector taxes, duties, a property tax). It needs no new engine logic. Wave C adds events and hard choices (a hole in the budget at mid-year, an energy shock, a strike, a drought). It needs a new mechanic in the engine.

- **(a) Taxes first (default).** Cheap, and it deepens what makes this game different. Use this if public finance is the point. The risk: six more levers of a kind the player already knows.
- **(b) Events first.** More work and more to test, but it adds surprise and a reason to play again, and later waves reuse the mechanic. Use this if the game feels predictable after wave A. One of the four research files argues for this order, because each new policy multiplies the rows to balance.

Recommendation: (a), kept small, and swapped for (b) if wave A plays well but every game feels the same.

**Answer, the designer's words:** "Go with your recommendation, but with the note that I want events to be a big part of the game later"

**Outcome:** (a). Taxes (wave B) come before events (wave C), and events are to become a big part of the game later. D-171, owned by `docs/content-roadmap.md`.

**153. How should the budget press: with cliffs, or with costs that grow by themselves?**

- **(a) Cliffs first (default):** a junk rating and a deficit rule, as situations. Easy to read, and they fit today's data files. Use this to start. The weakness: a careful player never meets them, and the deficit rule would only reward getting out, because Hungary starts above its limit and a situation that is already on at the start pushes on nothing until it ends.
- **(b) Costs that grow by themselves,** such as pensions that rise with prices and wages. They press every turn and are closer to real budgets. They need new engine logic, so they need their own plan.
- **(c) Both at once.** Use this only if the first balance runs show that cliffs alone do not bite.

Recommendation: (a), then (b) if the balance run after wave A still shows a slack budget.

**Answer, the designer's words:** "I would probably want option b here"

**Outcome:** (b), a leaning ("probably"). The budget is to press through costs that grow by themselves, not through cliffs alone. This needs new engine logic and gets its own plan and approval when wave A is designed. The cliffs (junk rating, outside deficit rule) stay candidates; whether they join is asked then. Two facts to weigh are in `docs/content-roadmap.md` → Wave A: every spending line except interest already grows by one set rate, and the research expects a small drift within one term. D-172, owned by `docs/content-roadmap.md`.

**154. One term, or more?** Much of what makes spending interesting pays off after the election: investment, training, childcare. In a game of 16 turns a sensible player ignores all of it.

- **(a) One term, with an end report that values what is left behind (default).** Cheap, keeps a game short, and builds on wave A's report. Use this first.
- **(b) A second term.** Slow policies then pay inside the game. The ranges, the voters and the balance must all hold for 32 turns, so it is a large step of its own.

Recommendation: (a). Wave D, spending with a future, will show whether a report is enough of a reason to invest.

**Answer, the designer's words:** "One term for now"

**Outcome:** (a). One term for now, with an end report on what is left behind. D-171, owned by `docs/content-roadmap.md`.
