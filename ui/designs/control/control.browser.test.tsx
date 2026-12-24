/** The control board on Toyland, in a real browser: a whole term, the budget's bars and causes. */
import { beforeEach, expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { App } from '../../App.tsx';
import { CauseBars } from '../../CauseBars.tsx';
// The page's two stylesheets, in its order: the shared one, then the design's through its index.
import '../../theme.css';
import panelStyles from './GamePage.module.css';
import { DESIGN } from './index.ts';

const PIECE = /^Cheese tax: .+ a year, .+% of /;

beforeEach(() => localStorage.clear());

/** A finger's tap on a button, in the events and the order a browser sends. */
function tap(button: HTMLElement): void {
  button.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }));
  button.focus();
  button.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));
}

test('a term is played on the control board, from a plan to the election', async () => {
  const screen = await render(<App scenario="toyland" design={DESIGN} />);
  await screen.getByRole('button', { name: 'New game' }).click();
  await expect.element(screen.getByText('Turn 1 of 16')).toBeVisible();

  // A step up is planned and priced, and the plan's tile lists it.
  await screen.getByRole('button', { name: 'Raise Cheese tax' }).click();
  await expect.element(screen.getByText('20% → 21%', { exact: true })).toBeVisible();
  await expect.element(screen.getByText('Plan: −2')).toBeVisible();
  const plan = screen.getByRole('heading', { name: /^Cheese tax ?: 20% → 21%$/ });
  await expect.element(plan).toBeVisible();

  // The policy's name opens its panel, and "Close" shuts it.
  await screen.getByRole('button', { name: 'Cheese tax', exact: true }).first().click();
  const panel = screen.getByRole('complementary', { name: 'Cheese tax' });
  await expect.element(panel).toBeVisible();
  await screen.getByRole('button', { name: 'Close' }).click();
  await expect.element(panel).not.toBeInTheDocument();

  // A piece of the budget names itself when it has the focus, and opens its policy.
  const piece = screen.getByRole('button', { name: /^Cheese tax: .+ a year, .+% of / });
  const line = screen.getByRole('paragraph').filter({ hasText: /^Cheese tax: .+ a year, .+% of / });
  await expect.element(line).not.toBeInTheDocument();
  (piece.element() as HTMLElement).focus();
  await expect.element(line).toBeVisible();
  await piece.click();
  await expect.element(panel).toBeVisible();
  await screen.getByRole('button', { name: 'Close' }).click();

  const nextTurn = screen.getByRole('button', { name: 'Next turn' });
  await nextTurn.click();
  await expect.element(screen.getByRole('heading', { name: /^This quarter: / })).toBeVisible();
  while (nextTurn.query() !== null) await nextTurn.click();
  await screen.getByRole('button', { name: 'Hold the election' }).click();
  await expect.element(screen.getByText(/^You (won|lost) the election\.$/)).toBeVisible();
  await expect.element(screen.getByText(/^Your share of the vote: \d+\.\d%$/)).toBeVisible();
});

test('a first tap names a budget piece, a second opens it, and a lost touch blocks nothing', async () => {
  const screen = await render(<App scenario="toyland" design={DESIGN} />);
  await screen.getByRole('button', { name: 'New game' }).click();
  const piece = screen.getByRole('button', { name: PIECE });
  const panel = screen.getByRole('complementary', { name: 'Cheese tax' });
  const button = piece.element() as HTMLElement;

  tap(button);
  await expect.element(screen.getByRole('paragraph').filter({ hasText: PIECE })).toBeVisible();
  await expect.element(panel).not.toBeInTheDocument();
  tap(button);
  await expect.element(panel).toBeVisible();
  await screen.getByRole('button', { name: 'Close' }).click();

  // A touch that turns into a scroll, on a piece that is not named: then the keyboard.
  await screen.getByRole('button', { name: 'Next piece' }).click();
  button.blur();
  button.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }));
  button.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, pointerType: 'touch' }));
  button.focus();
  await userEvent.keyboard('{Enter}');
  await expect.element(panel).toBeVisible();
});

test('the line under the bars has two lines of room, and "Open" only on a phone', async () => {
  const { innerWidth, innerHeight } = window;
  await page.viewport(1280, 800);
  const screen = await render(<App scenario="toyland" design={DESIGN} />);
  await screen.getByRole('button', { name: 'New game' }).click();
  (screen.getByRole('button', { name: PIECE }).element() as HTMLElement).focus();
  const text = screen.getByRole('paragraph').filter({ hasText: PIECE });
  await expect.element(text).toBeVisible();
  const open = screen.getByRole('button', { name: 'Open', exact: true });
  await expect.element(open).not.toBeInTheDocument();
  const line = text.element().parentElement!;
  const twoLines = 2 * parseFloat(getComputedStyle(line).lineHeight);
  const { paddingTop, paddingBottom } = getComputedStyle(line);
  expect(line.getBoundingClientRect().height).toBeGreaterThanOrEqual(
    twoLines + parseFloat(paddingTop) + parseFloat(paddingBottom) - 0.1,
  );

  await page.viewport(390, 800);
  await expect.element(open).toBeVisible();
  await page.viewport(innerWidth, innerHeight);
});

test('a cause written "almost nothing" has no bar in the panel', async () => {
  const screen = await render(
    <div className={panelStyles.panel}>
      <aside>
        <CauseBars
          rows={[
            { label: 'A push up', amount: 2, onOpen: null },
            { label: 'A tiny push', amount: 0.001, onOpen: null },
          ]}
          unit="%"
          better="down"
        />
      </aside>
    </div>,
  );
  await expect.element(screen.getByText('almost nothing')).toBeVisible();
  const [push, tiny] = [...screen.container.querySelectorAll('[data-tone]')].map(
    (bar) => bar.getBoundingClientRect().width,
  );
  expect(push).toBeGreaterThan(0);
  expect(tiny).toBe(0);
});
