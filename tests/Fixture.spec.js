const{test, expect} = require('@playwright/test');
const { customtest1 } = require('../utils/FixtureAs');



customtest1('fixture test', async({authenticatedPage,createEvent })=>{
    
    await authenticatedPage.goto("https://eventhub.rahulshettyacademy.com/events");
  
     await expect(authenticatedPage.getByText(createEvent.title)).toBeVisible();

})

