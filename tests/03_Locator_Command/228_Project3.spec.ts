import {test,expect} from '@playwright/test';

test("Verify the error message in the wingify free trial", async({page})=>{

await page.goto("https://wingify.com/free-trial/");

 let inputBox =   page.locator("//input[@id='free-trial-step1-email']");

await inputBox.fill("tabcd");

await page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox").click();

await page.locator("[data-qa='free-trial-step1-gdpr-consent-checkboxgdpr-consent-checkbox']").click();

await page.locator("//button[@data-qa='page-su-submit']").first().click();

let errorMessage = page.locator("//div[contains(@class,'invalid-reason')]").first();

let errorMessageText = await errorMessage.textContent();

expect(errorMessageText).toContain("The email address you entered is incorrect.");

await page.pause();


});