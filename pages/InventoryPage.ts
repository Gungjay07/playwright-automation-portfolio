import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly productList: Locator;
  readonly sortDropdown: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productList = page.locator('.inventory_item');
    this.sortDropdown = page.locator('select.product_sort_container');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async addProductToCart(productName: string) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await product.locator('[data-test^="add-to-cart"]').click();
  }

  async openProductDetail(productName: string) {
    await this.page.locator('.inventory_item_name').filter({ hasText: productName }).click();
  }

  async sortProducts(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  async goToCart() {
    await this.cartLink.click();
  }

  cartBadge() {
    return this.page.locator('.shopping_cart_badge');
  }
}
