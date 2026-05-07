const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/loginPage");

test("login com sucesso", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.acessar();
  await loginPage.login("standard_user", "secret_sauce");

  await expect(page).toHaveURL(/inventory/);
});

test("login com erro", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.acessar();
  await loginPage.login("standard_user", "wrong_password");

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});
