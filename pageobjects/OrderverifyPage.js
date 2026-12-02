const {expect} = require('@playwright/test');
class OrderverifyPage {

    constructor(page)
   {
        this.page = page
        this.order = page.locator("tbody tr");
        this.details = page.locator(".col-text.-main")
    }

    async orderchecking(result)
    {
        const order =  this.order

        const orderCount = await this.order.count();

        for (let i = 0; i < orderCount; ++i) {
            const newOrder = await this.order.nth(i).locator("th").textContent();
            if (result.includes(newOrder)) {
                await this.order.nth(i).locator("button").first().click();
                break;
            }
        }
        await this.page.locator(".col-text.-main").waitFor();
        const orderIdDetails = await this.details.textContent();
        await expect(result.includes(orderIdDetails)).toBeTruthy();


    }






}
module.exports= {OrderverifyPage}