import eslint from '@eslint/js'
import tseslint from 'typescript-eslint'
import functional from 'eslint-plugin-functional'
import importPlugin from 'eslint-plugin-import'
import preferArrow from 'eslint-plugin-prefer-arrow'

export default tseslint.config(
  // Base config for all files
  eslint.configs.recommended,

  // TypeScript files only
  {
    files: ['**/*.ts', '**/*.tsx'],
    extends: [
      ...tseslint.configs.strictTypeChecked,
      ...tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      functional,
      import: importPlugin,
      'prefer-arrow': preferArrow,
    },
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: ['./tsconfig.json', './cli/tsconfig.json'],
        },
      },
    },
    rules: {
      // Functional Programming - Immutability
      'functional/immutable-data': 'error',
      'functional/no-let': 'error',
      'functional/prefer-tacit': 'warn',
      'functional/no-throw-statements': 'warn',

      // Functional Programming - No Statements
      'functional/no-loop-statements': 'error',

      // Functional Programming - No Mutations
      'functional/functional-parameters': [
        'error',
        {
          allowRestParameter: true,
          allowArgumentsKeyword: false,
          enforceParameterCount: false,
        },
      ],

      // Functional Programming - Other
      'functional/no-classes': 'warn',
      'functional/no-this-expressions': 'warn',

      // TypeScript Strict Rules
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unsafe-assignment': 'error',
      '@typescript-eslint/no-unsafe-member-access': 'error',
      '@typescript-eslint/no-unsafe-call': 'error',
      '@typescript-eslint/no-unsafe-return': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/prefer-nullish-coalescing': 'error',
      '@typescript-eslint/prefer-optional-chain': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-unnecessary-condition': 'error',
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/array-type': ['error', { default: 'generic' }],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],

      // Prefer Arrow Functions
      'prefer-arrow/prefer-arrow-functions': [
        'error',
        {
          disallowPrototype: true,
          singleReturnOnly: false,
          classPropertiesAllowed: false,
        },
      ],
      'prefer-arrow-callback': 'error',
      'func-style': ['error', 'expression'],

      // Import Rules
      'import/no-default-export': 'warn',
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
          ],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],

      // General Best Practices
      'no-console': 'warn',
      'no-var': 'error',
      'no-param-reassign': 'error',
      eqeqeq: ['error', 'always'],
      curly: ['error', 'all'],
    },
  },

  // Ignores
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      '**/node_modules/**',
      '**/dist/**',
      '**/*.mjs',
    ],
  }
)
