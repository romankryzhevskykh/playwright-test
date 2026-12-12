import { test, expect } from '../../fixtures/api/api-request-fixture';
import { AuthErrorSchema } from '../../fixtures/api/schemas';

test('rejects invalid credentials via API', async ({ apiPost }) => {
    const response = await apiPost({
        url: '/api/sessions',
        data: {
            username: 'tomsmith',
            password: 'wrong-password',
        },
    });

    expect(response.status()).toBe(401);
    const responseBody = AuthErrorSchema.parse(await response.json());
    expect(responseBody.error).toBe('Invalid username or password');
});
