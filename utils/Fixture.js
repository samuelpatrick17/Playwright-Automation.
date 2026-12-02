const {test,request} = require('@playwright/test');
const {APIUtils1} = require('./APIUtils1');
const loginPayLoad ={userEmail:"sampatrick441@gmail.com",userPassword:"Samuel2002"}
const orderPayLoad={"orders":[{country:"Australia",productOrderedId:"6960ea76c941646b7a8b3dd5"}]}


exports.customtest =  test.extend(
    {
        authenticatedPage : async({browser},use)=>
        {
    const context = await  browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("sampatrick441@gmail.com");
    await page.locator("[type='password']").fill("Samuel2002");
    await page.locator(".btn").click();
    await page.locator(".card-body b").first().waitFor();
    await use(page);
    // teardown
    await context.close();

        },
        createOrder : async({},use)=>
        {
            
      const apiContext =  await request.newContext();
      const apiutils = new APIUtils1(apiContext,loginPayLoad);
      const response = await apiutils.createOrder(orderPayLoad);
      await use(response);
      await apiContext.dispose();
 

        },   // here we can create object also the above are function 
        testDataForOrder:
        {
            ProductName : "ADIADS ORIGINAL"
        } 
    }
)



