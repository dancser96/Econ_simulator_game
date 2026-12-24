# Stage 5, the balance harness: answers

**Status:** round 1 (E45 to E51) was answered on 2026-12-24. Its outcomes are D-173 to D-176. No build plan exists.
**Related:** `questions.md` (the research), `../../docs/roadmap.md` (stages, "Decided for stage 5"), `../../docs/decisions.md` (the outcomes), `../../docs/architecture.md` (the runner).

Temporary file. The folder is deleted when the designer closes stage 5, after the item-by-item sweep. Each question stands word for word as it was asked, followed by its answer and outcome. The research that the round's intro points to stands in `questions.md`.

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
