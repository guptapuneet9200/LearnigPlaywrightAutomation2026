import {test,expect} from '@playwright/test';

test("Verify the error message in the wingify free trial", async ({page})=>{

await page.goto("https://katalon-demo-cura.herokuapp.com/");

let mainBtn = page.getByRole("link",{name:"Make Appointment", exact:true});
await mainBtn.click();

await page.pause();

})