/** Where a click, a tap or the focus lands in the board design. */
import { beforeEach, expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import type { RenderResult } from 'vitest-browser-react';
import { App } from '../../App.tsx';
// The page loads it in main.tsx; without it the spacing variables are undefined.
import '../../theme.css';
import { Crowd } from './Crowd.tsx';
import styles from './Crowd.module.css';
import { DESIGN } from './index.ts';

// A turn played by an earlier test must not change the start page.
beforeEach(() => localStorage.clear());

/** Opens a new game of Toyland. */
async function startGame(): Promise<RenderResult> {
  const screen = await render(<App scenario="toyland" design={DESIGN} />);
  await screen.getByRole('button', { name: 'New game' }).click();
  return screen;
}

/** What a click on the point would hit; the element's row is scrolled into view first. */
function findHit(element: Element, x: (box: DOMRect) => number): Element | null {
  element.scrollIntoView({ block: 'center' });
  const box = element.getBoundingClientRect();
  return document.elementFromPoint(x(box), box.top + box.height / 2);
}

/** The events of a finger going down on an element. */
function touch(element: Element, type: 'pointerdown' | 'pointercancel'): void {
  element.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: 'touch' }));
}

test('a name scrolled or focused to the top stays clear of the turn strip', async () => {
  const screen = await startGame();
  const name = screen.getByRole('button', { name: 'Cheese tax', exact: true }).first();
  const element = name.element() as HTMLElement;
  const strip = document.querySelector('header')!;
  /** How far below the strip the name starts. */
  const gap = (): number =>
    element.getBoundingClientRect().top - strip.getBoundingClientRect().bottom;

  for (const width of [1280, 380]) {
    await page.viewport(width, 800);
    element.scrollIntoView({ block: 'start' });
    expect(gap()).toBeGreaterThanOrEqual(0);
    // Under the strip, then focused as the keyboard would.
    element.blur();
    window.scrollBy(0, element.getBoundingClientRect().top - 10);
    element.focus();
    expect(gap()).toBeGreaterThanOrEqual(0);
  }
  await page.viewport(414, 896);
});

test('focusing something in the strip or its panel leaves the page where it is', async () => {
  const screen = await startGame();
  await screen.getByRole('button', { name: /^Cheese tax: .+ a year, .+% of / }).click();
  window.scrollTo(0, 800);
  for (const name of ['Next turn', 'Close']) {
    (screen.getByRole('button', { name }).element() as HTMLElement).focus();
    expect(window.scrollY).toBe(800);
  }
});

test('a click on a row’s chevron or a card’s approval bar opens it', async () => {
  const screen = await startGame();
  await screen.getByRole('button', { name: 'Raise Cheese tax' }).click();
  const link = document.querySelector('li > a[href]')!;
  expect(findHit(link.parentElement!, (box) => box.right - 14)).toBe(link);

  const bar = document.querySelector('li[data-opens="card"] > [aria-hidden="true"]')!;
  const open = bar.parentElement!.querySelector('button');
  expect(findHit(bar, (box) => box.left + box.width / 4)).toBe(open);
});

test('the crowd passes the line only when the vote does', async () => {
  for (const [voteShare, filled] of [
    [0.502, 51],
    [0.5, 50],
    [0.62, 62],
  ] as const) {
    const screen = await render(<Crowd voteShare={voteShare} />);
    expect(screen.container.querySelectorAll(`svg.${styles.with}`)).toHaveLength(filled);
    await screen.unmount();
  }
});

test('a finger’s first tap on a budget piece names it, and the second opens it', async () => {
  const screen = await startGame();
  const piece = screen.getByRole('button', { name: /^Cheese tax: .+ a year, .+% of / });
  const element = piece.element() as HTMLElement;
  const panel = screen.getByRole('complementary', { name: 'Cheese tax' });
  /** What a browser sends for one tap. */
  const tap = (): void => {
    touch(element, 'pointerdown');
    element.focus();
    element.click();
  };

  tap();
  const words = element.getAttribute('aria-label')!;
  await expect.element(screen.getByText(words, { exact: true })).toBeVisible();
  expect(panel.query()).toBeNull();
  tap();
  await expect.element(panel).toBeVisible();
  await panel.getByRole('button', { name: 'Close' }).click();

  // A touch that scrolls the page sends no click; the Enter key still opens the piece.
  const other = screen.getByRole('button', { name: /^Bridge repairs: .+ a year/ });
  touch(other.element(), 'pointerdown');
  touch(other.element(), 'pointercancel');
  (other.element() as HTMLElement).focus();
  await userEvent.keyboard('{Enter}');
  await expect.element(screen.getByRole('complementary')).toBeVisible();
});
