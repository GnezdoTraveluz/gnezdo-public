// Flat ESLint config — Next.js 16 + React 19 + TypeScript.
// Scopes linting to project source only (third-party skill/tooling dirs ignored).
import js from '@eslint/js';
import nextPlugin from '@next/eslint-plugin-next';
import prettierConfig from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';
import prettierPlugin from 'eslint-plugin-prettier';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default [
    // ----- Global ignores (replaces .eslintignore) -----
    {
        ignores: [
            // Build / cache / deps
            '**/node_modules/**',
            '**/.next/**',
            '**/out/**',
            '**/dist/**',
            '**/build/**',
            '**/coverage/**',
            '**/*.tsbuildinfo',
            '.eslintcache',
            'next-env.d.ts',

            // Tooling / vendored dirs (NOT project source)
            '**/.claude/**',
            '**/.github/**',
            '**/.husky/**',
            '**/.impeccable/**',
            '**/.vexp/**',

            // Project areas out of scope
            '**/_archive/**', // legacy pre-Next.js code, not built
            '**/public/**', // static assets
            '**/scripts/**', // one-off ops scripts
            '**/tasks/**', // markdown notes / plans

            // Tests are excluded so vitest owns them — Vitest config + tsconfig
            // include them for type-check only.
            '**/*.test.ts',
            '**/*.test.tsx',
            '**/*.spec.ts',
            '**/*.spec.tsx'
        ]
    },

    // ----- Base recommended -----
    js.configs.recommended,
    ...tseslint.configs.recommended,

    // ----- Next.js (core-web-vitals) -----
    {
        plugins: {
            '@next/next': nextPlugin
        },
        rules: {
            ...nextPlugin.configs.recommended.rules,
            ...nextPlugin.configs['core-web-vitals'].rules
        }
    },

    // ----- React hooks (project default) -----
    {
        plugins: {
            'react-hooks': reactHooksPlugin
        },
        rules: {
            ...reactHooksPlugin.configs.recommended.rules,
            // Match prior project policy: warn, do not error, on dependency arrays.
            'react-hooks/exhaustive-deps': 'warn',
            // Keep the prior "off" stance on the new effect-state rule.
            'react-hooks/set-state-in-effect': 'off'
        }
    },

    // ----- Prettier integration (must come AFTER other rule sets so it can disable conflicting rules) -----
    {
        plugins: {
            prettier: prettierPlugin
        },
        rules: {
            ...prettierConfig.rules,
            'prettier/prettier': 'error'
        }
    },

    // ----- Import order + alias resolution -----
    {
        plugins: {
            import: importPlugin
        },
        settings: {
            'import/resolver': {
                typescript: {
                    project: './tsconfig.json'
                },
                node: {
                    extensions: ['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs']
                }
            },
            // Treat @/... as the project's `internal` group.
            'import/internal-regex': '^@/'
        },
        rules: {
            'import/order': [
                'error',
                {
                    groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index', 'type'],
                    'newlines-between': 'always',
                    alphabetize: { order: 'asc', caseInsensitive: true }
                }
            ],
            'import/newline-after-import': ['error', { count: 1 }]
        }
    },

    // ----- TypeScript / TSX files — parser, globals, project overrides -----
    {
        files: ['**/*.ts', '**/*.tsx'],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                ecmaFeatures: { jsx: true },
                ecmaVersion: 2023,
                sourceType: 'module'
            },
            globals: {
                ...globals.browser,
                ...globals.node,
                ...globals.es2023
            }
        },
        rules: {
            '@typescript-eslint/no-unused-vars': [
                'error',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_'
                }
            ],
            '@typescript-eslint/no-explicit-any': 'warn',
            // Use the TS-aware variant — base no-unused-expressions misfires on optional chaining and type assertions.
            'no-unused-expressions': 'off',
            '@typescript-eslint/no-unused-expressions': ['error', { allowTernary: true }],
            // Prefer `import type` for type-only imports.
            '@typescript-eslint/consistent-type-imports': ['warn', { prefer: 'type-imports', fixStyle: 'inline-type-imports' }],

            // Project policy
            'react/jsx-no-target-blank': 'off',
            '@next/next/no-img-element': 'off',
            'no-console': ['error', { allow: ['warn', 'error', 'info'] }]
        }
    },

    // ----- JS / JSX (non-TS) — parser + globals only, no TS rules -----
    {
        files: ['**/*.js', '**/*.jsx', '**/*.mjs', '**/*.cjs'],
        languageOptions: {
            ecmaVersion: 2023,
            sourceType: 'module',
            parserOptions: {
                ecmaFeatures: { jsx: true }
            },
            globals: {
                ...globals.browser,
                ...globals.node,
                ...globals.es2023
            }
        }
    }
];