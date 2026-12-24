/**
 * The batch command: plays many plans in one process and writes one row of results per game.
 *
 * `npm run batch -- --scenario toyland --plans runs/plans.jsonl --out runs/results.csv
 * [--turns-out runs/turns.csv]`
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { parseArgs } from 'node:util';
import { loadScenario } from '../sim/loadScenario.ts';
import type { GameData } from '../sim/model.ts';
import { findSeed } from './findSeed.ts';
import { listTurnColumns, listTurnRows, RESULT_COLUMNS, toResultRow } from './output.ts';
import { playPlan, readPlans } from './playPlan.ts';
import type { Plan } from './playPlan.ts';
import { readScenarioFolder } from './readFolder.ts';
import { reportErrors } from './reportErrors.ts';

/** What the command line asks for; `turnsOut` is optional. */
interface Options {
  scenario: string;
  plans: string;
  out: string;
  turnsOut: string | undefined;
}

/** Reads the command line; an unknown or missing option is an error. */
function readOptions(args: string[]): Options {
  const { values } = parseArgs({
    args,
    strict: true,
    options: {
      scenario: { type: 'string' },
      plans: { type: 'string' },
      out: { type: 'string' },
      'turns-out': { type: 'string' },
    },
  });
  const { scenario, plans, out, 'turns-out': turnsOut } = values;
  if (!scenario || !plans || !out) {
    throw new Error('--scenario, --plans and --out are all required');
  }
  return { scenario, plans, out, turnsOut };
}

/** Plays every plan; returns the lines of the results and, if asked for, of every turn. */
function playPlans(
  data: GameData,
  plans: Plan[],
  withTurns: boolean,
): { results: string[]; turns: string[] } {
  const results = [RESULT_COLUMNS.join(',')];
  const turns = [['id', 'path', ...listTurnColumns(data)].join(',')];
  const seeds = new Map<string, number>();
  for (const plan of plans) {
    // The sim does not know about plans, so the plan is named here.
    try {
      const seed = seeds.get(plan.path) ?? findSeed(data, plan.path);
      seeds.set(plan.path, seed);
      const played = playPlan(data, seed, plan);
      results.push(toResultRow(data, plan, played));
      if (!withTurns) continue;
      for (const cells of listTurnRows(data, played.state)) {
        turns.push([plan.id, plan.path, ...cells].join(','));
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Plan "${plan.id}": ${message}`, { cause: error });
    }
  }
  return { results, turns };
}

/** Writes lines to a file, creating its folder. */
function writeLines(file: string, lines: string[]): void {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `${lines.join('\n')}\n`);
}

/** Plays the batch the command line asks for and writes its files. */
function runCommand(args: string[]): void {
  const options = readOptions(args);
  const { data, warnings } = loadScenario(readScenarioFolder(join('data', options.scenario)));
  for (const warning of warnings) console.warn(warning);

  const plans = readPlans(readFileSync(options.plans, 'utf8'));
  const { results, turns } = playPlans(data, plans, options.turnsOut !== undefined);
  writeLines(options.out, results);
  if (options.turnsOut !== undefined) writeLines(options.turnsOut, turns);
  console.log(`Played ${plans.length} games of ${data.name}; wrote ${options.out}`);
}

reportErrors(() => runCommand(process.argv.slice(2)));
