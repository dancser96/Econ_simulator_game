/**
 * Tests reading a scenario: Toyland is clean, and every kind of mistake is reported with its file,
 * its line or row, and the bad value. Each case makes one edit to the Toyland text.
 */
import { expect, test } from 'vitest';
import { readScenarioFolder } from '../runner/readFolder.ts';
import { loadScenario } from './loadScenario.ts';
import { readScenario } from './readScenario.ts';

const toyland = readScenarioFolder('data/toyland');

/**
 * One edit and the message it must cause. The message starts with the name of the edited file;
 * `{line}` stands for the line on which `find` starts, plus `below`.
 */
interface Mistake {
  find: string;
  replace: string;
  expected: string;
  below?: number;
}

/** Replaces the first `find` in its file, and fills in the line number of the message. */
function makeMistake({ find, replace, expected, below = 0 }: Mistake): {
  files: Record<string, string>;
  message: string;
} {
  const file = expected.slice(0, expected.indexOf(','));
  const text = toyland[file] ?? '';
  const start = text.indexOf(find);
  if (start < 0) throw new Error(`"${find}" is not in ${file}`);
  const line = text.slice(0, start).split('\n').length + below;
  return {
    files: { ...toyland, [file]: text.slice(0, start) + replace + text.slice(start + find.length) },
    message: expected.replace('{line}', String(line)),
  };
}

