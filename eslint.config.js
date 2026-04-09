const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const eslintConfigPrettier = require('eslint-config-prettier');
const jsonc = require('eslint-plugin-jsonc');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['.expo/**', 'coverage/**', 'dist/**', 'node_modules/**'],
  },
  ...jsonc.configs['flat/recommended-with-json'],
  eslintConfigPrettier,
  ...jsonc.configs['flat/prettier'],
]);
