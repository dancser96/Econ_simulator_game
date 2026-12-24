/**
 * The scenario folders under `data/`, bundled into the page as text when it is built, because a
 * page in a browser cannot read a folder.
 */
import { loadScenario } from '../sim/loadScenario.ts';
import type { GameData, ScenarioFiles } from '../sim/model.ts';

/** The text of every data file, keyed by its path, such as `../data/toyland/effects.csv`. */
const FILE_TEXTS = import.meta.glob<string>('../data/*/*.{yaml,csv}', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const FOLDERS = groupByFolder(FILE_TEXTS);

/** The folder names under data/, in alphabetical order. */
export const SCENARIO_NAMES: string[] = [...FOLDERS.keys()].sort();

/** Loads a bundled scenario; an unknown name throws an error that lists the valid ones. */
export function openScenario(name: string): GameData {
  const files = FOLDERS.get(name);
  if (files === undefined) {
    throw new Error(`Unknown scenario "${name}"; the valid names are ${SCENARIO_NAMES.join(', ')}`);
  }
  const { data, warnings } = loadScenario(files);
  for (const warning of warnings) console.warn(`${name}: ${warning}`);
  return data;
}

/** The scenario the web address asks for, or Hungary. */
export function readScenarioName(search: string): string {
  return new URLSearchParams(search).get('scenario') ?? 'hungary';
}

/** Sorts the files into their folders, each file under its bare name, as the loader expects. */
function groupByFolder(texts: Record<string, string>): Map<string, ScenarioFiles> {
  const folders = new Map<string, ScenarioFiles>();
  for (const [path, text] of Object.entries(texts)) {
    const [folder, file] = path.split('/').slice(-2) as [string, string];
    folders.set(folder, { ...folders.get(folder), [file]: text });
  }
  return folders;
}
