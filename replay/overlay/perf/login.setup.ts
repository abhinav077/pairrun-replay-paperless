import { expect, test as setup } from '@playwright/test';

// The user of the app's own browser tests, for a throwaway database only.
setup('log in', async ({ page }) => {
  await page.goto('/accounts/login/');
  await page.locator('input[name="login"]').fill('playwright');
  await page.locator('input[name="password"]').fill('playwright');
  await page.locator('button[type="submit"]').first().click();
  await expect(page).toHaveURL(/dashboard/);
});
