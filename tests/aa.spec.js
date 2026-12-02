const {test, expect} = require('@playwright/test');
const console = require('node:console');
const { request } = require('node:http');
test('login page test', async({browser})=>
{
   const context = await browser.newContext();
   const page = await context.newPage();
//    page.route('**/**.css',route=> route.abort());
    //  page.route('**/*.{jpg,png,jpeg}',route=> route.abort());
    page.on('request',request=> console.log(request.url()));
    page.on('response', response=> console.log(response.url(), response.status()))
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   console.log(await page.title());
   const userName = page.locator("#username");
   const signIn = page.locator("#signInBtn");

   await userName.fill("samuel");
   await page.locator("[name ='password']").fill("Learning@830$3mK2");
   await signIn.click();

   console.log(await page.locator("[style*='block']").textContent());
   await expect(page.locator("[style*='block']")).toContainText("Incorrect");

   await userName.fill("");
   await userName.fill("rahulshettyacademy");
   await signIn.click();
//    console.log(await page.locator(".card-body a").first().textContent());
    await page.locator(".card-body a").first().waitFor();
    console.log(await page.locator(".card-body a").allTextContents());
    // await page.pause();
   














});