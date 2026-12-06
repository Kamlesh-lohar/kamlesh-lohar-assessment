import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;
  readonly cartItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartItems = page.locator('.cart_item');
  }

  async navigate() {
    await this.page.goto('/cart.html');
  }

  async removeItem(itemName: string) {
    await this.page.locator(`.cart_item:has-text("${itemName}")`).getByRole('button', { name: 'Remove' }).click();
  }
}