/** Wrong within one field or one entity. */
const shapeErrors: Mistake[] = [
  {
    find: 'credit:',
    replace: 'credits:',
    expected: 'scenario.yaml, line {line}: credits: unknown field',
    // The line of the value, which for a list starts below its name.
    below: 1,
  },
  {
    find: 'text: Toyland',
    replace: 'txt: Toyland\n    text: Toyland',
    expected: 'scenario.yaml, line {line}: credit.1.txt: unknown field',
  },
  {
    find: 'text: Toyland is a test country.',
    replace: 'text: Toyland is a test country.\n    url: ksh.hu',
    below: 1,
    expected:
      'scenario.yaml, line {line}: credit.1.url: expected a web address like https://www.example.org, got "ksh.hu"',
  },
  {
    find: 'description: Lenders',
    replace: 'descripton: Lenders',
    expected: 'situations.yaml, line {line}: descripton: unknown field',
  },
  {
    find: 'source,target,weight,curve,threshold,',
    replace: 'source,target,weight,curve,',
    expected:
      'effects.csv, row {line}: expected the columns source,target,weight,curve,threshold,lag,phase_in,instant_share,notes, got "source,target,weight,curve,lag,',
  },
  {
    find: 'id: festival_days\n  name: Festival days\n  kind: spending',
    replace: 'id: festival_days\n  name: Festival days\n  kind: spendin',
    expected:
      'policies.yaml, line {line}: expected kind tax, spending or free, with min, max and step; or kind spending with choices',
  },
  {
    find: '- { id: none, name: No festival, cost: 10 }\n    - { id: one_day, name: One day, cost: 30 }\n    - { id: whole_week, name: A whole week, cost: 60 }',
    replace: '- { id: one_day, name: One day, cost: 30 }',
    expected: 'policies.yaml, line {line}: choices: expected at least two choices, got a list of 1',
  },
  {
    find: 'min: 700',
    replace: 'min: ten',
    expected: 'variables.yaml, line {line}: min: expected a number, got "ten"',
  },
  { find: 'max: 750, ', replace: '', expected: 'variables.yaml, line {line}: max: missing' },
  {
    find: 'min: 0.5',
    replace: 'colour: red\n  min: 0.5',
    expected: 'variables.yaml, line {line}: colour: unknown field',
  },
  {
    find: 'start: 500 }',
    replace: 'start: 500, start: 600 }',
    expected: 'variables.yaml, line {line}: Map keys must be unique, got "- { id: cheese_sales',
  },
  {
    find: 'better: up',
    replace: 'better: sideways',
    expected: 'variables.yaml, line {line}: better: expected one of up, down, got "sideways"',
  },
  {
    find: 'key: true',
    replace: 'key: yes',
    expected: 'variables.yaml, line {line}: key: expected true or false, got "yes"',
  },
  {
    find: 'share_of: harvest\n',
    replace: '',
    expected: 'scenario.yaml, line 2: share_of: missing',
  },
  {
    find: 'kind: ordinary',
    replace: 'kind: odd',
    expected:
      'variables.yaml, line {line}: kind: expected one of ordinary, external, accounting, derived, got "odd"',
  },
  {
    find: 'formula: share',
    replace: 'formula: ratio',
    expected:
      'variables.yaml, line {line}: formula: expected one of share, yearly_growth, got "ratio"',
  },
  {
    find: 'id: debt_share\n  name: Debt per harvest\n  kind: derived\n  unit: "%"\n  formula: share\n  of: debt\n  over: harvest',
    replace:
      'id: debt_share\n  name: Debt per harvest\n  kind: derived\n  unit: "%"\n  formula: share\n  of: debt',
    expected: 'variables.yaml, line {line}: over: missing',
  },
  {
    find: 'id: harvest',
    replace: 'id: Harvest',
    expected:
      'variables.yaml, line {line}: id: expected an ID (a lowercase letter, then a-z, 0-9 or _), got "Harvest"',
  },
  {
    find: 'start: "2026-01"',
    replace: 'start: "2026-13"',
    expected: 'scenario.yaml, line {line}: start: expected a month like "2026-01", got "2026-13"',
  },
  {
    find: 'turns_per_year: 4',
    replace: 'turns_per_year: 4.5',
    expected: 'scenario.yaml, line {line}: turns_per_year: expected a whole number, got 4.5',
  },
  {
    find: 'vote_steepness: 1',
    replace: 'vote_steepness: 0',
    expected: 'scenario.yaml, line {line}: vote_steepness: expected a number above 0, got 0',
  },
  {
    find: '  base: cheese_sales\n',
    replace: '',
    expected: 'policies.yaml, line {line}: base: missing',
    below: -9,
  },
  {
    find: 'on_above: 85',
    replace: 'on_below: 85',
    expected:
      'situations.yaml, line {line}: a situation has either on_above and off_below, or on_below and off_above',
  },
  {
    find: ', on_above: 85',
    replace: '',
    expected: 'situations.yaml, line {line}: on_above: missing',
  },
  {
    find: 'cheese_tax,cheese_sales,-40',
    replace: 'cheese_tax,cheese_sales,lots',
    expected: 'effects.csv, row {line}, weight: expected a number, got "lots"',
  },
  {
    find: 'cheese_tax,cheese_sales,-40',
    replace: 'cheese_tax,cheese_sales,',
    expected: 'effects.csv, row {line}, weight: missing',
  },
  {
    find: 'diminishing',
    replace: 'wiggly',
    expected:
      'effects.csv, row {line}, curve: expected one of linear, diminishing, accelerating, threshold, got "wiggly"',
  },
  {
    find: '6,0.5',
    replace: '6,1.5',
    expected: 'effects.csv, row {line}, instant_share: expected a share from 0 to 1, got 1.5',
  },
  {
    find: '6,6,,A lag',
    replace: '-6,6,,A lag',
    expected:
      'effects.csv, row {line}, lag: expected a duration in months that is not negative, got -6',
  },
  {
    find: 'A lag and a phase-in',
    replace: 'one, cell too many',
    expected: 'effects.csv, row {line}: expected 9 cells, got 10',
  },
  {
    find: 'A lag and a phase-in',
    replace: 'a "stray quote',
    expected: 'effects.csv, row {line}: Invalid Opening Quote',
  },
  {
    find: 'source,target',
    replace: 'target,source',
    expected: 'effects.csv, row {line}: expected the columns source,target,weight',
  },
];

