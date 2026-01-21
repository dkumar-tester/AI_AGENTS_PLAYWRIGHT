// @ts-check
import { test, expect } from '@playwright/test';

test('SauceDemo login and add to cart', async ({ page }) => {
  // Navigate to the SauceDemo login page
  await page.goto('https://www.saucedemo.com/');

  // Enter username 'standard_user' into the username field
  await page.fill('#user-name', 'standard_user');

  // Enter password 'secret_sauce' into the password field
  await page.fill('#password', 'secret_sauce');

  // Click the 'Login' button
  await page.click('#login-button');

  // Verify that the user is redirected to the products page (URL contains '/inventory.html')
  await expect(page).toHaveURL(/.*inventory\.html/);

  // Locate a product (e.g., 'Sauce Labs Backpack')
  const backpack = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });

  // Click the 'Add to cart' button for the selected product
  await backpack.locator('button').click();

  // Click the shopping cart icon in the top right corner
  await page.click('.shopping_cart_link');

  // Verify that the user is redirected to the cart page (URL contains '/cart.html')
  await expect(page).toHaveURL(/.*cart\.html/);

  // Verify that the previously added product ('Sauce Labs Backpack') is present in the cart
  await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack');

  // Verify the quantity of the product is '1'
  await expect(page.locator('.cart_quantity')).toHaveText('1');
});