import {test,expect} from '@playwright/test'

test('Verify test case' , async ({page}) => {

       await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

       const forgotPasswordLink = page.locator('a.list-group-item')
        .filter({hasText:'Forgotten Password'});

        await forgotPasswordLink.click();
  await page.waitForTimeout(1000);
       
        const privacyLink = page.locator('footer a')
        .filter({hasText:'Privacy Policy'});

        await privacyLink.click();

        await expect(privacyLink).toHaveAttribute('href','#privacy-policy');

    await page.waitForTimeout(5000);
})

/**
 * await expect(privacyLink).toHaveAttribute('href', '#privacy-policy');

This statement is used to verify whether the href attribute of the Privacy 
Policy link contains the expected value #privacy-policy.

 */