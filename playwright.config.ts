import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end and accessibility tests run against the production export in
 * out/, served the way GitHub Pages serves it (scripts/serve.mjs).
 * Run `npm run build` first.
 *
 * Locally you can use an installed Chrome instead of downloading Playwright's
 * browser: PW_CHANNEL=chrome npm run test:e2e
 */
const PORT = Number(process.env.PORT ?? 4173);
const channel = process.env.PW_CHANNEL;

export default defineConfig({
  testDir: 'tests',
  testMatch: ['e2e/**/*.spec.ts', 'accessibility/**/*.spec.ts'],
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }], ['json', { outputFile: 'reports/playwright-results.json' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    ...(channel ? { channel } : {}),
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, ...(channel ? { channel } : {}) } },
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'], ...(channel ? { channel } : {}) },
      testIgnore: ['accessibility/**'],
      grep: /@mobile/,
    },
  ],
  webServer: {
    command: `node scripts/serve.mjs out ${PORT}`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