/** Each field is fine by itself, but not next to the others. */
const crossErrors: Mistake[] = [
  {
    find: '[1.0, 2.0,',
    replace: '[3.0, 2.0,',
    expected:
      'scenario.yaml, line {line}: paths.1.growth.weather_abroad: path "sunny" starts "weather_abroad" with 3, but path "calm" with 1',
  },
  {
    find: 'id: debt,',
    replace: 'id: debts,',
    expected: 'variables.yaml, line 2: the accounting variable "debt" is missing',
  },
  {
    find: 'harvest,cold_ovens,-20,linear,,6,',
    replace: 'cold_ovens,harvest,-1,linear,,6,,,The slow row\nharvest,cold_ovens,-20,linear,,,',
    expected: 'effects.csv, row {line}: same-turn loop cold_ovens → harvest → cold_ovens',
    below: 2,
  },
  {
    find: 'of: balance',
    replace: 'of: debt_share',
    expected:
      'variables.yaml, line {line}: of: a formula cannot read another derived variable, "debt_share"',
  },
  {
    find: 'id: nap_time',
    replace: 'id: harvest',
    expected:
      'policies.yaml, line {line}: id: duplicate ID "harvest", also at variables.yaml, line 2: id',
  },
  {
    find: 'id: whole_week',
    replace: 'id: none',
    expected: 'policies.yaml, line {line}: choices.2.id: duplicate ID "none"',
  },
  {
    find: 'id: goatherds',
    replace: 'id: bakers',
    expected: 'voters.yaml, line {line}: layers.0.groups.1.id: duplicate ID "bakers"',
  },
  {
    find: 'id: sunny',
    replace: 'id: calm',
    expected: 'scenario.yaml, line {line}: paths.1.id: duplicate ID "calm"',
  },
  {
    find: 'other_revenue_follows: harvest',
    replace: 'other_revenue_follows: harvset',
    expected: 'scenario.yaml, line {line}: budget.other_revenue_follows: unknown ID "harvset"',
  },
  {
    find: 'other_revenue_follows: harvest',
    replace: 'other_revenue_follows: harvest\n  debt_eroded_by: inflaton',
    expected: 'scenario.yaml, line {line}: budget.debt_eroded_by: unknown ID "inflaton"',
    below: 1,
  },
  {
    find: 'other_revenue_follows: harvest',
    replace: 'other_revenue_follows: harvest\n  debt_eroded_by: debt',
    expected:
      'scenario.yaml, line {line}: budget.debt_eroded_by: "debt" is not an ordinary variable (accounting)',
    below: 1,
  },
  {
    find: 'share_of: harvest',
    replace: 'share_of: harvset',
    expected: 'scenario.yaml, line {line}: share_of: unknown ID "harvset"',
  },
  {
    find: 'share_of: harvest',
    replace: 'share_of: debt',
    expected:
      'scenario.yaml, line {line}: share_of: "debt" is not an ordinary variable (accounting)',
  },
  {
    find: 'interest_rate: loan_rate',
    replace: 'interest_rate: debt',
    expected:
      'scenario.yaml, line {line}: budget.interest_rate: "debt" is not an ordinary variable (accounting)',
  },
  {
    find: '- id: calm\n    chance: 0.4',
    replace: '- id: calm\n    chance: 0.9',
    expected: 'scenario.yaml, line {line}: paths: the chances add up to 1.5',
  },
  {
    find: '[1.0, 1.0, 1.2, 1.2]',
    replace: '[1.0, 1.0, 1.2]',
    expected:
      'scenario.yaml, line {line}: paths.0.growth.weather_abroad: expected 4 yearly figures, got 3',
  },
  {
    find: '{ weather_abroad: [1.0, 1.0, 1.2, 1.2] }',
    replace: '{}',
    expected:
      'scenario.yaml, line {line}: paths.0.growth.weather_abroad: expected 4 yearly figures, got 0',
  },
  {
    find: '{ weather_abroad: [1.0, 1.0',
    replace: '{ harvest: [1], weather_abroad: [1.0, 1.0',
    expected:
      'scenario.yaml, line {line}: paths.0.growth.harvest: "harvest" is not an external variable',
  },
  {
    find: 'min: 700',
    replace: 'min: 1500',
    expected: 'variables.yaml, line {line}: min: 1500 is not below the max of 1500',
  },
  {
    find: 'start: 1000',
    replace: 'start: 1600',
    expected: 'variables.yaml, line {line}: start: 1600 is outside the range 700 to 1500',
  },
  {
    find: 'id: debt,',
    replace: 'id: debts,',
    expected:
      'variables.yaml, line {line}: id: an accounting variable is one of revenue, spending, interest, balance, debt, got "debts"',
  },
  {
    find: 'over: harvest',
    replace: 'over: harvset',
    expected: 'variables.yaml, line {line}: over: unknown ID "harvset"',
  },
  {
    find: 'of: weather_abroad',
    replace: 'of: harvest',
    expected:
      'variables.yaml, line {line}: of: yearly_growth needs an external variable, "harvest" is ordinary',
  },
  {
    find: 'start: 20',
    replace: 'start: 31',
    expected: 'policies.yaml, line {line}: start: 31 is outside the range 10 to 30',
  },
  {
    find: 'neutral: 17',
    replace: 'neutral: 7',
    expected: 'policies.yaml, line {line}: neutral: 7 is outside the range 10 to 30',
  },
  {
    find: 'was: { level: 18',
    replace: 'was: { level: 8',
    expected: 'policies.yaml, line {line}: was.level: 8 is outside the range 10 to 30',
  },
  {
    find: 'was: { level: 18, until: "2025-07"',
    replace: 'was: { level: 18, until: "2026-01"',
    expected: 'policies.yaml, line {line}: was.until: "2026-01" is not before the start, "2026-01"',
  },
  {
    find: 'start: one_day',
    replace: 'start: two_days',
    expected: 'policies.yaml, line {line}: start: unknown choice "two_days"',
  },
  {
    find: 'neutral: one_day',
    replace: 'neutral: two_days',
    expected: 'policies.yaml, line {line}: neutral: unknown choice "two_days"',
  },
  {
    find: 'base: cheese_sales',
    replace: 'base: cheese',
    expected: 'policies.yaml, line {line}: base: unknown ID "cheese"',
  },
  {
    find: 'approval: approval_bakers',
    replace: 'approval: debt',
    expected:
      'voters.yaml, line {line}: layers.0.groups.0.approval: "debt" is not an ordinary variable (accounting)',
  },
  {
    find: '[bakers, hill_folk]',
    replace: '[bakers, bakers]',
    expected:
      'voters.yaml, line {line}: combinations.0.groups: expected one group per layer, got "bakers + bakers"',
  },
  {
    find: '[bakers, hill_folk]',
    replace: '[bakers, moon_folk]',
    expected: 'voters.yaml, line {line}: combinations.0.groups: unknown ID "moon_folk"',
  },
  {
    find: '[bakers, lake_folk]',
    replace: '[hill_folk, bakers]',
    expected:
      'voters.yaml, line {line}: combinations.1.groups: repeated combination "bakers + hill_folk"',
  },
  {
    find: '- { groups: [bakers, hill_folk], share: 30 }\n  ',
    replace: '',
    expected: 'voters.yaml, line {line}: combinations: missing combination "bakers + hill_folk"',
  },
  {
    find: 'reads: bridges',
    replace: 'reads: cheese_tax',
    expected: 'situations.yaml, line {line}: reads: unknown ID "cheese_tax"',
  },
  {
    find: 'on_above: 85',
    replace: 'on_above: 75',
    expected:
      'situations.yaml, line {line}: on_above: 75 is on the wrong side of the off level, 80',
  },
  {
    find: 'on_below: 40',
    replace: 'on_below: 44',
    expected:
      'situations.yaml, line {line}: on_below: 44 is on the wrong side of the off level, 42',
  },
  {
    find: 'cheese_tax,cheese_sales',
    replace: 'cheese_tax,chese_sales',
    expected: 'effects.csv, row {line}, target: unknown ID "chese_sales"',
  },
  {
    find: 'cheese_tax,cheese_sales',
    replace: 'chese_tax,cheese_sales',
    expected: 'effects.csv, row {line}, source: unknown ID "chese_tax"',
  },
  {
    find: 'cheese_tax,cheese_sales',
    replace: 'cheese_tax,revenue',
    expected: 'effects.csv, row {line}, target: "revenue" is not an ordinary variable (accounting)',
  },
  {
    find: 'debt_share,loan_rate',
    replace: 'debt,loan_rate',
    expected: 'effects.csv, row {line}, source: "debt" needs a min and a max',
  },
  {
    find: 'threshold,40',
    replace: 'threshold,60',
    expected: 'effects.csv, row {line}, threshold: expected at least 0 and below 60, got 60',
  },
  {
    find: 'threshold,40',
    replace: 'threshold,',
    expected: 'effects.csv, row {line}, threshold: missing, and the curve is "threshold"',
  },
  {
    find: 'threshold,40',
    replace: 'linear,40',
    expected: 'effects.csv, row {line}, threshold: only the threshold curve takes one, got 40',
  },
  {
    find: 'harvest,cold_ovens,-20,linear,,6,',
    replace: 'harvest,cold_ovens,-20,linear,,,',
    expected: 'effects.csv, row {line}: same-turn loop cold_ovens → harvest → cold_ovens',
    below: 1,
  },
  {
    find: 'harvest,cold_ovens,-20,linear,,6,6,',
    replace: 'harvest,cold_ovens,-20,linear,,6,6,0.5',
    expected: 'effects.csv, row {line}: same-turn loop cold_ovens → harvest → cold_ovens',
    below: 1,
  },
];

