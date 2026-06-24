
// Syntax 1
import{test,expect}from "@playwright/test";

//Syntax 2
//const {test,expect}=require("@playwright/test");

test("handling iframes",async({page})=>{
  await page.goto("https://ui.vision/demo/iframes");
  const innerFrame=await page.frame({url:"https://docs.google.com/forms/d/e/1FAIpQLScP-K8zi-9ar0MCq93D3VIFhegSNPveBfdLqiMfTYR9Q1iSKQ/viewform?embedded=true"});
  await innerFrame.locator(".Id5V1").nth(1).click();
  await innerFrame.locator("#i27").click();
  await innerFrame.getByRole('button', { name: 'Next' }).click();
  await innerFrame.locator(`input[class="whsOnd zHQkBf"]`).fill("i am subhasis");
  await innerFrame.locator(`textarea[class="KHxj8b tL9Q4c"]`).fill("i am subhasis from testing")
  await page.waitForTimeout(5000);


}); 