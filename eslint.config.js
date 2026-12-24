import js from '@eslint/js';
import pluginVue from 'eslint-plugin-vue';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import globals from 'globals';

export default defineConfigWithVueTs(
  { ignores: ['dist/**'] },
  js.configs.recommended,
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'vue/no-deprecated-slot-attribute': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
  {
    // Route views are named after their pages.
    files: ['src/views/*.vue'],
    rules: { 'vue/multi-word-component-names': 'off' },
  },
  {
    // prefer-const cannot see assignments made in the template, and its fix would break them.
    files: ['**/*.vue'],
    rules: { 'prefer-const': 'off' },
  },
  {
    files: ['tests/unit/**/*.spec.ts'],
    languageOptions: { globals: globals.vitest },
  },
  {
    files: ['tests/e2e/**/*.js'],
    languageOptions: { globals: { ...globals.mocha, cy: 'readonly', Cypress: 'readonly' } },
  },
);
