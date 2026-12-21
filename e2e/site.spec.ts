import { expect, test } from '@playwright/test';

const PATHS = ['/', '/work', '/services', '/about', '/privacy', '/terms'];

test.beforeEach(async ({ page }) => {
  // Keep test runs away from the live chat widget and Meta Pixel.
  await page.route(/leadconnectorhq\.com|facebook\.(net|com)/, (route) => route.abort());
});

for (const path of PATHS) {
  test(`${path} loads, fits the screen and has no script errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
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
  await expect.poll(source).toContain(isMobile ? 'hero-mobile.mp4' : 'hero-desktop.mp4');
});

test('the hero film stays still with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForTimeout(800);
  expect(await page.locator('video').evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
});

test('the Process link reaches its section from another page', async ({ page, isMobile }) => {
  await page.goto('/about');
  if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('navigation', { name: isMobile ? 'Mobile' : 'Main' }).getByRole('link', { name: 'Process' }).click();
  await expect(page).toHaveURL(/\/#process$/);
  await expect(page.locator('#process')).toBeInViewport();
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
