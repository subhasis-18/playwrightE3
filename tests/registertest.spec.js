import { test, expect } from "@playwright/test";

test("register by url", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");
  await page.locator(".ico-register").click();
  await page.locator("#gender-male").check();
  await page.locator("#FirstName").fill("subhasis");
  await page.locator("#LastName").fill("mandal");
  await page.locator("#Email").fill("subhasismandal@gmail.com");
  await page.locator("#Password").fill("subhasis123");
  await page.locator("#ConfirmPassword").fill("subhasis123");
  await page.locator("#register-button").click();
  await page.waitForTimeout(5000);

  await page .locator(".ico-login").click();
  await page.locator("#Email").fill("subhasismandal@gmail.com");
  await page.locator("#Password").fill("subhasis123");
  await page.locator(".button-1.login-button").click();

  



});