import {test,expect, FrameLocator, Locator} from '@playwright/test'

test('Verify iframe test case', async({page})=>{

    await page.goto('https://app.thetestingacademy.com/playwright/frames/multi-frames');

    let mainFrame:FrameLocator = page.frameLocator('[name="main"]');
    const headerText= await mainFrame.locator('h2').innerText();
    console.log(headerText);

    // Count number of frame
    const allFrame:Locator[] = await page.locator('//frame').all();
    console.log('The Total Nuber of Frames are '+allFrame.length);

    // Print All Preset Frame

    for(const frame of allFrame){

        console.log(await frame.getAttribute('name'), ':' ,await frame.getAttribute('src'));
    }
   
   
    let sideFrame:FrameLocator = page.frameLocator('[name="side"]');

    await sideFrame.getByTestId('side-link-registration').click();

   
 await page.pause();
})