/** Valid, but probably not what the author meant. */
const oddities: Mistake[] = [
  {
    find: '[1.0, 1.0, 1.2, 1.2]',
    replace: '[1.0, 1.0, 1.2, 1.2, 1.2]',
    expected:
      'scenario.yaml, line {line}: paths.0.growth.weather_abroad: expected 4 yearly figures, got 5',
  },
  {
    find: 'over: harvest',
    replace: 'over: grumpiness',
    expected:
      'variables.yaml, line {line}: over: may divide by zero, "grumpiness" has no min above 0',
  },
  {
    find: '  theme: Fields\n  key: true',
    replace: '  key: true',
    expected:
      'variables.yaml, line {line}: key: a key figure without a theme is in no list of figures',
  },
  {
    find: '-40,linear,,6,6',
    replace: '-40,linear,,7,6',
    expected:
      'effects.csv, row {line}, lag: 7 months is not a whole number of turns at 4 turns a year',
  },
  {
    find: '-40,linear,,6,6',
    replace: '-40,linear,,6,8',
    expected: 'effects.csv, row {line}, phase_in: 8 months is not a whole number of turns',
  },
  {
    find: 'was: { level: 18, until: "2025-07"',
    replace: 'was: { level: 18, until: "2025-08"',
    expected: 'policies.yaml, line {line}: was.until: 5 months is not a whole number of turns',
  },
  {
    find: 'approval_bakers,-20,linear,,,,',
    replace: 'approval_bakers,-20,linear,,,,0.3',
    expected:
      'effects.csv, row {line}, instant_share: 0.3 does nothing without a lag or a phase-in',
  },
  {
    find: 'bridge_repairs,harvest,30,linear,,12,12',
    replace: 'bridge_repairs,harvest,12,linear,,,',
    expected: 'effects.csv, row {line}: identical to row 7 ("bridge_repairs" to "harvest")',
  },
  {
    find: 'on_above: 85',
    replace: 'on_above: 80',
    expected: 'situations.yaml, line {line}: on_above: the on level equals the off level, 80',
  },
  {
    find: '- { groups: [bakers, hill_folk], share: 30 }',
    replace: '- { groups: [bakers, hill_folk], share: 31 }',
    expected: 'voters.yaml, line {line}: combinations: the shares add up to 101, not 100',
  },
  {
    find: 'start: 4, per_turn',
    replace: 'start: 13, per_turn',
    expected: 'scenario.yaml, line {line}: capital.start: 13 is above the cap of 12',
  },
  {
    find: 'start: 60',
    replace: 'start: 62',
    expected: 'policies.yaml, line {line}: start: 62 cannot be reached from 20 in steps of 5',
  },
  {
    find: 'start: 28 }',
    replace: 'start: 28.1 }',
    expected:
      'variables.yaml, line {line}: start: 28.1 is not the interest rate times the debt, 28',
  },
  {
    find: 'start: -18',
    replace: 'start: -17',
    expected:
      'variables.yaml, line {line}: start: -17 is not revenue minus spending minus interest, -18',
  },
  {
    find: 'start: 400',
    replace: 'start: 70',
    expected:
      'variables.yaml, revenue: the policies bring in more than the published revenue, 80 against 70',
  },
  {
    find: 'start: 390',
    replace: 'start: 80',
    expected:
      'variables.yaml, spending: the policies cost more than the published spending, 90 against 80',
  },
];

