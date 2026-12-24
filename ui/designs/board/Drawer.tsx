/** The shared detail panel, drawn like a large card in the colour of what it is about. */
import type { ReactElement } from 'react';
import { DetailPanel } from '../../DetailPanel.tsx';
import type { Detail, Game } from '../../session.ts';
import styles from './Drawer.module.css';
import { Face, Pictogram, shapeOfPolicy, shapeOfVariable } from './pictograms.tsx';

/** The open panel, with its pictogram; `onShow(null)` closes it. */
export function Drawer(props: {
  game: Game;
  detail: Detail;
  onShow: (detail: Detail | null) => void;
}): ReactElement {
  const { game, detail, onShow } = props;
  const kind = detail.kind === 'policy' ? game.data.policies[detail.index]!.kind : 'none';
  return (
    // The key starts a newly opened panel at its top, wherever the last one was scrolled to.
    <div key={`${detail.kind}-${detail.index}`} className={styles.drawer} data-kind={kind}>
      <span className={styles.emblem}>
        <Emblem game={game} detail={detail} />
      </span>
      <DetailPanel game={game} detail={detail} onShow={onShow} />
    </div>
  );
}

/** The bell for a situation, a face for an approval, and the card's own shape for the rest. */
function Emblem({ game, detail }: { game: Game; detail: Detail }): ReactElement {
  const { data, state } = game;
  const { kind, index } = detail;
  if (kind === 'situation') return <Pictogram shape="bell" />;
  if (kind === 'policy') return <Pictogram shape={shapeOfPolicy(data, index)} />;
  if (data.voterGroups.some(({ approval }) => approval === index)) {
    return <Face approval={state.history.at(-1)!.values[index]!} />;
  }
  return <Pictogram shape={shapeOfVariable(data, index)} />;
}
