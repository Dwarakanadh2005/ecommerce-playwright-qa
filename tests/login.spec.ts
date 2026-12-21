import { test, expect, credentials } from './fixtures/test';

test.describe('Login', () => {
  test('valid credentials open the products page', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(credentials.valid.username, credentials.valid.password);
    await inventoryPage.expectLoaded();
  });

  test('wrong password shows an error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(credentials.wrongPassword.username, credentials.wrongPassword.password);
    await loginPage.expectError(/do not match any user/i);
  });

  test('empty credentials show a required username error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.loginButton.click();
    await loginPage.expectError('Username is required');
  });

  test('locked out user cannot log in', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(credentials.locked.username, credentials.locked.password);
    await loginPage.expectError(/locked out/i);
    await expect(page).not.toHaveURL(/inventory\.html/);
  });
});
