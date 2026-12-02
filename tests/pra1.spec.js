const {test, expect} = require('@playwright/test');

test('practice test',async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
   
    const emial = "sampatrick441@gmail.com";
    const productName = "ZARA COAT 3";
    const product =  page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill(emial);
    await page.locator("[type='password']").fill("Samuel2002");
    await page.locator(".btn.btn-block.login-btn").click();

    await page.locator(".card-body b").first().waitFor();
    console.log(await page.locator(".card-body b").allTextContents());


    const count = await product.count();

    for(let i=0; i<count; ++i)
    {
       if(await product.nth(i).locator("b").textContent() === productName)
       {
        //add to cart and click the cart
         await product.nth(i).locator("text= Add To Cart").click();
         break;
       }
    }
   
       await page.locator("[routerlink*='cart']").click();
       await page.locator("div li").first().waitFor();
       const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
       await expect(bool).toBeTruthy();

       await page.locator("text=Checkout").click();

       await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay: 150 });

       const dropDown = page.locator(".ta-results");
       await dropDown.waitFor();
       const optionCount = await dropDown.locator("button").count();

       for(let i=0; i<optionCount; ++i)
       {
         const text = await dropDown.locator("button").nth(i).textContent();
          if(text ===  " India")
          {
            // click the option
            await dropDown.locator("button").nth(i).click();
            break;
          }

       }
       
       await page.locator(".input.ddl").first().selectOption("04");
       await page.locator(".input.ddl").nth(1).selectOption("31");
       await page.locator(".field.small").filter({hasText:"CVV Code "}).locator("input").fill("god is great");
    //    await page.locator(".field.small input").first().fill("god is great");
       await page.locator(".field").filter({hasText:"Name on Card "}).locator("input").fill("god is love");
       await page.locator(".field.small").filter({hasText:"Apply Coupon "}).locator("[type='text']").fill("I love u Dad");
    //    await page.locator("[name='coupon']").fill("I love u Dad");


      await expect(page.locator(".mt-5 label")).toHaveText(emial);
      await page.locator(".action__submit ").click();
      await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. "); 
      const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
       console.log(orderId);
       
    //   await page.pause();


    await page.locator("button[routerlink*='myorders']").click();
 
     await page.locator("tbody").waitFor();
    const order = await page.locator("tbody tr");

    const orderCount = await order.count();

    for(let i=0; i<orderCount; ++i)
    {
        const newOrder = await order.nth(i).locator("th").textContent();
        if(orderId.includes(newOrder))
        {
            await order.nth(i).locator("button").first().click();
            break;
        }
    }
    await page.locator(".col-text.-main").waitFor();
   const orderIdDetails = await page.locator(".col-text.-main").textContent();
   await expect(orderId.includes(orderIdDetails)).toBeTruthy();

   







})