/**
 * A plan for one whole game: read from a line of the batch's plans file, and played to the election
 * with the changes the capital pays for.
 */
import { z } from 'zod';
import { advanceTurn, startGame } from '../sim/game.ts';
import type { GameData, GameState } from '../sim/model.ts';
import { fitChanges } from '../sim/plan.ts';
import type { AskedChange, PricedChange } from '../sim/plan.ts';

/** What one game should do; `actions[t - 1]` holds the changes wished for in turn t. */
export interface Plan {
  id: string;
  path: string;
  actions: AskedChange[][];
}

/** A plan after its game: the end state, and what was made and skipped. */
export interface PlayedPlan {
  state: GameState;
  /** Per turn, the first for turn 1. */
  made: PricedChange[][];
  skipped: PricedChange[][];
}

const changeSchema = z.strictObject({
  policy: z.string(),
  to: z.union([z.number(), z.string()]),
  partly: z.boolean().optional(),
});

const planSchema = z.strictObject({
  // These characters need no quoting in the results file.
  id: z.string().regex(/^[A-Za-z0-9_.-]+$/, 'expected letters, digits, "_", "-" or "."'),
  path: z.string(),
  actions: z.array(z.array(changeSchema)),
});

/** Reads a file of plans, one JSON object per line; a bad line is an error that names it. */
export function readPlans(text: string): Plan[] {
  return text
    .trimEnd()
    .split('\n')
    .map((line, i) => {
      try {
        return readPlan(line);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error(`Line ${i + 1} of the plans: ${message}`, { cause: error });
      }
    });
}

/** Reads one line of the plans file. */
function readPlan(line: string): Plan {
  const result = planSchema.safeParse(JSON.parse(line));
  if (!result.success) throw new Error(z.prettifyError(result.error));
  return result.data;
}

/** Plays one plan to the election, leaving out what the capital does not pay for. */
export function playPlan(data: GameData, seed: number, plan: Plan): PlayedPlan {
  if (plan.actions.length > data.termTurns) {
    throw new Error(`${plan.actions.length} turns of changes, but a term has ${data.termTurns}`);
  }
  let state = startGame(data, seed);
  const made: PricedChange[][] = [];
  const skipped: PricedChange[][] = [];
  for (let turn = 1; turn <= data.termTurns; turn++) {
    const { places, capital } = state.history.at(-1)!;
    const fitted = fitChanges(data, places, plan.actions[turn - 1] ?? [], capital);
    made.push(fitted.made);
    skipped.push(fitted.skipped);
    // Without the prices, so that the recorded actions are the ones the one-game command records.
    const changes = fitted.made.map(({ policy, to }) => ({ policy, to }));
    state = advanceTurn(data, state, changes);
  }
  return { state, made, skipped };
}
