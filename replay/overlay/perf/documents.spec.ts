import { expect, test } from '@playwright/test';

test('documents', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/documents');
    await expect(page.locator('pngx-document-list')).toHaveText(/61 documents/);
  });
});
