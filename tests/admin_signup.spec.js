import{test,expect}from "@playwright/test";

test("Admin Signup",async({page})=>{
  await page.goto("https://www.shoppersstack.com/admin-signup");
  await page.locator(`input[id="First Name"]`).fill("Subhasis");
  await page.locator(`input[id="Last Name"]`).fill("Mandal");
  await page.locator("#Male").click();
  await page.locator(`input[id="Phone Number"]`).fill("1234567890");
  await page.locator(`input[id="Email Address"]`).fill("subhasismanda@gmail.com");
  await page.locator(`input[id="Password"]`).fill("Subhasis@1");
  await page.locator(`input[id="Confirm Password"]`).fill("Subhasis@1");
  await page.locator(`select[id="Country"]`).selectOption("India");
  await page.locator(`select[id="State"]`).selectOption("Karnataka");
  await page.locator(`select[id="City"]`).selectOption("Bengaluru");
  //await page.locator(`button[id="Disabled Register"]`).click();
  await page.getByRole("button",{name:"Register"}).click();

  //await page.waitForSelector('.Toastify__toast-body'); 
 
  let message =  await page.locator('.Toastify__toast-body'); 

  expect(message).toHaveText("Given Email ID or Phone number already used"); 

  
  await page.waitForTimeout(5000);
}); 