
// Syntax 1
import{test,expect}from "@playwright/test";

//Syntax 2
//const {test,expect}=require("@playwright/test");

test("child page test",async({browser})=>{
  const context=await browser.newContext();
  const page=await context.newPage();
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  await page.locator(`input[name="username"]`).fill(" Admin")
  await page.locator(`input[name="password"]`).fill("admin123");
  await page.getByRole(`button`, { name: ' Login ' }).click();
  await page.screenshot({path:"home.png"});

  const pagePromise=context.waitForEvent("page"); //wait for new tab to open
  await page.locator(`a[href="http://www.orangehrm.com"]`).click();
  const childPage=await pagePromise;
  await childPage.locator(`#Form_submitForm_EmailHomePage`).fill("subhasismandal@gmail.com");
  await childPage.screenshot({path:"fullpage.png",fullPage:true});
  await page.waitForTimeout(5000);
}); 