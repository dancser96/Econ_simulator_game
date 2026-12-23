---
name: delegation
description: Split a task into parallel subagent work, route each piece to the model that matches the cost of a wrong answer, and brief every agent completely. Use at the start of every non-trivial task (two or more independent pieces of research, review, code, tests or docs), when implementation of an approved plan starts, when running the review agents, and whenever a task needs more than a few tool calls of searching or reading. Skip it only for a single small edit.
when_to_use: Also when the user asks to delegate, parallelise or fan out work, or to route a piece to a cheaper model.
---

# Delegation

Work runs in parallel by default (`CLAUDE.md` → Workflow). The main thread's context is the scarce
resource: it holds the plan, the designer's decisions and the integration. A subagent starts with
no context, so the brief is its whole job description, and its start-up reading is the cost a
piece has to repay.

## 1. Split

List the pieces before touching anything. A piece qualifies for delegation when it:
- has one clear deliverable: a function with its tests, a doc section, a finding list, an answer;
- can be checked: a test, the type check, a diff someone reads, a source to cite;
- is big enough to repay the start-up reading: a handful of tool calls is cheaper on the main
  thread;
- owns its files, and no other parallel piece touches them.

Stays on the main thread: the plan and its approval, anything that needs the whole picture,
integration, and the conversation with the designer. Don't do the pieces yourself after planning
them; that is the usual failure.

## 2. Research is not design

Research gathers and checks evidence: what is true, which options exist, each with a source.
Design decides what this game does, and design never leaves the main thread or the designer.

- A research brief asks "what is true?" or "what are the options?", never "what should we do?".
- A researcher may add a leaning, labelled as one.
- Game rules, numbers and balance are never delegated as decisions.

## 3. Route

Route by the cost of a wrong answer and how cheaply it can be checked, not by how small the piece
looks. Pass `model` on the `Agent` call.

| Piece | Agent type | Model |
|---|---|---|
| Locate something in the repo or on a docs site | `Explore` | haiku |
| Fact check: one API or behaviour in the pinned version | `general-purpose` | sonnet |
| Best practice and options, with sources | `general-purpose` | opus |
| Mechanical change: rename, move, apply an established pattern | `general-purpose` | sonnet |
| A minor step from a complete brief, signatures given | `general-purpose` | sonnet |
| Sim core logic, the data validator, the seeded generator | `general-purpose` | opus |
| Tests for a specified function | `general-purpose` | sonnet |
| Doc propagation: a renamed term, cross-references, index rows | `general-purpose` | sonnet |
| A doc draft from decided facts: a spec section, a research write-up, a review guide | `general-purpose` | opus |
| `code-reviewer` | that agent | its own (opus) |
| Design, the plan, choices between options, integration, the questions put to the designer | main thread | session |

The top model keeps orchestration and key designs only. Escalate a piece when it turns out to need
judgement, or when a cheaper attempt failed once. Never retry the same brief on the same model.

**The Fable ceiling** (`CLAUDE.md` → Workflow, Subagents). On a Fable session, Fable's share of a
major step is 25–30% at most, in list-price dollars as `/efficiency` reports it. What keeps it
there:
- no subagent runs on Fable unless the routing plan says why;
- a doc the designer reads is drafted by Opus and read in full by the main thread;
- the main thread stays small: a new chat from the handover at each stage boundary, tool calls
  batched, long files read by an agent that returns the conclusion.

**Routing plan.** Before a major task, show the designer one table with the plan and before
spawning: piece, agent type, model, why. Without it almost every token goes to the top model.

## 4. Brief

Every brief has these parts, in this order. Short is fine; missing is not.

1. **Goal:** one sentence, plus why, so the agent can make the small calls itself.
2. **Read first:** the exact files and sections. `CLAUDE.md` is already in every agent's context:
   name the section that matters.
3. **Files you own**, and files you must not touch.
4. **Specifics:** the function names and signatures from the plan, and what this piece must not
   do. State the code-style rules that matter, and that no git command that writes may run.
5. **Acceptance:** the commands to run and the expected result. The agent reports the output,
   not a claim.
6. **Report and stop rule:** at most ~15 lines, no pasted files; stop and report when a
   constraint can't be met.

A research brief replaces parts 3–5 with the question, the pinned version to check against and
where to look first. Its report gives evidence with sources, conflicts between sources and what is
unverified.

## 5. Spawn

- Spawn every independent agent in one message. Don't poll; the result arrives as a notification.
- Long shell jobs run in the background meanwhile, each with a deadline.
- The review agents run together once the merged state passes its tests.

## 6. Integrate and verify

1. A report is a claim until its diff has been read in full. For a delegated code piece the
   `code-reviewer` is that reader: its brief carries the builder's brief. The main thread reads
   the findings, the hunks they name and the signatures other pieces call.
2. Run the tests and the type check yourself and read fresh output.
3. Run `code-reviewer` and `simplicity-review` on each minor step. Fix or justify every finding.
4. Read every doc diff in full before the designer sees it.
5. Docs per `doc-sync`.
6. Checkpoint: end the minor step by writing `worknotes/handovers/<topic>.md` as the last tool
   call.

## 7. Report to the designer

One line per piece: what was delegated to which agent and model, what came back, what the main
thread changed. Then what to review first and the open risks.

## Anti-patterns

- Planning the pieces and then doing them yourself.
- A design question sent out as research.
- Vague briefs ("improve the tests", "clean this up").
- Two agents on one file.
- Letting every agent inherit the top model, or writing every doc on the main thread.
- Resuming a failed worker with the same brief; fix the brief first.
- Spawning for a single small edit.
