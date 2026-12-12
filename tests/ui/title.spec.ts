import { test, expect } from '@playwright/test';

interface TestData {
  url: string;
  expectedTitle: RegExp;
}

test('page title contains Playwright', async ({ page }) => {
  const testData: TestData = {
    url: 'https://playwright.dev/',
    expectedTitle: /Playwright/,
  };
  await page.goto(testData.url);

  await expect(page).toHaveTitle(testData.expectedTitle);
});