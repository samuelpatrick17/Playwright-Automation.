class APIUtils
{

    constructor(apiContext, loginPayLoad)
    {
        this.apiContext = apiContext
        this.loginPayLoad = loginPayLoad

    }



    async getToken()
    {

         const loginResponse = await this.apiContext .post("https://rahulshettyacademy.com/api/ecom/auth/login",
                  {
                    data:  this.loginPayLoad
                     
                 })
        // await expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson = await  loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);
         return token;


    }


    async createOrder(ordePayLoad)
    {
        let response = {}
        response.token = await this.getToken()

        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
           {
                    data: ordePayLoad,
                    headers:
                    {
                        'Authorization' :  response.token,
                         'Content-Type' : 'application/json'
                    }
                

                }
             )
           const orderResponseId = await orderResponse.json();
           console.log(orderResponseId);
           
            const orderID  = orderResponseId.orders[0];
             response.orderID = orderID;

             return response;
    }
}

module.exports = {APIUtils}