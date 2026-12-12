import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pageObjects/ui/LoginPage';
import { ProductsPage } from '../../pageObjects/ui/ProductsPage';
import { Logger } from '../../utils/Logger';

test.describe('Saucedemo Exploratory Scenarios @exploratory', () => {

  test('problem_user exhibits broken product images on inventory page @ui @exploratory', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await Logger.logStep('Step 1: Clear cookies and navigate to login page');
    await page.context().clearCookies();
    await loginPage.navigate();

    await Logger.logStep('Step 2: Log in as problem_user');
    await loginPage.login(
      process.env.PROBLEM_USER || 'problem_user',
      process.env.PASSWORD || 'secret_sauce'
    );
    await expect(page).toHaveURL(/inventory\.html/);

    await Logger.logStep('Step 3: Verify all product images point to the same broken placeholder image');
    const imageSources = await productsPage.itemImages.evaluateAll(imgs =>
      imgs.map(img => img.getAttribute('src') || '')
    );
    expect(imageSources.length).toBe(6);
    expect(new Set(imageSources).size, 'Expected problem_user to display identical broken image across products').toBe(1);
    expect(imageSources[0]).toContain('sl-404');
  });

  test('performance_glitch_user experiences noticeable login latency @ui @exploratory', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await Logger.logStep('Step 1: Clear cookies and navigate to login page');
    await page.context().clearCookies();
    await loginPage.navigate();

    await Logger.logStep('Step 2: Measure login duration for performance_glitch_user');
    const startTime = Date.now();
    await loginPage.login(
      process.env.PERFORMANCE_GLITCH_USER || 'performance_glitch_user',
      process.env.PASSWORD || 'secret_sauce'
    );
    await expect(page).toHaveURL(/inventory\.html/);
    const elapsedMs = Date.now() - startTime;

    await Logger.logStep('Step 3: Verify login latency exceeds normal threshold (> 3000ms)');
    expect(elapsedMs, `Expected login latency > 3000ms, got ${elapsedMs}ms`).toBeGreaterThan(3000);
  });

});
