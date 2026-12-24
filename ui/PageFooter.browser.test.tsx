/** The foot of the page names the debt as an exception only where prices wear it away. */
import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { PageFooter } from './PageFooter.tsx';
import { openScenario } from './scenarios.ts';

test('the footer says that rising prices wear the debt away, where they do', async () => {
  const screen = await render(<PageFooter data={openScenario('hungary')} />);
  const exception = screen.getByText('its value. The debt is the one exception', { exact: false });
  await expect.element(exception).toBeVisible();

  await screen.rerender(<PageFooter data={openScenario('toyland')} />);
  await expect.element(exception).not.toBeInTheDocument();
});
