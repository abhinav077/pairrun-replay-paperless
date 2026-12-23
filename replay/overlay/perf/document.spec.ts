import { expect, test } from '@playwright/test';

test('document', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/documents/20/details');
    await expect(page.locator('pngx-document-detail').getByText('document 20').first()).toBeVisible();
  });
});
