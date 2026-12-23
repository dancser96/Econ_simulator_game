# Handover: stage-2-engine
_Written: 2026-12-23, by the content chat after round 7 was answered · last commit: 3e0b99d_

## Goal
Build the engine of phase 1, stage 2 (sim core) in this chat: data schema, validator, sim logic, tests, headless runner, the check workflow on GitHub, an architecture doc. The designer's words: "Now in a separate chat I'll start building the engine, so make sure there is a handover for it to know all it needs to start building on my go; this chat remains to continue the remaining rounds".

This is a major step (`CLAUDE.md` → Workflow). On resume: read the files under "Read first", give the designer a short summary and **wait for their go**. On the go, write the build plan to `worknotes/stage-2/plan.md` and wait for approval. Then build without stopping.

## State
- Done: the design. Question rounds 1 to 7 (questions 31–89) are answered and recorded as D-033 to D-084 in `docs/decisions.md` and the specs under `docs/design/`. Stage 1 left the tooling: TypeScript strict, ESLint, Prettier, Vitest, `npm run check` (exit 0, no tests yet).
- In progress: nothing in this topic. No code exists under `sim/`, `data/` or a runner folder; none of the three folders exists yet.
- Not started: the build plan, the build.
- Running in parallel, in another chat (topic `stage-2`): the content rounds. Round 8 (from question 90) covers the group shares, what each group cares about and what the situations do; then two or three rounds of effect rows; then the interest rule and thresholds.
- Uncommitted when this was written: all of stage 2's doc and worknotes changes (`git status`). Ask the designer to commit before the build starts, so the two chats' changes can be told apart.

## Two chats, one repo: who owns what
- **Engine chat (this topic) owns:** `sim/`, `data/`, the runner folder, tests, `package.json`, the type-check, lint and Vite settings, `.github/`, the new architecture doc, `worknotes/stage-2/plan.md`, `worknotes/stage-2/review-guide.md`, this handover.
- **Content chat owns:** `docs/design/*.md`, `worknotes/stage-2/questions.md`, `worknotes/stage-2/answers.md`, `worknotes/handovers/stage-2.md`.
- **Shared, edit small and in place, re-read right before each edit:** `CLAUDE.md`, `docs/status.md`, `docs/roadmap.md`, `docs/decisions.md`, `docs/glossary.md`, `docs/README.md`. Never rewrite one of these whole. A new decision row takes the next ID from the header of `docs/decisions.md` at that moment and bumps the header in the same edit.
- **Only the engine chat writes under `data/`** until its review guide is handed over. The content chat keeps its numbers in `docs/design/`; real data files are written from those specs.
- **Question numbers:** the content chat continues at 90. This chat numbers its questions E1, E2 and so on.
- If a spec under `docs/design/` is wrong or silent on something the engine needs, do not edit it: take the default, mark a placeholder, list it in the review guide, and tell the designer so they can raise it in the content chat.

## Decisions in that chat (not yet in an owner doc)
None: round 7 is in `docs/` as D-082 to D-084, read by the content chat. In short, because all three change engine code:
- **D-082, the capital formula.** A move is measured in tenths of the policy's whole range, per policy and per turn. With x the move in tenths, cost = price × x(x+1)/2; the unpopular direction (raising a tax, cutting spending) × 1.5; the minimum wage costs the same both ways; rounded up, at least 1. Prices per tenth: VAT 2, income tax 3, other numeric policies 1. The data holds two prices per policy, one for raising and one for lowering (D-079); the 1.5 is only how the starting values were set (VAT 3 to raise and 2 to lower, health 1 and 1.5), so a price need not be a whole number. Pensions are priced per choice, 5 to add a month and 8 to take one away, and the ladder counts choices: two months cost three times as much. Four points a turn, cap 12, start 4. Every number lives in the data. One small function. Round up without letting floating-point error turn an exact 3 into 4; the example table in `docs/design/turn.md` is a ready test.
- **D-083, voters in two layers.** Five groups by livelihood and three income thirds; each of the eight has an approval variable (ordinary variable, ordinary effect rows, D-080). A voter's support is the average of their two groups' approval. The election adds up fifteen combinations by their shares of the votes cast (no turnout, D-081). More than half wins (D-021).
- **D-084, the three situations:** debt crisis, doctor shortage (doctors per 10,000 below a threshold), export slump (growth abroad below zero, so the outside driver sets it off). Each switches on at one threshold and off at a second one, which is lower for the debt crisis and higher for the other two. A trigger reads a figure the engine works out: the debt crisis will most likely read the debt as a share of GDP (question 92, open), and the export slump reads the yearly growth rate abroad, not the driver's index. On the slowdown path growth touches 0.0 in 2028, so the way a path is spread over the turns must not dip below zero there. What the situations do and the thresholds come from round 8.

## Open questions (with the designer's latest leaning)
For the plan to ask, as E1 and E2, each with a default:
- **E1: an extra column in the effects file for where a threshold curve's threshold sits.** A change to a file format, so it needs the designer. `docs/design/effects.md` → Open.
- **E2: the headless runner's folder name.** It lives outside `sim/` because it reads files, and the layout in `CLAUDE.md` is fixed.

