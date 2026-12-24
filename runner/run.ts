/**
 * The headless runner: plays one game without a UI and writes it as JSON or CSV.
 *
 * `npm run sim -- --scenario toyland --seed 1 --out runs/x.json [--turns 16] [--actions a.json]`
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { parseArgs } from 'node:util';
import { loadScenario } from '../sim/loadScenario.ts';
import type { PolicyChange } from '../sim/model.ts';
import { toRunCsv, toRunJson } from './output.ts';
import { playRun } from '../sim/playRun.ts';
import { readScenarioFolder } from './readFolder.ts';

/** What the command line asks for; `turns` and `actions` are optional. */
interface Options {
  scenario: string;
  seed: number;
  out: string;
  turns: number | undefined;
  actions: string | undefined;
}

/** Reads the command line; an unknown, missing or malformed option is an error. */
function readOptions(args: string[]): Options {
  const { values } = parseArgs({
    args,
    strict: true,
    options: {
      scenario: { type: 'string' },
      seed: { type: 'string' },
      out: { type: 'string' },
      turns: { type: 'string' },
      actions: { type: 'string' },
    },
  });
  const { scenario, seed, out, turns, actions } = values;
  if (!scenario || !seed || !out) {
    throw new Error('--scenario, --seed and --out are all required');
  }
  return {
    scenario,
    seed: parseWhole(seed, '--seed'),
    out,
    turns: turns === undefined ? undefined : parseWhole(turns, '--turns'),
    actions,
  };
}

/** Reads a whole number; `Number` alone would also take "", "1.5" and "0x10". */
function parseWhole(text: string, option: string): number {
  const value = Number(text);
  if (!/^-?\d+$/.test(text) || !Number.isSafeInteger(value)) {
    throw new Error(`${option} must be a whole number, got "${text}"`);
  }
  return value;
}

/** Says whether something is shaped like one policy change; the sim judges what is in it. */
function isChange(item: unknown): item is PolicyChange {
  if (typeof item !== 'object' || item === null) return false;
  const { policy, to } = item as Record<string, unknown>;
  return typeof policy === 'string' && (typeof to === 'number' || typeof to === 'string');
}

/** Reads the player's changes: one list per turn, the first for turn 1. */
function readActions(file: string): PolicyChange[][] {
  const actions: unknown = JSON.parse(readFileSync(file, 'utf8'));
  /** Says whether something is one turn's list of changes. */
  const isTurn = (turn: unknown): turn is PolicyChange[] =>
    Array.isArray(turn) && turn.every(isChange);
  const expected = `${file}: expected a list of lists of { "policy": ..., "to": ... }`;
  if (!Array.isArray(actions) || !actions.every(isTurn)) throw new Error(expected);
  // An extra key would be ignored without a word, though its writer meant something by it.
  const keys = actions.flat().flatMap((change) => Object.keys(change));
  const unknownKey = keys.find((key) => key !== 'policy' && key !== 'to');
  if (unknownKey !== undefined) throw new Error(`${expected}; unknown key "${unknownKey}"`);
  return actions;
}

/** Plays the run the command line asks for and writes its file. */
function runCommand(args: string[]): void {
  const options = readOptions(args);
  const { data, warnings } = loadScenario(readScenarioFolder(join('data', options.scenario)));
  for (const warning of warnings) console.warn(warning);

  const turns = options.turns ?? data.termTurns;
  if (turns < 0 || turns > data.termTurns) {
    throw new Error(`--turns must be from 0 to ${data.termTurns}, got ${turns}`);
  }
  const actions = options.actions === undefined ? [] : readActions(options.actions);
  if (actions.length > turns) {
    console.warn(`Only ${turns} turns are played: later entries of the actions file are ignored`);
  }

  const state = playRun(data, options.seed, actions, turns);
  const text = options.out.endsWith('.csv')
    ? toRunCsv(data, state)
    : toRunJson(data, state, warnings);
  mkdirSync(dirname(options.out), { recursive: true });
  writeFileSync(options.out, text);
  console.log(
    `Played ${turns} turns of ${data.name} with seed ${options.seed}; wrote ${options.out}`,
  );
}

// The only place errors are caught: the user gets the message, not a stack trace.
try {
  runCommand(process.argv.slice(2));
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
