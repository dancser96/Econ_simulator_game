/** The foot of the page: the shared explanations and credit, set on the edge of the table. */
import type { ReactElement } from 'react';
import type { GameData } from '../../../sim/model.ts';
import { PageFooter as SharedFooter } from '../../PageFooter.tsx';
import styles from './PageFooter.module.css';

/** The shared footer in this design's frame. */
export function PageFooter(props: { data: GameData }): ReactElement {
  return (
    <div className={styles.edge}>
      <SharedFooter data={props.data} />
    </div>
  );
}
