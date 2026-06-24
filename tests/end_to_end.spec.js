import {test,expect}from"@playwright/test";
test("end to end test",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login");
    await page.locator(".ico-login").click();
    await page.locator("#Email").fill("subhasismandal@gmail.com");
    await page.locator("#Password").fill("subhasis123");
    await page.locator(".login-button").click();
    await page.locator(`a[href="/books"]`).first().click();
    await page.locator("#products-orderby").selectOption("Price: High to Low");
    await page.locator("#products-pagesize").selectOption("12");
    await page.locator("#products-viewmode").selectOption("List");
    await page.locator('h2 a[href="/health"]').click();
    await page.locator("#add-to-cart-button-22").click();
    await page.locator(".cart-label").filter({hasText:"Shopping Cart"}).click();
    await page.locator("#CountryId").selectOption("India");
    await page.locator("#ZipPostalCode").fill("560011");
    await page.locator("#termsofservice").click();
    await page.locator("#checkout").click();
    await page.locator("#BillingNewAddress_Company").fill("qspiders");
    await page.locator("#BillingNewAddress_CountryId").selectOption("India");
    await page.locator("#BillingNewAddress_City").fill("Bangalore");
    await page.locator("#BillingNewAddress_Address1").fill("BTM");
    await page.locator("#BillingNewAddress_ZipPostalCode").fill("560076");
    await page.locator("#BillingNewAddress_PhoneNumber").fill("9876543210");
    await page.locator("#BillingNewAddress_FaxNumber").fill("08012345678");
    await page.locator(".new-address-next-step-button").first().click();
    await page.waitForTimeout(10000);
    

});





// import {test,expect}from"@playwright/test";   
// test("end to end test",async({page})=>{
//     await page.goto("https://www.shoppersstack.com/");
//     await page.locator("#loginBtn").click();
//     await page.locator("#Email").fill("subhasismandal@gmail.com");
//     await page.locator("#Password").fill("Subha@123");
//     await page.locator("#Login").click();

//     await page.locator('img[src="/static/media/men.77f063526a0f08ad75e8.webp"]').click();
//     await page.locator(".featuredProducts_footerLeft__PmkNa").filter({hasText:"nike"}).first().click();
//     await page.locator(".ProductDisplay_buyNow__4fwjt").click();
//     await page.waitForTimeout(5000);
// });