import { test, expect } from '@playwright/test';


// Decsribe is use to group the test cases in a single block.

test.describe('Login Page', () => {

test('valid credentials', async ({ page }) => {

    await page.goto('https://app.thetestingacademy.com/playwright/');
});

test('invalid credentials', async ({ page }) => {

    await page.goto('https://app.thetestingacademy.com/playwright/');
});
});

// How to Run => npx playwright test -g "Login Page"
