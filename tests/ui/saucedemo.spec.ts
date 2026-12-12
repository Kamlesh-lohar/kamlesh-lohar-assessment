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

  test('Locked out user login shows locked out error @ui @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await Logger.logStep('Step 1: Clear cookies and navigate to the login page');
    await page.context().clearCookies();
    await loginPage.navigate();

    await Logger.logStep('Step 2: Attempt to log in as locked_out_user');
    await loginPage.login(
      process.env.LOCKED_OUT_USER || 'locked_out_user',
      process.env.PASSWORD || 'secret_sauce'
    );

    await Logger.logStep('Step 3: Verify that the locked-out error message is displayed');
    await expect(loginPage.errorMessage, "Locked out error message was not visible").toBeVisible();
    await expect(loginPage.errorMessage, "Locked out error text did not match").toContainText('Sorry, this user has been locked out.');
  });

  test('Login form validation for empty username and password @ui @regressive', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await Logger.logStep('Step 1: Clear cookies and navigate to the login page');
    await page.context().clearCookies();
    await loginPage.navigate();

    await Logger.logStep('Step 2: Submit empty login form and verify Username is required error');
    await loginPage.loginButton.click();
    await expect(loginPage.errorMessage).toContainText('Username is required');

    await Logger.logStep('Step 3: Fill username without password and verify Password is required error');
    await loginPage.usernameInput.fill(process.env.STANDARD_USER || 'standard_user');
    await loginPage.loginButton.click();
    await expect(loginPage.errorMessage).toContainText('Password is required');
  });

  test('Login error banner can be dismissed @ui @regressive', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await Logger.logStep('Step 1: Clear cookies and trigger a login error');
    await page.context().clearCookies();
    await loginPage.navigate();
    await loginPage.loginButton.click();
    await expect(loginPage.errorMessage).toBeVisible();

    await Logger.logStep('Step 2: Click the dismiss error button and verify the banner disappears');
    await loginPage.dismissError();
    await expect(loginPage.errorMessage).toBeHidden();
  });

  test('Unauthorized direct access to protected pages is blocked @ui @regressive', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await Logger.logStep('Step 1: Clear cookies to ensure unauthenticated session');
    await page.context().clearCookies();

    await Logger.logStep('Step 2: Attempt direct navigation to /inventory.html');
    await page.goto('/inventory.html');
    await expect(loginPage.errorMessage).toContainText("You can only access '/inventory.html' when you are logged in.");

    await Logger.logStep('Step 3: Attempt direct navigation to /cart.html');
    await page.goto('/cart.html');
    await expect(loginPage.errorMessage).toContainText("You can only access '/cart.html' when you are logged in.");
  });

  test('Logout clears session and redirects to login page @ui @smoke', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const loginPage = new LoginPage(page);

    await Logger.logStep('Step 1: Navigate to the inventory page');
    await page.goto('/inventory.html');

    await Logger.logStep('Step 2: Open sidebar menu and click Logout');
    await productsPage.logout();

    await Logger.logStep('Step 3: Verify redirect to login page');
    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.loginButton).toBeVisible();

    await Logger.logStep('Step 4: Verify inventory page cannot be accessed after logout');
    await page.goto('/inventory.html');
    await expect(loginPage.errorMessage).toContainText("You can only access '/inventory.html' when you are logged in.");
  });

  test('Inventory page displays all 6 products with details and loaded images @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await Logger.logStep('Step 1: Navigate to the inventory page');
    await page.goto('/inventory.html');

    await Logger.logStep('Step 2: Verify 6 products are displayed with title, description, and price');
    await expect(productsPage.inventoryItems).toHaveCount(6);
    const names = await productsPage.getAllNames();
    const descriptions = await productsPage.itemDescriptions.allInnerTexts();
    const prices = await productsPage.getAllPrices();

    expect(names.length).toBe(6);
    expect(descriptions.every(d => d.trim().length > 0), 'Every product should have a non-empty description').toBe(true);
    expect(prices.every(p => p > 0), 'Every product should have a positive price').toBe(true);

    await Logger.logStep('Step 3: Verify all product images load cleanly with unique sources');
    const imageStates = await productsPage.itemImages.evaluateAll(imgs =>
      imgs.map(img => ({
        src: img.getAttribute('src') || '',
        complete: (img as HTMLImageElement).complete,
        naturalWidth: (img as HTMLImageElement).naturalWidth,
      }))
    );
    expect(imageStates.every(img => img.complete && img.naturalWidth > 0), 'All product images should load').toBe(true);
    expect(new Set(imageStates.map(img => img.src)).size, 'Standard user product images should be unique').toBe(6);
  });

  test('Product sorting by name (A to Z and Z to A) @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await Logger.logStep('Step 1: Navigate to the inventory page');
    await page.goto('/inventory.html');

    await Logger.logStep('Step 2: Sort products by Name (Z to A) and verify descending alphabetical order');
    await productsPage.sortBy('za');
    const namesZA = await productsPage.getAllNames();
    expect(namesZA).toEqual([...namesZA].sort((a, b) => b.localeCompare(a)));

    await Logger.logStep('Step 3: Sort products by Name (A to Z) and verify ascending alphabetical order');
    await productsPage.sortBy('az');
    const namesAZ = await productsPage.getAllNames();
    expect(namesAZ).toEqual([...namesAZ].sort((a, b) => a.localeCompare(b)));
  });

  test('Product sorting by price (high to low) @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await Logger.logStep('Step 1: Navigate to the inventory page');
    await page.goto('/inventory.html');

    await Logger.logStep('Step 2: Sort products by price from high to low');
    await productsPage.sortBy('hilo');

    await Logger.logStep('Step 3: Verify product prices are sorted in descending order');
    const prices = await productsPage.getAllPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('Product detail page displays matching item details and navigates back @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await Logger.logStep('Step 1: Navigate to the inventory page');
    await page.goto('/inventory.html');

    await Logger.logStep('Step 2: Open Sauce Labs Backpack details by clicking its title');
    await productsPage.openProductByName('Sauce Labs Backpack');
    await expect(page).toHaveURL(/inventory-item\.html\?id=4/);

    await Logger.logStep('Step 3: Verify product detail name, description, and price');
    await expect(productsPage.detailName).toHaveText('Sauce Labs Backpack');
    await expect(productsPage.detailPrice).toHaveText('$29.99');
    await expect(productsPage.detailDescription).toContainText('Sly Pack');

    await Logger.logStep('Step 4: Click Back to products and verify return to inventory page');
    await productsPage.backToProductsButton.click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('Add and remove item from product detail page @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await Logger.logStep('Step 1: Navigate to inventory and open Sauce Labs Onesie detail page');
    await page.goto('/inventory.html');
    await productsPage.openProductByName('Sauce Labs Onesie');

    await Logger.logStep('Step 2: Add item to cart from detail page and verify badge updates');
    await productsPage.detailAddToCartButton.click();
    await expect(productsPage.cartBadge).toHaveText('1');
    await expect(productsPage.detailRemoveButton).toBeVisible();

    await Logger.logStep('Step 3: Remove item from detail page and verify badge disappears');
    await productsPage.detailRemoveButton.click();
    await expect(productsPage.cartBadge).toBeHidden();
    await expect(productsPage.detailAddToCartButton).toBeVisible();
  });

  test('Cart page displays item details and supports item removal @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await Logger.logStep('Step 1: Add two items to cart from inventory page');
    await page.goto('/inventory.html');
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await productsPage.addItemToCart('Sauce Labs Bike Light');

    await Logger.logStep('Step 2: Navigate to cart page and verify items, quantities, and prices');
    await cartPage.navigate();
    await expect(cartPage.cartItems).toHaveCount(2);
    await expect(cartPage.cartItemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
    await expect(cartPage.cartItemPrices).toHaveText(['$29.99', '$9.99']);
    await expect(cartPage.cartQuantities).toHaveText(['1', '1']);

    await Logger.logStep('Step 3: Remove one item in cart and verify remaining item and badge');
    await cartPage.removeItem('Sauce Labs Backpack');
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItemNames).toHaveText(['Sauce Labs Bike Light']);
    await expect(productsPage.cartBadge).toHaveText('1');
  });

  test('Continue shopping from cart returns to inventory and preserves cart @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await Logger.logStep('Step 1: Add an item and navigate to cart');
    await page.goto('/inventory.html');
    await productsPage.addItemToCart('Sauce Labs Fleece Jacket');
    await cartPage.navigate();

    await Logger.logStep('Step 2: Click Continue Shopping and verify inventory page and cart count');
    await cartPage.continueShoppingButton.click();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(productsPage.cartBadge).toHaveText('1');
  });

  test('Reset App State clears cart items from sidebar menu @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await Logger.logStep('Step 1: Add two items to cart');
    await page.goto('/inventory.html');
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await productsPage.addItemToCart('Sauce Labs Bike Light');
    await expect(productsPage.cartBadge).toHaveText('2');

    await Logger.logStep('Step 2: Click Reset App State in the sidebar menu');
    await productsPage.resetAppState();
    await productsPage.closeMenu();

    await Logger.logStep('Step 3: Verify cart badge is cleared and cart page is empty');
    await expect(productsPage.cartBadge).toBeHidden();
    await cartPage.navigate();
    await expect(cartPage.cartItems).toHaveCount(0);
  });

  test('Sidebar menu All Items navigation, About link, and Close Menu @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await Logger.logStep('Step 1: Navigate to cart page and open the sidebar menu');
    await cartPage.navigate();
    await productsPage.openMenu();

    await Logger.logStep('Step 2: Verify About link points to saucelabs.com');
    await expect(productsPage.aboutLink).toHaveAttribute('href', 'https://saucelabs.com/');

    await Logger.logStep('Step 3: Close and reopen menu, then click All Items to return to inventory');
    await productsPage.closeMenu();
    await expect(productsPage.allItemsLink).toBeHidden();
    await productsPage.openMenu();
    await productsPage.allItemsLink.click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('Checkout form validation for missing Last Name and Postal Code @ui @regressive', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await Logger.logStep('Step 1: Navigate to checkout step one');
    await cartPage.navigate();
    await cartPage.checkoutButton.click();

    await Logger.logStep('Step 2: Fill only First Name and verify Last Name error');
    await checkoutPage.firstName.fill('Kamlesh');
    await checkoutPage.continueButton.click();
    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');

    await Logger.logStep('Step 3: Fill Last Name without Postal Code and verify Postal Code error');
    await checkoutPage.lastName.fill('Lohar');
    await checkoutPage.continueButton.click();
    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });

  test('Cancel checkout from Step One and Step Two preserves cart @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await Logger.logStep('Step 1: Add item and proceed to Checkout Step One');
    await page.goto('/inventory.html');
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await cartPage.navigate();
    await cartPage.checkoutButton.click();

    await Logger.logStep('Step 2: Cancel from Step One and verify return to cart');
    await checkoutPage.cancelButton.click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.cartItems).toHaveCount(1);

    await Logger.logStep('Step 3: Proceed to Checkout Step Two and cancel');
    await cartPage.checkoutButton.click();
    await checkoutPage.fillInformation('Kamlesh', 'Lohar', '12345');
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await checkoutPage.cancelButton.click();

    await Logger.logStep('Step 4: Verify return to inventory page with cart preserved');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(productsPage.cartBadge).toHaveText('1');
  });

  test('Checkout overview details, PDF order download, and Back Home navigation @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await Logger.logStep('Step 1: Add item and proceed to Checkout Overview');
    await page.goto('/inventory.html');
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await cartPage.navigate();
    await cartPage.checkoutButton.click();
    await checkoutPage.fillInformation('Kamlesh', 'Lohar', '12345');

    await Logger.logStep('Step 2: Verify Payment and Shipping information on Overview page');
    await expect(checkoutPage.paymentInfoValue).toHaveText('SauceCard #31337');
    await expect(checkoutPage.shippingInfoValue).toHaveText('Free Pony Express Delivery!');

    await Logger.logStep('Step 3: Finish checkout and verify cart badge is cleared');
    await checkoutPage.finishButton.click();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(productsPage.cartBadge).toBeHidden();

    await Logger.logStep('Step 4: Click Generate PDF order and verify PDF download');
    const downloadPromise = page.waitForEvent('download');
    await checkoutPage.generatePdfButton.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^swag-labs-order-.*\.pdf$/);

    await Logger.logStep('Step 5: Click Back Home and verify return to inventory page');
    await checkoutPage.backHomeButton.click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('Footer displays social links and copyright @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await Logger.logStep('Step 1: Navigate to inventory page');
    await page.goto('/inventory.html');

    await Logger.logStep('Step 2: Verify footer social links and copyright notice');
    await expect(productsPage.socialXLink).toHaveAttribute('href', 'https://x.com/saucelabs');
    await expect(productsPage.socialFacebookLink).toHaveAttribute('href', 'https://www.facebook.com/saucelabs');
    await expect(productsPage.socialLinkedInLink).toHaveAttribute('href', 'https://www.linkedin.com/company/sauce-labs/');
    await expect(productsPage.footerCopy).toContainText('Sauce Labs. All Rights Reserved.');
  });

  test('Dynamic Catalog views (Lazy Load, Spinner, Slider) work interactively @ui @regressive', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await Logger.logStep('Step 1: Navigate to inventory and open Dynamic Catalog -> Slider');
    await page.goto('/inventory.html');
    await productsPage.openMenu();
    await productsPage.dynamicCatalogLink.click();
    await productsPage.sliderLink.click();
    await expect(page).toHaveURL(/dynamic-catalog-slider\.html/);
    await expect(productsPage.pageTitle).toHaveText('Dynamic Catalog - Slider');

    await Logger.logStep('Step 2: Click a slider dot and verify the displayed product changes');
    const sliderItemName = page.locator('[data-test="dynamic-catalog-slider-item-name"]');
    const initialSlideName = await sliderItemName.innerText();
    await page.locator('[data-test="dynamic-catalog-slider-dot-2"]').click();
    await expect(sliderItemName).not.toHaveText(initialSlideName);

    await Logger.logStep('Step 3: Open Dynamic Catalog -> Spinner and verify catalog grid loads');
    await productsPage.openMenu();
    await productsPage.dynamicCatalogLink.click();
    await productsPage.spinnerLink.click();
    await expect(page).toHaveURL(/dynamic-catalog-spinner\.html/);
    await expect(productsPage.pageTitle).toHaveText('Dynamic Catalog - Spinner');
    await expect(page.locator('[data-test^="spinner-item-"][data-test$="-name"]')).toHaveCount(6);

    await Logger.logStep('Step 4: Open Dynamic Catalog -> Lazy Load and verify sentinel loads more items on scroll');
    await productsPage.openMenu();
    await productsPage.dynamicCatalogLink.click();
    await productsPage.lazyLoadLink.click();
    await expect(page).toHaveURL(/dynamic-catalog-lazy-load\.html/);
    await expect(productsPage.pageTitle).toHaveText('Dynamic Catalog - Lazy Load');
    await page.locator('[data-test="dynamic-catalog-lazy-load-sentinel"]').scrollIntoViewIfNeeded();
    await expect(page.locator('[data-test="lazy-load-item-8-name"]')).toBeVisible();
  });

});