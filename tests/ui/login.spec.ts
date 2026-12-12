import { test, expect } from '../../fixtures/pom/page-object-fixture';

test('shows an error for an invalid password', async ({ page, loginPage }) => {
    await loginPage.openLoginPage();

    await loginPage.fillUsername('tomsmith');
    await loginPage.fillPassword('wrong-password');

    await loginPage.clickLogin();

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/login');
});
