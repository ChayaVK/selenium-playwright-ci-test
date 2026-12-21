// #region setup
import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/customer.json';

setup('log in once and save the session', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('customer@qamadeeasy.shop');
  await page.getByLabel('Password').fill('Customer@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByTestId('user-menu')).toContainText('Hi, Asha');
  await expect(page).toHaveURL(/\/products/);   // the login has finished

  // save cookies and local storage to a file
  await page.context().storageState({ path: authFile });
  console.log('Session saved to', authFile);
});
// #endregion
