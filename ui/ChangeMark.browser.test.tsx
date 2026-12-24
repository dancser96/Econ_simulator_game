/** A change shows its direction by arrow and its meaning by colour. */
import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { ChangeMark } from './ChangeMark.tsx';
import styles from './ChangeMark.module.css';

test('a rise on a figure that is better down is marked up and bad', async () => {
  const screen = await render(<ChangeMark change={0.3} unit="%" better="down" />);
  const mark = screen.container.querySelector('span');

  await expect.element(mark).toHaveTextContent('▲ +0.3 pts');
  await expect.element(mark).toHaveClass(styles.bad!);
});
