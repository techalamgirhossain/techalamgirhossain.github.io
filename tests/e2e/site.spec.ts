import { expect, test } from '@playwright/test';

test.describe('home page', () => {
  test('states who this is within the first screen @mobile', async ({ page }) => {
    await page.goto('/');
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toContainText('Md Alamgir Hossain');
    await expect(h1).toContainText('Engineering Reliability.');
    await expect(h1).toContainText('Exploring Intelligence.');
    await expect(page.getByText('Software QA & Test Automation Engineer', { exact: true })).toBeInViewport();
    await expect(page.getByTestId('hero-explore')).toBeInViewport();
    await expect(page.getByTestId('hero-cv')).toBeInViewport();
    await expect(page).toHaveTitle('Md Alamgir Hossain | Software QA Engineer & Applied AI Researcher');
  });

  test('shows the verified credentials and the four pillars', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('credibility').getByRole('listitem')).toHaveCount(5);
    await expect(page.getByTestId('credibility')).toContainText('ISTQB Certified Tester');
    await expect(page.getByTestId('pillars').getByRole('article')).toHaveCount(4);
    await expect(page.getByTestId('hero-availability')).toHaveText('Available full-time from February 2027');
  });

  test('links each pillar to its page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Scientific research' }).click();
    await expect(page).toHaveURL(/\/research\/$/);
  });

  test('has structured data for the person and website', async ({ page }) => {
    await page.goto('/');
    const json = await page.locator('script[type="application/ld+json"]').first().textContent();
    const graph = JSON.parse(json ?? '{}')['@graph'] as { '@type': string }[];
    expect(graph.map((node) => node['@type'])).toEqual(expect.arrayContaining(['Person', 'WebSite', 'ProfilePage']));
  });
});

test.describe('navigation', () => {
  test('moves between primary pages and marks the current one', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    for (const [label, path] of [
      ['About', '/about/'],
      ['Experience', '/experience/'],
      ['Projects', '/projects/'],
      ['Research', '/research/'],
      ['Contact', '/contact/'],
    ] as const) {
      await nav.getByRole('link', { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(nav.getByRole('link', { name: label, exact: true })).toHaveAttribute('aria-current', 'page');
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }
  });

  test('opens the secondary pages from the More menu and closes it with Escape', async ({ page }) => {
    await page.goto('/');
    const more = page.getByRole('button', { name: 'More' });
    await more.click();
    await expect(more).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(more).toHaveAttribute('aria-expanded', 'false');
    await expect(more).toBeFocused();
    await more.click();
    await page.getByRole('link', { name: 'Creative Studio' }).first().click();
    await expect(page).toHaveURL(/\/creative\/$/);
  });

  test('mobile menu opens, traps focus in a dialog and closes @mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByTestId('mobile-menu-open').click();
    const menu = page.getByTestId('mobile-menu');
    await expect(menu).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(page.getByTestId('mobile-menu-open')).toBeFocused();
    await page.getByTestId('mobile-menu-open').click();
    await menu.getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL(/\/projects\/$/);
    await expect(menu).toBeHidden();
  });

  test('breadcrumbs lead back up the hierarchy', async ({ page }) => {
    await page.goto('/projects/web-app-test-automation/');
    await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL(/\/projects\/$/);
  });
});

