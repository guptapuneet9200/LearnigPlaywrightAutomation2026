import {test,expect} from '@playwright/test';

test("Verify error message in the wingify free trial", async ({page})=>{

    await page.goto("https://app.wingify.com/#/login")
    let inputBox = page.getByRole("textbox",{name:"Email Address",exact:true});
    await inputBox.fill("admin@admin.com")

    let inputPwd = page.getByRole("textbox",{name:"Password",exact:true});
    inputPwd.fill("admin@123")

    await page.pause();


})