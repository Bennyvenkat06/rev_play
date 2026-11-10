const { chromium } = require('C:/Users/Benny/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const path = require('path');

async function run() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  
  await page.goto('http://localhost:5173/#/theory/practice');
  await page.waitForTimeout(4600); // intro dismiss

  // Check initial state
  console.log('Initial page title/headings:');
  const h3s = await page.locator('h3').allTextContents();
  console.log('H3 elements:', h3s);

  // Find the topic card for "Control Structures" directly!
  const branchCard = page.locator('div.rounded-2xl').filter({ hasText: 'Control Structures & Algorithmic Decisions' });
  console.log('Found branch card count:', await branchCard.count());

  const branchBtn = branchCard.locator('button:has-text("Simulation")');
  console.log('Branch button text:', await branchBtn.textContent());
  
  await branchBtn.click();
  await page.waitForTimeout(1000);

  // Check what's rendered
  console.log('After clicking Branch button:');
  const headers = await page.locator('h1, h2, h3, span').evaluateAll(els => 
    els.map(e => e.textContent.trim()).filter(t => t.includes('Decision') || t.includes('Branch') || t.includes('Stage'))
  );
  console.log('Matching text elements:', headers);

  await page.screenshot({ path: path.join(__dirname, 'audit-screenshots/debug-branch.png') });

  await browser.close();
}

run().catch(console.error);

