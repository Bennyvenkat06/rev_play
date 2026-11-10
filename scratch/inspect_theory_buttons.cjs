const { chromium } = require('C:/Users/Benny/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');

async function check() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  await page.goto('http://localhost:5173/#/theory/practice');
  await page.waitForTimeout(5000); // skip intro

  const buttons = await page.locator('button').evaluateAll(list => 
    list.map(b => ({
      text: b.textContent.trim().replace(/\s+/g, ' '),
      title: b.getAttribute('title') || '',
      className: b.className.slice(0, 30)
    }))
  );

  console.log('Found buttons on Theory practice:');
  buttons.forEach((b, i) => {
    if (b.text.includes('Simulation') || b.text.includes('UNIT') || b.text.includes('Branch') || b.text.includes('Sort')) {
      console.log(`[${i}] "${b.text}" title="${b.title}"`);
    }
  });

  await browser.close();
}
check();

