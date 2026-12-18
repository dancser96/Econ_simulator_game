---
name: simplicity-review
description: Review a code diff or new code against this repo's code-light rules (CLAUDE.md, Code style) before presenting it to the user. Use this whenever you have written or changed TypeScript or Python code, before saying a task is done, when the user asks "is this simple enough", "review this", "can this be smaller", or whenever a change feels large, abstract or clever.
---

# Simplicity review

The designer does not read every line, so nobody downstream will catch code that is bigger or
cleverer than it needs to be. Review as if you were the reviewer, not the author.

## Steps

1. Get the diff (`git diff`) and read it top to bottom.
2. Check every item below. For each finding, record: file:line, rule, and the concrete simpler
   alternative.
3. Classify each finding as **blocking** (violates a rule) or **suggestion** (taste). Fix the
   blocking ones, or justify each explicitly to the designer.
4. Set no numeric target. A line count rewards cosmetic cuts over real simplification: remove
   genuine redundancy and report what was found, never a percentage.

## Checklist

- [ ] **Needed now?** Is every function, parameter and option used by the current task? Remove
      speculative ones.
- [ ] **Functions over classes.** Is every class justified by state and behaviour that travel
      together? Any inheritance, registry, factory or manager class?
- [ ] **Size.** Functions longer than ~50 lines, or modules longer than ~300 lines? Split them by
      responsibility.
- [ ] **Names.** Does each name say what it does (`verbNoun` in TypeScript, `verb_noun` in Python)?
      Vague names (`process`, `handle`, `data2`, `utils`)?
- [ ] **Types and doc comments.** Does every function have explicit types and a doc comment, and
      does every module open with one that says what it is for? Any `any` type?
- [ ] **One job each.** Any function mixing file IO, computation and display?
- [ ] **Duplication vs abstraction.** Copy-paste twice is fine. Abstracting after one use is not.
- [ ] **Errors.** Any empty `catch`, bare `except` or silent fallback? Errors must be loud and
      specific.
- [ ] **Comments.** Do they explain *why*? No commented-out code, dead code or untracked TODOs.
- [ ] **Library first.** Is anything hand-rolled that the language or an installed library already
      does?
- [ ] **Dependencies.** Any new import outside the package files? That needs approval.
- [ ] **Sim purity.** Anything in `sim/` that imports from `ui/`, reads the clock or uses
      unseeded randomness?
- [ ] **Data-driven.** Any game rule or number written in code where it belongs in `data/`?

## Output format

```
Simplicity review — <n> blocking, <m> suggestions
BLOCKING
- sim/x.ts:42 — rule — simpler alternative
SUGGESTIONS
- …
Verdict: ready / needs changes
```
