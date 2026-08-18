import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { users, customerInfo } from '../../fixtures/testData';

test.describe('Checkout', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.checkout();
  });

  test('should proceed to order review after filling customer info', async ({ page }) => {
    await checkoutPage.fillCustomerInfo(
      customerInfo.firstName,
      customerInfo.lastName,
      customerInfo.postalCode
    );
    await expect(page).toHaveURL('/checkout-step-two.html');
  });

  test('should show error when first name is missing', async ({ page }) => {
    await checkoutPage.fillCustomerInfo('', customerInfo.lastName, customerInfo.postalCode);
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText('First Name is required');
  });

  test('should show error when postal code is missing', async ({ page }) => {
    await checkoutPage.fillCustomerInfo(customerInfo.firstName, customerInfo.lastName, '');
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText('Postal Code is required');
  });

  test('should complete order and show success message', async () => {
    await checkoutPage.fillCustomerInfo(
      customerInfo.firstName,
      customerInfo.lastName,
      customerInfo.postalCode
    );
    await checkoutPage.finish();
    await expect(checkoutPage.successHeader).toHaveText('Thank you for your order!');
  });
});
