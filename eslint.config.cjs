/* ESLint flat config (v9+) built from legacy .eslintrc.js.
   This file loads the necessary parsers/plugins and applies rules
   so tools (vite-plugin-eslint / eslint CLI) can use a flat config.
*/
// Build flat-config by including the equivalent shareable configs first,
// then apply local overrides (parsers/plugins/rules).
const vuePlugin = require('eslint-plugin-vue');
const vueConfig = (vuePlugin && vuePlugin.configs && (vuePlugin.configs['vue3-essential'] || vuePlugin.configs['recommended'])) || {};
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const tsConfig = (tsPlugin && tsPlugin.configs && tsPlugin.configs.recommended) || {};
const prettierPlugin = require('eslint-plugin-prettier');
const prettierConfig = (prettierPlugin && prettierPlugin.configs && prettierPlugin.configs.recommended) || {};

module.exports = [
  {
    // Ignore patterns migrated from .eslintignore
    ignores: [
      'node_modules',
      'dist',
      '*.min.js',
      'coverage',
      '*.log',
      '.DS_Store'
    ]
  },
  {
    files: ["**/*.{js,ts,vue}"],
    languageOptions: {
      parser: require('vue-eslint-parser'),
      parserOptions: {
        parser: require('@typescript-eslint/parser'),
        ecmaVersion: 'latest',
        sourceType: 'module'
      },
      globals: {
        defineProps: 'readonly',
        defineEmits: 'readonly',
        defineExpose: 'readonly',
        withDefaults: 'readonly'
      }
    },
    plugins: {
      vue: require('eslint-plugin-vue'),
      '@typescript-eslint': require('@typescript-eslint/eslint-plugin'),
      prettier: require('eslint-plugin-prettier')
    },
    rules: {
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'vue/multi-word-component-names': 'off',
      'vue/no-v-html': 'off',
      'vue/require-default-prop': 'off',
      'vue/require-explicit-emits': 'off',
      'vue/no-setup-props-destructure': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'no-undef': 'off',
      'no-unused-vars': 'off',
      'prettier/prettier': 'error'
    }
  }
];
