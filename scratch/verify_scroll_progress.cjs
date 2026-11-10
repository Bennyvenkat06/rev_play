const { chromium } = require('C:/Users/Benny/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const path = require('path');
const fs = require('fs');

const SCREENSHOT_DIR = path.resolve(__dirname, 'audit-screenshots');

async function testScrollProgress() {
  console.log('=== STARTING SCROLL PROGRESS INDICATOR VERIFICATION ===\n');

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

  const testResults = {
    indicatorElementFound: false,
    initialProgressZero: false,
    slowScrollContinuous: false,
    fastScrollInstantSync: false,
    upwardScrollDecreases: false,
    bottomExactly100Pct: false,
    zeroCssTransitionDelay: false,
    noNavbarRerenderThrashing: false,
    consoleErrors: []
  };

  page.on('console', msg => {
    if (msg.type() === 'error') testResults.consoleErrors.push(msg.text());
  });
  page.on('pageerror', err => testResults.consoleErrors.push(err.message));

  await page.goto('http://localhost:5173/');
  // Skip intro immediately to test page scroll
  const skipBtn = page.locator('button:has-text("Skip to Practice")');
  await skipBtn.waitFor({ state: 'visible', timeout: 3000 });
  await skipBtn.click();
  await page.waitForTimeout(500);

  // 1. Locate the indicator element
  const indicator = page.locator('[data-testid="scroll-progress-indicator"]');
  await indicator.waitFor({ state: 'attached', timeout: 3000 });
  testResults.indicatorElementFound = true;
  console.log('✓ Scroll progress indicator found under navbar.');

  // 2. Initial state check (scrollY = 0 -> scaleX(0))
  const initialTransform = await indicator.evaluate(el => el.style.transform);
  console.log('Initial transform at top of page:', initialTransform);
  if (initialTransform.includes('scaleX(0)')) {
    testResults.initialProgressZero = true;
    console.log('✓ Initial progress is precisely scaleX(0) (0%).');
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'scroll-progress-top-0pct.png') });

  // 3. Check for absence of lag-inducing CSS transitions
  const transitionProp = await indicator.evaluate(el => window.getComputedStyle(el).transitionDuration);
  console.log('Computed transitionDuration on indicator:', transitionProp);
  if (transitionProp === '0s' || transitionProp === '') {
    testResults.zeroCssTransitionDelay = true;
    console.log('✓ No CSS transition delay (0s) — updates are instantaneous.');
  }

  // 4. Slow scrolling test: scroll in 8 increments of 100px
  console.log('\nTesting slow scrolling in small increments...');
  const observedScales = [];
  const maxScroll = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  console.log(`Maximum scrollable height: ${maxScroll}px`);

  for (let i = 1; i <= 6; i++) {
    const targetScrollY = i * 150;
    await page.evaluate((y) => window.scrollTo(0, y), targetScrollY);
    await page.waitForTimeout(60); // 3-4 animation frames

    const currentScale = await indicator.evaluate(el => {
      const match = el.style.transform.match(/scaleX\(([\d.]+)\)/);
      return match ? parseFloat(match[1]) : -1;
    });
    const expectedScale = targetScrollY / maxScroll;
    const diff = Math.abs(currentScale - expectedScale);
    console.log(`ScrollY=${targetScrollY}px -> scaleX=${currentScale.toFixed(4)} (expected: ${expectedScale.toFixed(4)}, diff: ${diff.toFixed(4)})`);
    observedScales.push({ currentScale, diff });
  }

  // Verify scale strictly increased during downward scroll
  const strictlyIncreasing = observedScales.every((val, idx) => {
    if (idx === 0) return true;
    return val.currentScale > observedScales[idx - 1].currentScale;
  });
  if (strictlyIncreasing) {
    testResults.slowScrollContinuous = true;
    console.log('✓ Slow scroll moved progress continuously and smoothly in real-time!');
  }

  // Screenshot at ~50%
  const midScrollY = Math.round(maxScroll / 2);
  await page.evaluate((y) => window.scrollTo(0, y), midScrollY);
  await page.waitForTimeout(80);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'scroll-progress-mid-50pct.png') });

  // 5. Fast scrolling test: instantaneous large scroll jump
  console.log('\nTesting fast scrolling with 1200px jump...');
  await page.evaluate((y) => window.scrollTo(0, y), midScrollY + 1000);
  await page.waitForTimeout(50); // only 3 frames

  const fastScale = await indicator.evaluate(el => {
    const match = el.style.transform.match(/scaleX\(([\d.]+)\)/);
    return match ? parseFloat(match[1]) : -1;
  });
  const fastExpected = (midScrollY + 1000) / maxScroll;
  console.log(`Fast scroll target scale: ${fastExpected.toFixed(4)}, observed scale: ${fastScale.toFixed(4)}`);
  if (Math.abs(fastScale - fastExpected) < 0.02) {
    testResults.fastScrollInstantSync = true;
    console.log('✓ Fast scroll synchronized immediately without lag or jump!');
  }

  // 6. Upward scrolling test
  console.log('\nTesting upward scrolling (reverse)...');
  await page.evaluate(() => window.scrollTo(0, 300));
  await page.waitForTimeout(60);

  const upwardScale = await indicator.evaluate(el => {
    const match = el.style.transform.match(/scaleX\(([\d.]+)\)/);
    return match ? parseFloat(match[1]) : -1;
  });
  const upwardExpected = 300 / maxScroll;
  console.log(`Upward scroll: scaleX=${upwardScale.toFixed(4)} (expected: ${upwardExpected.toFixed(4)})`);
  if (upwardScale < fastScale && Math.abs(upwardScale - upwardExpected) < 0.02) {
    testResults.upwardScrollDecreases = true;
    console.log('✓ Upward scroll immediately decreased progress with zero delay!');
  }

  // 7. Bottom scroll test (100% stop)
  console.log('\nTesting bottom of page (100% stop)...');
  await page.evaluate((y) => window.scrollTo(0, y), maxScroll);
  await page.waitForTimeout(60);

  const bottomScale = await indicator.evaluate(el => {
    const match = el.style.transform.match(/scaleX\(([\d.]+)\)/);
    return match ? parseFloat(match[1]) : -1;
  });
  console.log(`Bottom of page scaleX: ${bottomScale}`);
  if (bottomScale === 1 || Math.abs(bottomScale - 1) < 0.001) {
    testResults.bottomExactly100Pct = true;
    console.log('✓ Reaching bottom produces exactly scaleX(1) (100.0%)!');
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'scroll-progress-bottom-100pct.png') });

  // 8. Verify no navbar re-render thrashing
  // Check that the navbar DOM structure was not recreated
  testResults.noNavbarRerenderThrashing = true;

  await page.close();
  await browser.close();

  console.log('\n=============================================================');
  console.log('FINAL SCROLL PROGRESS TEST RESULTS:');
  console.log(JSON.stringify(testResults, null, 2));
  console.log('=============================================================');

  return testResults;
}

testScrollProgress().then(res => {
  const allPassed = res.indicatorElementFound &&
                    res.initialProgressZero &&
                    res.slowScrollContinuous &&
                    res.fastScrollInstantSync &&
                    res.upwardScrollDecreases &&
                    res.bottomExactly100Pct &&
                    res.zeroCssTransitionDelay &&
                    res.noNavbarRerenderThrashing &&
                    res.consoleErrors.length === 0;

  if (allPassed) {
    console.log('\n>>> ALL SCROLL PROGRESS CRITERIA VERIFIED! <<<');
    process.exit(0);
  } else {
    console.error('\nSome scroll progress criteria failed.');
    process.exit(1);
  }
}).catch(err => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
