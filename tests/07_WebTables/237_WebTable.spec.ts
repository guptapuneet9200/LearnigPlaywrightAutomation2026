import {test, expect, Locator} from '@playwright/test'
//Print the table all data except Structure and Total.
test('Verify the test case', async ({page})=>{

    await page.goto("https://awesomeqa.com/webtable1.html");

    const rows = page.locator('table[summary="Sample Table"] tbody tr')
    const rowCount = await rows.count();

       for(let i=0;i<rowCount;i++){
      // const colsheader = await rows.nth(1).locator('th').allInnerTexts();
      const rowsData = await rows.nth(i).locator('td').allInnerTexts();
      console.log(`Row ${i + 1}:`, rowsData);
     
   }

   await page.waitForTimeout(5000);
})

/*
JavaScript arrays and Playwright's .nth() method use zero-based indexing.

This means the first element has index 0, not 1.

For example, suppose your table has 5 rows:
Actual row number	Playwright index
Row 1	0
Row 2	1
Row 3	2
Row 4	3
Row 5	4
Therefore:
rows.nth(0) // First row
rows.nth(1) // Second row
rows.nth(2) // Third row
rows.nth(3) // Fourth row
rows.nth(4) // Fifth row


What happens if you start from 1?
for(let i = 1; i < rowCount; i++)


If there are 5 rows, the loop executes only 4 times:
- i = 1 → Second row
- i = 2 → Third row
- i = 3 → Fourth row
- i = 4 → Fifth row
You will miss the first row!

That's why we start from 0.


*/