# worknotes

**Status:** temporary working files. Committed, so every device sees them. Never loaded at session start.
**Related:** `../CLAUDE.md` → Docs, `../docs/roadmap.md`.

| File | Purpose | Written | Deleted |
|---|---|---|---|
| `handovers/<topic>.md` | Checkpoint and chat handover, one file per topic | At the end of each minor step, or by `/handover <topic>`; overwrites that topic's file | When the topic is finished |
| `handovers/_scratch.md` | Checkpoint of a session with no topic of its own | As above | Git-ignored |
| `<step>/` | The step being built: its open questions with defaults (`questions.md`, newest round on top), the settled rounds word for word (`answers.md`), the build plan, the review guide | At the start of the step | Whole folder, when the designer closes the step |
| `content-roadmap/research-*.md` | The research behind the content waves and the search for dominant strategies | When the roadmap was researched | Each candidate's evidence stays until it is authored into a design spec |

**Rules**
- These files are not a second source of truth. Decisions, status and open decisions go to their owner docs under `docs/`.
- `questions.md` holds only what is open. `answers.md` holds the step's settled rounds until the step closes. Nothing else grows into a history; git keeps the rest.
- Before a step's folder is deleted, go through its question and answers files item by item and confirm that every lasting fact (each answer, finding, caution and source) is in its owner doc. The review guide lists where each part went.

## Handover template

~~~markdown
# Handover: <topic>
_Written: YYYY-MM-DD HH:MM · last commit: <sha>_

## Goal
## State (done / in progress / not started; uncommitted files)
## Decisions in that chat (not yet in an owner doc)
## Open questions (with the designer's latest leaning)
## Running agents (name, what each is doing, what to do with its result; "none" otherwise)
## Next steps (1–3 concrete actions, with files and functions)
## Gotchas (dead ends, constraints easy to forget)
## Read first (docs and files, in order)
~~~
