/** Runs the real facts command on Toyland and checks what it wrote against Toyland's files. */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { afterAll, expect, test } from 'vitest';

const repoRoot = join(import.meta.dirname, '..');
const folder = mkdtempSync(tmpdir() + sep);

afterAll(() => rmSync(folder, { recursive: true, force: true }));

test('the facts of a scenario are those of its files', () => {
  const out = join(folder, 'facts.json');
  const args = ['runner/facts.ts', '--scenario', 'toyland', '--out', out];
  execFileSync(process.execPath, args, { cwd: repoRoot, stdio: 'pipe' });
  const facts = JSON.parse(readFileSync(out, 'utf8')) as Record<string, unknown>;

  expect(facts).toMatchObject({ scenario: 'toyland', turns: 16 });
  expect(facts['paths']).toEqual([
    { id: 'calm', chance: 0.4 },
    { id: 'sunny', chance: 0.2 },
    { id: 'drizzle', chance: 0.25 },
    { id: 'hailstorm', chance: 0.15 },
  ]);
  // 10 to 30 in steps of 1.
  const taxLevels = Array.from({ length: 21 }, (_, step) => 10 + step);
  expect(facts['policies']).toEqual(
    expect.arrayContaining([
      { id: 'cheese_tax', levels: taxLevels, start: 20 },
      { id: 'festival_days', levels: ['none', 'one_day', 'whole_week'], start: 'one_day' },
    ]),
  );
  expect(facts['variables']).toEqual(
    expect.arrayContaining([
      { id: 'harvest', kind: 'ordinary', min: 700, max: 1500 },
      { id: 'revenue', kind: 'accounting', min: null, max: null },
    ]),
  );

  const effects = facts['effects'] as { source: string; target: string; strength: number }[];
  expect(effects.map((effect) => effect.source)).not.toContain('cheese_tax');
  // Weight -24 on a target from 0 to 100 is 0.24 of its range. The threshold of 12 sits 0.3 of the
  // way through a source from 0 to 40, so the curve climbs from 0 to 1 over the other 0.7.
  const row = effects.find(
    (effect) => effect.source === 'cold_ovens' && effect.target === 'approval_bakers',
  );
  expect(row!.strength).toBeCloseTo(0.24 / 0.7, 10);
  // A linear row of weight 60 on a target that runs from 700 to 1500, not from 0.
  const ranged = effects.find(
    (effect) => effect.source === 'cold_ovens' && effect.target === 'harvest',
  );
  expect(ranged!.strength).toBeCloseTo(60 / (1500 - 700), 10);
});
