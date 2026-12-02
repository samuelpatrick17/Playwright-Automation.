const {test,expect}  =  require('@playwright/test');
const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const API_URL = "https://api.eventhub.rahulshettyacademy.com/api";
const Yahoo_User = {email:'sam2@email.com', password:'Godisgood1!'}
const Gmail_User = {email:'Ram2@email.com', password:'Ram2@email.com'}

async function loginas(page,user) {
    await page.goto(`${BASE_URL}/login`);
    await page.locator("#email").fill(user.email);
    await page.locator("#password").fill(user.password);
    await page.locator("#login-btn").click();
    await expect(page.getByRole("link", { name: 'Browse Events →' })).toBeVisible();
    
}

test('Cross-User Booking Access Denied', async({request,page})=>{

const LoginRes = await request.post(`${API_URL}/auth/login`,
    {
        data : Yahoo_User
    }
)
    expect(LoginRes.ok()).toBeTruthy();
    const LoginResponse =  await LoginRes.json();
    console.log(LoginResponse);
    const token = LoginResponse.token;
    // const {token} =await LoginRes.json();

const EventRes = await request.get(`${API_URL}/events`,
    {
      headers:
      {
        Authorization : `Bearer ${token}`

      }
    }
)
     expect(EventRes.ok()).toBeTruthy();
     const EventJson = await EventRes.json();    
    
      const eventId = await EventJson.data[0].id;
      console.log(eventId);

//creating to booking the event
const Booking = await request.post(`${API_URL}/bookings`,
    {
        headers:
        {
             Authorization: `Bearer ${token}`
        },
        data:
        {
            eventId,
            customerName : 'Yahoo_David',

            customerEmail : 'sam2@email.com',

            customerPhone : '1234567890',

            quantity : 1
        }
    }
)
    expect(Booking.ok()).toBeTruthy();
    const BookingJson = await Booking.json();
    const YahooBookingID = await BookingJson.data.id;
    console.log(YahooBookingID);
    
await loginas(page,Gmail_User);

await page.goto(`${BASE_URL}/bookings/${YahooBookingID}`,{waitUntil:'networkidle'});
await expect(page.getByText("Access Denied")).toBeVisible();
await expect(page.getByText("You are not authorized to view this booking")).toBeVisible();


})