/** A name that opens a panel, in this design's look. */
import type { ReactElement, ReactNode } from 'react';
import styles from './OpenButton.module.css';

/** A button that reads as a name; with `wholeTile` a click anywhere on the tile around it counts. */
export function OpenButton(props: {
  onClick: () => void;
  wholeTile?: boolean;
  children: ReactNode;
}): ReactElement {
  const { onClick, wholeTile = false, children } = props;
  return (
    <button
      type="button"
      className={wholeTile ? `${styles.name} ${styles.whole}` : styles.name}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
