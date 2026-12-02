const {test, expect, request} = require('@playwright/test');
const {APIUtils1} =require('../utils/APIUtils1');
const { json } = require('node:stream/consumers');
const loginPayLoad ={userEmail:"sampatrick441@gmail.com",userPassword:"Samuel2002"}
const orderPayLoad={"orders":[{country:"Australia",productOrderedId:"6960ea76c941646b7a8b3dd5"}]}
const fakePayLoadOrders ={data:[],message:"No Orders"}

let response;
test.beforeAll('beforeAll', async({browser})=>{
  
    const context =  await browser.newContext()

   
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

 await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
   async route =>
   {
       const response = await  page.request.fetch(route.request());
       const body =  JSON.stringify(fakePayLoadOrders)
       route.fulfill({
         response,
         body,
            //  overhide the respone and send the fakerepsonse
       })
   }
 )
 
 
      //intercepting response = API response ->(Playwright fakeResponse)->browser->render data on front end


     
 
     await page.locator("button[routerlink*='/myorders']").click();
     await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")

     console.log(await page.locator(".mt-4").textContent());

















    //  await page.locator("tbody tr").first().waitFor();
    //  const order1 = page.locator("tbody tr");

 
      
})