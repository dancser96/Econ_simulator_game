# Effects

**Status:** the model is decided for phase 1 (stage 0). The exact curve formulas and the way a phase-in builds up are open; no effect is authored yet.
**Related:** [design index](README.md), [turn.md](turn.md) (calendar units), [budget.md](budget.md) (money and tax revenue), [decision log](../decisions.md).

An effect is one push from a source (a policy, a variable or a situation) onto a target variable. The whole game is a network of them.

## Decided

**The effects file**

A CSV edge list: one row per effect. pandas reads it as plain columns.

| Column | Meaning |
|---|---|
| `source` | ID of what pushes |
| `target` | ID of the variable being pushed |
| `weight` | How strong the push is at full strength |
| `curve` | The shape of the push: one name from a short list |
| `lag` | Months during which nothing happens. Empty means none |
| `phase_in` | Months the effect then takes to build up to full strength |
| `notes` | Free text for the author |

**Curves**
- The list starts with four shapes: straight line, diminishing returns, accelerating, threshold.
- There is no formula language in phase 1. A new shape is added as one named function.
- A third-party formula library needs its own decision; the usual one has a poor security record (see Evidence).

**How effects on one variable combine**
- A variable's value is its base level plus the sum of its incoming effects.
- The value is cut off at the ends of the variable's range.
- Because it is a sum, every change can be explained as a list of contributions.
- Money variables are always plain sums, in every phase, because a budget is accounting.

**Tax revenue** is rate times tax base. It is handled on the policy, which names the variable its income scales with ([budget.md](budget.md)). It is the only phase 1 case of an effect that depends on a second variable.

**Phase 2 adds a response per variable.** After the incoming effects are added up, the variable passes the sum through a named shape:
- `linear`: the sum is the value. This is phase 1's behaviour.
- `logistic`: the sum is on the log-odds scale. Pushes weaken near both ends of the range.
- `exponential`: effects multiply.

Weights on a variable that changes its response are authored again then. The other cost of `logistic`: weights are less intuitive to author, and a list of contributions has to be converted for display, as when explaining a logistic model's prediction.

In regression terms: the curve is a transformation of one feature, the sum is the linear predictor, and the response is the inverse link function.

## Open

| Question | Decided in |
|---|---|
| The formula of each curve, and whether a curve needs a number besides the weight (such as where a threshold sits) | Stage 2 plan, confirmed in the effects round |
| What a source feeds into its curve: a policy's intensity, a variable's level or its distance from the base level | Stage 2 plan |
| How a phase-in builds up (a straight ramp or a smoothing) | Stage 2 plan |
| The longest phase-in allowed. With 16 turns, a long one never finishes before the election | Effects round |
| A "what moved this number" list in the UI (Claude's proposal) | Stage 3 plan |
| Every effect and weight | Effects round |

## Evidence

- In the reference game, effects are written inside each entity's row: a target, a formula and an optional number of turns. The formula is narrow: a constant plus a coefficient times the source's own value, sometimes with a power or one other variable multiplied in. (seen; operators confirmed on the developer's public modding page, read)
- That number of turns is a smoothing window: the effect reaches full strength after that many turns. It is not a lag. The developer warns that long windows make players think the game is random. (read)
- Situations there switch on at one level and off at a lower one. (seen)
- Stacking pushes on one variable until it is "solved" is a known weakness of the genre. Plain addition does not prevent it; the phase 2 `logistic` response does, because each further push moves a variable less near the ends of its range. (own)
- `expr-eval`, the usual JavaScript formula evaluator, has three critical code-execution advisories from 2025–2026. (snippet, from official advisory databases)

Sources
- Modding pages of the reference game: https://positech.co.uk/democracy4/modding.html and https://www.positech.co.uk/democracy4/mod_simulation.html (read)
- Developer blog on inertia: https://www.positech.co.uk/cliffsblog/?p=6436 (read)
- Formula library advisories: https://nvd.nist.gov/vuln/detail/CVE-2025-12735, https://nvd.nist.gov/vuln/detail/CVE-2025-13204, https://osv.dev/vulnerability/CVE-2026-12866 (snippet)
