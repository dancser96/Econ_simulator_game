/**
 * The entry point for reading a scenario: the text of its six files in, checked raw objects out.
 *
 * Shape problems (a wrong type, a missing or unknown field) are collected over all files first; the
 * checks across files run only on data whose shape is right.
 */
import { checkData } from './checkData.ts';
import type { ScenarioFiles } from './model.ts';
import { parseEffectsCsv, parseYamlFile } from './parseFiles.ts';
import {
  policiesSchema,
  scenarioSchema,
  situationsSchema,
  variablesSchema,
  votersSchema,
} from './schema.ts';
import type { RawScenario } from './schema.ts';

/** Reads and checks a scenario; throws one error that lists every problem, one per line. */
export function readScenario(files: ScenarioFiles): { raw: RawScenario; warnings: string[] } {
  const shape: string[] = [];
  const scenario = parseYamlFile('scenario.yaml', files['scenario.yaml'], scenarioSchema, shape);
  const variables = parseYamlFile(
    'variables.yaml',
    files['variables.yaml'],
    variablesSchema,
    shape,
  );
  const policies = parseYamlFile('policies.yaml', files['policies.yaml'], policiesSchema, shape);
  const voters = parseYamlFile('voters.yaml', files['voters.yaml'], votersSchema, shape);
  const situations = parseYamlFile(
    'situations.yaml',
    files['situations.yaml'],
    situationsSchema,
    shape,
  );
  const effects = parseEffectsCsv('effects.csv', files['effects.csv'], shape);
  // A null always comes with a problem; naming them all tells the type checker the rest is there.
  if (shape.length > 0 || !scenario || !variables || !policies || !voters || !situations) {
    throw new Error(shape.join('\n'));
  }

  const raw: RawScenario = {
    scenario: scenario.value,
    variables: variables.value,
    policies: policies.value,
    voters: voters.value,
    situations: situations.value,
    effects,
  };
  const { problems, warnings } = checkData(raw, {
    'scenario.yaml': scenario.describePlace,
    'variables.yaml': variables.describePlace,
    'policies.yaml': policies.describePlace,
    'voters.yaml': voters.describePlace,
    'situations.yaml': situations.describePlace,
  });
  if (problems.length > 0) throw new Error(problems.join('\n'));
  return { raw, warnings };
}
