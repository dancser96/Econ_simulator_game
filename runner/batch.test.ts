/** Runs the real batch command on Toyland and compares it with the one-game command. */
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { afterAll, expect, test } from 'vitest';
import type { Plan } from './playPlan.ts';
import { ACTIONS_FILE, changes } from './testScenario.ts';

const repoRoot = join(import.meta.dirname, '..');
const folder = mkdtempSync(tmpdir() + sep);
const plansFile = join(folder, 'plans.jsonl');
const resultsFile = join(folder, 'results.csv');
const turnsFile = join(folder, 'turns.csv');

afterAll(() => rmSync(folder, { recursive: true, force: true }));

/** Runs the batch on some plans, from the repo root; returns its exit code and its errors. */
function runBatch(plans: Plan[]): { status: number | null; stderr: string } {
  writeFileSync(plansFile, plans.map((plan) => `${JSON.stringify(plan)}\n`).join(''));
  const files = ['--plans', plansFile, '--out', resultsFile, '--turns-out', turnsFile];
  const args = ['runner/batch.ts', '--scenario', 'toyland', ...files];
  return spawnSync(process.execPath, args, { cwd: repoRoot, encoding: 'utf8' });
}

/** Reads a CSV file as rows of cells, the header first. */
function readRows(file: string): string[][] {
  const lines = readFileSync(file, 'utf8').trimEnd().split('\n');
  return lines.map((line) => line.split(','));
}

test('a game in the batch is the game that the one-game command plays from its seed', () => {
  expect(runBatch([{ id: 'recorded', path: 'hailstorm', actions: changes }]).status).toBe(0);
  const [, result] = readRows(resultsFile);
  const [id, path, seed, voteShare, , , skipped] = result!;
  expect([id, path, skipped]).toEqual(['recorded', 'hailstorm', '']);

  const out = join(folder, 'run.csv');
  const args = ['--scenario', 'toyland', '--seed', seed!, '--actions', ACTIONS_FILE, '--out', out];
  execFileSync(process.execPath, ['runner/run.ts', ...args], { cwd: repoRoot, stdio: 'pipe' });
  const run = readRows(out);
  const turns = readRows(turnsFile);
  expect(turns[0]!.slice(0, 2)).toEqual(['id', 'path']);
  expect(turns[1]!.slice(0, 2)).toEqual(['recorded', 'hailstorm']);
  expect(turns.map((cells) => cells.slice(2))).toEqual(run);
  expect(voteShare).toBe(run.at(-1)![run[0]!.indexOf('vote_share')]);
});

test('an unaffordable change is skipped and reported with its price', () => {
  const plans: Plan[] = [
    { id: 'nothing', path: 'hailstorm', actions: [] },
    { id: 'dear', path: 'hailstorm', actions: [[], [{ policy: 'cheese_tax', to: 30 }]] },
    { id: 'cheap', path: 'hailstorm', actions: [[{ policy: 'cheese_tax', to: 21 }]] },
  ];
  expect(runBatch(plans).status).toBe(0);
  const [header, ...rows] = readRows(resultsFile);
  expect(header!.slice(-2)).toEqual(['changes', 'skipped']);
  // Ten points up are five units at a price of 3: 3 x 5 x 6 / 2; one point is half a unit.
  expect(rows.map((row) => [row[0], ...row.slice(-2)])).toEqual([
    ['nothing', '', ''],
    ['dear', '', '2:cheese_tax:30:45'],
    ['cheap', '1:cheese_tax:21:2', ''],
  ]);
  // Skipping leaves the game as it was.
  expect(rows[1]![3]).toBe(rows[0]![3]);
});

test('an unknown policy ends the batch and names the plan', () => {
  const { status, stderr } = runBatch([
    { id: 'typo', path: 'hailstorm', actions: [[{ policy: 'chese_tax', to: 21 }]] },
  ]);
  expect(status).toBe(1);
  expect(stderr).toContain('Plan "typo": Unknown policy "chese_tax"');
});
