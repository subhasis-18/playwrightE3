import {test,expect}from"@playwright/test";
test("morden locators",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.getByRole("link", { name: "Log in" }).click();
  await page.getByLabel("Email:").fill("subhasismandal@gmail.com");
  await page.getByLabel("Password:").fill("subhasis123");
  await page.getByRole("button", {name:"Log in"}).click();
  //
  let loggedIn = await page.locator(".ico-logout");
  expect (loggedIn).toHaveText("Log out");

  await page.getByRole("link", {name:"Log out"}).click();
  let loggedOut = await page.locator(".ico-login");
  await expect (loggedOut).toHaveText("Log in");

  
  await page.locator("#small-searchterms").fill("gift card");
  await page.getByRole("button", {name:"Search"}).click();
  let cardName = await page.getByRole("link", {name:"$100 Physical Gift Card"}).last();
  expect(cardName).toHaveText("$100 Physical Gift Card");
  await page.waitForTimeout(10000);
  
});