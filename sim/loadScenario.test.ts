/** Tests the warnings that need the built game data. */
import { expect, test } from 'vitest';
import { readScenarioFolder } from '../runner/readFolder.ts';
import { loadScenario } from './loadScenario.ts';

const files = readScenarioFolder('data/toyland');

test('a path that takes an outside driver out of its range causes one warning', () => {
  expect(loadScenario(files).warnings).toEqual([]);

  const settings = files['scenario.yaml']!;
  const edited = settings.replace('[1.0, 1.0, 1.2, 1.2]', '[1.0, 6, 6, 6]');
  expect(edited).not.toBe(settings);
  // 100 * 1.01 * 1.06 * 1.06 * 1.06 = 120.292616
  expect(loadScenario({ ...files, 'scenario.yaml': edited }).warnings).toEqual([
    expect.stringContaining(
      'path "calm": the growth figures take "weather_abroad" to 120.292616, outside its range of 90 to 115',
    ),
  ]);
});
