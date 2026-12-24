/** Tests building game data from Toyland's files: places, durations and starting figures. */
import { expect, test } from 'vitest';
import { readScenarioFolder } from '../runner/readFolder.ts';
import { computeBudget } from './budget.ts';
import { loadScenario } from './loadScenario.ts';
import type { Effect, GameData, Policy } from './model.ts';

const files = readScenarioFolder('data/toyland');
const { data, warnings } = loadScenario(files);

/** Loads Toyland with one piece of text replaced in one file. */
function loadEdited(
  file: string,
  find: string,
  replace: string,
): { data: GameData; warnings: string[] } {
  const text = files[file]!;
  if (!text.includes(find)) throw new Error(`"${find}" is not in ${file}`);
  return loadScenario({ ...files, [file]: text.replace(find, replace) });
}

/** The place of a variable in the list. */
function indexOf(id: string): number {
  return data.variables.findIndex((variable) => variable.id === id);
}

/** Finds a policy by its ID. */
function findPolicy(from: GameData, id: string): Policy {
  return from.policies.find((policy) => policy.id === id)!;
}

/** Finds the first effect row from one entity to one variable. */
function findEffect(from: GameData, source: string, target: string): Effect {
  const lists = { policy: from.policies, variable: from.variables, situation: from.situations };
  return from.effects.find(
    (effect) =>
      lists[effect.source.kind][effect.source.index]!.id === source &&
      from.variables[effect.target]!.id === target,
  )!;
}

test('Toyland loads without warnings', () => {
  expect(warnings).toEqual([]);
});

test('a numeric policy lists its levels from lowest to highest', () => {
  const { positions, startPosition, moveUnit } = findPolicy(data, 'bridge_repairs');
  expect(positions).toHaveLength(17);
  expect(positions[0]).toEqual({ choiceId: null, choiceName: null, level: 20, cost: 20 });
  expect(positions[16]).toEqual({ choiceId: null, choiceName: null, level: 100, cost: 100 });
  expect(positions[startPosition]!.level).toBe(60);
  expect(moveUnit).toBe(8);
});

test('a tax costs nothing and knows its base, its collected share and its earlier level', () => {
  const tax = findPolicy(data, 'cheese_tax');
  expect(tax).toMatchObject({ priceRaise: 3, priceLower: 2 });
  expect(tax.positions.every(({ cost }) => cost === 0)).toBe(true);
  expect(tax.taxBase).toBe(indexOf('cheese_sales'));
  expect(tax.collectedShare).toBe(indexOf('cheese_tax_share'));
  // Changed in July 2025, six months before the start.
  expect(tax.earlier).toEqual({ level: 18, turnsBeforeStart: 2 });
});

test('levels carry no floating-point dust', () => {
  const edited = loadEdited('policies.yaml', 'step: 1\n', 'step: 0.1\n').data;
  const levels = findPolicy(edited, 'cheese_tax').positions.map(({ level }) => level);
  expect(levels).toHaveLength(201);
  expect(levels).toEqual(levels.map((_, tenths) => (100 + tenths) / 10));
});

test('a start that the steps cannot reach from the lowest level is still a position', () => {
  const edited = loadEdited('policies.yaml', 'step: 5\n  start: 60', 'step: 15\n  start: 60').data;
  const { positions, startPosition, moveUnit } = findPolicy(edited, 'bridge_repairs');
  expect(positions.map(({ level }) => level)).toEqual([30, 45, 60, 75, 90]);
  expect(startPosition).toBe(2);
  // The price and the effects still go by the range in the file, 20 to 100.
  expect(moveUnit).toBe(8);
  expect(findEffect(edited, 'bridge_repairs', 'bridges')).toMatchObject({
    sourceMin: 20,
    sourceMax: 100,
  });
});

