const {test,expect}  = require('@playwright/test');

const BASE_URL= "https://eventhub.rahulshettyacademy.com";
const Email = "sam@email.com";
const Password = "Godisgood1!";

test('login', async({page})=>

{
  
  await page.goto(`${BASE_URL}/login`);
 
  await page.locator("[placeholder='you@email.com']").fill(Email);
  await page.locator("#password").fill(Password);
  await page.locator("#login-btn").click();
  await page.g
  await expect(page.getByRole("link",{name:'Browse Events →'})).toBeVisible();
  await expect(page.getByRole("button",{name:'My Bookings'})).toBeVisible();

 await page.goto(`${BASE_URL}/events`)
}


)