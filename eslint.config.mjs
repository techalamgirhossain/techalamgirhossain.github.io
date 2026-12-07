import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const config = [
  ...nextVitals,
  ...nextTypescript,
  {
    ignores: ['.next/**', 'out/**', 'node_modules/**', 'coverage/**', 'playwright-report/**', 'test-results/**', 'next-env.d.ts'],
  },
  {
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      // Static export: next/image cannot optimise at runtime, so images are
      // pre-built in AVIF/WebP/JPEG (scripts/optimize-images.mjs) and served
      // with explicit width/height via <picture>/<img>.
      '@next/next/no-img-element': 'off',
      // App Router root layouts render <head> directly; this rule targets the Pages Router.
      '@next/next/no-head-element': 'off',
    },
  },
  {
    files: ['scripts/**/*.mjs', 'tests/**/*.ts'],
    rules: { 'no-console': 'off' },
  },
];

export default config;
