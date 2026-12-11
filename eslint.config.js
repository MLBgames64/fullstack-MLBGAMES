import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'html-original', 'coverage']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
  {
    // Archivos de pruebas: conocen describe, it, expect, jest, etc. (globales de Jest)
    files: ['**/*.spec.{js,jsx}', 'src/test/**/*.{js,jsx}', 'jest.setup.js'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.jest },
    },
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    // Archivos de configuración que corren en Node (no en el navegador)
    files: ['babel.config.cjs'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: globals.node,
    },
  },
])