For the plan to settle as engineering choices, reported and not asked (`docs/design/` lists each under "Open" with "Stage 2 plan"):
- the order of events inside a turn; how a duration that is not a whole number of turns is rounded;
- the formula of each named curve, including the one that steepens (tax rate to collected share); how a phase-in builds up;
- how a path's yearly figures are spread over the turns so each year still averages its figure, with every turn of the first year identical on all four paths (D-059);
- the approval-to-vote formula (a smooth S-shape of plain arithmetic, steepness in the data);
- the scale an accounting variable carries when it feeds an effect; the save format.

Claude's proposed answers to all of these are in `worknotes/stage-2/questions.md` under "Engineering choices Claude will take" (16 items) and "Choices Claude took in round 3" to "round 7". The designer has seen them and objected to none.

## Running agents
None in this topic.

## Next steps
1. Read the files below. Tell the designer in a few lines what the build covers, then wait for their go.
2. On the go: write `worknotes/stage-2/plan.md`. Two tiers, major steps with minor steps inside; per step the files, the function signatures, what is left out, and which model does it. Show the routing table (`delegation` skill). Include E1 and E2 with defaults. Wait for approval.
3. Before installing `zod`: check that one of its errors can be traced back to a line in a YAML file; if awkward, drop it and tell the designer. `yaml` 2.9.1, `csv-parse` 7.0.3 and `zod` 4.6.7 are already approved (D-045); any other package needs asking.
4. Build per the plan. Each minor step ends with `npm run check`, the `code-reviewer` agent, the `simplicity-review` skill and this handover rewritten. The step ends with a review guide, `doc-sync` and `/efficiency`.

## Gotchas
- **Two tracks (D-033).** The engine is built and tested against a tiny made-up dataset with obviously fake names. Do not wait for content. Effect rows, group shares, what each group cares about, the situations' thresholds and effects, and the ranges of the three collected shares are not decided yet. Real data files for what is settled (variables, starting figures, ranges, policies, the paths of growth abroad) can be a late step of the plan, transcribed from `docs/design/scenario.md` and `budget.md`; never invent a missing number.
- **Everything is data-driven and nothing in `sim/` assumes four turns a year.** One test runs at six.
- **`npm run check` does not check markdown:** `.prettierignore` skips `*.md` and `docs`.
- **The first test removes `--passWithNoTests`** from the `test` script in `package.json`.
- **From the stage 1 code review:** `sim/` gets its own type-check settings without browser or Node types; the runner's folder joins the type check and the explicit test-folder list in `vite.config.ts` (explicit so nothing under `Democracy_4/` is picked up); the return-type and doc-comment lint rules are extended to functions inside a name-to-function map.
- **No `exp`, `log` or power functions inside `sim/`** (last-digit differences between engines); plain arithmetic and the square root only. No `Math.random`, no `Date`.
- **Engine facts that are easy to miss:** effects are anchored to the start of the game and the engine starts with a history of policy levels (D-049); three kinds of variable: ordinary, accounting, external (D-035, D-048); tax revenue = rate × collected share × base, the share being a variable (D-069); spending levels are in 2025 terms, the cost carries a 1.5% yearly trend added a little every turn, effects read the level (D-063, D-076); interest is charged on the debt at the start of the turn; pensions is the one policy with named choices and the minimum wage has no cost or revenue (D-067, D-068); a numeric level is the starting figure plus or minus whole steps (D-056); the seeded generator is used once, for the draw of the path (D-047); `instant_share` rules (D-057).
- **Not verified from the stage 2 research** (check against the pinned versions before relying on them): `csv-parse` in the browser, how `yaml` parses numbers, Vite and Vitest with `.ts`-extension imports, ESLint and the editor with split type-check settings.
- **The Fable ceiling (D-032):** Fable's share of the step is 25–30% at most in list-price dollars. Fable keeps the plan, integration and the conversation; Opus builds the sim core, the validator and the generator; Sonnet takes tests, mechanical changes and doc drafts.
- **Tooling planned for stage 2:** Anthropic's `typescript-lsp` plugin (`CLAUDE.md` → Tooling). Installing it is the designer's call; ask once.
- The designer has no TypeScript: teach a concept in a sentence when it first appears, with a Python comparison. The review guide tours the 3–5 files that matter.
- Never use the question dialog; run no git command that writes; copy nothing from `Democracy_4/`.
- `python` and `python3` are Microsoft Store placeholders on this PC: use `uv run --no-project <file>`.
- A Bash `cd` into a subfolder moves the session's working directory: `cd` to the repo root in every command.

## Read first
1. `CLAUDE.md`: Workflow, Verification, Code style, Tech rules, Scope line.
2. `docs/roadmap.md`: the stage 2 row, "Stage 2 runs on two tracks" and "Carried into the stage 2 plan".
3. `docs/design/effects.md`, `turn.md`, `budget.md`, `voters.md`, `scenario.md`: all five in full; they are the specification.
4. `docs/decisions.md`: D-033 to D-084.
5. `worknotes/stage-2/questions.md`: "Choices Claude took in round 7" down to "Cautions", then research sections A (sim practice), B (libraries) and C (runner and data loading). Skip the other research.
6. `.claude/skills/delegation/SKILL.md` before the plan's routing table.
