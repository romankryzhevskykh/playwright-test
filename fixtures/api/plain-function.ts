import type { APIRequestContext, APIResponse } from '@playwright/test';

type PostRequestOptions = {
  request: APIRequestContext;
  url: string;
  data: Record<string, string>;
};

export async function postRequest({
  request,
  url,
  data,
}: PostRequestOptions): Promise<APIResponse> {
  return request.post(url, { data });
}