/**
 * The small set of plain shapes on cards and tiles, and the rules that pick one from the data: by
 * the kind of a policy or the theme of a figure, with a neutral shape for a theme not known here.
 */
import type { ReactElement } from 'react';
import type { GameData } from '../../../sim/model.ts';

/** Each shape in a 24 by 24 box: `currentColor` for the body, the card's colour for the cut-outs. */
const SHAPES = {
  coin: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 16.2 16 7.8" stroke="var(--cut)" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="8.7" cy="8.9" r="1.9" fill="var(--cut)" />
      <circle cx="15.3" cy="15.1" r="1.9" fill="var(--cut)" />
    </>
  ),
  cross: <path d="M8.5 2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7h6.5z" />,
  book: (
    <>
      <path d="M11 5.5C8.5 3.7 5.2 3.4 2 4v15c3.2-.6 6.5-.3 9 1.5zM13 5.5c2.5-1.8 5.8-2.1 9-1.5v15c-3.2-.6-6.5-.3-9 1.5z" />
      <path
        d="M4.5 9c1.4-.1 2.8.1 4 .6M4.5 13c1.4-.1 2.8.1 4 .6M19.5 9c-1.4-.1-2.8.1-4 .6M19.5 13c-1.4-.1-2.8.1-4 .6"
        fill="none"
        stroke="var(--cut)"
        strokeWidth="1.5"
      />
    </>
  ),
  shield: (
    <>
      <path d="M12 1.5 21 5v6.5c0 5.2-3.6 9-9 11-5.4-2-9-5.8-9-11V5z" />
      <path d="m7.8 12 3 3 5.4-6" fill="none" stroke="var(--cut)" strokeWidth="2.2" />
    </>
  ),
  house: (
    <>
      <path d="M12 2 1.5 11.5H4.5V21.5H19.5V11.5H22.5z" />
      <path d="M10 21.5V15h4v6.5z" fill="var(--cut)" />
    </>
  ),
  tools: (
    <>
      <path d="M8 6.5V4.5A2 2 0 0 1 10 2.5h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2zM10 6.5h4v-2h-4z" />
      <path d="M2 12.5h8M14 12.5h8" stroke="var(--cut)" strokeWidth="1.6" />
      <rect x="10" y="10.8" width="4" height="3.6" rx="1" fill="var(--cut)" />
    </>
  ),
  factory: (
    <>
      <path d="M2 21.5V10.5l6 3.5v-3.5l6 3.5V2.5h5l1.5 11.5 1.5.5v7z" />
      <path d="M6 18h2.5M11 18h2.5M16 18h2.5" stroke="var(--cut)" strokeWidth="2.2" />
    </>
  ),
  stack: (
    <>
      <rect x="2" y="16.5" width="13" height="5" rx="2" />
      <rect x="4" y="10.5" width="13" height="5" rx="2" />
      <rect x="2.5" y="4.5" width="13" height="5" rx="2" />
      <rect x="18" y="16.5" width="4.5" height="5" rx="2" />
    </>
  ),
  bell: (
    <>
      <path d="M12 1.5a2 2 0 0 1 2 2c3 .9 5 3.5 5 7V15l2.5 3.5h-19L5 15v-4.5c0-3.5 2-6.1 5-7a2 2 0 0 1 2-2z" />
      <path d="M9 20h6a3 3 0 0 1-6 0z" />
    </>
  ),
  blocks: (
    <>
      <rect x="7" y="2.5" width="10" height="9" rx="2" />
      <rect x="1.5" y="12.5" width="10" height="9" rx="2" />
      <rect x="12.5" y="12.5" width="10" height="9" rx="2" />
    </>
  ),
} satisfies Record<string, ReactElement>;

/** The name of one shape in the set. */
export type Shape = keyof typeof SHAPES;

/** The themes with a shape of their own; the others get the blocks. */
const THEME_SHAPES: Record<string, Shape> = {
  Economy: 'factory',
  'Work and pay': 'tools',
  'Living standards': 'house',
  Health: 'cross',
  Education: 'book',
  'Public order': 'shield',
  'Public finances': 'stack',
};

/** One shape, as large as the text around it asks for. It only decorates, so it is not read out. */
export function Pictogram({ shape }: { shape: Shape }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
      {SHAPES[shape]}
    </svg>
  );
}

/** The shape of a figure: its theme's, or a stack of coins for the budget's own figures. */
export function shapeOfVariable(data: GameData, index: number): Shape {
  const { kind, theme } = data.variables[index]!;
  return THEME_SHAPES[theme ?? ''] ?? (kind === 'accounting' ? 'stack' : 'blocks');
}

/** The shape of a policy: a coin for a tax, otherwise that of the figure it pushes hardest. */
export function shapeOfPolicy(data: GameData, index: number): Shape {
  if (data.policies[index]!.kind === 'tax') return 'coin';
  let shape: Shape = 'blocks';
  let hardest = 0;
  for (const { source, target, weight } of data.effects) {
    if (source.kind !== 'policy' || source.index !== index) continue;
    const variable = data.variables[target]!;
    if (variable.kind !== 'ordinary' || variable.theme === null) continue;
    const push = Math.abs(weight) / (variable.max - variable.min);
    if (push <= hardest) continue;
    hardest = push;
    shape = shapeOfVariable(data, target);
  }
  return shape;
}

/** A voter group's face: the mouth bends up or down with approval, and is straight at 50. */
export function Face({ approval }: { approval: number }): ReactElement {
  // Full bend 25 points from the middle, because approvals rarely leave that band.
  const bend = Math.max(-1, Math.min(1, (approval - 50) / 25)) * 5;
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="12" r="11" />
      <circle cx="8.3" cy="9.3" r="1.6" fill="var(--cut)" />
      <circle cx="15.7" cy="9.3" r="1.6" fill="var(--cut)" />
      <path
        d={`M7 ${15.5 - bend / 4}Q12 ${15.5 + bend} 17 ${15.5 - bend / 4}`}
        fill="none"
        stroke="var(--cut)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
