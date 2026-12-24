/** What the whole-game tests share: Toyland, and the recorded list of changes. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadScenario } from '../sim/loadScenario.ts';
import type { PolicyChange } from '../sim/model.ts';
import { readScenarioFolder } from './readFolder.ts';

export const { data } = loadScenario(readScenarioFolder('data/toyland'));

/** The actions file of the recorded run, which the command can read too. */
export const ACTIONS_FILE = 'runner/recorded/toyland-actions.json';

/** A full term of changes the player can pay for: taxes and levers up and down, one named choice. */
export const changes = JSON.parse(
  readFileSync(join(import.meta.dirname, '..', ACTIONS_FILE), 'utf8'),
) as PolicyChange[][];
