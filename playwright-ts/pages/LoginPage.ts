import { type Page, type Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly userMenu: Locator;

  constructor(private readonly page: Page) {
    this.email = page.getByLabel('Email');
    this.password = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.userMenu = page.getByTestId('user-menu');
  }

  async open() {
    await this.page.goto('/login');
  }

  async loginAs(user: string, pass: string) {
    await this.email.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
    // the shop leaves the login page: wait until it has, then for the
    // next page's header to show the user
    await expect(this.page).not.toHaveURL(/\/login/);
    await expect(this.userMenu).toContainText('Hi');
  }
}
