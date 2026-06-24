import{test,expect}from "@playwright/test";

test("Drag and Drop",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.dragAndDrop("#draggable", "#droppable");
  await page.waitForTimeout(10000);
}); 

//method 2
test("Drag and Drop 2",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  const source = page.locator("#draggable");
  const target = page.locator("#droppable");
  await source.dragTo(target);
  await page.waitForTimeout(10000);
}); 
//method 3
test("Drag and Drop 3",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  const source = page.locator("#draggable");
  const target = page.locator("#droppable");

  await source.hover();
  await page.mouse.down();
  await target.hover();
  await page.mouse.up();
  
  await page.waitForTimeout(10000);
}); 