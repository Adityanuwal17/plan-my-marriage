import { defineConfig, globalIgnores } from 'eslint/config';
import vitals from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  globalIgnores(['coverage/**', 'test-results/**', 'playwright-report/**']),
  ...vitals,
  ...typescript,
  prettier,
]);
