import { expect, test } from '@playwright/test';

const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const pages = ['/', '/about/', '/experience/', '/projects/', '/projects/shoplifting-detection/', '/research/movement-stimulation-through-social-media/', '/creative/a-journey-by-rickshaw/', '/de/resume/', '/de/contact/'];

test.describe('responsive layout', () => {
  for (const width of widths) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const path of pages) {
        await page.goto(path);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `${path} overflows by ${overflow}px at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }

  test('touch targets in the mobile header are at least 44px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    const sizes = await page.locator('header button, header a').evaluateAll((els) =>
      els
        .filter((el) => (el as HTMLElement).offsetParent !== null)
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { name: el.getAttribute('aria-label') ?? el.textContent?.trim(), w: r.width, h: r.height };
        }),
    );
    for (const size of sizes) {
      expect(size.h, `${size.name} height`).toBeGreaterThanOrEqual(44);
      expect(size.w, `${size.name} width`).toBeGreaterThanOrEqual(44);
    }
  });

  test('typography scales down without clipping the hero statement', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('/');
    const h1 = page.getByRole('heading', { level: 1 });
    const box = await h1.boundingBox();
    expect(box!.width).toBeLessThanOrEqual(320);
  });
});
