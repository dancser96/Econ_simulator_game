/**
 * What the player reads after clicking a figure, a policy or a situation: how it stands and why.
 *
 * Everything is worked out from the game while drawing. The `!` after a list lookup tells the type
 * checker that the entry exists: the indexes come from the loaded data, and turn 0 is always there.
 */
import type { ReactElement, ReactNode } from 'react';
import { leverCost, taxRevenue } from '../sim/budget.ts';
import type { DerivedVariable, GameData, Situation } from '../sim/model.ts';
import { BudgetFigure } from './BudgetFigure.tsx';
import { CauseLists } from './CauseLists.tsx';
import styles from './DetailPanel.module.css';
import { FigureLink, TextLink } from './FigureLink.tsx';
import type { FigureProps } from './FigureLink.tsx';
import { formatFigure, formatPeriod, formatPlace, formatShareOf } from './format.ts';
import { LineChart, readRange } from './LineChart.tsx';
import { PushList } from './PlanPreview.tsx';
import type { Detail, Game } from './session.ts';

/** The panel that is open; `onShow(null)` closes it, `onShow(other)` replaces it. */
export function DetailPanel(props: {
  game: Game;
  detail: Detail;
  onShow: (detail: Detail | null) => void;
}): ReactElement {
  const { game, detail, onShow } = props;
  return detail.kind === 'situation' ? (
    <SituationPanel game={game} index={detail.index} onShow={onShow} />
  ) : (
    <EntityPanel game={game} detail={detail} onShow={onShow} />
  );
}

/** A panel's frame: the name it is about and the button that closes it. */
function PanelFrame(props: {
  name: string;
  onClose: () => void;
  children: ReactNode;
}): ReactElement {
  const { name, onClose, children } = props;
  return (
    <aside className={styles.panel} aria-label={name}>
      <header className={styles.header}>
        <h2>{name}</h2>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </header>
      {children}
    </aside>
  );
}

/** Whether a situation is on, what it means, and what starts and ends it. */
function SituationPanel({ game, index, onShow }: FigureProps): ReactElement {
  const { data, state } = game;
  const situation = data.situations[index]!;
  const { reads, description } = situation;
  const watched = (
    <TextLink onClick={() => onShow({ kind: 'variable', index: reads })}>
      {data.variables[reads]!.name}
    </TextLink>
  );
  return (
    <PanelFrame name={situation.name} onClose={() => onShow(null)}>
      <p className={styles.current}>
        {state.history.at(-1)!.situationsOn[index] ? 'On now' : 'Off now'}
      </p>
      {description !== null && <p>{description}</p>}
      <SituationRule data={data} situation={situation} watched={watched} />
    </PanelFrame>
  );
}

/** The panel for one figure or policy. */
function EntityPanel(props: {
  game: Game;
  detail: Exclude<Detail, { kind: 'situation' }>;
  onShow: (detail: Detail | null) => void;
}): ReactElement {
  const { game, detail, onShow } = props;
  const { data, state } = game;
  const { kind, index } = detail;
  const { values, places } = state.history.at(-1)!;
  const shown = kind === 'policy' ? data.policies[index]! : data.variables[index]!;
  const current =
    kind === 'policy'
      ? formatPlace(data.policies[index]!, places[index]!)
      : formatFigure(values[index]!, shown.unit);
  return (
    <PanelFrame name={shown.name} onClose={() => onShow(null)}>
      <p className={styles.current}>{current}</p>
      {shown.description !== null && <p>{shown.description}</p>}
      {kind === 'policy' ? (
        <>
          <PolicyMoney game={game} index={index} onShow={onShow} />
          <PolicyPushes game={game} index={index} onShow={onShow} />
        </>
      ) : (
        <FigureDetails game={game} index={index} onShow={onShow} />
      )}
      {shown.source !== null && <p className={styles.small}>Source: {shown.source}</p>}
    </PanelFrame>
  );
}

/** What one step up from the policy's current place would push; one step down at the top. */
function PolicyPushes({ game, index, onShow }: FigureProps): ReactElement {
  const { data, state } = game;
  const from = state.history.at(-1)!.places[index]!;
  const atTop = from === data.policies[index]!.positions.length - 1;
  return (
    <>
      <h3>One step {atTop ? 'down' : 'up'} would push:</h3>
      <PushList
        data={data}
        policy={index}
        from={from}
        to={from + (atTop ? -1 : 1)}
        onShow={onShow}
      />
    </>
  );
}

