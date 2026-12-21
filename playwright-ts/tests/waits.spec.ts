import { test, expect } from '@playwright/test';

test('waits in Playwright', async ({ page }) => {
  // #region waits
  await page.goto('/playground/dynamic.html');

  // 1. Wait for an element to appear (the report takes 3 seconds)
  await page.getByRole('button', { name: 'Load the report' }).click();
  const report = page.getByTestId('report');
  await expect(report).toBeVisible({ timeout: 10_000 });
  console.log('1.', await report.textContent());

  // 2. Wait for a button to become enabled: click() waits on its own
  await page.getByRole('button', { name: 'Continue' }).click();
  console.log('2. Continue clicked');

  // 3. Wait for text to change
  await page.getByRole('button', { name: 'Track order' }).click();
  const status = page.getByTestId('order-status');
  await expect(status).toHaveText('Delivered', { timeout: 10_000 });
  console.log('3. Status:', await status.textContent());

  // 4. Wait for something to disappear
  await page.getByRole('button', { name: 'Close banner' }).click();
  await expect(page.getByTestId('promo-banner')).toBeHidden();
  console.log('4. Banner gone');

  // 5. Wait for a number of items
  await page.getByRole('button', { name: /Add 5 items/ }).click();
  const items = page.getByTestId('item-list').getByRole('listitem');
  await expect(items).toHaveCount(5);
  console.log('5. Items:', await items.count());
  // #endregion
});
