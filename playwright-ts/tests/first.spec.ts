import { test, expect } from '@playwright/test';

test('customer can log in and find a product', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('customer@qamadeeasy.shop');
  await page.getByLabel('Password').fill('Customer@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  // after logging in, the shop moves to the products page: wait for it
  await expect(page).toHaveURL(/\/products/);
  await expect(page.getByTestId('user-menu')).toContainText('Hi, Asha');

  const search = page.getByRole('searchbox', { name: 'Search products' });
  await search.fill('mouse');
  await search.press('Enter');
  // wait for the search results, not the page we were already on
  await expect(page.getByTestId('result-count')).toContainText('for "mouse"');
  // the product card has two links to the product (image and name)
  await page.getByRole('link', { name: 'Aero Wireless Mouse' }).first().click();
  const heading = page.getByRole('heading', { name: 'Aero Wireless Mouse' });
  await expect(heading).toBeVisible();
});
