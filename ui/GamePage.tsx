/**
 * The page of a running game: the strip, the "This quarter" box and the three columns, with the
 * detail panel lying over them when one is open.
 */
import type { Dispatch, ReactElement } from 'react';
import { DetailPanel } from './DetailPanel.tsx';
import styles from './GamePage.module.css';
import { KeyFigures } from './KeyFigures.tsx';
import { PlanPreview } from './PlanPreview.tsx';
import { PolicyList } from './PolicyList.tsx';
import { QuarterBox } from './QuarterBox.tsx';
import type { Detail, Game, SessionAction } from './session.ts';
import { TopStrip } from './TopStrip.tsx';
import { VoterGroups } from './VoterGroups.tsx';

/** Lays out one quarter's decisions beside where the country stands. */
export function GamePage(props: {
  game: Game;
  /** What has its panel open. */
  detail: Detail | null;
  dispatch: Dispatch<SessionAction>;
}): ReactElement {
  const { game, detail, dispatch } = props;
  const { data, state } = game;
  /** Opens a panel, or closes the open one with null. */
  const onShow = (next: Detail | null): void => dispatch({ type: 'showDetail', detail: next });
  return (
    <>
      {/* The panel hangs from the strip's wrapper, so it starts below a strip of any height. */}
      <div className={styles.top}>
        <TopStrip game={game} onNextTurn={() => dispatch({ type: 'nextTurn' })} onShow={onShow} />
        {detail !== null && (
          <div className={styles.panel}>
            <DetailPanel game={game} detail={detail} onShow={onShow} />
          </div>
        )}
      </div>
      <QuarterBox data={data} history={state.history} onShow={onShow} />
      <main className={styles.columns}>
        <section>
          <h2>Policies</h2>
          <PolicyList game={game} dispatch={dispatch} />
        </section>
        <section className={styles.middle}>
          <PlanPreview game={game} onShow={onShow} />
          <h2>Key figures</h2>
          <KeyFigures data={data} history={state.history} onShow={onShow} />
        </section>
        <section>
          <h2>Voters</h2>
          <VoterGroups data={data} history={state.history} onShow={onShow} />
        </section>
      </main>
    </>
  );
}
