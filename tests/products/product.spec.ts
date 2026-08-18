import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { users } from '../../fixtures/testData';

test.describe('Products', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('should display 6 products on inventory page', async () => {
    await expect(inventoryPage.productList).toHaveCount(6);
  });

  test('should sort products by price from low to high', async ({ page }) => {
    await inventoryPage.sortProducts('lohi');
    const prices = await page.locator('.inventory_item_price').allTextContents();
    const parsed = prices.map((p) => parseFloat(p.replace('$', '')));
    expect(parsed).toEqual([...parsed].sort((a, b) => a - b));
  });

  test('should open product detail page when clicking product name', async ({ page }) => {
    await inventoryPage.openProductDetail('Sauce Labs Backpack');
    await expect(page).toHaveURL(/inventory-item/);
    await expect(page.locator('.inventory_details_name')).toContainText('Sauce Labs Backpack');
  });

  test('should add product to cart from inventory page', async () => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge()).toHaveText('1');
  });
});
