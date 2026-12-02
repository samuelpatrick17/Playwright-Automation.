const {test,expect, mergeTests} = require('@playwright/test');

// test.describe.configure({mode:'parallel'});
// test.describe.configure({mode:'serial'});
test('@Web popupValidatio ',async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://www.google.com");
    // await page.goBack();
    // await page.goForward();

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();


    page.on('dialog',dialog => dialog.accept());
    page.locator("#confirmbtn").click();
    await page.locator("#mousehover").hover();




   const framePage = page.frameLocator("#courses-iframe");
   await framePage.locator("li a[href*='lifetime-access']:visible").click();
   const  text = await framePage.locator(".text h2").textContent();
   console.log(text);
   console.log(text.split(" ")[1]);

})
test('@Web screenshot ', async({page})=>{

     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
     await page.locator("#displayed-text").screenshot({path:'partialScrrenshot.png'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path: 'screeshot.png'});
    await expect(page.locator("#displayed-text")).toBeHidden();
})
test('Visual Testing', async({page})=>{

    await page.goto("https://flightware.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
    

})