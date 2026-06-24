
//for single file upload
const { test, expect } = require("@playwright/test");

test.skip("Upload File", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.locator("#singleFileInput").setInputFiles("D:\\1ST ANNUAL BADMINTON    TOURNAMENT 2025.pdf");
  await page.waitForTimeout(5000);
});

test.only("Upload Multiple Files",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.locator("#multipleFilesInput").setInputFiles("D:\\1ST ANNUAL BADMINTON    TOURNAMENT 2025.pdf","D:\\JAVA Practice Question-2 (4).pdf");
  await page.waitForTimeout(5000);
});

// import{test,expect}from "@playwright/test";

/*test("Upload Files",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.locator("#singleFileInput").setInputFiles("D:\\1ST ANNUAL BADMINTON    TOURNAMENT 2025.pdf");

  await page.waitForTimeout(10000);
}); */

//for multiple file upload

// test("Upload Multiple Files",async({page})=>{
//   await page.goto("https://testautomationpractice.blogspot.com/");
//   await page.locator("#multipleFilesInput").setInputFiles("D:\\1ST ANNUAL BADMINTON    TOURNAMENT 2025.pdf","D:\\JAVA Practice Question-2 (4).pdf");

//   await page.waitForTimeout(10000);
// });