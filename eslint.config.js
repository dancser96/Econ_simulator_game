/**
 * Lint rules. Besides the recommended sets, they enforce the code-style rules from CLAUDE.md
 * (typed, documented functions) and keep `sim/` pure and deterministic.
 */
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import jsdoc from 'eslint-plugin-jsdoc';
import tseslint from 'typescript-eslint';

const simMessage = 'sim/ must be pure and deterministic';

export default defineConfig(
  {
    ignores: ['dist', 'node_modules', 'Democracy_4', 'runs', '.claude', 'worknotes', 'docs'],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { jsdoc },
    rules: {
      '@typescript-eslint/explicit-function-return-type': ['error', { allowExpressions: true }],
      'jsdoc/require-jsdoc': [
        'error',
        {
          publicOnly: false,
          require: {
            FunctionDeclaration: true,
            MethodDefinition: true,
            ClassDeclaration: true,
            ArrowFunctionExpression: false,
            FunctionExpression: false,
          },
          contexts: [
            'VariableDeclarator > ArrowFunctionExpression',
            'VariableDeclarator > FunctionExpression',
          ],
        },
      ],
    },
  },
  {
    files: ['sim/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '(^|/)ui(/|$)',
              message: `${simMessage}: it must not import from ui/.`,
            },
            {
              regex: '^react(-dom)?(/|$)',
              message: `${simMessage}: no UI libraries.`,
            },
          ],
        },
      ],
      'no-restricted-properties': [
        'error',
        {
          object: 'Math',
          property: 'random',
          message: `${simMessage}: use the seeded random generator that is passed in.`,
        },
        {
          object: 'Date',
          property: 'now',
          message: `${simMessage}: the clock is not allowed; time comes from the turn counter.`,
        },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: "NewExpression[callee.name='Date'][arguments.length=0]",
          message: `${simMessage}: new Date() reads the clock.`,
        },
        {
          selector: "CallExpression[callee.name='Date']",
          message: `${simMessage}: Date() reads the clock.`,
        },
        {
          selector: 'ImportExpression',
          message: `${simMessage}: use static imports, so the import rule can check them.`,
        },
      ],
    },
  },
);
