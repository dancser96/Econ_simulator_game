---
name: doc-sync
description: Bring the repo documentation in line with the code and decisions at the end of a task, applying the rules in CLAUDE.md (Docs). Use this at the end of every task that changed code, data formats, dependencies, decisions or open questions, when the user says "update the docs", "sync docs", "wrap up", or before the user commits.
---

# Doc sync

The docs are how work continues across devices and sessions; chat history is lost. Stale docs are
worse than none. Docs describe the **current state**. The rules live in `CLAUDE.md` → Docs; this
skill applies them.

**Small prompt, small diff.** After a question round, a remark or a rename, sync the owner doc of
each changed fact and little else. Secondary docs are synced once, at the major step's end.

## Steps

1. **List what changed:** `git status`, `git diff --stat`, plus the conversation's decisions,
   answered questions and new open questions.
2. **Apply the matching trigger:**
   - a decision → its row in the decision log; a superseding decision replaces the old row in
     place;
   - an open question opened, answered or parked → its row in `docs/roadmap.md` → Open decisions
     (an answered row becomes a decision and is deleted), and the question numbering there;
   - a status change → the status file and the phase and stage tables in `docs/roadmap.md`;
   - a new or changed term → the glossary;
   - a data or save format change → the doc that owns the format;
   - a rule in `CLAUDE.md` changes → the agents and skills that cite it.
   A doc that does not exist yet is not created for one fact: record the fact in `CLAUDE.md` or
   `docs/roadmap.md` and say so.
3. **One owner per fact.** If the same fact now appears in two docs, keep it in its owner and
   replace the copy with a link.
4. **Cross-links.** Every new doc has a status line and a **Related** line, is linked both ways
   and is registered in the index. After a rename or delete, search every `*.md` for the old name
   and fix every hit.
5. **Style.** Edit text in place; no "update" sections. Verdict first, concise. Mark unverified
   claims as unverified. No ASCII diagrams.
6. **Worknotes.** A closed step's folder under `worknotes/` is deleted only after its lasting
   facts are in their owner docs, and only on the designer's word.
7. **Report** the doc files touched, one line each on what changed.

## Don't

- Don't write history into a doc: no "was X until", no review rounds.
- Don't annotate what is finished: a built backlog item or a passed risk is deleted.
- Don't document code that doesn't exist yet as if it did (use "planned").
- Don't create a new doc where an existing owner doc can be extended.
