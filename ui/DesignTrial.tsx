/** Temporary: the line that switches between the trial designs, until one of them is kept. */
import type { ReactElement } from 'react';
import { DESIGNS, readDesignName } from './designs.ts';
import styles from './DesignTrial.module.css';

/** One link per design, each keeping the rest of the address, such as the country. */
export function DesignTrial(): ReactElement | null {
  const names = Object.keys(DESIGNS);
  if (names.length < 2) return null;
  const current = readDesignName(window.location.search);
  /** This address with another design. */
  const linkTo = (design: string): string => {
    const params = new URLSearchParams(window.location.search);
    params.set('design', design);
    return `?${params}`;
  };
  return (
    <nav aria-label="Design trial" className={styles.bar}>
      <span>Design trial:</span>
      {names.map((name) => (
        <a key={name} href={linkTo(name)} aria-current={name === current ? 'page' : undefined}>
          {name}
        </a>
      ))}
    </nav>
  );
}
