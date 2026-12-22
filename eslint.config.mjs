import {defineConfig, globalIgnores} from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Static export: next/image has no optimizer there. SceneImage and <picture> serve sized files instead.
      '@next/next/no-img-element': 'off',
      // The App Router root layout owns <head>; the rule targets the Pages Router.
      '@next/next/no-head-element': 'off',
    },
  },
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', 'evidence/**', 'playwright-report/**', 'test-results/**']),
]);
