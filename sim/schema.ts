/**
 * The shape of each data file, as zod schemas, and the raw types that follow from them.
 *
 * zod is the pydantic of TypeScript: one schema both checks a value and gives its type. Every
 * object is strict, so a misspelt field is an error. Field names are exactly those in the files.
 * Checks that need a second field or a second file are in `checkData.ts` and `checkEffects.ts`.
 */
import { z } from 'zod';

/** The columns of `effects.csv`, in order. */
export const EFFECT_COLUMNS = [
  'source',
  'target',
  'weight',
  'curve',
  'threshold',
  'lag',
  'phase_in',
  'instant_share',
  'notes',
];

const id = z
  .string()
  .regex(/^[a-z][a-z0-9_]*$/, 'expected an ID (a lowercase letter, then a-z, 0-9 or _)');
const text = z.string();
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'expected a month like "2026-01"');
const aboveZero = z.number().positive('expected a number above 0');
const zeroOrMore = z.number().min(0, 'expected a number that is not negative');
const wholeAboveZero = z.int().positive('expected a whole number above 0');

/** Texts for the author and the screen; the engine ignores them. */
const authorFields = {
  description: text.optional(),
  source: text.optional(),
  read: text.optional(),
};

const pathSchema = z.strictObject({
  id,
  chance: zeroOrMore,
  growth: z.record(z.string(), z.array(z.number())),
});

/** One line of the credit for the figures, shown under every page. */
const creditLine = z.strictObject({
  text: text.min(1, 'expected some text'),
  url: z.httpUrl('expected a web address like https://www.example.org').optional(),
});

/** `scenario.yaml`: the settings of a scenario. */
export const scenarioSchema = z.strictObject({
  name: text,
  start: month,
  share_of: id,
  turns_per_year: wholeAboveZero,
  term_years: wholeAboveZero,
  capital: z.strictObject({
    start: zeroOrMore,
    per_turn: zeroOrMore,
    cap: zeroOrMore,
    unit_share: aboveZero,
  }),
  vote_steepness: aboveZero,
  credit: z.array(creditLine).optional(),
  budget: z.strictObject({
    interest_rate: id,
    spending_trend: z.number(),
    other_revenue_follows: id,
    debt_eroded_by: id.optional(),
  }),
  paths: z.array(pathSchema),
});

/** How the screen shows a variable; the engine ignores these. */
const screenFields = {
  theme: text.optional(),
  key: z.boolean().default(false),
  better: z.enum(['up', 'down']).optional(),
};

const variableFields = { id, name: text, unit: text, ...authorFields, ...screenFields };
const optionalScale = { min: z.number().optional(), max: z.number().optional() };
const derivedFields = { ...variableFields, ...optionalScale, kind: z.literal('derived') };

const derivedSchema = z.discriminatedUnion(
  'formula',
  [
    z.strictObject({ ...derivedFields, formula: z.literal('share'), of: id, over: id }),
    z.strictObject({ ...derivedFields, formula: z.literal('yearly_growth'), of: id }),
  ],
  'expected one of share, yearly_growth',
);

const variableSchema = z.discriminatedUnion(
  'kind',
  [
    z.strictObject({
      ...variableFields,
      kind: z.literal('ordinary'),
      start: z.number(),
      min: z.number(),
      max: z.number(),
    }),
    z.strictObject({
      ...variableFields,
      kind: z.literal('external'),
      start: z.number(),
      min: z.number(),
      max: z.number(),
      growth_before_start: z.number(),
    }),
    z.strictObject({
      ...variableFields,
      ...optionalScale,
      kind: z.literal('accounting'),
      start: z.number(),
    }),
    derivedSchema,
  ],
  'expected one of ordinary, external, accounting, derived',
);

/** `variables.yaml`: a list of variables of four kinds. */
export const variablesSchema = z.array(variableSchema);

const policyFields = {
  id,
  name: text,
  unit: text,
  price_raise: zeroOrMore,
  price_lower: zeroOrMore,
  ...authorFields,
};

const numericPolicyFields = {
  ...policyFields,
  min: z.number(),
  max: z.number(),
  step: aboveZero,
  start: z.number(),
  neutral: z.number(),
  was: z.strictObject({ level: z.number(), until: month }).optional(),
};

