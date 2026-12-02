const {test, expect} = require('@playwright/test');

test('prac test',async({page})=>{

   const email = "sampatrick441@gmail.com";
   const productName = "iphone 13 pro";
   const product =  page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.getByPlaceholder("email@example.com").fill(email); 
   await page.getByPlaceholder("enter your passsword").fill("Samuel2002");
   await page.getByRole("button",{name:'Login'}).click();

   await page.locator(".card-body").first().waitFor();
  

   await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:' Add To Cart'}).click();

   await page.getByRole("listitem").getByRole("button",{name:'Cart'}).click();
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();

  
   await page.getByRole("button",{name:'Checkout'}).click();

   
   await expect(page.locator(".mt-5 label")).toHaveText(email);
   await page.getByPlaceholder("Select Country").pressSequentially("ind",{delay:150});
   await page.getByRole("button",{name:' India'}).nth(1).click();

   
    
   await page.getByText("PLACE ORDER").click();

   await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
   //   const ordertext = await page.getByText("6adaff25a90a419aa8235afe").textContent();
   //   console.log(ordertext);
      const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
       console.log(orderId);     
   await page.getByRole("button",{name:'ORDERS'}).click();

    await page.locator("tbody").waitFor();

    await page.locator("tbody tr").filter({hasText:'6adaff25a90a419aa8235afe'}).getByRole("button",{name:'View'}).click();
  const order1 = await page.getByText("6adaff25a90a419aa8235afe").textContent();

     await expect(orderId.includes(order1)).toBeTruthy();
})