/** The player's hand: one card per policy, in the colour of its kind. */
import type { Dispatch, ReactElement } from 'react';
import { leverCost, taxRevenue } from '../../../sim/budget.ts';
import type { GameData, Policy, TurnRecord } from '../../../sim/model.ts';
import { planCost } from '../../../sim/plan.ts';
import { formatCapital, formatFigure, formatPlace, formatShareOf } from '../../format.ts';
import { findPolicyReach } from '../../session.ts';
import type { Game, SessionAction } from '../../session.ts';
import { BigFigure } from './BigFigure.tsx';
import { NotchTrack } from './NotchTrack.tsx';
import { OpenName } from './OpenName.tsx';
import { Pictogram, shapeOfPolicy } from './pictograms.tsx';
import styles from './PolicyCards.module.css';

/** The kinds in the order the hand is sorted in, each with the word on its cards. */
const KINDS: Record<Policy['kind'], string> = {
  tax: 'Taxes',
  spending: 'Spending',
  free: 'Rules',
};

/** Lays out every policy, sorted by kind and otherwise in the order of the data. */
export function PolicyCards(props: {
  game: Game;
  dispatch: Dispatch<SessionAction>;
}): ReactElement {
  const { game, dispatch } = props;
  const { policies } = game.data;
  const sorted = Object.keys(KINDS).flatMap((kind) =>
    policies.flatMap((policy, index) => (policy.kind === kind ? [index] : [])),
  );
  return (
    <section>
      <div className={styles.top}>
        <h2 className={styles.heading}>Your policies</h2>
        <p className={styles.hint}>
          The grey part of a slider is out of reach of your political capital this turn.
        </p>
      </div>
      <ul className={styles.hand}>
        {sorted.map((index) => (
          <PolicyCard
            key={policies[index]!.id}
            game={game}
            index={index}
            onPlan={(place) => dispatch({ type: 'planPolicy', policy: index, place })}
            onOpen={() => dispatch({ type: 'showDetail', detail: { kind: 'policy', index } })}
          />
        ))}
      </ul>
    </section>
  );
}

/** One policy: its setting, its track, and what it costs or brings in now. */
function PolicyCard(props: {
  game: Game;
  index: number;
  onPlan: (place: number) => void;
  onOpen: () => void;
}): ReactElement {
  const { game, index, onPlan, onOpen } = props;
  const { data, state, plannedPlaces } = game;
  const record = state.history.at(-1)!;
  const policy = data.policies[index]!;
  const current = record.places[index]!;
  const planned = plannedPlaces[index]!;
  const isPlanned = planned !== current;
  const price = planCost(data, record.places, record.places.with(index, planned));
  return (
    <li
      className={isPlanned ? styles.planned : styles.card}
      data-kind={policy.kind}
      data-opens="card"
    >
      <CardBand
        data={data}
        index={index}
        price={isPlanned ? price : null}
        onOpen={onOpen}
        onUndo={() => onPlan(current)}
      />
      <p className={styles.setting}>
        {isPlanned && (
          <>
            <span className={styles.before}>{dropUnit(formatPlace(policy, current))}</span>{' '}
            <span className={styles.arrow}>→</span>{' '}
          </>
        )}
        <BigFigure text={formatPlace(policy, planned)} />
      </p>
      <NotchTrack
        policy={policy}
        current={current}
        planned={planned}
        reach={findPolicyReach(game, index)}
        onPlan={onPlan}
      />
      <PolicyMoney data={data} policy={policy} record={record} place={current} />
    </li>
  );
}

/** The top of a card: the policy's shape, name and kind, or the price of its planned change. */
function CardBand(props: {
  data: GameData;
  index: number;
  /** The political capital the planned change costs, or null without one. */
  price: number | null;
  onOpen: () => void;
  onUndo: () => void;
}): ReactElement {
  const { data, index, price, onOpen, onUndo } = props;
  const { name, kind } = data.policies[index]!;
  return (
    <div className={styles.band}>
      <span className={styles.shape}>
        <Pictogram shape={shapeOfPolicy(data, index)} />
      </span>
      <div>
        <h3 className={styles.name}>
          <OpenName onClick={onOpen}>{name}</OpenName>
        </h3>
        {/* A planned change shows its price here, so that the card keeps its height. */}
        <span className={styles.note}>
          {price === null ? KINDS[kind] : `Costs ${formatCapital(price)} political capital`}
        </span>
      </div>
      {price !== null && (
        <button type="button" className={styles.undo} aria-label={`Undo ${name}`} onClick={onUndo}>
          Undo
        </button>
      )}
    </div>
  );
}

/** A setting without its unit, which the planned setting beside it repeats; a choice stays whole. */
function dropUnit(setting: string): string {
  return setting.replace(/^([\d,.]+%?) .*$/, '$1');
}

/** The yearly money of the place in force; nothing for a policy that moves no money. */
function PolicyMoney(props: {
  data: GameData;
  policy: Policy;
  record: TurnRecord;
  place: number;
}): ReactElement | null {
  const { data, policy, record, place } = props;
  if (policy.kind === 'free') return null;
  const isTax = policy.kind === 'tax';
  const amount = isTax
    ? taxRevenue(policy, place, record.values)
    : leverCost(data, policy, place, record.turn);
  const money = formatFigure(amount, data.variables[data.budget.revenue]!.unit);
  return (
    <p className={styles.money}>
      {isTax ? `Brings in ${money} a year` : `Costs ${money} a year now, with its yearly growth`}{' '}
      <span className={styles.share}>{formatShareOf(data, amount, record.values)}</span>
    </p>
  );
}
