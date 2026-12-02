const {expect} = require('@playwright/test');
class CheckoutPage{

    constructor(page)
    {
        this.page = page;
       this.choosingCountry = page.locator("[placeholder*='Country']")
       this.dropDown = page.locator(".ta-results");
       this.date = page.locator(".input.ddl").first();
       this.month = page.locator(".input.ddl").nth(1);
       this.code = page.locator(".field.small").filter({hasText:"CVV Code "}).locator("input");
       this.card = page.locator(".field").filter({hasText:"Name on Card "}).locator("input");
       this.coupon =page.locator(".field.small").filter({hasText:"Apply Coupon "}).locator("[type='text']")
       this.emailcheck = page.locator(".mt-5 label");
       this.placeorder = page.locator(".action__submit ");
    //    this.checkoutt = page.locator("text=Checkout");
       this.checkoutt = page.getByRole('button', { name: 'Checkout' });
       this.submitBtn = page.locator(".action__submit ");
    }


async productVerify(productName)
{
       await this.page.locator("div li").first().waitFor();
    //   await this.page.waitForLoadState('networkidle');
      const bool = await this.page.locator(`h3:has-text('${productName}')`).isVisible();
      await expect(bool).toBeTruthy();

   
}






async checkout()
{
     await this.checkoutt.click();
}

async checkoutDetails(email)
{
       await this.choosingCountry.pressSequentially("ind",{delay: 150 });
       await this.dropDown.waitFor();
       const optionCount = await this.dropDown.locator("button").count();

      //  for(let i=0; i<optionCount; ++i)
      //  {
      //    const text = await this.dropDown.locator("button").nth(i).textContent();
      //     if(text ===  " India")
      //     {
      //       // click the option
      //       await this.dropDown.locator("button").nth(i).click();
      //       break;
      //     }

      //  }
      await this.dropDown.waitFor();
      await this.dropDown.getByRole("button", { name: /India$/ }).click();
              await this.date.selectOption("04");
              await this.month.selectOption("08");
              await this.code.fill("god is great");
              await this.card.fill("god is love");
              await this.coupon.fill("I love u Dad");
              await expect(this.emailcheck).toHaveText(email);
}
async submit()
{
               await this.submitBtn.click();

}


}
module.exports ={CheckoutPage}