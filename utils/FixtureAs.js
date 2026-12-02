const {test,expect,request} = require('@playwright/test');
const LOGIN_URL = 'https://eventhub.rahulshettyacademy.com/login';
const API_BASE_URL = 'https://api.eventhub.rahulshettyacademy.com';

const crediantal ={
     email : "sam2@email.com",
     password : "Godisgood1!"
}

exports.customtest1 = test.extend({

    authenticatedPage : async({browser},use)=>{
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto(LOGIN_URL);
        await page.locator("#email").fill(crediantal.email);
        await page.locator("#password").fill(crediantal.password);
        await page.locator("#login-btn").click();
        await expect(page.getByRole("link",{name:'Browse Events →'})).toBeVisible();
        await use(page)
        await context.close();
 },

    createEvent : async({playwright},use)=>{
        const apiContext = await playwright.request.newContext({ baseURL: API_BASE_URL });
        const loginResp = await apiContext.post("/api/auth/login",{
            data: crediantal
        })
             const loginJson =  await loginResp.json();
             const token =  loginJson.token;

    
    const eventPayload = {
      title: `Automation Test Event ${Date.now()}`,
      description: 'Created by an automated Playwright fixture for testing.',
      category: 'Conference',
      venue: 'Bangalore International Centre',
      city: 'Bangalore',
      eventDate: '2026-12-15T09:00:00.000Z',
      price: 1500,
      totalSeats: 500,
      imageUrl: 'https://example.com/images/automation-event.jpg',
    };


    const createEvent = await apiContext.post('/api/events',
        {
            data:eventPayload,
            headers:
            {
                 Authorization : `Bearer ${token}`
            }
    
        }

    )
         const eventJson =  await createEvent.json();
          const event =    eventJson.data
          await use(event)
  
          await apiContext.delete(`/api/events/${event.id}`,
            {
                headers:
                {
                     Authorization : `Bearer ${token}`
                }
            })
  
     await apiContext.dispose();
  
        }
  


})
