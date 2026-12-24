import { expect, test } from 'vitest';
import { DESIGNS, readDesignName } from './designs.ts';

test('the address picks a design, or classic without one', () => {
  expect(readDesignName('')).toBe('classic');
  expect(readDesignName('?scenario=toyland&design=board')).toBe('board');
});

test('an unknown design is refused with the known names', () => {
  expect(() => readDesignName('?design=nonsense')).toThrow(
    'Unknown design "nonsense"; the valid names are classic, control, board',
  );
});

test('every design loads with its four pages', async () => {
  for (const load of Object.values(DESIGNS)) {
    const design = await load();
    for (const page of ['StartPage', 'GamePage', 'ElectionPage', 'PageFooter'] as const) {
      expect(design[page]).toBeTypeOf('function');
    }
  }
});
