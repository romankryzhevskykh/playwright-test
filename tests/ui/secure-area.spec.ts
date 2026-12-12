import { test, expect } from '@playwright/test';

test.use({ storageState: 'playwright/.auth/user.json' });

test('opens the secure area with a saved session', async ({ page }) => {
  await page.goto('/secure');
  await expect(
  page.getByRole('heading', { name: 'Secure Area', exact: true })
).toBeVisible();
});