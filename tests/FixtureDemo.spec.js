const { test, expect, request } = require('@playwright/test');
const { customtest } = require('../utils/Fixture');


customtest('fixture demo ', async ({ authenticatedPage, createOrder,testDataForOrder }) => 
    {
    await authenticatedPage.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");
    await authenticatedPage.locator("button[routerlink*='/myorders']").click();
    await authenticatedPage.locator("tbody tr").first().waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderID)).toBeVisible();
    console.log(testDataForOrder.ProductName);
    



})