test('a policy with named choices has one position per choice', () => {
  const policy = findPolicy(data, 'festival_days');
  expect(policy.positions).toEqual([
    { choiceId: 'none', choiceName: 'No festival', level: 0, cost: 10 },
    { choiceId: 'one_day', choiceName: 'One day', level: 1, cost: 30 },
    { choiceId: 'whole_week', choiceName: 'A whole week', level: 2, cost: 60 },
  ]);
  expect(policy).toMatchObject({ startPosition: 1, neutralLevel: 1, moveUnit: 1, earlier: null });
});

test('the texts and fields for the screen arrive, and null stands for one not given', () => {
  expect(data.variables[indexOf('harvest')]).toMatchObject({
    description: 'Everything the country grows in a year.',
    source: 'Counted by the goats',
    theme: 'Fields',
    key: true,
    better: 'up',
  });
  expect(data.variables[indexOf('debt_share')]).toMatchObject({ theme: 'Purse', better: 'down' });
  expect(data.variables[indexOf('cheese_tax_share')]).toMatchObject({
    description: null,
    source: null,
    theme: null,
    key: false,
    better: null,
  });
  expect(data.startMonth).toBe('2026-01');
  expect(data.shareOf).toBe(indexOf('harvest'));
  expect(data.voterLayers).toEqual([
    { id: 'trade', name: 'Trade' },
    { id: 'home', name: 'Home' },
  ]);
});

test('the texts of policies, situations and the credit arrive', () => {
  const texts = { description: 'What it is', source: 'A goat' };
  const withTexts = 'name: Cheese tax\n  description: What it is\n  source: A goat\n';
  const edited = loadEdited('policies.yaml', 'name: Cheese tax\n', withTexts).data;
  expect(findPolicy(edited, 'cheese_tax')).toMatchObject(texts);
  expect(findPolicy(edited, 'nap_time')).toMatchObject({ description: null, source: null });

  expect(data.situations[0]!.description).toBe('Lenders fear they will not be paid back.');
  const bare = ', description: Lenders fear they will not be paid back.';
  const undescribed = loadEdited('situations.yaml', bare, '').data.situations[0];
  expect(undescribed!.description).toBeNull();
  expect(data.credit).toEqual([
    { text: 'Every figure here is made up.', url: null },
    { text: 'Toyland is a test country.', url: null },
  ]);
  const credit =
    'credit:\n  - text: Every figure here is made up.\n  - text: Toyland is a test country.\n';
  expect(loadEdited('scenario.yaml', credit, '').data.credit).toEqual([]);
  const linked = 'country.\n    url: https://www.example.org\n';
  expect(loadEdited('scenario.yaml', 'country.\n', linked).data.credit[1]!.url).toBe(
    'https://www.example.org',
  );
});

test('effect rows resolve each kind of source', () => {
  expect(findEffect(data, 'nap_time', 'approval_bakers')).toMatchObject({
    source: { kind: 'policy' },
    readsLate: false,
    threshold: 40 / 60,
    lagTurns: 0,
    phaseInTurns: 0,
    instantShare: 0,
  });
  expect(findEffect(data, 'cold_ovens', 'approval_bakers')).toMatchObject({
    source: { kind: 'variable' },
    readsLate: false,
    threshold: 12 / 40,
    phaseInTurns: 2,
  });
  // A derived figure scaled from -15 to 5.
  expect(findEffect(data, 'balance_share', 'approval_lake_folk')).toMatchObject({
    source: { kind: 'variable' },
    readsLate: true,
    threshold: 0.5,
  });
  expect(findEffect(data, 'debt_panic', 'loan_rate')).toMatchObject({
    source: { kind: 'situation' },
    readsLate: true,
    sourceMin: 0,
    sourceMax: 1,
    phaseInTurns: 2,
    instantShare: 0.5,
  });
  expect(findEffect(data, 'bridge_shortage', 'grumpiness').source).toEqual({
    kind: 'situation',
    index: 1,
  });
});

