const { chromium } = require('C:/Users/Benny/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');

async function testMobileNavSequence() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

  const errors = [];
  page.on('pageerror', err => errors.push(err.message));

  console.log('1. Loading page on mobile (390px)...');
  await page.goto('http://localhost:5173/');

  const skipBtn = page.locator('button:has-text("Skip to Practice")');
  if (await skipBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
    await skipBtn.click();
  } else {
    await page.waitForTimeout(4600);
  }
  await page.waitForTimeout(1000);

  const checkHero = async (step) => {
    const data = await page.evaluate(() => {
      const headline = document.querySelector('[data-testid="hero-headline-container"]');
      const canvas = document.querySelector('[data-testid="hero-particle-canvas"]');
      let nonZeroPixels = 0;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const img = ctx.getImageData(0, 0, Math.min(canvas.width, 100), Math.min(canvas.height, 100)).data;
          for (let i = 3; i < img.length; i += 4) {
            if (img[i] > 10) nonZeroPixels++;
          }
        }
      }
      return {
        text: headline ? headline.textContent.replace(/\s+/g, ' ').trim() : '',
        canvasOk: Boolean(canvas && canvas.clientWidth > 0 && canvas.clientHeight > 0),
        nonZeroPixels
      };
    });
    console.log(`[Mobile ${step}]:`, data);
    return data;
  };

  await page.waitForTimeout(2000);
  await checkHero('INITIAL HOME');

  // Mobile navigation via hamburger drawer
  const navTo = async (label) => {
    await page.locator('button[aria-label="Toggle navigation menu"]').click();
    await page.waitForTimeout(200);
    await page.locator(`div.lg\\:hidden button:has-text("${label}")`).click();
    await page.waitForTimeout(300);
  };

  // 1. Navigate to Theory
  console.log('\nNavigating to Theory...');
  await navTo('Theory');

  // Return to Home
  console.log('Returning to Home...');
  await navTo('Home');
  await page.waitForTimeout(200);
  await checkHero('RETURN FROM THEORY');

  // 2. Navigate to Laboratory
  console.log('\nNavigating to Laboratory...');
  await navTo('Laboratory');

  // Return to Home
  console.log('Returning to Home...');
  await navTo('Home');
  await page.waitForTimeout(200);
  await checkHero('RETURN FROM LAB');

  // 3. Navigate to Revision Library
  console.log('\nNavigating to Revision Library...');
  await navTo('Revision Library');

  // Return to Home
  console.log('Returning to Home...');
  await navTo('Home');
  await page.waitForTimeout(200);
  await checkHero('RETURN FROM NOTES');

  console.log('\nErrors recorded:', errors);
  await browser.close();
}

testMobileNavSequence().catch(console.error);
