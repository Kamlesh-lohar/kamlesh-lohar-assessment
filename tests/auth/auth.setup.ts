import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../../pageObjects/ui/LoginPage';
import path from 'path';

const authFile = path.join(__dirname, '../../playwright/.auth/user.json');

setup('authenticate as standard_user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.navigate();
  await loginPage.login(
    process.env.STANDARD_USER || 'standard_user', 
    process.env.PASSWORD || 'secret_sauce'
  );

  // Verify login was successful by checking if products title is visible
  await expect(page.locator('.title')).toHaveText('Products');

  // End of authentication steps.
  await page.context().storageState({ path: authFile });
});
