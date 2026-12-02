const {test, expect, request} = require('@playwright/test');
const {APIUtils1} =require('../utils/APIUtils1')
const loginPayLoad ={userEmail:"sampatrick441@gmail.com",userPassword:"Samuel2002"}
const orderPayLoad={"orders":[{country:"Australia",productOrderedId:"6960ea76c941646b7a8b3dd5"}]}

let response;
test.beforeAll('beforeAll', async({browser})=>{
  
    // const context =  await browser.newContext()



      const apiContext =  await request.newContext();

      const apiutils = new APIUtils1(apiContext,loginPayLoad)
      response = await apiutils.createOrder(orderPayLoad)
 

});

   


test.beforeEach( ()=>
{



})



test('place order ',async({page})=>
{


     page.addInitScript(value =>

      {

        window.localStorage.setItem('token',value)

      },response.token)


    // await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    // await page.locator("#userEmail").fill("sampatrick441@gmail.com");
    // await page.locator("[type='password']").fill("Samuel2002");
    // await page.locator(".btn").click();
    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");
 
     await page.locator("button[routerlink*='/myorders']").click();


     await page.locator("tbody tr").first().waitFor();
     const order1 = page.locator("tbody tr");

     const order2 = await order1.count();
     console.log(order2);
     for(let i=0; i<order2; ++i)
     {
       const neworderID= await order1.nth(i).locator("th").textContent();
       if(response.orderID.includes(neworderID))
       {
        await order1.nth(i).locator(".btn-primary").click();
        break;
       }
     }
    
    //  await page.pause();
     await page.locator(".col-text.-main").waitFor();
     const neworderID1 = await page.locator(".col-text.-main").textContent();
    
     await expect(response.orderID.includes(neworderID1)).toBeTruthy();

     

      
     
      
})