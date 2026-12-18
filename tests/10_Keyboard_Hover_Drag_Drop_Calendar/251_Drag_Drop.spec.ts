import{test,expect} from '@playwright/test'

test('Verify Drag And Drop Test Cases', async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/drag_and_drop");

    const boxA = page.locator('#column-a');
    const boxB = page.locator('#column-b');

    await boxA.dragTo(boxB);

})