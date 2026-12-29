import {test} from '@playwright/test'

test('web table', async({page}) => {
  await page.goto("https://demoqa.com/webtables");
  const table = page.locator('.table-striped tbody tr:nth-child(1)');
  const row = await table.count()
  console.log(row);

  const innerTexts = await table.innerText();
  console.log(innerTexts);

  const allInnerText = await table.allInnerTexts();
  console.log(allInnerText);

  const textContents = await table.textContent();
  console.log(textContents);

  const allTextContent = await table.allTextContents();
  console.log(allTextContent);
})