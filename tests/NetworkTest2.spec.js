const { test,expect } = require('@playwright/test');


test('sequirty check', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("sampatrick441@gmail.com");
    await page.locator("[type='password']").fill("Samuel2002");
    await page.locator(".btn").click();
    await page.locator(".card-body b").first().waitFor();
    await page.locator("button[routerlink*='/myorders']").click();

    page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => {
            route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6ae7438js19aa836f8d3" })
        }
    )
    await page.locator(".btn.btn-primary").first().click();
    // await page.locator(".blink_me").waitFor();
    // await expect(page.locator(".blink_me")).toHaveText("You are not authorize to view this order")
    // await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6ae7438js19aa836f8d3");
   console.log(await page.locator(".blink_me").textContent());




})