test('Toyland loads without a warning, also at six turns a year', () => {
  const { raw, warnings } = readScenario(toyland);
  expect(warnings).toEqual([]);
  expect(loadScenario(toyland).warnings).toEqual([]);
  expect(raw.effects[1]).toMatchObject({ row: 3, target: 'cheese_sales', lag: 6, phase_in: 6 });
  expect(raw.effects[2]).not.toHaveProperty('lag');

  const settings = toyland['scenario.yaml']?.replace('turns_per_year: 4', 'turns_per_year: 6');
  expect(readScenario({ ...toyland, 'scenario.yaml': settings ?? '' }).warnings).toEqual([]);
});

test.each([...shapeErrors, ...crossErrors])('refuses: $expected', (mistake) => {
  const { files, message } = makeMistake(mistake);
  expect(() => readScenario(files)).toThrow(message);
});

test.each(oddities)('warns: $expected', (mistake) => {
  const { files, message } = makeMistake(mistake);
  // `loadScenario` adds the warnings about the published totals to those of `readScenario`.
  expect(loadScenario(files).warnings).toContainEqual(expect.stringContaining(message));
});

test('a missing file is a problem, and problems from several files come together', () => {
  const { files, message } = makeMistake({
    find: 'min: 700',
    replace: 'min: ten',
    expected: 'variables.yaml, line {line}: min: expected a number, got "ten"',
  });
  const incomplete = Object.fromEntries(
    Object.entries(files).filter(([name]) => name !== 'voters.yaml'),
  );
  expect(() => readScenario(incomplete)).toThrow(`${message}\nvoters.yaml: missing file`);
});

test('an effects file needs its header, but no rows', () => {
  expect(() => readScenario({ ...toyland, 'effects.csv': '' })).toThrow('effects.csv, row 1');
  const header = toyland['effects.csv']?.split('\n')[0] ?? '';
  expect(readScenario({ ...toyland, 'effects.csv': header }).raw.effects).toEqual([]);
});

test('a YAML syntax error is reported once, without the errors that follow from it', () => {
  const broken = toyland['policies.yaml']?.replace('  name: Cheese tax', '\tname: Cheese tax');
  let message = '';
  try {
    readScenario({ ...toyland, 'policies.yaml': broken ?? '' });
  } catch (error) {
    message = String(error);
  }
  expect(message).toContain('policies.yaml, line 2');
  expect(message.split('\n')).toHaveLength(1);
});

test('taxes that bring in exactly the published revenue leave no negative remainder', () => {
  const { files } = makeMistake({
    find: 'start: 400',
    replace: 'start: 80',
    expected: 'variables.yaml, line {line}',
  });
  expect(loadScenario(files).warnings.join('\n')).not.toContain('published revenue');
});
