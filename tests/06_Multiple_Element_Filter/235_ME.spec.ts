import {test,expect, Locator} from '@playwright/test'

test('Basic verify how to handle multiple elements', async({page})=> {

await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

const rightPanelLinkTest:string[] = await page.locator('a.list-group-item').allInnerTexts();
console.log(rightPanelLinkTest.length);

for(const link of rightPanelLinkTest){
    console.log(link);
}

for(const linkText of rightPanelLinkTest){
    if(linkText==="Forgotten Password"){
        await page.getByText(linkText).first().click();
    }
}

const rightPanelLinks = await page.locator('a.list-group-item').all();
for (const link of rightPanelLinks) {
    console.log(await link.getAttribute("href"));
}

await page.pause();
})