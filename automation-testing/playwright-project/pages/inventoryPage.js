// @ts-check
const { expect } = require("@playwright/test");

class InventoryPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.buttonAddToCart = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]',
    );
    this.cartBadge = page.locator(".shopping_cart_badge");
    this.buttonRemoveToCart = page.locator(
      '[data-test="remove-sauce-labs-backpack"]',
    );
  }

  async addProductToCart() {
    await this.buttonAddToCart.click();
  }
  async verifyProductAddedToCart() {
    await expect(this.cartBadge).toHaveText("1");
  }
  async removeProductToCart() {
    await this.buttonRemoveToCart.click();
  }
  async verifyProductRemovedFromCart() {
    await expect(this.cartBadge).not.toBeVisible();
  }
}

module.exports = { InventoryPage };
