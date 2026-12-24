/** What the whole-game tests share: Toyland, the recorded list of changes and the seed search. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadScenario } from '../sim/loadScenario.ts';
import type { GameData, PolicyChange } from '../sim/model.ts';
import { playRun } from '../sim/playRun.ts';
import { readScenarioFolder } from './readFolder.ts';

export const { data } = loadScenario(readScenarioFolder('data/toyland'));

/** The actions file of the recorded run, which the command can read too. */
export const ACTIONS_FILE = 'runner/recorded/toyland-actions.json';

/** A full term of changes the player can pay for: taxes and levers up and down, one named choice. */
export const changes = JSON.parse(
  readFileSync(join(import.meta.dirname, '..', ACTIONS_FILE), 'utf8'),
) as PolicyChange[][];

/** Finds the first seed that draws a path, so that no test depends on which seed gives which. */
export function findSeed(from: GameData, pathId: string): number {
  for (let seed = 1; seed <= 1000; seed++) {
    if (from.paths[playRun(from, seed, [], 0).path]!.id === pathId) return seed;
  }
  throw new Error(`No seed from 1 to 1000 draws the path "${pathId}"`);
}
