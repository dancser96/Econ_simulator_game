/** A name that opens a panel: the one clickable thing in this design besides plain buttons. */
import type { ReactElement } from 'react';
import styles from './OpenName.module.css';

/**
 * The name with a chevron. The click area stretches over the nearest element marked `data-opens`,
 * so that the whole card or row opens while a screen reader hears the name alone.
 */
export function OpenName(props: { onClick: () => void; children: string }): ReactElement {
  const { onClick, children: name } = props;
  const lastWord = name.lastIndexOf(' ') + 1;
  return (
    <button type="button" className={styles.open} onClick={onClick}>
      {name.slice(0, lastWord)}
      {/* Kept together, so that the chevron never stands on a line of its own. */}
      <span className={styles.end}>
        {name.slice(lastWord)}
        <svg viewBox="0 0 6 10" className={styles.chevron} aria-hidden="true">
          <path d="m1 1 4 4-4 4" />
        </svg>
      </span>
    </button>
  );
}
