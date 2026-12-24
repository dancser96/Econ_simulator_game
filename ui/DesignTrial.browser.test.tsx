/** The temporary design switch in a real browser. */
import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { DESIGNS } from './designs.ts';
import { DesignTrial } from './DesignTrial.tsx';

test('the trial bar links every design and marks the current one', async () => {
  const screen = await render(<DesignTrial />);
  for (const name of Object.keys(DESIGNS)) {
    const link = screen.getByRole('link', { name }).element() as HTMLAnchorElement;
    expect(new URL(link.href).searchParams.get('design')).toBe(name);
    // The test page's address names no design, so the current one is classic.
    expect(link.getAttribute('aria-current')).toBe(name === 'classic' ? 'page' : null);
  }
});
