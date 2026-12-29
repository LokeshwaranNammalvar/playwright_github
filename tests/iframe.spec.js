import {test} from '@playwright/test'

test('iframe', async({page}) => {
  await page.goto("https://practice-automation.com/iframes/");
  await page.frameLocator('//iframe[@name="top-iframe"]')
            .locator('//a[@aria-label="GitHub repository"]')
            .click();
})

test('frame2', async({page}) => {
  await page.goto("https://www.hyrtutorials.com/p/frames-practice.html");

  const frame2 = page.frameLocator('//iframe[@id="frm2"]')
  await frame2.locator('//input[@id="firstName"]').fill("Suriya");

  await frame2.locator('//input[@id="lastName"]').fill("agaram");

  await page.waitForTimeout(3000);
})