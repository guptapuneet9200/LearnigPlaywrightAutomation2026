import {test,expect, FrameLocator} from '@playwright/test'

test('Verify Nested Iframe test case', async({page})=>{

      await page.goto('https://selectorshub.com/iframe-scenario/');

      let frame1:FrameLocator = page.frameLocator('#pact1').nth(0);
      let frame2:FrameLocator = frame1.frameLocator('#pact2');
      let frame3:FrameLocator = frame2.frameLocator('#pact3');

      await frame1.locator('#inp_val').fill('Delhi');
      await frame2.locator('#jex').fill('Pune');
      await frame3.locator('#glaf').fill('Bombay');

       const headerText = await  frame1.locator('h3 ').innerText();
       console.log(headerText);

        await page.waitForTimeout(5000);
})