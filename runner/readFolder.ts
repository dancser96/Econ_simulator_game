/**
 * Reads a scenario folder from disk. The sim only takes text, so file access lives here.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import type { ScenarioFiles } from '../sim/model.ts';

/** Returns the text of every `.yaml` and `.csv` file directly inside `folder`, by file name. */
export function readScenarioFolder(folder: string): ScenarioFiles {
  const entries = readdirSync(folder, { withFileTypes: true });
  const names = entries
    .filter((entry) => entry.isFile() && ['.yaml', '.csv'].includes(extname(entry.name)))
    .map((entry) => entry.name);
  if (names.length === 0) {
    throw new Error(`No scenario files (.yaml, .csv) in folder "${folder}"`);
  }
  return Object.fromEntries(names.map((name) => [name, readFileSync(join(folder, name), 'utf8')]));
}
