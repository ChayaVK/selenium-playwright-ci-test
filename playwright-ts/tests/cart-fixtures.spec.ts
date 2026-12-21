// #region usefix
import { test, expect } from '../fixtures';

test('add to cart with fixtures',
  async ({ loginPage, productPage, cartPage }) => {
    await loginPage.open();
    await loginPage.loginAs('diya.menon@example.com', 'Customer@123');

    await cartPage.empty();                 // start from an empty cart

    await productPage.openFromSearch('Aero Wireless Mouse');
    await productPage.addToCart();
    await expect(productPage.toast).toHaveText('Added to cart');

    await cartPage.open();
    await expect(cartPage.row('Aero Wireless Mouse')).toBeVisible();
    console.log('Fixtures test: mouse is in the cart');
  });
// #endregion
