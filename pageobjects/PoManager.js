const {LoginPage}  = require('./LoginPage');
const {DashboardPage} = require('./DashboardPage')
const {CheckoutPage} = require('./CheckoutPage')
const {ThankyouPage} = require('./ThankyouPage')
const  {OrderverifyPage} = require('./OrderverifyPage')

class PoManager{

constructor(page)
{
      this.page = page
      this.loginPage = new LoginPage(this.page);
      this.dashboardPage = new DashboardPage(this.page)
      this.checkoutPage = new CheckoutPage(this.page);
      this.thankyouPage = new ThankyouPage(this.page)
      this.orderverifyPage = new OrderverifyPage(this.page)

}

getLoginPage()
{
    return this.loginPage
}
getDashboardPage()
{
     return this.dashboardPage
}
getCheckoutPage()
{
      return this.checkoutPage
}
getThankyouPage()
{
       return this.thankyouPage
}
getOrderverifyPage()
{
  return this.orderverifyPage
}






}
module.exports ={PoManager}