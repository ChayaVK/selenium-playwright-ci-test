import { type Page, type Locator } from '@playwright/test';

export class ProductPage {
  readonly search: Locator;
  readonly addButton: Locator;
  readonly toast: Locator;

  constructor(private readonly page: Page) {
    this.search = page.getByRole('searchbox', { name: 'Search products' });
    // the page also lists related products with their own "Add to cart"
    // buttons, so the main button is found by its id
    this.addButton = page.locator('#add');
    this.toast = page.getByTestId('toast');
  }

  async openFromSearch(productName: string) {
    await this.search.fill(productName);
    await this.search.press('Enter');
    await this.page.getByRole('link', { name: productName }).first().click();
  }

  async addToCart() {
    await this.addButton.click();
  }
}
