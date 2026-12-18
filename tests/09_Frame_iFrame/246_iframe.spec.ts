import {test,expect, FrameLocator} from '@playwright/test'

test('Verify iframe test case', async({page})=>{

    await page.goto('https://app.thetestingacademy.com/playwright/frames/');

    let vehicleFrame:FrameLocator = page.frameLocator('#frame-one');
    await vehicleFrame.locator('#RESULT_TextField-1').fill('TATA SUMO');
    await vehicleFrame.locator('#RESULT_TextField-2').fill('Punit Gupta');
    await vehicleFrame.locator('#RESULT_TextField-3').fill('MP04-78-945-61');
    await vehicleFrame.locator('#RESULT_RadioButton-1').selectOption('SUV');
   
    await vehicleFrame.locator('#RESULT_TextField-4').fill('2026');
    await vehicleFrame.locator('#RESULT_TextArea-1').fill('This is tsting text for testing purpose');
    await vehicleFrame.locator('#vehicle-submit').click();

    await page.waitForTimeout(3000);

})