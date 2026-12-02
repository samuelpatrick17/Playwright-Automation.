const {test, expect, request} = require('@playwright/test');
const loginPayLoad = {userEmail:"sampatrick441@gmail.com",userPassword:"Samuel2002"}
const orderPayLoad = {"orders":[{country:"Australia",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
let token;
let orderID;
test.beforeAll( async()=>{

         const apiContext = await request.newContext();
         const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
          {
            data: loginPayLoad
             
         })
            //    status code 200,201,....299
        await expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson = await  loginResponse.json();
        token = loginResponseJson.token;
        console.log(token);

           const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
              data:orderPayLoad,
              headers:
              {
                'Authorization' : token,
                'Content-Type' : 'application/json'

              }

           })
        const orderResponeJson =  await orderResponse.json();
          console.log(orderResponeJson);
         orderID = await orderResponeJson.orders[0];  
         console.log(orderID);
                 
        


})




test('pra test ',async({page})=>
{
  await page.addInitScript(value=>
  {
    window.localStorage.setItem('token',value)

  },token);
   
  await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

  
    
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
