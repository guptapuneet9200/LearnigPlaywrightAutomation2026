import {test, expect } from '@playwright/test';

// Load the saved session

test.use({

    storageState : './user-session.json'
});

test("go directly to dashboard - Test-01",async({page})=>{

    await page.goto("https://app.wingify.com/#/dashboard?accountId=1316715");
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded — no login needed ✅");
    await page.waitForTimeout(3000);

});

test("go directly to dashboard - Test-02",async({page})=>{

    await page.goto("https://app.wingify.com/#/dashboard?accountId=1316715");
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded — no login needed ✅");
    await page.waitForTimeout(3000);
});

test("go directly to dashboard - no login Test-03",async({page})=>{

    await page.goto("https://app.wingify.com/#/dashboard?accountId=1316715");
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded — no login needed ✅");
    await page.waitForTimeout(3000);
});