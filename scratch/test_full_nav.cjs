const { chromium } = require('C:/Users/Benny/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const path = require('path');
const fs = require('fs');

async function testFullNavSequence() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

  page.on('console', msg => console.log('LOG:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('ERROR:', err.message));

  console.log('1. Loading initial page...');
  await page.goto('http://localhost:5173/');

  // Skip intro
  const skipBtn = page.locator('button:has-text("Skip to Practice")');
  if (await skipBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
    await skipBtn.click();
    console.log('✓ Skipped intro');
  } else {
    await page.waitForTimeout(4600);
  }
  await page.waitForTimeout(1000);

  // Helper to check hero state
  const checkHeroState = async (stepName) => {
    const data = await page.evaluate(() => {
      const canvas = document.querySelector('[data-testid="hero-particle-canvas"]');
      const headline = document.querySelector('[data-testid="hero-headline-container"]');
      const heroSection = document.querySelector('section');

      let canvasVisible = false;
      let nonZeroPixels = 0;
      let canvasW = 0, canvasH = 0;

      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        canvasW = rect.width;
        canvasH = rect.height;
        canvasVisible = rect.width > 0 && rect.height > 0 && window.getComputedStyle(canvas).visibility !== 'hidden';

        const ctx = canvas.getContext('2d');
        if (ctx) {
          const imgData = ctx.getImageData(0, 0, Math.min(canvas.width, 200), Math.min(canvas.height, 200)).data;
          for (let i = 3; i < imgData.length; i += 4) {
            if (imgData[i] > 10) nonZeroPixels++;
          }
        }
      }

      return {
        headlineText: headline ? headline.textContent.replace(/\s+/g, ' ').trim() : 'MISSING',
        canvasExists: Boolean(canvas),
        canvasVisible,
        canvasDimensions: `${canvasW}x${canvasH}`,
        nonZeroPixels
      };
    });

    console.log(`[${stepName}] Hero State:`, data);
    return data;
  };

  // Step 1: Initial Home
  await page.waitForTimeout(2500); // let initial typing complete
  await checkHeroState('INITIAL HOME');
  await page.screenshot({ path: 'scratch/audit-screenshots/nav-1-initial-home.png' });

  // Step 2: Navigate to Theory
  console.log('\nNavigating to Theory...');
  await page.locator('header nav button:has-text("Theory")').click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'scratch/audit-screenshots/nav-2-theory.png' });

  // Step 3: Return to Home
  console.log('\nReturning to Home (1st time)...');
  await page.locator('header nav button:has-text("Home")').click();
  await page.waitForTimeout(200); // Check IMMEDIATE state on return
  const immediateHome1 = await checkHeroState('HOME RETURN 1 (IMMEDIATE +200ms)');
  await page.screenshot({ path: 'scratch/audit-screenshots/nav-3-return-home-immediate.png' });
  await page.waitForTimeout(1000);
  await checkHeroState('HOME RETURN 1 (+1200ms)');

  // Step 4: Navigate to Laboratory
  console.log('\nNavigating to Laboratory...');
  await page.locator('header nav button:has-text("Laboratory")').click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'scratch/audit-screenshots/nav-4-lab.png' });

  // Step 5: Return to Home
  console.log('\nReturning to Home (2nd time)...');
  await page.locator('header nav button:has-text("Home")').click();
  await page.waitForTimeout(200);
  await checkHeroState('HOME RETURN 2 (from Lab)');

  // Step 6: Navigate to Revision Library (Notes)
  console.log('\nNavigating to Revision Library...');
  await page.locator('header nav button:has-text("Revision Library")').click();
  await page.waitForTimeout(600);

  // Step 7: Return to Home
  console.log('\nReturning to Home (3rd time)...');
  await page.locator('header nav button:has-text("Home")').click();
  await page.waitForTimeout(200);
  await checkHeroState('HOME RETURN 3 (from Notes)');

  // Step 8: Navigate to Progress
  console.log('\nNavigating to Progress...');
  await page.locator('header nav button:has-text("Progress")').click();
  await page.waitForTimeout(600);

  // Step 9: Return to Home
  console.log('\nReturning to Home (4th time)...');
  await page.locator('header nav button:has-text("Home")').click();
  await page.waitForTimeout(200);
  await checkHeroState('HOME RETURN 4 (from Progress)');

  await page.screenshot({ path: 'scratch/audit-screenshots/nav-5-return-home-final.png' });
  console.log('\nAll navigation steps complete.');
  await browser.close();
}

testFullNavSequence().catch(console.error);

