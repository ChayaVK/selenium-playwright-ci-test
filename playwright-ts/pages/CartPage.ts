import { type Page, type Locator } from '@playwright/test';

export class CartPage {
  readonly rows: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.getByTestId('cart-row');
  }

  async open() {
    await this.page.goto('/cart');
  }

  // call the shop's API with the page's cookies: fast clean-up, no clicking
  async empty() {
    await this.page.request.delete('/api/cart');
  }

  row(productName: string): Locator {
    return this.rows.filter({ hasText: productName });
  }
}
