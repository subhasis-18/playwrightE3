
// Syntax 1
import{test,expect}from "@playwright/test";

//Syntax 2
//const {test,expect}=require("@playwright/test");

test("child page test",async({browser})=>{
  const context=await browser.newContext();
  const page=await context.newPage();
  await page.goto("https://testautomationpractice.blogspot.com/");
  const pagePromise=context.waitForEvent("page"); //wait for new tab to open
  await page.locator(`button[onclick="myFunction()"]`).click();
  const childPage=await pagePromise;
  await childPage.locator(`input[class="gsc-input"]`).fill("subhasis");
  await page.waitForTimeout(5000);
}); 