import {test} from '@playwright/test'

test('mouse', async({page}) => {
  await page.goto("https://vinothqaacademy.com/mouse-event/");
  await page.locator('//button[@id="rightBtn"]').click({button : 'right'});
  await page.waitForTimeout(3000);
  await page.locator('//button[@id="doubleBtn"]').dblclick();
  await page.waitForTimeout(3000);
})

test('dragDrop', async({page}) => {
  await page.goto("https://vinothqaacademy.com/mouse-event/");
  const source = page.locator('//div[@id="dragItem"]');
  const destination = page.locator('//div[@id="dropZone"]');

  await source.dragTo(destination);
  console.log("Hello bro....");
})

test('keyboard', async({page}) => {
  await page.goto("https://www.amazon.in/");
  await page.locator('//input[@id="twotabsearchtextbox"]').type("Iphone 18 pro max");
  await page.locator('//input[@id="twotabsearchtextbox"]').press('Control+A');
  await page.locator('//input[@id="twotabsearchtextbox"]').press('Backspace');
  await page.locator('//input[@id="twotabsearchtextbox"]').fill("Iphone 16");
})