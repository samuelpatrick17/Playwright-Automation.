const { test } = require('@playwright/test');
exports.customtest    = test.extend(
{

    testDataforOrder:
    {
        
     email :"sam123@email.com",
     password : "Godisgood1!",
     productName : "iphone 13 pro"

    }






})