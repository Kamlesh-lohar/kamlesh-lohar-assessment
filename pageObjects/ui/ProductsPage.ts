import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly itemNames: Locator;
  readonly itemDescriptions: Locator;
  readonly itemImages: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortDropdown: Locator;
  readonly itemPrices: Locator;
  readonly burgerMenuButton: Locator;
  readonly closeMenuButton: Locator;
  readonly allItemsLink: Locator;
  readonly dynamicCatalogLink: Locator;
  readonly lazyLoadLink: Locator;
  readonly spinnerLink: Locator;
  readonly sliderLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutLink: Locator;
  readonly resetAppStateLink: Locator;
  readonly backToProductsButton: Locator;
  readonly detailAddToCartButton: Locator;
  readonly detailRemoveButton: Locator;
  readonly detailName: Locator;
  readonly detailDescription: Locator;
  readonly detailPrice: Locator;
  readonly socialXLink: Locator;
  readonly socialFacebookLink: Locator;
  readonly socialLinkedInLink: Locator;
  readonly footerCopy: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('.inventory_item');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
    this.itemDescriptions = page.locator('[data-test="inventory-item-desc"]');
    this.itemImages = page.locator('.inventory_item_img img');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.itemPrices = page.locator('.inventory_item_price');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.closeMenuButton = page.locator('#react-burger-cross-btn');
    this.allItemsLink = page.locator('[data-test="inventory-sidebar-link"]');
    this.dynamicCatalogLink = page.locator('[data-test="dynamic-catalog-sidebar-link"]');
    this.lazyLoadLink = page.locator('[data-test="dynamic-catalog-lazy-load-link"]');
    this.spinnerLink = page.locator('[data-test="dynamic-catalog-spinner-link"]');
    this.sliderLink = page.locator('[data-test="dynamic-catalog-slider-link"]');
    this.aboutLink = page.locator('[data-test="about-sidebar-link"]');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.resetAppStateLink = page.locator('[data-test="reset-sidebar-link"]');
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
    this.detailAddToCartButton = page.locator('[data-test="add-to-cart"]');
    this.detailRemoveButton = page.locator('[data-test="remove"]');
    this.detailName = page.locator('.inventory_details_name');
    this.detailDescription = page.locator('.inventory_details_desc');
    this.detailPrice = page.locator('.inventory_details_price');
    this.socialXLink = page.locator('[data-test="social-x"]');
    this.socialFacebookLink = page.locator('[data-test="social-facebook"]');
    this.socialLinkedInLink = page.locator('[data-test="social-linkedin"]');
    this.footerCopy = page.locator('[data-test="footer-copy"]');
  }

  async addItemToCart(itemName: string) {
    await this.page.locator(`.inventory_item:has-text("${itemName}")`).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeItemFromCart(itemName: string) {
    await this.page.locator(`.inventory_item:has-text("${itemName}")`).getByRole('button', { name: 'Remove' }).click();
  }

  async openProductByName(itemName: string) {
    await this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName }).click();
  }

  async openMenu() {
    await this.burgerMenuButton.click();
    await expect(this.logoutLink).toBeVisible();
  }

  async closeMenu() {
    await this.closeMenuButton.click();
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
  }

  async resetAppState() {
    await this.openMenu();
    await this.resetAppStateLink.click();
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  async getAllPrices(): Promise<number[]> {
    const priceStrings = await this.itemPrices.allInnerTexts();
    return priceStrings.map(p => parseFloat(p.replace('$', '')));
  }

  async getAllNames(): Promise<string[]> {
    return await this.itemNames.allInnerTexts();
  }
}