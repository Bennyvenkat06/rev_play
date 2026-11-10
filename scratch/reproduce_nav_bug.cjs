const { chromium } = require('C:/Users/Benny/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');

async function testNavBug() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

  page.on('console', msg => console.log('BROWSER LOG:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));

  console.log('Navigating to http://localhost:5173/');
  await page.goto('http://localhost:5173/');

  // Skip intro
  const skipBtn = page.locator('button:has-text("Skip to Practice")');
  if (await skipBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
    await skipBtn.click();
    console.log('Skipped intro.');
  } else {
    await page.waitForTimeout(4600);
  }

  await page.waitForTimeout(1000);

  // Inspect canvas at initial load
  const canvas1 = await page.evaluate(() => {
    const c = document.querySelector('[data-testid="hero-particle-canvas"]');
    if (!c) return { exists: false };
    const rect = c.getBoundingClientRect();
    const ctx = c.getContext('2d');
    const imgData = ctx.getImageData(0, 0, Math.min(c.width, 200), Math.min(c.height, 200)).data;
    let nonZero = 0;
    for (let i = 3; i < imgData.length; i += 4) {
      if (imgData[i] > 10) nonZero++;
    }
    return { exists: true, width: c.width, height: c.height, rectW: rect.width, rectH: rect.height, nonZeroPixels: nonZero };
  });
  console.log('Initial Canvas State:', canvas1);

  // Inspect Hero Headline
  const headline1 = await page.evaluate(() => {
    const el = document.querySelector('[data-testid="hero-headline-container"]');
    return el ? el.textContent.replace(/\s+/g, ' ').trim() : 'NOT_FOUND';
  });
  console.log('Initial Headline State:', headline1);

  // Now click Theory tab in navbar
  console.log('\n--- Navigating to Theory ---');
  await page.locator('header nav button:has-text("Theory")').click();
  await page.waitForTimeout(600);

  // Now click Home tab in navbar
  console.log('\n--- Returning to Home ---');
  await page.locator('header nav button:has-text("Home")').click();
  await page.waitForTimeout(1000);

  // Inspect canvas again!
  const canvas2 = await page.evaluate(() => {
    const c = document.querySelector('[data-testid="hero-particle-canvas"]');
    if (!c) return { exists: false };
    const rect = c.getBoundingClientRect();
    const ctx = c.getContext('2d');
    const imgData = ctx.getImageData(0, 0, Math.min(c.width, 200), Math.min(c.height, 200)).data;
    let nonZero = 0;
    for (let i = 3; i < imgData.length; i += 4) {
      if (imgData[i] > 10) nonZero++;
    }
    return { exists: true, width: c.width, height: c.height, rectW: rect.width, rectH: rect.height, nonZeroPixels: nonZero };
  });
  console.log('Returned Canvas State:', canvas2);

  // Inspect Hero Headline
  const headline2 = await page.evaluate(() => {
    const el = document.querySelector('[data-testid="hero-headline-container"]');
    return el ? el.textContent.replace(/\s+/g, ' ').trim() : 'NOT_FOUND';
  });
  console.log('Returned Headline State:', headline2);

  await page.screenshot({ path: 'scratch/audit-screenshots/hero-returned-state.png' });
  console.log('Saved screenshot to scratch/audit-screenshots/hero-returned-state.png');

  await browser.close();
}

testNavBug().catch(console.error);

