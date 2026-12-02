const {test, expect} = require('@playwright/test');

let webContext;

test.beforeAll( async({browser})=>
  {
    const context = await  browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("sampatrick441@gmail.com");
    await page.locator("[type='password']").fill("Samuel2002");
    await page.locator(".btn").click();
    await page.locator(".card-body b").first().waitFor();
    await context.storageState({path : 'state.json'})
    webContext = await browser.newContext({storageState : 'state.json'})    

})








test('pra test ',async()=>
{

    const page = await webContext.newPage();

    const productName = "ZARA COAT 3";
    const product = await page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const titles = await page.locator(".card-body b").allTextContents();  
    console.log(titles);
    const count =await product.count();
    for(let i=0; i<count; ++i)
    {
       if(await product.nth(i).locator("b").textContent() === productName)
       {
        //add to cart
        await product.nth(i).locator("text= Add To Cart").click();
        break;

       }

    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    // await expect(page.locator("h3:has-text('ZARA COAT 3')")).toBeVisible();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    await expect(bool).toBeTruthy();

    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind");

    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionCount = await dropdown.locator("[type='button']").count();
     for(let i=0; i<optionCount; ++i )
     {
       const text = await dropdown.locator("[type='button']").nth(i).textContent();
       if(text === " India")
       {
        await dropdown.locator("[type='button']").nth(i).click();
        break;

       }
     }
     await page.locator(".input.ddl").first().selectOption("10");
     await page.locator(".input.ddl").last().selectOption("17");
    
     await page.locator(".field.small").filter({hasText:"CVV Code "}).locator("input").fill("Gods love never ever fails");
     await page.locator(".field").filter({hasText:"Name on Card "}).locator(".input.txt").fill("God is Greater");
     await page.locator(".field.small").filter({hasText:"Apply Coupon "}).locator("[name='coupon']").fill("i love u god");
     await page.locator(".action__submit ").click();
     await expect(page.locator(".hero-primary")).toContainText(" Thankyou for the order. ");
     const orderID = await page.locator(".em-spacer-1 label").last().textContent();
     console.log(orderID);
     await page.locator("button[routerlink*='/myorders']").click();


     await page.locator("tbody tr").first().waitFor();
     const order1 = page.locator("tbody tr");

     const order2 = await order1.count();
     console.log(order2);
     for(let i=0; i<order2; ++i)
     {
       const neworderID= await order1.nth(i).locator("th").textContent();
       if(orderID.includes(neworderID))
       {
        await order1.nth(i).locator(".btn-primary").click();
        break;
       }
     }
    
    //  await page.pause();
     await page.locator(".col-text.-main").waitFor();
     const neworderID1 = await page.locator(".col-text.-main").textContent();
     await expect(orderID.includes(neworderID1)).toBeTruthy();

     

      
     
      
})