// #region setup
import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/customer.json';

setup('log in once and save the session', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('customer@qamadeeasy.shop');
  await page.getByLabel('Password').fill('Customer@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  // the shop moves to the products page after login: wait for it,
  // then for its header to show the user
  await expect(page).toHaveURL(/\/products/);
  await expect(page.getByTestId('user-menu')).toContainText('Hi, Asha');

  // save cookies and local storage to a file
  await page.context().storageState({ path: authFile });
  console.log('Session saved to', authFile);
});
// #endregion
