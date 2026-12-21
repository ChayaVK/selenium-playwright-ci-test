import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

// #region pom
test('add to cart with page objects', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await loginPage.open();
  await loginPage.loginAs('aarav.sharma@example.com', 'Customer@123');

  await cartPage.empty();                 // start from an empty cart

  await productPage.openFromSearch('Aero Wireless Mouse');
  await productPage.addToCart();
  await expect(productPage.toast).toHaveText('Added to cart');
  console.log('Toast:', await productPage.toast.textContent());

  await cartPage.open();
  await expect(cartPage.row('Aero Wireless Mouse')).toBeVisible();
  const row = cartPage.row('Aero Wireless Mouse');
  console.log('Mouse in cart:', await row.isVisible());
});
// #endregion
