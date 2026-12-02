const {expect} = require('@playwright/test');
class ThankyouPage{

constructor(page)
{
    this.page = page
    this.thankYou = page.locator(".hero-primary");
    this.orderIdText = page.locator(".em-spacer-1 .ng-star-inserted")
    this.gotoOrder = page.locator("button[routerlink*='myorders']")
    this.body = page.locator("tbody")
}
async thankyou()
{
      await expect(this.thankYou).toHaveText(" Thankyou for the order. "); 
      const orderId = await this.orderIdText.textContent();
       console.log(orderId);
       return orderId
}

async gotoMyorder()
{
        await this.gotoOrder.click();
        await this.body.waitFor();

}


}
module.exports = {ThankyouPage}