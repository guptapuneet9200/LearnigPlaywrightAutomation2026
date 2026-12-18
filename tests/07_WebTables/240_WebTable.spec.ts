import{test,expect} from '@playwright/test'

// To click on Rohan.Mehta checkbox

test('Verify test case', async ({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/webtable");

   // page.locator('//td[text()='Rohan.Mehta']/preceding-sibling::td/input').click();

   await page.locator("tr:has(td:text('Rohan.Mehta'))")
   .locator('input')
   .first()
   .click();

   await page.waitForTimeout(5000);

})