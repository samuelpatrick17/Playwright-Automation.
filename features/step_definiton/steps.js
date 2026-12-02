const { When, Then, Given, setDefaultTimeout  } = require('@cucumber/cucumber')
const { PoManager } = require('../../pageobjects/PoManager');
const {expect } = require('@playwright/test');
const  playwright = require('@playwright/test');
setDefaultTimeout(100 * 1000);

Given('a login to Ecommerce application with {string} and {string}', async function (email, password) {
  // Write code here that turns the phrase above into concrete actions
   this.email = email;
   const product = this.page.locator(".card-body");
    const loginPage =this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(email, password);

});
When('Add {string} to cart', async function (productName) {
    const dashboardPage =this.poManager.getDashboardPage()
    await dashboardPage.prdouctSelection(productName);
     await dashboardPage.navigatMethod();
});

Then('Verify  {string} is displayed in cart', async function (productName) {
 const checkoutPage = this.poManager.getCheckoutPage()
    await checkoutPage.productVerify(productName)
    await checkoutPage.checkout();
    await checkoutPage.checkoutDetails(this.email);
    await checkoutPage.submit();

});

When('Enter valid details and place the order', async function () {
   const thankyouPage = this.poManager.getThankyouPage()
    //  await thankyouPage.thankyou();
    this.result = await thankyouPage.thankyou();
    await thankyouPage.gotoMyorder();
});

Then('Verify the order in the OrderHistory', async function () {
    const orderverifyPage =this.poManager.getOrderverifyPage()
    await orderverifyPage.orderchecking(this.result)
});




Given('I want to login the Ecommerce2 application with {string} and {string}',async function (email, password) {
     const userName = this.page.locator("input#username");
     const signIn = this.page.locator("#signInBtn");
     await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     await userName.fill(email);
     await this.page.locator("[type='password']").fill(password);
     await signIn.click();

});

Then('verify error message is displayed', async function () {
   console.log(await this.page.locator("[style*='block']").textContent());
     await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
});
