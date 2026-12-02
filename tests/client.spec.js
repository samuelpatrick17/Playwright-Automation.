const {test, expect} = require('@playwright/test');

//test case
test('browser context playwright test', async ({page})=>
{  
    
     const password =  page.locator("[type='password']");
     const login = page.locator("#login");

     await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
     console.log(await page.title());
     await page.locator("#userEmail").fill("sampatrick441@gmail.com");
     await password.fill("Samuel200");
     await login.click();

     console.log(await page.locator("[role='alert']").textContent());
     await expect(page.locator("[role='alert']")).toContainText("Incorrect email or password.");

     await password.fill("");
     await password.fill("Samuel2002");
     await login.click();
     
    //  await page.waitForLoadState("networkidle");
     await page.locator(".card-body b").first().waitFor();
     const titles = await page.locator(".card-body b").allTextContents();
     console.log(titles);
     


   
   



});