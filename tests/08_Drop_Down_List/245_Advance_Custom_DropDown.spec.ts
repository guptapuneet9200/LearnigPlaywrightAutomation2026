import {test,expect} from '@playwright/test'

test('Verify Advance Custom DropDown',async({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/tables/select-boxes");

    //1. Single-searchable

    await page.getByTestId('rs-single').click();
    await page.getByText('WebdriverIO').click();

    //2. Multi — chips with remove
    await page.getByTestId('rs-multi-input').click();
    await page.getByText('Mocha',{exact:true}).click();
    await page.getByText('Jest',{exact:true}).click();
    await page.getByText('TestNG',{exact:true}).click();
     await page.waitForTimeout(2000);

    await page.keyboard.press('Escape');

    await page.waitForTimeout(3000);

    //Remove select element from drop down

//   await page.locator('.tta-rs__multi-value').filter({hasText: 'Mocha'}).locator('.tta-rs__multi-value__remove').click();
//OR
await page.getByLabel('Remove Mocha').click();
   

await page.waitForTimeout(5000);

 //3. Creatable multi — type and Enter
    await page.locator("#rs-creatable").click();
    await page.getByText("api-testing", { exact: true }).click();
    await page.getByText("security", { exact: true }).click();
    await page.keyboard.press("Escape");
await page.waitForTimeout(2000);

//4.  Async — fetched on type
await page.getByTestId("rs-async").click();
await page.getByTestId('rs-async-input').fill('pu');
await expect(page.getByTestId('rs-async-menu')).toContainText('Pune');
await page.getByRole('option',{name:'Pune',exact:true}).click();

await page.waitForTimeout(5000)

})