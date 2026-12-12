import { test as base, expect } from '@playwright/test';
import type { APIResponse } from '@playwright/test';
import { postRequest } from './plain-function';

type ApiPostOptions = {
  url: string;
  data: Record<string, string>;
};

type ApiFixtures = {
  apiPost: (options: ApiPostOptions) => Promise<APIResponse>;
};

export const test = base.extend<ApiFixtures>({
  apiPost: async ({ request }, use) => {
    await use(async ({ url, data }) => {
      return postRequest({ request, url, data });
    });
  },
});

export { expect };