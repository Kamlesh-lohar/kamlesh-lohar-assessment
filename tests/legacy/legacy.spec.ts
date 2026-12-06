import { test, expect } from '@playwright/test';

// FIX 1: Removed shared state `let cartCount = 0;` which causes flakiness in parallel execution.
// Each test should manage its own state.

test.describe('legacy suite - FIXED', () => {
  
  test('login works', async ({ page }) => {
    // FIX 2: Using baseURL from config instead of hardcoded URL
    await page.goto('/');
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    // FIX 3: Removed page.waitForTimeout(3000) (anti-pattern). Playwright waits automatically.
    await expect(page.locator('.title')).toBeVisible();
  });

  test('add item to cart', async ({ page }) => {
    await page.goto('/');
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    
    // FIX 4: Replaced brittle XPath with better locators.
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    const badge = page.locator('.shopping_cart_badge');
    await expect(badge).toHaveText('1');
  });

  test('cart has two items', async ({ page }) => {
    await page.goto('/');
    await page.fill('[data-test="username"]', 'performance_glitch_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    
    // FIX 5: Use specific locators instead of generic nth buttons
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    await page.goto('/cart.html');
    const items = page.locator('.cart_item');
    await expect(items).toHaveCount(2);
  });

  test('sort by price low to high', async ({ page }) => {
    await page.goto('/');
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    
    await page.selectOption('[data-test="product-sort-container"]', 'lohi');
    
    const prices = page.locator('.inventory_item_price');
    await expect(prices).toHaveCount(6);
    
    const firstPrice = await prices.first().innerText();
    expect(firstPrice).toBe('$7.99');
    expect(await prices.nth(1).innerText()).toBe('$9.99');
  });
});
