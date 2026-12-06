import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.itemPrices = page.locator('.inventory_item_price');
  }

  async addItemToCart(itemName: string) {
    await this.page.locator(`.inventory_item:has-text("${itemName}")`).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeItemFromCart(itemName: string) {
    await this.page.locator(`.inventory_item:has-text("${itemName}")`).getByRole('button', { name: 'Remove' }).click();
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  async getAllPrices(): Promise<number[]> {
    const priceStrings = await this.itemPrices.allInnerTexts();
    return priceStrings.map(p => parseFloat(p.replace('$', '')));
  }
}