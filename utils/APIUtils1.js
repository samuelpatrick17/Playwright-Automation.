class APIUtils1
{

    constructor(apiContext,loginPayLoad)
    {
        this.apiContext = apiContext
        this.loginPayLoad = loginPayLoad

    }

   async getToken()
    {
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {
                  data:this.loginPayLoad
                })
                // expect(loginResponse.ok()).toBeTruthy();
               const loginResponseId = await loginResponse.json();
               const token = loginResponseId.token
                console.log(token);
                return token;
    }

    async createOrder(orderPayLoad)
    {
        let response ={}
           response.token = await this.getToken()
         const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
          {
            data:orderPayLoad,
            headers:
            {
              'Authorization':response.token,
              'content-type': 'application/json'


            } 
          }
        )
         const orderResponseJSON = await orderResponse.json();
         console.log(orderResponseJSON);
         const orderID = await orderResponseId.orders[0];
          response.orderID =orderID
       
         return response;
         
    }

}
module.exports={APIUtils1}