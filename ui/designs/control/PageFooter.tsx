/** The shared footer, set as notes at the foot of the board. */
import type { ReactElement } from 'react';
import type { GameData } from '../../../sim/model.ts';
import { PageFooter as SharedFooter } from '../../PageFooter.tsx';
import styles from './PageFooter.module.css';

/** The foot of every page. */
export function PageFooter({ data }: { data: GameData }): ReactElement {
  return (
    <div className={styles.foot}>
      <SharedFooter data={data} />
    </div>
  );
}