test.describe('language', () => {
  test('switches to German on the same page and back @mobile', async ({ page }) => {
    await page.goto('/projects/web-app-test-automation/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.getByTestId('language-switch').first().click();
    await expect(page).toHaveURL(/\/de\/projects\/web-app-test-automation\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Testautomatisierung für Webanwendungen');
    await page.getByTestId('language-switch').first().click();
    await expect(page).toHaveURL(/\/projects\/web-app-test-automation\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('declares hreflang alternates and a canonical URL', async ({ page }) => {
    await page.goto('/de/research/');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://techalamgirhossain.github.io/de/research/');
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'https://techalamgirhossain.github.io/research/');
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
  });
});

test.describe('theme', () => {
  test('cycles system, light and dark and remembers the choice', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'dark');
    const toggle = page.getByTestId('theme-toggle');
    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(html).toHaveAttribute('data-theme-preference', 'light');
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await page.getByTestId('theme-toggle').click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await page.locator('footer label', { hasText: 'System' }).click();
    await expect(html).toHaveAttribute('data-theme-preference', 'system');
  });

  test('follows the system setting without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'dark' });
    const page = await context.newPage();
    await page.goto('/');
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe('rgb(8, 13, 22)');
    await context.close();
  });
});

test.describe('projects', () => {
  test('filters by category, updates the count and the URL', async ({ page }) => {
    await page.goto('/projects/');
    const cards = page.getByTestId('project-card');
    await expect(cards).toHaveCount(4);
    const research = page.getByTestId('project-filters').locator('[data-filter="research"]');
    await research.click();
    await expect(research).toHaveAttribute('aria-pressed', 'true');
    await expect(page).toHaveURL(/category=research/);
    await expect(cards).toHaveCount(2);
    await expect(page.getByTestId('project-count')).toHaveText('Showing 2 of 4 projects');
    await page.getByTestId('project-filters').locator('[data-filter="all"]').click();
    await expect(cards).toHaveCount(4);
    await expect(page).toHaveURL(/\/projects\/$/);
  });

  test('applies a filter from the address', async ({ page }) => {
    await page.goto('/projects/?category=test-automation');
    await expect(page.getByTestId('project-card')).toHaveCount(1);
    await expect(page.getByTestId('project-filters').locator('[data-filter="test-automation"]')).toHaveAttribute('aria-pressed', 'true');
  });

  test('ignores an unknown filter', async ({ page }) => {
    await page.goto('/projects/?category=nonsense');
    await expect(page.getByTestId('project-card')).toHaveCount(4);
  });

  test('every project card opens a page with content', async ({ page }) => {
    await page.goto('/projects/');
    const hrefs = await page.getByTestId('project-card').locator('h2 a').evaluateAll((links) => links.map((a) => a.getAttribute('href')));
    for (const href of hrefs) {
      const response = await page.goto(href!);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }
  });

  test('case studies have a table of contents that jumps to sections', async ({ page }) => {
    await page.goto('/projects/web-app-test-automation/');
    const toc = page.getByRole('navigation', { name: 'On this page' });
    await toc.getByRole('link', { name: 'Methodology' }).click();
    await expect(page).toHaveURL(/#methodology$/);
    await expect(page.locator('#methodology')).toBeInViewport();
  });
});

test.describe('thesis', () => {
  test('pipeline tabs work with the keyboard', async ({ page }) => {
    await page.goto('/projects/shoplifting-detection/');
    const tabs = page.getByRole('tab');
    await expect(tabs).toHaveCount(7);
    await tabs.first().focus();
    await page.keyboard.press('ArrowDown');
    await expect(tabs.nth(1)).toBeFocused();
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel')).toContainText('Frame processing');
    await page.keyboard.press('End');
    await expect(page.getByRole('tabpanel')).toContainText('Human review and notification');
  });

  test('shows evaluation as pending instead of invented numbers', async ({ page }) => {
    await page.goto('/projects/shoplifting-detection/');
    const values = page.getByTestId('metric-value');
    await expect(values).toHaveCount(10);
    for (const value of await values.allTextContents()) expect(value).toBe('Evaluation pending');
  });

  test('keeps the official thesis title', async ({ page }) => {
    await page.goto('/projects/shoplifting-detection/');
    await expect(page.getByText('Artificial Intelligence-Based Retail Theft Detection through Multi-Object Tracking and Deep Learning-Based Human Behavior Recognition Using 3D Convolutional Neural Networks').first()).toBeVisible();
  });
});

test.describe('research', () => {
  test('copies a citation and switches to BibTeX', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/research/movement-stimulation-through-social-media/');
    const block = page.getByTestId('citation-block');
    await expect(page.getByTestId('citation-text')).toContainText('doi: 10.1109/ICAIBD51990.2021.9459042');
    await block.getByText('BibTeX').click();
    await expect(page.getByTestId('citation-text')).toContainText('@inproceedings{begum2021movement');
    await page.getByTestId('copy-citation').click();
    await expect(page.getByTestId('copy-citation')).toHaveAttribute('data-state', 'copied');
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    expect(clip).toContain('@inproceedings');
  });

  test('marks the site owner in the author list and links the DOI', async ({ page }) => {
    await page.goto('/research/movement-stimulation-through-social-media/');
    await expect(page.locator('h1 + p strong')).toHaveText('Md. Alamgir Hossain');
    await expect(page.getByRole('link', { name: /DOI 10\.1109/ })).toHaveAttribute('href', 'https://doi.org/10.1109/ICAIBD51990.2021.9459042');
  });
});

test.describe('creative studio', () => {
  test('loads the video only after pressing play', async ({ page }) => {
    const videoRequests: string[] = [];
    page.on('request', (request) => {
      if (request.url().endsWith('.mp4')) videoRequests.push(request.url());
    });
    await page.goto('/creative/the-lonely-guitar/');
    await expect(page.getByTestId('video-element')).toHaveCount(0);
    expect(videoRequests).toEqual([]);
    await page.getByTestId('video-play').click();
    await expect(page.getByTestId('video-element')).toBeVisible();
    await expect.poll(() => videoRequests.length).toBeGreaterThan(0);
  });

  test('labels AI-animated work and shows the story translation', async ({ page }) => {
    await page.goto('/de/creative/a-journey-by-rickshaw/');
    await expect(page.getByText('KI-animiertes Video. Geschichte und Erzählung von mir.').first()).toBeVisible();
    await expect(page.getByTestId('story-translation')).toContainText('Vater sagte');
  });

  test('redirects the old storytelling address', async ({ page }) => {
    await page.goto('/creative/storytelling/a-journey-by-rickshaw/');
    await expect(page).toHaveURL(/\/creative\/a-journey-by-rickshaw\/$/);
  });
});

test.describe('CV and contact', () => {
  test('CV downloads are real PDFs in both languages', async ({ page, request }) => {
    await page.goto('/resume/');
    for (const id of ['cv-download-en', 'cv-download-de']) {
      const href = await page.getByTestId(id).getAttribute('href');
      const response = await request.get(href!);
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toBe('application/pdf');
      expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
    }
  });

  test('the header CV button downloads the file in the page language', async ({ page }) => {
    await page.goto('/de/');
    await expect(page.getByTestId('cv-download-header')).toHaveAttribute('href', '/documents/cv-md-alamgir-hossain-de.pdf');
    const download = page.waitForEvent('download');
    await page.getByTestId('cv-download-header').click();
    expect((await download).suggestedFilename()).toBe('cv-md-alamgir-hossain-de.pdf');
  });

  test('copies the email address', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/contact/');
    await expect(page.getByTestId('contact-email')).toHaveText('alamgir.hsrw@gmail.com');
    await page.getByTestId('copy-email').click();
    await expect(page.getByRole('status').filter({ hasText: 'Copied' })).toHaveCount(1);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('alamgir.hsrw@gmail.com');
  });

  test('has no contact form that pretends to send', async ({ page }) => {
    await page.goto('/contact/');
    await expect(page.locator('form')).toHaveCount(0);
  });
});

