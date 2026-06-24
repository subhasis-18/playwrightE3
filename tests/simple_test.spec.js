import{test,expect}from "@playwright/test";

test("simple test",async({page})=>{
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator(`#userEmail`).fill("subhasismanda@gmail.com");
  await page.locator(`#userPassword`).fill("Subhasis@1234");
  await page.locator("#login").click();
  // await page.locator(`button[class="btn w-10 rounded"]`).nth(0).click();

  await page.locator(".card-body").filter({hashtext:"ADIDAS ORIGINAL"}).getByRole("button" , {name:" Add To Cart"})

  await page.waitForTimeout(5000);
 
}); 