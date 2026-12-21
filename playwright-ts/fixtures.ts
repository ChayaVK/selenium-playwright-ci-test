// #region fixtures
import { test as base } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';

type ShopPages = {
  loginPage: LoginPage;
  productPage: ProductPage;
  cartPage: CartPage;
};

// a new "test" that also knows how to create our page objects
export const test = base.extend<ShopPages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));       // the test runs here
    console.log('Fixture clean-up: runs after the test, even if it failed');
  },
});

export { expect } from '@playwright/test';
// #endregion
