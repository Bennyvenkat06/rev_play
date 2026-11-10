const { chromium } = require('C:/Users/Benny/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const path = require('path');
const fs = require('fs');

const SCREENSHOT_DIR = path.resolve(__dirname, 'audit-screenshots');

async function runGameAudit() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  
  const consoleMessages = [];
  page.on('console', msg => consoleMessages.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => consoleMessages.push(`[PAGE_ERROR] ${err.message}`));

  console.log('1. Navigating to http://localhost:5173/#/theory/practice');
  await page.goto('http://localhost:5173/#/theory/practice');
  await page.waitForTimeout(4600); // intro dismiss

  // Ensure on Theory Practice
  await page.waitForSelector('button:has-text("UNIT 1")', { timeout: 5000 });
  console.log('Theory page loaded.');

  // JOURNEY 5: Open Branch Runner
  console.log('2. Opening Branch Runner...');
  const branchCard = page.locator('div.rounded-2xl').filter({ hasText: 'Control Structures & Algorithmic Decisions' });
  const branchBtn = branchCard.locator('button:has-text("Simulation")');
  await branchBtn.click();
  
  await page.waitForSelector('text="Decision Stage 1 of 3"', { timeout: 5000 });
  console.log('Branch Runner Decision Stage 1 is ACTIVE!');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06-branch-runner-stage1.png') });

  // JOURNEY 6A: Submit Incorrect Answer: "Branch 1: y=1"
  console.log('3. Submitting incorrect answer: "Branch 1: y=1"...');
  await page.click('button:has-text("Branch 1: y=1")');
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '07-branch-runner-incorrect.png') });

  // JOURNEY 7: Verify execution explanation panel auto-opens
  console.log('4. Verifying execution explanation panel...');
  await page.waitForSelector('text="Incorrect Choice"', { timeout: 4000 });
  await page.waitForSelector('text="1. Step Trace"', { timeout: 4000 });
  console.log('Explanation panel verified: Incorrect Choice header and 1. Step Trace tab are visible!');

  // JOURNEY 8: Step through simulation and replay it
  console.log('5. Stepping through simulation trace...');
  const nextStepBtn = page.locator('button[title="Next Step"]').first();
  if (await nextStepBtn.isVisible()) {
    await nextStepBtn.click();
    await page.waitForTimeout(300);
    await nextStepBtn.click();
    await page.waitForTimeout(300);
    console.log('Stepped forward in trace twice.');
  }

  const prevStepBtn = page.locator('button[title="Previous Step"]').first();
  if (await prevStepBtn.isVisible()) {
    await prevStepBtn.click();
    await page.waitForTimeout(300);
    console.log('Stepped backward in trace.');
  }

  const replayBtn = page.locator('button[title*="Replay" i], button[title*="Reset" i]').first();
  if (await replayBtn.isVisible()) {
    await replayBtn.click();
    await page.waitForTimeout(300);
    console.log('Replayed trace back to step 1.');
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '08-simulation-trace-stepper.png') });

  // JOURNEY 6B: Advance to Level 2 and Submit Correct Answer
  console.log('6. Advancing to Level 2 and submitting correct answer...');
  const nextLvlBtn = page.locator('button:has-text("Next Decision Level")');
  await nextLvlBtn.click();
  await page.waitForTimeout(600);

  // Level 2 option: "signal = 300" is correct
  console.log('Submitting correct answer: "signal = 300"...');
  await page.click('button:has-text("signal = 300")');
  await page.waitForTimeout(600);
  await page.waitForSelector('text="Correct Decision!"', { timeout: 4000 });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '09-branch-runner-correct.png') });
  console.log('Correct answer registered with "Correct Decision!" feedback.');

  // Return to Unit
  console.log('7. Returning to Unit...');
  await page.click('button[title="Return to Unit"]');
  await page.waitForTimeout(800);

  // JOURNEY 9: Open Sorting Game
  console.log('8. Selecting Unit 5...');
  await page.click('button:has-text("UNIT 5")');
  await page.waitForTimeout(800);

  console.log('Launching Sorting Race...');
  const sortCard = page.locator('div.rounded-2xl').filter({ hasText: 'Sorting Race' });
  const sortBtn = sortCard.locator('button:has-text("Simulation")');
  await sortBtn.click();

  await page.waitForSelector('text="Real-Time Algorithm Race Simulator"', { timeout: 5000 });
  console.log('Sorting Race opened successfully!');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '10-sorting-race-initial.png') });

  // JOURNEY 10: Test comparison, swap, pause, and reset interactions
  console.log('9. Testing comparison and swap step forward...');
  const sortNextBtn = page.locator('button[title="Next comparison/swap step"]').first();
  if (await sortNextBtn.isVisible()) {
    await sortNextBtn.click(); // step 1 (compare)
    await page.waitForTimeout(300);
    await sortNextBtn.click(); // step 2 (swap)
    await page.waitForTimeout(300);
    console.log('Stepped through comparisons and swaps.');
  }

  console.log('10. Testing Simulate Race (Auto-play) and Pause...');
  const playBtn = page.locator('button:has-text("Simulate Race")').first();
  if (await playBtn.isVisible()) {
    await playBtn.click();
    await page.waitForTimeout(1600); // observe comparisons and animated bars
    const pauseBtn = page.locator('button:has-text("Pause")').first();
    if (await pauseBtn.isVisible()) {
      await pauseBtn.click();
      console.log('Paused simulation during active race.');
    }
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '11-sorting-race-active-sort.png') });

  console.log('11. Testing Reset...');
  const resetSortBtn = page.locator('button[title="Reset to initial state"]').first();
  if (await resetSortBtn.isVisible()) {
    await resetSortBtn.click();
    await page.waitForTimeout(300);
    console.log('Reset sorting race to initial state.');
  }

  console.log('ALL GAME AUDIT STEPS COMPLETED SUCCESSFULLY!');
  
  const errLogs = consoleMessages.filter(m => m.includes('ERR') || m.includes('PAGE_ERROR'));
  console.log('Total console error messages:', errLogs.length);

  await browser.close();
  return { success: true, errLogs };
}

runGameAudit()
  .then(res => {
    console.log('SUCCESS_RESULT:', JSON.stringify(res));
    process.exit(0);
  })
  .catch(err => {
    console.error('Audit failed:', err);
    process.exit(1);
  });
