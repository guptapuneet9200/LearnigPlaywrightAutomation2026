import {test, expect } from '@playwright/test';

test('tc#01- Verify the title of the page', async ({ page }) => {

await page.goto('https://katalon-demo-cura.herokuapp.com/',{
    waitUntil: 'domcontentloaded',
    timeout: 10000
});

let appointmentButton = page.locator('#btn-make-appointment');
await appointmentButton.click();


 let uname = page.locator('#txt-username');
await uname.fill('John Doe');
let pwd = page.locator('#txt-password');
await pwd.fill('ThisIsNotAPassword');

let loginbtn = page.locator('#btn-login');
await loginbtn.click();
 await expect(page).toHaveURL('https://katalon-demo-cura.herokuapp.com/#appointment');

let Heading = page.locator('h2');
await expect(Heading).toHaveText('Make Appointment');

});