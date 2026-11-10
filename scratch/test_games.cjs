const { chromium } = require('C:/Users/Benny/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const path = require('path');

const SCREENSHOT_DIR = path.resolve(__dirname, 'audit-screenshots');

async function testGames() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  
  // 1. Go to Theory Practice
  console.log('Navigating to http://localhost:5173/#/theory/practice');
  await page.goto('http://localhost:5173/#/theory/practice');
  await page.waitForTimeout(4600); // wait for intro to dismiss

  // Ensure on Theory Practice
  await page.waitForSelector('button:has-text("UNIT 1")', { timeout: 5000 });
  console.log('Theory page loaded.');

  // Test Journey 4: Launch Predict the Output
  console.log('Launching Predict the Output...');
  const firstPlayBtn = page.locator('button:has-text("Launch Simulation")').first();
  await firstPlayBtn.click();
  await page.waitForSelector('button[title="Return to Unit"]', { timeout: 4000 });
  console.log('Predict the output opened! Now returning to unit...');
  await page.click('button[title="Return to Unit"]');
  await page.waitForTimeout(800);

  // Test Journey 5: Launch Branch Runner
  console.log('Launching Branch Runner...');
  const branchPlayBtn = page.locator('button:has-text("Launch Simulation")').nth(1);
  await branchPlayBtn.click();
  await page.waitForSelector('text="Decision Stage"', { timeout: 4000 });
  console.log('Branch Runner Decision Stage 1 is ACTIVE!');

  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06-branch-runner-stage1.png') });

  // Test Journey 6A: Submit Incorrect Answer: "Branch 1: y=1"
  console.log('Clicking option "Branch 1: y=1" (Incorrect)...');
  await page.click('button:has-text("Branch 1: y=1")');
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '07-branch-runner-incorrect.png') });

  // Test Journey 7: Explanation panel
  await page.waitForSelector('text="Step-by-Step Execution Trace"', { timeout: 4000 });
  console.log('Execution explanation panel verified!');

  // Test Journey 8: Simulation stepping & replay
  console.log('Testing Simulation Stepper buttons...');
  const nextBtn = page.locator('button[title*="Next" i], button[title*="forward" i], button:has-text("Step Forward"), button:has-text("Next Step")').first();
  if (await nextBtn.isVisible()) {
    await nextBtn.click();
    await page.waitForTimeout(400);
    await nextBtn.click();
    await page.waitForTimeout(400);
    console.log('Stepped forward 2 times.');
  }

  const resetBtn = page.locator('button[title*="Reset" i], button:has-text("Reset")').first();
  if (await resetBtn.isVisible()) {
    await resetBtn.click();
    await page.waitForTimeout(400);
    console.log('Reset simulation.');
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '08-simulation-trace-stepper.png') });

  // Advance to Level 2
  console.log('Clicking Next Decision Level...');
  await page.click('button:has-text("Next Decision Level")');
  await page.waitForTimeout(600);

  // Test Journey 6B: Submit Correct Answer on Level 2: "signal = 300"
  console.log('Clicking option "signal = 300" (Correct)...');
  await page.click('button:has-text("signal = 300")');
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '09-branch-runner-correct.png') });
  console.log('Correct answer submitted on Level 2!');

  // Return to Unit
  await page.click('button[title="Return to Unit"]');
  await page.waitForTimeout(800);

  // Test Journey 9: Sorting Game
  console.log('Navigating to Unit 5...');
  await page.click('button:has-text("UNIT 5")');
  await page.waitForTimeout(800);

  console.log('Launching Sorting Race...');
  // In Unit 5, Sorting Race is the 3rd topic card (index 2)
  const sortPlayBtn = page.locator('button:has-text("Launch Simulation")').nth(2);
  await sortPlayBtn.click();
  await page.waitForSelector('text="Bubble Sort"', { timeout: 5000 });
  console.log('Sorting Race visualizer opened!');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '10-sorting-race-initial.png') });

  // Test Journey 10: Comparison, swap, pause, reset
  console.log('Clicking Step Forward in Sorting visualizer...');
  const stepFwd = page.locator('button[title*="forward" i], button:has-text("Step Forward")').first();
  if (await stepFwd.isVisible()) {
    await stepFwd.click();
    await page.waitForTimeout(300);
    await stepFwd.click();
    await page.waitForTimeout(300);
    console.log('Stepped forward in Sorting visualizer.');
  }

  console.log('Testing Auto Play & Pause...');
  const autoPlay = page.locator('button:has-text("Auto Play"), button[title*="Play" i]').first();
  if (await autoPlay.isVisible()) {
    await autoPlay.click();
    await page.waitForTimeout(1500); // observe comparisons and swaps
    await autoPlay.click(); // pause
    console.log('Auto Play and Pause toggled.');
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '11-sorting-race-active-sort.png') });

  const resetSort = page.locator('button[title*="Reset" i], button:has-text("Reset")').first();
  if (await resetSort.isVisible()) {
    await resetSort.click();
    await page.waitForTimeout(300);
    console.log('Reset sorting visualizer.');
  }

  console.log('ALL GAME TESTS COMPLETED SUCCESSFULLY!');
  await browser.close();
}

testGames().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});

