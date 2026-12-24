/** The cause bars in a real browser: each bar's tone and the legend. */
import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { CauseBars } from './CauseBars.tsx';
import type { CauseRow } from './CauseBars.tsx';

const rows: CauseRow[] = [
  { label: 'A push up', amount: 2, onOpen: null },
  { label: 'A push down', amount: -1, onOpen: null },
];

/** The tone of each bar, in the rows' order. */
function readTones(container: Element): (string | null)[] {
  return [...container.querySelectorAll('[data-tone]')].map((bar) => bar.getAttribute('data-tone'));
}

test('each bar says whether its push is good news, and a legend explains the sides', async () => {
  const screen = await render(<CauseBars rows={rows} unit="%" better="down" />);
  expect(readTones(screen.container)).toEqual(['bad', 'good']);
  await expect
    .element(
      screen.getByText('Bars left of the line pushed it down, bars right of it pushed it up.'),
    )
    .toBeVisible();

  await screen.rerender(<CauseBars rows={rows} unit="%" better={null} />);
  expect(readTones(screen.container)).toEqual(['plain', 'plain']);
});

test('bars start at the middle, scale to the largest written amount, and tiny causes get none', async () => {
  const withTiny: CauseRow[] = [...rows, { label: 'A tiny push', amount: 0.001, onOpen: null }];
  const screen = await render(<CauseBars rows={withTiny} unit="%" better="down" />);
  const bars = [...screen.container.querySelectorAll<HTMLElement>('[data-tone]')];
  expect(bars.map(({ style }) => [style.left, style.width])).toEqual([
    ['50%', '50%'],
    ['25%', '25%'],
    ['', '0px'],
  ]);
});

test('a list with nothing in it has no legend', async () => {
  const screen = await render(<CauseBars rows={[]} unit="%" better="down" />);
  await expect.element(screen.getByText('Nothing moved it.')).toBeVisible();
  expect(screen.container.querySelector('[data-legend]')).toBeNull();
});