/** A figure's chart, and below it what the figure's kind calls for. */
function FigureDetails({ game, index, onShow }: FigureProps): ReactElement {
  const variable = game.data.variables[index]!;
  const values = game.state.history.map((record) => record.values[index]!);
  return (
    <>
      <LineChart
        values={values}
        unit={variable.unit}
        title={variable.name}
        range={readRange(variable)}
        startLabel="Start"
        endLabel={formatPeriod(game.data, values.length - 1)}
      />
      <SituationLines data={game.data} index={index} />
      {variable.kind === 'ordinary' && (
        <CauseLists game={game} index={index} variable={variable} onShow={onShow} />
      )}
      {variable.kind === 'accounting' && <BudgetFigure game={game} index={index} onShow={onShow} />}
      {variable.kind === 'derived' && (
        <DerivedFrom game={game} variable={variable} onShow={onShow} />
      )}
      {variable.kind === 'external' && <p>Set from outside. No policy moves it.</p>}
    </>
  );
}

/** The rule of each situation that watches this figure. */
function SituationLines({ data, index }: { data: GameData; index: number }): ReactElement[] {
  return data.situations
    .filter(({ reads }) => reads === index)
    .map((situation) => (
      <SituationRule key={situation.id} data={data} situation={situation} watched="this" />
    ));
}

/** Where a situation starts and ends, as `switchSituations` has it; `watched` names its figure. */
function SituationRule(props: {
  data: GameData;
  situation: Situation;
  watched: ReactNode;
}): ReactElement {
  const { data, situation, watched } = props;
  const { name, reads, onWhen, on, off } = situation;
  const { unit } = data.variables[reads]!;
  return (
    <p>
      {name} starts when {watched} {onWhen === 'above' ? 'rises above' : 'falls below'}{' '}
      {formatFigure(on, unit)} and ends when it{' '}
      {onWhen === 'above' ? 'falls back below' : 'rises back above'} {formatFigure(off, unit)}.
    </p>
  );
}

/** One sentence on what a derived figure is worked out from, by its formula. */
function DerivedFrom(props: {
  game: Game;
  variable: DerivedVariable;
  onShow: FigureProps['onShow'];
}): ReactElement {
  const { game, variable, onShow } = props;
  const of = <FigureLink game={game} index={variable.of} onShow={onShow} />;
  switch (variable.formula) {
    case 'share':
      return (
        <p>
          Worked out from two figures: {of} as a percentage of{' '}
          <FigureLink game={game} index={variable.over!} onShow={onShow} />.
        </p>
      );
    case 'yearly_growth':
      return <p>Worked out from {of}: its change against the same quarter a year earlier.</p>;
  }
}

/** What a tax brings in or a spending lever costs now; a free policy has no money of its own. */
function PolicyMoney({ game, index, onShow }: FigureProps): ReactElement | null {
  const { data, state } = game;
  const policy = data.policies[index]!;
  const { turn, places, values } = state.history.at(-1)!;
  const place = places[index]!;
  /** An amount per year, with its share of GDP as a smaller second figure. */
  const showMoney = (amount: number): ReactElement => (
    <>
      <strong>{formatFigure(amount, data.variables[data.budget.balance]!.unit)}</strong> a year{' '}
      <small>({formatShareOf(data, amount, values)})</small>
    </>
  );
  switch (policy.kind) {
    case 'tax': {
      const collected = policy.collectedShare!;
      return (
        <>
          <p>Brings in now: {showMoney(taxRevenue(policy, place, values))}</p>
          <p>
            <FigureLink game={game} index={collected} onShow={onShow} />:{' '}
            <strong>{formatFigure(values[collected]!, data.variables[collected]!.unit)}</strong>
          </p>
        </>
      );
    }
    case 'spending':
      return (
        <>
          <p>Costs now: {showMoney(leverCost(data, policy, place, turn))}</p>
          <p className={styles.small}>
            The cost follows the yearly trend in spending, so it moves away from the level set even
            if you change nothing.
          </p>
        </>
      );
    case 'free':
      return null;
  }
}
