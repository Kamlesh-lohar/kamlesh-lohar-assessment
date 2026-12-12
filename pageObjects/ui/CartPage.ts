import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly cartItemPrices: Locator;
  readonly cartQuantities: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('.cart_item [data-test="inventory-item-name"]');
    this.cartItemPrices = page.locator('.cart_item [data-test="inventory-item-price"]');
    this.cartQuantities = page.locator('.cart_item [data-test="item-quantity"]');
  }

  async navigate() {
    await this.page.goto('/cart.html');
  }

  async removeItem(itemName: string) {
    await this.page.locator(`.cart_item:has-text("${itemName}")`).getByRole('button', { name: 'Remove' }).click();
  }
}