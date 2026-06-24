
//for simple alert

import{test,expect}from "@playwright/test";

test("simple alert",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  page.on("dialog",async(dialog)=>{
    await dialog.accept();
  });
  await page.locator("#alertBtn").click();
}); 

//for confirmation alert

test("confirmation alert",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  page.on("dialog",async(dialog)=>{
    await dialog.dismiss();
  });
  await page.locator("#confirmBtn").click();
});

//for prompt alert


test("prompt alert",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  page.on("dialog",async(dialog)=>{
    await dialog.accept("Done By Bharat Sir");
  });
  await page.locator("#promptBtn").click();
  
});