const numericPolicySchema = z.discriminatedUnion(
  'kind',
  [
    z.strictObject({
      ...numericPolicyFields,
      kind: z.literal('tax'),
      base: id,
      collected_share: id,
    }),
    z.strictObject({ ...numericPolicyFields, kind: z.enum(['spending', 'free']) }),
  ],
  'expected one of tax, spending, free',
);

const choicePolicySchema = z.strictObject({
  ...policyFields,
  kind: z.literal('spending'),
  choices: z
    .array(z.strictObject({ id, name: text, cost: zeroOrMore }))
    .min(2, 'expected at least two choices'),
  start: id,
  neutral: id,
  was: z.strictObject({ level: id, until: month }).optional(),
});

/** `policies.yaml`: a list of policies, numeric or with named choices. */
export const policiesSchema = z.array(
  z.union(
    [numericPolicySchema, choicePolicySchema],
    'expected kind tax, spending or free, with min, max and step; or kind spending with choices',
  ),
);

/** `voters.yaml`: the layers of voter groups and the weight of each combination. */
export const votersSchema = z.strictObject({
  layers: z
    .array(
      z.strictObject({
        id,
        name: text,
        groups: z
          .array(z.strictObject({ id, name: text, approval: id }))
          .min(1, 'expected at least one group'),
      }),
    )
    .min(1, 'expected at least one layer'),
  combinations: z.array(z.strictObject({ groups: z.array(id), share: zeroOrMore })),
});

const situationFields = { id, name: text, description: text.optional(), reads: id };

/** `situations.yaml`: a list of conditions that switch on and off at two levels. */
export const situationsSchema = z.array(
  z.union(
    [
      z.strictObject({ ...situationFields, on_above: z.number(), off_below: z.number() }),
      z.strictObject({ ...situationFields, on_below: z.number(), off_above: z.number() }),
    ],
    'a situation has either on_above and off_below, or on_below and off_above',
  ),
);

const duration = z.number().min(0, 'expected a duration in months that is not negative');

/** One row of `effects.csv`, after empty cells became "not given" and number cells numbers. */
export const effectSchema = z.strictObject({
  row: z.int(),
  source: id,
  target: id,
  weight: z.number(),
  curve: z.enum(['linear', 'diminishing', 'accelerating', 'threshold']),
  threshold: z.number().optional(),
  lag: duration.optional(),
  phase_in: duration.optional(),
  instant_share: z
    .number()
    .min(0, 'expected a share from 0 to 1')
    .max(1, 'expected a share from 0 to 1')
    .optional(),
  notes: text.optional(),
});

/** The settings in `scenario.yaml`: calendar, political capital, budget wiring and paths. */
export type RawSettings = z.infer<typeof scenarioSchema>;

/** One entry of `variables.yaml`; `kind` says which other fields it has. */
export type RawVariable = z.infer<typeof variableSchema>;

/** A policy set to a number between `min` and `max`; a `tax` also names its base and share. */
export type RawNumericPolicy = z.infer<typeof numericPolicySchema>;

/** A spending policy set to one of its named choices; its levels are choice IDs. */
export type RawChoicePolicy = z.infer<typeof choicePolicySchema>;

/** One entry of `policies.yaml`; test `'choices' in policy` to tell the two shapes apart. */
export type RawPolicy = RawNumericPolicy | RawChoicePolicy;

/** The content of `voters.yaml`: layers of groups, and one share in percent per combination. */
export type RawVoters = z.infer<typeof votersSchema>;

/** One entry of `situations.yaml`; test `'on_above' in situation` to tell the two shapes apart. */
export type RawSituation = z.infer<typeof situationsSchema>[number];

/**
 * One row of `effects.csv`. Durations are in months, a field that is absent was an empty cell, and
 * `row` is the line in the file (the header is row 1).
 */
export type RawEffect = z.infer<typeof effectSchema>;

/** A whole scenario as written in its six files, in file order. */
export interface RawScenario {
  scenario: RawSettings;
  variables: RawVariable[];
  policies: RawPolicy[];
  voters: RawVoters;
  situations: RawSituation[];
  effects: RawEffect[];
}
