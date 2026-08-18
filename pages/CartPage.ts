import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async removeItem(productName: string) {
    const item = this.cartItems.filter({ hasText: productName });
    await item.locator('[data-test^="remove"]').click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  getItemByName(name: string) {
    return this.cartItems.filter({ hasText: name });
  }
}
