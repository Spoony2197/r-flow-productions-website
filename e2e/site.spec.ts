import { expect, test } from '@playwright/test';

const PATHS = ['/', '/work', '/services', '/process', '/about', '/rise-from-the-ashes', '/brand-message-film', '/social-campaign', '/ads', '/privacy', '/terms'];

test.beforeEach(async ({ page }) => {
  // Keep test runs away from the live chat widget and Meta Pixel.
  await page.route(/leadconnectorhq\.com|facebook\.(net|com)/, (route) => route.abort());
});

for (const path of PATHS) {
  test(`${path} loads, fits the screen and has no script errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) errors.push(message.text());
    });
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test('the hero film plays silently', async ({ page }) => {
  await page.goto('/');
  const video = page.locator('video');
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0.2);
  expect(await video.evaluate((el: HTMLVideoElement) => el.muted)).toBe(true);
});

test('phones load the lighter hero film', async ({ page, isMobile }) => {
  await page.goto('/');
  const source = () => page.locator('video').evaluate((el: HTMLVideoElement) => el.currentSrc);
  await expect.poll(source).toContain(isMobile ? 'hero-reel-mobile.mp4' : 'hero-reel-desktop.mp4');
});

test('the hero film stays still with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForTimeout(800);
  expect(await page.locator('video').evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
});

test('moving between pages updates the title and canonical link', async ({ page, isMobile }) => {
  await page.goto('/about');
  if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('navigation', { name: isMobile ? 'Mobile' : 'Main' }).getByRole('link', { name: 'Process' }).click();
  await expect(page).toHaveURL(/\/process$/);
  await expect(page).toHaveTitle(/The R Flow Method/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://rflowproductions.com/process');
});

for (const path of PATHS) {
  test(`${path} sends its real content before any script runs`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain(`<link rel="canonical" href="https://rflowproductions.com${path}" />`);
    expect(html).toContain('application/ld+json');
    expect(html).not.toContain('<div id="root"></div>');
  });
}

test('the headline is readable with JavaScript off', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/services');
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
  await context.close();
});

test('booking is visible without scrolling and points to the calendar', async ({ page }) => {
  await page.goto('/');
  const link = page.locator('header').getByRole('link', { name: 'Book a call' });
  await expect(link).toBeInViewport();
  await expect(link).toHaveAttribute('href', /calendly\.com/);
});

test('pressing play opens the film', async ({ page }) => {
  await page.goto('/work');
  await page.getByRole('button', { name: /^Play Rise From the Ashes/ }).click();
  await expect(page.locator('iframe[title="Rise From the Ashes"]')).toBeVisible();
});
