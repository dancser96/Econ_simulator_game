# Docs

**Status:** the doc index. Every doc under `docs/` is listed here; a doc added, renamed or deleted means updating this page.
**Related:** [`../CLAUDE.md`](../CLAUDE.md) (working rules, tech rules, scope line), [`../worknotes/README.md`](../worknotes/README.md) (temporary files).

## Reading order

| # | Doc | Read it for |
|---|---|---|
| 1 | [status.md](status.md) | Where things stand now, what is next, the log of major changes |
| 2 | [roadmap.md](roadmap.md) | Phases, the stages of the current phase, open decisions, the backlog, question numbering |
| 3 | [design/README.md](design/README.md) | What the game does: phase 1 in one paragraph, the design principles, the list of specs |
| 4 | [glossary.md](glossary.md) | One meaning per term |
| 5 | [decisions.md](decisions.md) | Why things are the way they are |
| 6 | [architecture.md](architecture.md) | How the code is built: the modules, the data files, the order of a turn, the screen's code and saving, the formulas, the runner, the tests, publishing |
| 7 | [content-roadmap.md](content-roadmap.md) | Phase 2's content: researched candidates for policies, variables, links and events, in waves. Wave A is next; the order of the first waves is decided, what each holds is not, and nothing of it is built |
| 8 | [remote-access.md](remote-access.md) | Working from a phone or another laptop |
| 9 | [commands.md](commands.md) | Every command that can be run, as a list |
| 10 | [balance-runs.md](balance-runs.md) | Running the balance harness, reading its report, comparing before and after a change |

## Design specs

| Spec | Owns |
|---|---|
| [design/turn.md](design/turn.md) | Turn and term length, calendar units, political capital and the cost of a change |
| [design/effects.md](design/effects.md) | The effects file, curves, lag and phase-in, how effects add up |
| [design/economy.md](design/economy.md) | The effect rows of the economy and the spending levers, with their sizes, delays and evidence |
| [design/budget.md](design/budget.md) | The budget constraint, debt and interest, the debt crisis, the starting position |
| [design/voters.md](design/voters.md) | Voter groups, approval, the election and the ending |
| [design/scenario.md](design/scenario.md) | Hungary as data, the sourcing rule, the variable, policy and situation lists, no real politics |
| [design/screen.md](design/screen.md) | What the player sees and does: the screen, changing a policy, what follows a turn, saving, the election screen |

## Who owns what

| Fact | Owner |
|---|---|
| Working rules, code style, tech rules, the phase 1 scope limits, installed tool versions | `../CLAUDE.md` |
| What is being worked on now | [status.md](status.md) |
| The state of each stage, open decisions, backlog | [roadmap.md](roadmap.md) |
| The researched candidates for content after phase 1, and the order of the waves | [content-roadmap.md](content-roadmap.md) |
| The commands that can be run | [commands.md](commands.md) |
| Running the balance harness and reading its report | [balance-runs.md](balance-runs.md) |
| What the game does | [design/](design/README.md) |
| The reason behind a rule | [decisions.md](decisions.md) |
| How the code works: modules, data file formats, formulas, saving, the runner's output, tests and publishing | [architecture.md](architecture.md) |
