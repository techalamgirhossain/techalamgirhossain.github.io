import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

/**
 * Automated WCAG 2.2 A/AA checks with axe-core on every page, in both
 * languages and both colour themes. Automated checks find roughly a third of
 * accessibility issues; see docs/testing.md for the manual checks.
 */
const paths = [
  '/',
  '/about/',
  '/experience/',
  '/projects/',
  '/projects/shoplifting-detection/',
  '/projects/web-app-test-automation/',
  '/projects/manual-qa-luminous-labs/',
  '/research/',
  '/research/movement-stimulation-through-social-media/',
  '/creative/',
  '/creative/a-journey-by-rickshaw/',
  '/creative/the-lonely-guitar/',
  '/resume/',
  '/contact/',
  '/privacy/',
];

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

for (const theme of ['dark', 'light'] as const) {
  for (const locale of ['en', 'de'] as const) {
    test.describe(`axe ${locale} ${theme}`, () => {
      test.use({ colorScheme: theme, reducedMotion: 'reduce' });
      for (const path of paths) {
        const url = locale === 'en' ? path : `/de${path}`;
        test(url, async ({ page }) => {
          await page.goto(url);
          await page.waitForLoadState('networkidle');
          const results = await new AxeBuilder({ page }).withTags(tags).analyze();
          const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} × ${v.nodes[0]?.target.join(' ')}`);
          expect(summary, summary.join('\n')).toEqual([]);
        });
      }
    });
  }
}

test.describe('axe on open dialogs and mobile', () => {
  test.use({ reducedMotion: 'reduce' });

  test('quick navigation dialog', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    await expect(page.getByTestId('command-palette')).toBeVisible();
    const results = await new AxeBuilder({ page }).include('[data-testid="command-palette"]').withTags(tags).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });

  test('mobile menu dialog', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByTestId('mobile-menu-open').click();
    const results = await new AxeBuilder({ page }).include('[data-testid="mobile-menu"]').withTags(tags).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });

  test('404 page', async ({ page }) => {
    await page.goto('/missing-page/');
    const results = await new AxeBuilder({ page }).withTags(tags).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });

  test('home page at 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const results = await new AxeBuilder({ page }).withTags(tags).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});
