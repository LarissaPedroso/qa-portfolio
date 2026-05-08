const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/loginPage");
const { InventoryPage } = require("../pages/inventoryPage");

test("addProductToCart", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.acessar();
  await loginPage.login("standard_user", "secret_sauce");

  await inventoryPage.addProductToCart();

  await inventoryPage.verifyProductAddedToCart();

  await inventoryPage.removeProductToCart();

  await inventoryPage.verifyProductRemovedFromCart();
});
