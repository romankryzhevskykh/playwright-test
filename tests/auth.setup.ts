import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate user via API', async ({ request }) => {
  const response = await request.post('/api/sessions', {
    data: {
      username: 'tomsmith',
      password: 'SuperSecretPassword!',
    },
  });

  expect(response.status()).toBe(200);
  await request.storageState({ path: authFile });
});