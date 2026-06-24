import{test,expect}from "@playwright/test";

test("select multiple options ",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.selectOption('#colors',["red","yellow","green"]);
  await page.waitForTimeout(10000);
}); 