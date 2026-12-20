import js from '@eslint/js'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import prettier from 'eslint-config-prettier'
import svelte from 'eslint-plugin-svelte'
import globals from 'globals'
import ts from 'typescript-eslint'

export default ts.config(
  {
    ignores: [
      '**/.DS_Store',
      'node_modules/**',
      'build/**',
      'worker/.cloudflare/**',
      '**/.wrangler/**',
      '.svelte-kit/**',
      'package/**',
      '.env',
      '.env.*',
      '**/*.cjs',
      'test-results/**',
      'playwright-report/**',
    ],
  },
  js.configs.recommended,
  ...ts.configs.recommended,
  ...svelte.configs.recommended,
  prettier,
  ...svelte.configs.prettier,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
  },
  {
    files: ['**/*.svelte'],
    languageOptions: {
      parserOptions: {
        parser: ts.parser,
        svelteConfig: { preprocess: vitePreprocess({ script: true }) },
      },
    },
    rules: {
      '@typescript-eslint/no-inferrable-types': 'off',
    },
  }
)
