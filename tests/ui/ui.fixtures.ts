import { test as base } from '@playwright/test';
import { LoginPage } from '../../pageObjects/ui/LoginPage';
import { ProductsPage } from '../../pageObjects/ui/ProductsPage';
import { CartPage } from '../../pageObjects/ui/CartPage';
import { CheckoutPage } from '../../pageObjects/ui/CheckoutPage';

type UIWorkflows = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<UIWorkflows>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  productsPage: async ({ page }, use) => { await use(new ProductsPage(page)); },
  cartPage: async ({ page }, use) => { await use(new CartPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
});

export { expect } from '@playwright/test';