import { test, expect } from '@playwright/test';

// #region api
test('search API returns the mouse', async ({ request }) => {
  const response = await request.get('/api/products', {
    params: { search: 'mouse' },
  });
  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log('Found:', body.total, '-', body.items[0].name);
  expect(body.items[0].name).toBe('Aero Wireless Mouse');
});
// #endregion

// #region apiui
test('add to cart through the API, check it in the UI', async ({ page }) => {
  // log in and add the product with API calls: fast, no clicking
  const login = await page.request.post('/api/auth/login', {
    data: { email: 'meera.nair@example.com', password: 'Customer@123' },
  });
  expect(login.ok()).toBeTruthy();
  await page.request.delete('/api/cart');            // start from an empty cart
  const add = await page.request.post('/api/cart/items', {
    data: { productId: 27, qty: 1 },
  });
  expect(add.ok()).toBeTruthy();

  // page.request shares cookies with the page, so the UI is logged in too
  await page.goto('/cart');
  const row = page.getByTestId('cart-row')
    .filter({ hasText: 'Aero Wireless Mouse' });
  await expect(row).toBeVisible();
  console.log('Cart page shows the mouse added through the API');
});
// #endregion
