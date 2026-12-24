/**
 * The preview before next turn (D-136): what each planned change costs, what it does to the yearly
 * balance and what it pushes on, one line per variable, with timing and no sizes. It is not a forecast on purpose.
 */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord } from '../sim/model.ts';
import { directMoney, listPushes, planCost } from '../sim/plan.ts';
import type { Push } from '../sim/plan.ts';
import { TextLink } from './FigureLink.tsx';
import { formatCapital, formatChange, formatPlace } from './format.ts';
import styles from './PlanPreview.module.css';
import type { Detail, Game } from './session.ts';

/** When a push arrives, in words; turns are shown as months. */
function describeTiming(push: Push, turnsPerYear: number): string {
  const { lagTurns, phaseInTurns, instantShare } = push;
  const months = 12 / turnsPerYear;
  const delays: string[] = [];
  if (lagTurns > 0) delays.push(`after ${lagTurns * months} months`);
  // A phase-in of one turn is over in the turn it starts, so it builds up nothing.
  if (phaseInTurns > 1) delays.push(`builds up over ${phaseInTurns * months} months`);
  if (delays.length === 0 || instantShare >= 1) return 'at once';
  if (instantShare === 0) return delays.join(', ');
  return `partly at once, the rest ${delays.join(', ')}`;
}

/**
 * One line per variable pushed: the variable, and its parts in the order they start, such as
 * "up, at once; then back down, after 12 months".
 */
export function describePushes(
  turnsPerYear: number,
  pushes: Push[],
): { target: number; text: string }[] {
  const targets = [...new Set(pushes.map(({ target }) => target))];
  return targets.map((target) => {
    const onTarget = pushes.filter((push) => push.target === target);
    return { target, text: joinParts(onTarget, turnsPerYear) };
  });
}

/** The parts of one line; a later part says whether it turns back or goes further. */
function joinParts(pushes: Push[], turnsPerYear: number): string {
  // The file's row order says nothing about which push starts first.
  const ordered = pushes.toSorted((a, b) => a.lagTurns - b.lagTurns);
  // Keyed by wording: two effect rows with the same direction and timing are one part.
  const parts = new Map(
    ordered.map((push) => [
      `${push.direction}, ${describeTiming(push, turnsPerYear)}`,
      push.direction,
    ]),
  );
  const directions = [...parts.values()];
  return [...parts.keys()]
    .map((text, i) => {
      if (i === 0) return text;
      return `then ${directions[i] === directions[i - 1] ? 'further' : 'back'} ${text}`;
    })
    .join('; ');
}

/** What the planned changes cost and push on; shows nothing when no change is planned. */
export function PlanPreview(props: {
  game: Game;
  /** Opens a policy's or a figure's panel. */
  onShow: (detail: Detail) => void;
}): ReactElement | null {
  const { data, state, plannedPlaces } = props.game;
  const record = state.history.at(-1)!;
  const changed = data.policies.flatMap((_, policy) =>
    plannedPlaces[policy] === record.places[policy] ? [] : [policy],
  );
  if (changed.length === 0) return null;
  return (
    <section className={styles.preview}>
      <h2 className={styles.heading}>Your plan</h2>
      <ul className={styles.changes}>
        {changed.map((policy) => (
          <PlannedChange
            key={policy}
            data={data}
            record={record}
            policy={policy}
            to={plannedPlaces[policy]!}
            onShow={props.onShow}
          />
        ))}
      </ul>
      <p className={styles.note}>
        The real result will differ: people and firms react, spending grows by itself each year, and
        the interest bill follows the debt. Only direct effects are listed here; they spread on
        through the figures they move.
      </p>
      {changed.length > 1 && (
        <PriceLines data={data} record={record} places={plannedPlaces} title="All changes" />
      )}
    </section>
  );
}

/** One planned change: its name and settings, its price and money, and its pushes. */
function PlannedChange(props: {
  data: GameData;
  record: TurnRecord;
  policy: number;
  to: number;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { data, record, policy, to, onShow } = props;
  const spec = data.policies[policy]!;
  const from = record.places[policy]!;
  return (
    <li className={styles.change}>
      <h3 className={styles.name}>
        <TextLink onClick={() => onShow({ kind: 'policy', index: policy })}>{spec.name}</TextLink>:{' '}
        {formatPlace(spec, from)} → {formatPlace(spec, to)}
      </h3>
      <PriceLines data={data} record={record} places={record.places.with(policy, to)} />
      <PushList data={data} policy={policy} from={from} to={to} onShow={onShow} />
    </li>
  );
}

/** What moving a policy from one place to another pushes directly, one line per variable. */
export function PushList(props: {
  data: GameData;
  policy: number;
  from: number;
  to: number;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { data, policy, from, to, onShow } = props;
  const lines = describePushes(data.turnsPerYear, listPushes(data, policy, from, to));
  return (
    <ul className={styles.pushes}>
      {lines.map(({ target, text }) => (
        <li key={target}>
          <TextLink onClick={() => onShow({ kind: 'variable', index: target })}>
            {data.variables[target]!.name}
          </TextLink>
          : {text}
        </li>
      ))}
    </ul>
  );
}

/** The political capital some planned places cost, and what they do to the yearly balance. */
function PriceLines(props: {
  data: GameData;
  record: TurnRecord;
  places: number[];
  title?: string;
}): ReactElement {
  const { data, record, places, title } = props;
  const { unit } = data.variables[data.budget.balance]!;
  return (
    <div>
      {title !== undefined && <h3 className={styles.name}>{title}</h3>}
      <p className={styles.line}>
        Political capital: {formatCapital(planCost(data, record.places, places))}
      </p>
      <p className={styles.line}>
        Yearly balance, at today's figures: {formatChange(directMoney(data, record, places), unit)}
      </p>
    </div>
  );
}
