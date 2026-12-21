import { test, expect } from '@playwright/test';

// #region mock
test('products page with a mocked API', async ({ page }) => {
  // answer the products API ourselves, before the page asks for it
  // '?*' = the URL has a query string, as the products page always sends
  await page.route('**/api/products?*', async (route) => {
    await route.fulfill({
      json: {
        items: [{ id: 999, name: 'Mocked Test Phone', brand: 'QA',
          category: 'Phones', price: 1, mrp: 1, rating: 5, reviews: 1,
          stock: 5, image: '/images/products/27.svg' }],
        page: 1, limit: 9, total: 1, pages: 1,
      },
    });
  });

  await page.goto('/products');
  await expect(page.getByTestId('product-card')).toHaveCount(1);
  await expect(page.getByTestId('product-name')).toHaveText('Mocked Test Phone');
  console.log('Cards shown:', await page.getByTestId('product-card').count());
});

test('products page when the API fails', async ({ page }) => {
  await page.route('**/api/products?*', (route) =>
    route.fulfill({ status: 500, json: { message: 'Server error' } }));
  await page.goto('/products');
  const alert = page.getByRole('alert').filter({ hasText: 'Server error' });
  await expect(alert).toBeVisible();
  console.log('Error shown:', await alert.textContent());
});
// #endregion
