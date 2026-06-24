// import { test, expect } from "@playwright/test";
// import * as XLSX from "xlsx";

// const xlsxFilepath = "testData/testData.xlsx";

// const workbook = XLSX.readFile(xlsxFilepath);
// const sheetName = workbook.SheetNames[0];
// const worksheet = workbook.Sheets[sheetName];

// const loginData = XLSX.utils.sheet_to_json(worksheet);

// for(let data of loginData){
//   test(`webshop login test for ${data.email}`, async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/");
//     await page.locator(".ico-login").click();
//     await page.locator("#Email").fill(data.email);
//     await page.locator("#Password").fill(data.password);
//     await page.locator(".login-button").click();
//     // let logged = await page.getByRole("link" , {name : "Log out"});
//     // expect(logged).toHaveText("Log out");
    

// });
// };

import { test, expect } from "@playwright/test";
import * as XLSX from "xlsx";

// Excel file path
const xlsxFilepath = "testData/testData.xlsx";

// Read workbook
const workbook = XLSX.readFileSync(xlsxFilepath);

// Get first sheet
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

// Convert sheet data to JSON
const loginData = XLSX.utils.sheet_to_json(worksheet);

// Print data to verify
console.log(loginData);

for (const data of loginData) {
  test(`WebShop Login Test - ${data.email}`, async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");

    await page.locator(".ico-login").click();

    await page.locator("#Email").fill(String(data.email));

    await page.locator("#Password").fill(String(data.password));

    await page.locator(".login-button").click();
  });
}