/**
 * Lint rules. Besides the recommended sets, they enforce the code-style rules from CLAUDE.md
 * (typed, documented functions) and keep `sim/` pure and deterministic. Its tests may use Node, to
 * read the data folder; the rest of `sim/` may not.
 */
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import jsdoc from 'eslint-plugin-jsdoc';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

const simMessage = 'sim/ must be pure and deterministic';

/** Imports that no file of `sim/` may make, tests included. */
const uiImports = [
  {
    regex: '(^|/)ui(/|$)',
    message: `${simMessage}: it must not import from ui/.`,
  },
  {
    regex: '^react(-dom)?(/|$)',
    message: `${simMessage}: no UI libraries.`,
  },
];

// The type check does not catch Node here: the CSV library's types pull Node's types in.
const nodeImports = {
  regex:
    '^(node:|(fs|path|os|child_process|util|url|crypto|module|process|buffer|events|stream|worker_threads)(/|$))',
  message: `${simMessage}: no Node APIs.`,
};

const outsideGlobals = [
  'process',
  'Buffer',
  'require',
  'console',
  'window',
  'document',
  'localStorage',
  'fetch',
  'setTimeout',
  'setInterval',
];

export default defineConfig(
  {
    ignores: [
      'dist',
      'node_modules',
      '.venv',
      'Democracy_4',
      'runs',
      '.claude',
      'worknotes',
      'docs',
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { jsdoc },
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'error',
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
            // Functions held in a name-to-function map, not in an options object passed to a call.
            'VariableDeclarator > ObjectExpression > Property > ArrowFunctionExpression',
            'VariableDeclarator > ObjectExpression > Property > FunctionExpression',
          ],
        },
      ],
    },
  },
  { files: ['ui/**/*.{ts,tsx}'], extends: [reactHooks.configs.flat.recommended] },
  {
    files: ['sim/**'],
    rules: {
      'no-restricted-imports': ['error', { patterns: uiImports }],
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
  {
    files: ['sim/**'],
    ignores: ['sim/**/*.test.ts'],
    rules: {
      // A later setting of a rule replaces the earlier one, so the UI patterns are listed again.
      'no-restricted-imports': ['error', { patterns: [...uiImports, nodeImports] }],
      'no-restricted-globals': [
        'error',
        ...outsideGlobals.map((name) => ({
          name,
          message: `${simMessage}: no Node or browser APIs.`,
        })),
      ],
    },
  },
);
