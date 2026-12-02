const {test, expect} = require('@playwright/test');

//test case
test('@Web browser context playwright test', async ({browser})=>
{  
     
     const context = await browser.newContext();
     const page = await context.newPage();
    
     const userName = page.locator("input#username");
     const signIn = page.locator("#signInBtn");
     const cardTitles = page.locator(".card-body a");

     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

     console.log(await page.title());

     await userName.fill("sam");
     await page.locator("[type='password']").fill("Learning@830$3mK2");
     await signIn.click();

     console.log(await page.locator("[style*='block']").textContent());
     await expect(page.locator("[style*='block']")).toContainText("Incorrect");

     //to erase the 1st textfield we use
     await userName.fill("");
     //after wiped out we enter the correct username
     await  userName.fill("rahulshettyacademy");
     await signIn.click();

        //we want to get the name of the product that are same locator that y 
        //are using first() or  nth(0)
     console.log(await cardTitles.first().textContent());
     console.log(await cardTitles.nth(1).textContent());
    
      const allTitles = await cardTitles.allTextContents();       
      console.log(allTitles);




    





});

test('UI controls', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    // const userName = page.locator("input#username");
    // const signIn = page.locator("#signInBtn");
    const documentLink = page.locator("[href*='documents-request']");
    const dropdown = page.locator("select.form-control");
   await dropdown.selectOption("consult");

   await page.locator(".radiotextsty").last().click();
   await page.locator("#okayBtn").click();
     
   console.log(await page.locator(".radiotextsty").last().isChecked());
   await expect(page.locator(".radiotextsty").last()).toBeChecked();
  
  await page.locator("#terms").click();
  await expect(page.locator("#terms")).toBeChecked();
await page.locator("#terms").uncheck();
 expect(await page.locator("#terms").isChecked()).toBeFalsy();

await expect(documentLink).toHaveAttribute("class","blinkingText");
await expect(page.locator("[target='_blank']").last()).toHaveAttribute("class","blinkingText");


 // await page.pause();

});


test('child page test',async({browser})=>
{
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const documentLink = page.locator("[href*='documents-request']");
   const userName = page.locator("input#username");


   const [newPage] = await Promise.all(
  [ context.waitForEvent('page'),  //listen to the new page. pending,rejected,fullfill
   documentLink.click(), //new page is opened
  ])
    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
   //  console.log(domain);

    await userName.fill(domain);
   //  await page.bringToFront();  // Bring original page to the front
    console.log(await userName.inputValue());





   //  await page.pause();

    

});