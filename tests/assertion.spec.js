import {expect, test} from '@playwright/test'

test('assertion', async({page}) => {
  await page.goto("https://www.saucedemo.com/");
  await expect(page).toHaveURL("https://www.saucedemo.com/");
  await expect(page).toHaveTitle("Swag Labs");
  await expect(page.locator("//div[text()='Swag Labs']")).toBeVisible();
  await expect(page.locator('//input[@id="login-button"]')).toBeEnabled();
  await expect.soft(page.locator('//input[@id="login-button"]')).toBeDisabled();
  await expect(page.locator("//div[text()='Swag Labs']")).toHaveText("Swag Labs");
  await expect(page.locator("//div[text()='Swag Labs']")).toContainText("wag");
  await expect(page.locator('//input[@class="input_error form_input"]')).toHaveCount(2);
  await expect(page.locator('//input[@id="login-button"]')).toHaveAttribute('name','login-button');
  await expect(page.locator('//input[@id="user-name"]')).toBeEditable();
})