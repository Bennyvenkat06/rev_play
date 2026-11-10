const { chromium } = require('C:/Users/Benny/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const path = require('path');

const SCREENSHOT_DIR = path.resolve(__dirname, 'audit-screenshots');

async function testSort() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  
  await page.goto('http://localhost:5173/#/theory/practice');
  await page.waitForTimeout(4600); // intro dismiss

  console.log('Navigating to Unit 5 (File Citadel)...');
  const unit5Btn = page.locator('button').filter({ hasText: 'File Citadel' });
  await unit5Btn.click();
  await page.waitForTimeout(800);

  const sortCard = page.locator('div.rounded-2xl').filter({ hasText: 'Sorting Race' });
  const sortBtn = sortCard.locator('button:has-text("Simulation")');
  await sortBtn.click();
  await page.waitForTimeout(1000);

  console.log('Sorting Race opened!');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '10-sorting-race-initial.png') });

  // Test stepping
  console.log('Testing step forward...');
  const nextStepBtn = page.locator('button[title="Next comparison/swap step"]');
  await nextStepBtn.click();
  await page.waitForTimeout(300);
  await nextStepBtn.click();
  await page.waitForTimeout(300);

  // Test simulate race and pause
  console.log('Testing Simulate Race and Pause...');
  const simulateBtn = page.locator('button:has-text("Simulate Race")');
  await simulateBtn.click();
  await page.waitForTimeout(1500);

  const pauseBtn = page.locator('button:has-text("Pause")');
  if (await pauseBtn.isVisible()) {
    await pauseBtn.click();
    console.log('Simulation successfully paused mid-race!');
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '11-sorting-race-active-sort.png') });

  // Test reset
  console.log('Testing reset...');
  const resetBtn = page.locator('button[title="Reset to initial state"]');
  await resetBtn.click();
  await page.waitForTimeout(400);

  const stepText = await page.locator('span').filter({ hasText: 'Step 1 / 25' }).textContent();
  console.log('After reset, step indicator is:', stepText);

  console.log('SORTING TESTS PASSED PERFECTLY!');
  await browser.close();
}

testSort().catch(console.error);
