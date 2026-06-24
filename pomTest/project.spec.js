import {test,expect}from"@playwright/test";
import {login} from "./login";
import {cart} from "./cart_page";

test("pom test framework",async({page})=>{
  const newLogin = new login(page);
  await newLogin.gotoPage();
  await newLogin.loginPage('subhasismandal@gmail.com','subhasis123') ;
  const cartPage = new cart(page);
  await cartPage.addBookCart('Health Book')
  await page.waitForTimeout(5000);
});