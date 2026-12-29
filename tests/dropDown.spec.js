import {test} from '@playwright/test'

test('customized', async({page}) => {
  await page.goto("https://demoqa.com/select-menu");
  await page.locator('//div[@id="withOptGroup"]').click();
  await page.waitForTimeout(3000);
  await page.getByText('A root option').click();
  await page.waitForTimeout(3000);
})