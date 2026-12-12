import { test, expect } from '@playwright/test';

test('shows fruit from mocked API response', async ({ page }) => {
  await page.route('*/**/api/v1/fruits', async (route) => {
    await route.fulfill({
      json: [{ name: 'Strawberry', id: 21 }],
    });
  });

  await page.goto('https://demo.playwright.dev/api-mocking');

  await expect(page.getByText('Strawberry')).toBeVisible();
});