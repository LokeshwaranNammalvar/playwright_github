import {test} from '@playwright/test'

test('alert', async({page}) => {
  await page.goto("https://demoqa.com/alerts");
  page.on('dialog', async dialog => {
    await page.waitForTimeout(3000);
    await dialog.accept();
  })

  await page.locator('//button[@id="alertButton"]').click();
})

test('confirm', async({page}) => {
  await page.goto("https://demoqa.com/alerts");
  page.on('dialog', async dialog => {

    await page.waitForTimeout(3000);

    await dialog.dismiss();
  })
  await page.locator('//button[@id="confirmButton"]').click();
  await page.waitForTimeout(3000);
})

test('prompt', async({page}) => {
  await page.goto("https://demoqa.com/alerts");

  page.on('dialog', async dialog => {
    await page.waitForTimeout(3000);
    await dialog.accept("Playwright course");
  })
  await page.waitForTimeout(3000);
  await page.locator('//button[@id="promtButton"]').click();
  await page.waitForTimeout(3000);
})

test('drop down', async({page}) => {
  await page.goto('https://www.flipkart.com/');
  try 
  {
    await page.locator('//span[@class="b3wTlE"]').click();
  }
  catch
  {
    console.log("Popup is not displayed");
  }
  await page.waitForTimeout(3000);
})