test.describe('keyboard', () => {
  test('the first Tab reaches the skip link, which moves focus to the content', async ({ page }) => {
    await page.goto('/about/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });

  test('Ctrl+K opens quick navigation, filters and opens a page', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    const palette = page.getByTestId('command-palette');
    await expect(palette).toBeVisible();
    await page.keyboard.type('theft');
    await expect(palette.getByRole('option')).toHaveCount(1);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/projects\/shoplifting-detection\/$/);
    await expect(palette).toBeHidden();
  });

  test('quick navigation closes with Escape and returns focus', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('command-trigger').click();
    await expect(page.getByTestId('command-palette')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('command-palette')).toBeHidden();
    await expect(page.getByTestId('command-trigger')).toBeFocused();
  });

  test('every interactive element on the home page can be reached by Tab', async ({ page }) => {
    await page.goto('/');
    const seen = new Set<string>();
    for (let i = 0; i < 80; i++) {
      await page.keyboard.press('Tab');
      const id = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el) return '';
        const visible = el.getBoundingClientRect().width > 0;
        return `${el.tagName}:${el.getAttribute('href') ?? el.textContent?.trim().slice(0, 30)}:${visible}`;
      });
      expect(id.endsWith(':false'), `invisible focus target ${id}`).toBe(false);
      seen.add(id);
    }
    expect(seen.size).toBeGreaterThan(30);
  });
});

test.describe('errors', () => {
  test('unknown addresses return 404 with a way home in both languages', async ({ page }) => {
    const response = await page.goto('/this-does-not-exist/');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'This page does not exist.' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Zur Startseite' })).toHaveAttribute('href', '/de/');
  });

  test('pages log no console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));
    for (const path of ['/', '/projects/', '/projects/shoplifting-detection/', '/research/movement-stimulation-through-social-media/', '/creative/a-journey-by-rickshaw/', '/de/resume/']) {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
    }
    expect(errors).toEqual([]);
  });
});
