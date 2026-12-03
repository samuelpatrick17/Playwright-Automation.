const { test, expect } = require('@playwright/test');
const {PoManager} = require('../pageobjects/PoManager')
const {customtest} = require('../utils/test-base')
// const dataset = JSON.parse(JSON.stringify(require('../utils/TestData.json')))
// const dataset = require('../utils/TestData.json')
const dataset = process.env.CI
  ? [
      {
        email: process.env.USER1_EMAIL,
        password: process.env.USER1_PASSWORD,
        productName: 'ZARA COAT 3'
      },
      {
        email: process.env.USER2_EMAIL,
        password: process.env.USER2_PASSWORD,
        productName: 'iphone 13 pro'
      }
    ]
  : require('../utils/TestData.json');
  
for(const data of dataset)
{
test(`@Web practice test ${data.productName}`, async ({ page }) => {

    const product = page.locator(".card-body");

    const poManager = new PoManager(page)
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.email, data.password);

    const dashboardPage = poManager.getDashboardPage()
    await dashboardPage.prdouctSelection(data.productName);
    await dashboardPage.navigatMethod();

    const checkoutPage = poManager.getCheckoutPage()
    await checkoutPage.productVerify(data.productName)
    await checkoutPage.checkout();
    await checkoutPage.checkoutDetails(data.email);
    await checkoutPage.submit();

    const thankyouPage = poManager.getThankyouPage()
    //  await thankyouPage.thankyou();
    const result = await thankyouPage.thankyou();
    await thankyouPage.gotoMyorder();

    const orderverifyPage = poManager.getOrderverifyPage()
    await orderverifyPage.orderchecking(result)

})
}
customtest('practicse test with custom', async ({ page,testDataforOrder }) => {

    const product = page.locator(".card-body");

    const poManager = new PoManager(page)
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin( testDataforOrder.email,  testDataforOrder.password);

    const dashboardPage = poManager.getDashboardPage()
    await dashboardPage.prdouctSelection( testDataforOrder.productName);
    await dashboardPage.navigatMethod(testDataforOrder.productName);

    const checkoutPage = poManager.getCheckoutPage()



})


