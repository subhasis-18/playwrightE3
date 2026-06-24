import{test,expect}from "@playwright/test";

//type 1 --> visible part of the screen will be taken as screenshot

test("screenshot 1",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.screenshot({path:"page.png"});
    await page.waitForTimeout(5000);
});      

//type 2 --> full page screenshot will be taken 
test("screenshot 2 ",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.screenshot({path:"page1.png",fullPage:true});   
    await page.waitForTimeout(5000);

}); 

test("screenshot 3 ",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator('img[alt="Tricentis Demo Web Shop"]').screenshot({path:"page2.png"});   
    await page.waitForTimeout(5000);

}); 