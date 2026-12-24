/** Tests the bundled scenarios with the real data folders. */
import { expect, test } from 'vitest';
import { openScenario, readScenarioName, SCENARIO_NAMES } from './scenarios.ts';

test('both data folders are bundled and load', () => {
  expect(SCENARIO_NAMES).toEqual(['hungary', 'toyland']);
  expect(openScenario('hungary').name).toBe('Hungary');
  expect(openScenario('toyland').name).toBe('Toyland');
});

test('an unknown name is refused with the valid ones', () => {
  expect(() => openScenario('atlantis')).toThrow(/"atlantis".*hungary, toyland/);
});

test('the address names the scenario, and Hungary is the default', () => {
  expect(readScenarioName('?scenario=toyland')).toBe('toyland');
  expect(readScenarioName('?x=1&scenario=atlantis')).toBe('atlantis');
  expect(readScenarioName('')).toBe('hungary');
});
