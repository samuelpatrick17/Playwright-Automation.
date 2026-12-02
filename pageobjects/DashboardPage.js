const {expect} = require('@playwright/test');
class DashboardPage{

constructor(page)
{
    //  this.page = page;
     this.productName = page.locator(".card-body b")
     this.product = page.locator(".card-body");
     this.cart = page.locator("[routerlink*='cart']")
}


async prdouctSelection(productName)
{
    console.log(await this.productName.allTextContents());
    const count = await this.product.count();

    for(let i=0; i<count; ++i)
    {
       if(await this.product.nth(i).locator("b").textContent() === productName)
       {
        //add to cart and click the cart
         await this.product.nth(i).locator("text= Add To Cart").click();
         break;
       }
    }
}
async navigatMethod()
{
      await this.cart.click();
 

}





} 
module.exports ={ DashboardPage}