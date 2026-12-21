import { test, expect } from '@playwright/test';

// #region hooks
test.describe('runner basics', () => {
  test.beforeAll(async () => {
    console.log('Before all tests in this group (once per worker)');
  });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');               // runs before every test below
  });

  // ...the tests follow here, inside this describe block
  // #endregion

  // #region group
  test('home page loads', { tag: '@smoke' }, async ({ page }) => {
    console.log('Title:', await page.title());
    await expect(page).toHaveTitle(/QAMadeEasy Shop/);
  });
  // #endregion

  // #region data
  const badLogins = [
    { name: 'wrong password', email: 'customer@qamadeeasy.shop',
      password: 'nope', expected: 'Email or password is incorrect' },
    { name: 'unknown user', email: 'nobody@qamadeeasy.shop',
      password: 'Customer@123', expected: 'Email or password is incorrect' },
    { name: 'locked account', email: 'locked@qamadeeasy.shop',
      password: 'Locked@123',
      expected: 'This account is locked. Please contact support.' },
  ];

  for (const data of badLogins) {
    test(`login shows error: ${data.name}`, async ({ page }) => {
      await page.goto('/login');
      await page.getByLabel('Email').fill(data.email);
      await page.getByLabel('Password').fill(data.password);
      await page.getByRole('button', { name: 'Log in' }).click();
      const error = page.getByTestId('login-error');
      await expect(error).toHaveText(data.expected);
      console.log(`${data.name} -> ${await error.textContent()}`);
    });
  }
  // #endregion
});
