import { expect, test } from '@playwright/test';

test('serves the public page with its title and English document language', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle('Plan My Marriage');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('main')).toBeVisible();
});

test('adapts heading typography without horizontal overflow', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(page.getByRole('heading')).toHaveCSS('font-size', width < 768 ? '28px' : '40px');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});
