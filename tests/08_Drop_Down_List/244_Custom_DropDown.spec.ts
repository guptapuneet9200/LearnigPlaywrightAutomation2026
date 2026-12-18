import {test,expect} from '@playwright/test'

test('Verify Custom Drop down',async({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/tables/dropdowns");
    await page.getByTestId('lang-trigger').click();
    await page.getByRole("option",{name:"JavaScript"}).click();

    //await page.getByText("JavaScript").click();

    await page.getByTestId('experience-trigger').click();
    await page.getByText("Senior (7+ years)").click();
})