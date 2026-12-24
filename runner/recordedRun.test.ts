/**
 * One recorded game of Toyland, and the real command that plays it.
 *
 * For the designer: `recorded/toyland-run.csv` holds every figure of one game, one row per turn. A
 * failure here means the engine or Toyland's data now gives different numbers. It does not prove
 * that the recorded numbers are right; the hand-worked turns in `sim/game.test.ts` do that. After a
 * deliberate change, record the run again from the repo root and read the difference in git:
 *
 *     npx vitest run runner/recordedRun.test.ts -u
 *
 * The run: seed 2, the `hailstorm` path, with the changes in `recorded/toyland-actions.json`. It
 * covers a tax cut and a tax rise, spending levers down and up, a free policy, the named choice
 * `festival_days`, and all three situations: the debt panic switches on, the bridge shortage switches
 * on and off again, and so does the long drizzle, which is off again at turn 12.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { expect, test } from 'vitest';
import { toRunCsv } from './output.ts';
import { playRun } from '../sim/playRun.ts';
import { ACTIONS_FILE, changes, data } from './testScenario.ts';

const SEED = 2;
const state = playRun(data, SEED, changes, data.termTurns);
const repoRoot = join(import.meta.dirname, '..');

/** Cuts every number to 9 digits, so that a harmless reordering of a sum does not fail the test. */
function roundNumbers(csv: string): string {
  /** Rounds one cell if it is a number; names and choices stay. */
  const roundCell = (cell: string): string => {
    const value = Number(cell);
    return Number.isFinite(value) ? String(Number(value.toPrecision(9))) : cell;
  };
  const lines = csv.trimEnd().split('\n');
  return lines.map((line) => `${line.split(',').map(roundCell).join(',')}\n`).join('');
}

/** Runs the headless runner as the player of a terminal would, from the repo root. */
function runSim(args: string[]): void {
  execFileSync(process.execPath, ['runner/run.ts', ...args], { cwd: repoRoot, stdio: 'pipe' });
}

test('the recorded run gives the same numbers as before', async () => {
  expect(data.paths[state.path]!.id).toBe('hailstorm');
  // If a situation no longer switches on, choose other changes: the record would cover less.
  for (const [i, { id }] of data.situations.entries()) {
    const wasOn = state.history.some(({ situationsOn }) => situationsOn[i]);
    expect(wasOn, `${id} is never on in the recorded run`).toBe(true);
  }
  await expect(roundNumbers(toRunCsv(data, state))).toMatchFileSnapshot('recorded/toyland-run.csv');
});

test('the command writes the same file as the run played here', () => {
  const folder = mkdtempSync(tmpdir() + sep);
  try {
    const out = join(folder, 'run.csv');
    runSim(['--scenario', 'toyland', '--seed', `${SEED}`, '--actions', ACTIONS_FILE, '--out', out]);
    expect(readFileSync(out, 'utf8')).toBe(toRunCsv(data, state));
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});

test('the command exits with an error on an unknown option', () => {
  expect(() => runSim(['--nonsense'])).toThrow("Unknown option '--nonsense'");
});
