import {test,expect}from"@playwright/test";
test("end to end test",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login");
    await page.locator(".ico-login").click();
    await page.locator("#Email").fill("subhasismandal@gmail.com");
    await page.locator("#Password").fill("subhasis123");
    await page.locator(".login-button").click();

    await page.context().storageState({path:'auth.json'});
});