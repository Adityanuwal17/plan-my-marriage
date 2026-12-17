import { expect, test } from '@playwright/test';

test('landing page matches the desktop and mobile layouts without horizontal scrolling', async ({
  page,
}, testInfo) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle('Plan My Marriage');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.evaluate(() => document.fonts.ready);
  const heading = page.getByRole('heading', { level: 1 });
  const hero = page.locator('section').filter({ has: heading });
  const cards = page.getByRole('article');
  await expect(cards).toHaveCount(6);
  for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(hero).toHaveCSS('width', Math.min(width, 1240) + 'px');
    await expect(heading).toHaveCSS('font-size', width < 768 ? '32px' : '68px');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible({ visible: width < 768 });
    const first = await cards.first().boundingBox();
    const second = await cards.nth(1).boundingBox();
    expect(first?.y === second?.y).toBe(width >= 1024);
    if (width === 390 || width === 1440)
      await page.screenshot({
        path: testInfo.outputPath('landing-' + width + '.png'),
        fullPage: true,
      });
  }
});

test('mobile navigation closes on selection and on Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.click();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Features', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole('link', { name: 'How it works' }).click();
  await expect(page).toHaveURL('/#how-it-works');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('heading', { name: /Start planning/, level: 2 })).toBeInViewport();
});

test('explore and registration actions reach their sections and preview notices dismiss', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Explore features' }).click();
  await expect(page).toHaveURL('/#features');
  await expect(page.getByRole('heading', { name: /Every detail/ })).toBeInViewport();
  await page.getByRole('link', { name: 'Get started', exact: true }).click();
  await expect(page).toHaveURL('/#get-started');
  for (const name of [
    'Get started for free',
    'Log in',
    'Privacy Policy',
    'Terms of Use',
    'Contact & Feedback',
  ]) {
    const button = page.getByRole('button', { name, exact: true });
    await button.click();
    await expect(page.getByRole('dialog', { name })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
  }
});
