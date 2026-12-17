import { expect, test } from '@playwright/test';
import { renderToStaticMarkup } from 'react-dom/server';
import { Logo } from '@/components/brand/logo';
import { Alert } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Exercise production CSS without adding a public component gallery route.
test('shared controls retain focus, sizing and readable states across viewports', async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const fixture = renderToStaticMarkup(
    <Card style={{ maxWidth: 480, margin: 'auto', display: 'grid', gap: 16 }}>
      <Logo />
      <div>
        <Badge tone="success">Complete</Badge> <Badge tone="warning">Pending</Badge>{' '}
        <Badge>In progress</Badge>
      </div>
      <Label htmlFor="email">Email address</Label>
      <Input id="email" aria-invalid="true" aria-describedby="problem" />
      <Alert id="problem" tone="error">
        Enter a valid email address before continuing.
      </Alert>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Button>Continue</Button>
        <Button variant="outline">Cancel</Button>
        <Button loading>Saving</Button>
      </div>
    </Card>,
  );
  await page.evaluate((html) => {
    const main = document.createElement('main');
    main.className = 'mx-auto max-w-page px-page-gutter';
    main.innerHTML = html;
    document.body.replaceChildren(main);
  }, fixture);
  const input = page.getByLabel('Email address');
  const button = page.getByRole('button', { name: 'Continue' });
  await page.keyboard.press('Tab');
  await expect(input).toBeFocused();
  await expect(input).toHaveCSS('outline-style', 'solid');
  await expect(input).toHaveCSS('border-color', 'rgb(220, 38, 38)');
  await expect(input).toHaveCSS('min-height', '48px');
  await expect(input).toHaveCSS('font-size', '16px');
  await page.keyboard.press('Tab');
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS('background-color', 'rgb(49, 95, 197)');
  await expect(button).toHaveCSS('min-height', '40px');
  await expect(button).toHaveCSS('transition-duration', '0s');
  await expect(page.getByRole('button', { name: 'Saving' }).locator('svg')).toHaveCSS(
    'animation-name',
    'none',
  );
  for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    const main = page.getByRole('main');
    await expect(main).toHaveCSS('width', Math.min(width, 1176) + 'px');
    await expect(main).toHaveCSS('padding-inline', width < 768 ? '16px' : '24px');
    expect(
      await input.evaluate((element) => element.getBoundingClientRect().width),
    ).toBeGreaterThan(210);
    if (width === 390 || width === 1440) {
      await page
        .locator('main > div')
        .screenshot({ path: testInfo.outputPath('controls-' + width + '.png') });
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});
