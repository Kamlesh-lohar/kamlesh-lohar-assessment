import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pageObjects/ui/LoginPage';
import { ProductsPage } from '../../pageObjects/ui/ProductsPage';
import { CartPage } from '../../pageObjects/ui/CartPage';
import { CheckoutPage } from '../../pageObjects/ui/CheckoutPage';
import { Logger } from '../../utils/Logger';

test.describe('Saucedemo UI Scenarios', () => {

  test('Successful Login is verified by storage state', async ({ page }) => {
    
    await Logger.logStep('Step 1: Navigate to the inventory page using the saved login state');
    await page.goto('/inventory.html');

    await Logger.logStep('Step 2: Verify that the inventory page was loaded');
    await expect(page, "Inventory page was not loaded after login").toHaveURL(/inventory.html/);
  });

  test('Unsuccessful Login shows error @ui @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await Logger.logStep('Step 1: Clear cookies to log out of the saved session');
    await page.context().clearCookies();

    await Logger.logStep('Step 2: Navigate to the login page');
    await loginPage.navigate();

    await Logger.logStep('Step 3: Submit invalid login credentials');
    await loginPage.login('invalid_user', 'wrong_pass');

    await Logger.logStep('Step 4: Verify that the login error message is visible');
    await expect(loginPage.errorMessage, "Error message was not visible for invalid login").toBeVisible();
    
    await Logger.logStep('Step 5: Verify that the login error message has the expected text');
    await expect(loginPage.errorMessage, "Error message text did not match with expected").toContainText('Username and password do not match');
  });

  test('Product sorting by price (low to high) @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await Logger.logStep('Step 1: Navigate to the inventory page');
    await page.goto('/inventory.html');

    await Logger.logStep('Step 2: Sort products by price from low to high');
    await productsPage.sortBy('lohi');
    
    await Logger.logStep('Step 3: Read product prices and calculate the expected ascending order');
    const prices = await productsPage.getAllPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);

    await Logger.logStep('Step 4: Verify that product prices are sorted in ascending order');
    expect(prices, "Prices were not sorted in ascending order").toEqual(sortedPrices);
  });

  test('Cart item count and persistence after reload @ui @smoke', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await Logger.logStep('Step 1: Navigate to the inventory page');
    await page.goto('/inventory.html');

    await Logger.logStep('Step 2: Add the Sauce Labs Backpack to the cart');
    await productsPage.addItemToCart('Sauce Labs Backpack');

    await Logger.logStep('Step 3: Add the Sauce Labs Bike Light to the cart');
    await productsPage.addItemToCart('Sauce Labs Bike Light');

    await Logger.logStep('Step 4: Verify that the cart badge shows two items');
    await expect(productsPage.cartBadge, "Cart badge count was not 2").toHaveText('2');

    await Logger.logStep('Step 5: Reload the inventory page');
    await page.reload();

    await Logger.logStep('Step 6: Verify that the cart count persists after reload');
    await expect(productsPage.cartBadge, "Cart badge did not persist after page reload").toHaveText('2');

    await Logger.logStep('Step 7: Remove the Sauce Labs Backpack from the cart');
    await productsPage.removeItemFromCart('Sauce Labs Backpack');

    await Logger.logStep('Step 8: Verify that the cart badge count decreases to one');
    await expect(productsPage.cartBadge, "Cart badge count did not decrement to 1").toHaveText('1');
  });

  test('Complete checkout flow with total verification @ui @smoke', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await Logger.logStep('Step 1: Navigate to the inventory page');
    await page.goto('/inventory.html');

    await Logger.logStep('Step 2: Add the Sauce Labs Backpack to the cart');
    await productsPage.addItemToCart('Sauce Labs Backpack');

    await Logger.logStep('Step 3: Add the Sauce Labs Bolt T-Shirt to the cart');
    await productsPage.addItemToCart('Sauce Labs Bolt T-Shirt');

    await Logger.logStep('Step 4: Navigate to the cart');
    await cartPage.navigate();

    await Logger.logStep('Step 5: Proceed to checkout');
    await cartPage.checkoutButton.click();

    await Logger.logStep('Step 6: Fill in the checkout information');
    await checkoutPage.fillInformation('Kamlesh', 'Lohar', '12345');

    await Logger.logStep('Step 7: Read the subtotal, tax, and total from the checkout page');
    const { subtotal, tax, total } = await checkoutPage.getPriceDetails();

    await Logger.logStep('Step 8: Verify that the subtotal matches the sum of the item prices');
    expect(subtotal, "Subtotal did not match sum of items").toBe(29.99 + 15.99); // Backpack + T-Shirt

    await Logger.logStep('Step 9: Verify that the subtotal plus tax equals the total');
    expect(subtotal + tax, "Subtotal + Tax did not match total").toBe(total);

    await Logger.logStep('Step 10: Finish the checkout');
    await checkoutPage.finishButton.click();

    await Logger.logStep('Step 11: Verify that the order completion message is displayed');
    await expect(checkoutPage.completeHeader, "Order completion header was not visible").toHaveText('Thank you for your order!');
  });

  test('Checkout form validation @ui @regressive', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await Logger.logStep('Step 1: Navigate to cart and proceed to checkout without filling required fields');
    await cartPage.navigate();

    await Logger.logStep('Step 2: Click on the checkout button');
    await cartPage.checkoutButton.click();

    await Logger.logStep('Step 3: Click on the continue button without filling the form');
    await checkoutPage.continueButton.click();

    await Logger.logStep('Step 4: Verify that the error message is displayed for missing required fields');
    await expect(page.locator('[data-test="error"]'), "Error message was not displayed when fields were missing").toBeVisible();

    await Logger.logStep('Step 5: Verify that the error message specifies that First Name is required');
    await expect(page.locator('[data-test="error"]'), "Error message did not specifically mention First Name").toContainText('First Name is required');
  });

});