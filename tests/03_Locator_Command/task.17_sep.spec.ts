import {test,expect} from '@playwright/test';

test("Verify Student Login Page", async({page})=>{

    //Open url
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter")

    // Capture the current URL
    let expectedUrl = page.url();

    //Enter Email and Password
    let emailAdd = page.locator("#email");
    await emailAdd.fill("guptapuneet.9200@gmail.co");

    let password = page.locator("#password");
    await password.fill("123456");
    // Click on Remember Me checkbox
   await page.locator("input[type='checkbox']").check();
    // Click on Login button
    let loginBtn = page.locator("#login");
    await loginBtn.click();

   await expect(page).toHaveURL(expectedUrl);
 
  //  await page.pause();


});