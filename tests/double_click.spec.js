import{test,expect}from "@playwright/test";

test("doubleclick ",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.getByRole("button",{name:"Copy Text"}).dblclick();
  await page.waitForTimeout(5000);
}); 