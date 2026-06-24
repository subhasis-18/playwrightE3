
// Syntax 1
import{test,expect}from "@playwright/test";

//Syntax 2
//const {test,expect}=require("@playwright/test");

test("handling keyboard",async({page})=>{
  await page.goto("https://gotranscript.com/text-compare");
  await page.getByPlaceholder(`Paste one version of the text here.`).fill("hi this is playwright automation");
  await page.keyboard.press("Control+A");
  await page.keyboard.press("Control+C");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Control+V");
  await page.waitForTimeout(5000);

}); 