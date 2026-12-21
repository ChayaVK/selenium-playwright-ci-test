// #region loggedin
import { test, expect } from '@playwright/test';

// this test starts already logged in: no login steps
test('my orders page opens without logging in again', async ({ page }) => {
  await page.goto('/orders');
  await expect(page.getByRole('heading', { name: 'My orders' })).toBeVisible();
  await expect(page.getByTestId('user-menu')).toContainText('Hi, Asha');
  console.log('Opened My orders as a logged-in customer');
});
// #endregion