test('situations, combinations and the budget point at the right entries', () => {
  // The bridge shortage reads `bridges`, the sixth variable.
  expect(data.situations[1]).toMatchObject({ reads: 5, on: 40, off: 42 });
  // Goatherds and hill folk, counting the groups over both layers.
  expect(data.combinations[2]!.groups).toEqual([1, 2]);
  expect(data.budget.interest).toBe(indexOf('interest'));
  expect(data.budget.balance).toBe(indexOf('balance'));
});

test('the compute order holds every ordinary variable once, causes first', () => {
  const ordinary = [...data.variables.keys()].filter(
    (index) => data.variables[index]!.kind === 'ordinary',
  );
  expect([...data.computeOrder].sort((a, b) => a - b)).toEqual(ordinary);
  // Cold ovens act on the harvest at once, although the harvest comes first in the file.
  expect(data.computeOrder.indexOf(indexOf('cold_ovens'))).toBeLessThan(
    data.computeOrder.indexOf(indexOf('harvest')),
  );
});

test('the starting budget is the published one, and the formulas agree with it', () => {
  /** A variable's figure at turn 0. */
  const start = (id: string): number => data.startValues[indexOf(id)]!;
  const published = { revenue: 400, spending: 390, interest: 28, balance: -18, debt: 700 };
  for (const [id, figure] of Object.entries(published)) expect(start(id)).toBe(figure);

  const places = data.policies.map(({ startPosition }) => startPosition);
  const computed = computeBudget(data, data.startValues, places, 0, published.debt);
  expect(computed.revenue).toBeCloseTo(published.revenue, 9);
  expect(computed.spending).toBeCloseTo(published.spending, 9);
  expect(computed.interest).toBeCloseTo(published.interest, 9);
  expect(computed.balance).toBeCloseTo(published.balance, 9);
  // The published debt is what turn 1 opens with; the formula moves it on by a quarter's deficit.
  expect(computed.debt).toBeCloseTo(700 + 18 / 4, 9);
});

test('approval starts at neutral plus what the policies add', () => {
  // Goatherds: 50 to begin with.
  // Cheese tax at 20 against a neutral 17, on a range of 10 to 30: -16 * 3/20 = -2.4. The change
  // from 18 was two turns ago and the row takes two turns to phase in, so all of it has arrived.
  // Nap time at 20 against a neutral 30, on a range of 0 to 60: 10 * -10/60 = -1.6667.
  expect(data.startValues[indexOf('approval_goatherds')]).toBeCloseTo(50 - 2.4 - 10 / 6, 9);
});

test('derived figures are worked out at the start', () => {
  expect(data.startValues[indexOf('debt_share')]).toBeCloseTo(70, 9);
  expect(data.startValues[indexOf('weather_growth')]).toBeCloseTo(1, 9);
});

test('six turns a year change every duration', () => {
  const six = loadEdited('scenario.yaml', 'turns_per_year: 4', 'turns_per_year: 6').data;
  expect(six.termTurns).toBe(24);
  expect(six.trendIndex).toHaveLength(25);
  // One year of history, turn 0 and the term.
  expect(six.paths[0]!.series[0]).toHaveLength(6 + 1 + 24);
  expect(findPolicy(six, 'cheese_tax').earlier!.turnsBeforeStart).toBe(3);
  expect(findEffect(six, 'cheese_tax', 'cheese_sales')).toMatchObject({
    lagTurns: 3,
    phaseInTurns: 3,
  });
  expect(findEffect(six, 'cheese_tax', 'cheese_tax_share').phaseInTurns).toBe(6);
});

test('policies that come to more than a published total cause a warning', () => {
  // The tax brings in 20% * 0.8 * 500 = 80; bridges and the festival cost 60 + 30 = 90.
  expect(loadEdited('variables.yaml', 'start: 400 }', 'start: 70 }').warnings).toContainEqual(
    expect.stringContaining('more than the published revenue, 80 against 70'),
  );
  expect(loadEdited('variables.yaml', 'start: 390 }', 'start: 85 }').warnings).toContainEqual(
    expect.stringContaining('more than the published spending, 90 against 85'),
  );
});
