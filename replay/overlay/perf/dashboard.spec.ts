import { expect, test } from '@playwright/test';

test('dashboard', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/dashboard');
    await expect(page.locator('pngx-dashboard').getByText('test document 1', { exact: true }).first()).toBeVisible();
  });
});
