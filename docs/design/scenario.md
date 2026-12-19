# Scenario: Hungary

**Status:** directions decided in stage 0. The base year, the sources and every figure are open.
**Related:** [design index](README.md), [budget.md](budget.md) (the starting position), [voters.md](voters.md), [decision log](../decisions.md).

A scenario is one country's data: starting figures, policies, variables, voter blocs, situations and effects.

## Decided

**Hungary is data, not code**
- Phase 1 has one scenario, Hungary.
- Nothing about a country goes into code. Another country is another set of data files (backlog).

**How real it is**
- Starting figures are real: official statistics for one base year, rounded. This covers the size of the economy, revenue and spending by broad line, the deficit, the debt and the interest bill.
- Each figure carries its source and year in the data file.
- The structure is simplified: about ten broad real levers as policies. Whatever they do not cover is lumped into "other revenue" and "other spending".
- Effect weights are designed, not estimated.

**No real politics**
- No real parties and no real politicians. The repo is public.
- The player is "the government" and the opposition is unnamed.
- The voter blocs are social groups, not party bases.

## Open

| Question | Decided in |
|---|---|
| The base year for the figures (OD-04) | Variables round |
| Which official sources are used | Variables round |
| How money is shown: forint amounts, shares of GDP or both | Variables round |
| The language of the game text; default English (OD-03) | First content round |

## Cautions

Claude's, recorded when the decision was made:
- Every real number costs sourcing time and invites "that is wrong" arguments.
- Ten policies cannot represent a real budget, so the lumped lines will be large.

## Evidence

- Abstract budget points fail: critics and players of Suzerain say nobody can tell what one point is worth. Real money amounts avoid that. (snippet)
- A fictional country would need no sourcing and could not be "wrong"; the designer chose recognisability over that. (stage 0, question 21)

Sources
- Suzerain budget criticism: https://steamcommunity.com/app/1207650/discussions/0/4358995119363747661 (snippet)
