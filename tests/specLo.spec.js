const {test, expect} = require('@playwright/test');

test('special locator ', async({page})=>{

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Employed").check();
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button",{name:"Submit"}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

    // to make an assertion it will wait for auto wait for only 5 seconds
    // if it takes 7 or 8 seconds we would write to 10 seconds to wait
    // {timeout : 10_000}
    await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({ timeout : 10_000});
    await page.getByRole("link",{name:"Shop"}).click();
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();



})
test('playwright test timeout assertion ', async({page})=>{

    // it is for entire test
     test.setTimeout(60000);

    // assertion timeout
    const newExpect= await expect.configure({timeout:9000});
    // action level timeout it is for actio like click,fill,waitfor......
    page.setDefaultTimeout(9000);

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Employed").check();
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button",{name:"Submit"}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

    // to make an assertion it will wait for auto wait for only 5 seconds
    // if it takes 7 or 8 seconds we would write to 10 seconds to wait
    // {timeout : 10_000}
    await newExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
    await page.getByRole("link",{name:"Shop"}).click({timeout: 10000});//step level timeout
    await newExpect(page.locator(".my-4").first()).toHaveText();
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();



})