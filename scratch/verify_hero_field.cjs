const { chromium } = require('C:/Users/Benny/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const path = require('path');
const fs = require('fs');

const SCREENSHOT_DIR = path.resolve(__dirname, 'audit-screenshots');

async function verifyHeroAnimation() {
  console.log('--- STARTING REVPLAY HERO CURSOR ANIMATION VERIFICATION ---');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  const testResults = {
    desktopCursorReaction: false,
    surroundingNodesReaction: false,
    restingStateReset: false,
    mobileResponsive390px: false,
    tabletResponsive768px: false,
    reducedMotionCompliance: false,
    keyboardNavigable: false,
    consoleErrors: []
  };

  // =========================================================================
  // 1. DESKTOP TEST (1280x800)
  // =========================================================================
  console.log('\n1. Testing Desktop (1280x800)...');
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  
  page.on('console', msg => {
    if (msg.type() === 'error') testResults.consoleErrors.push(msg.text());
  });
  page.on('pageerror', err => testResults.consoleErrors.push(err.message));

  await page.goto('http://localhost:5173/');
  await page.waitForTimeout(4600); // intro dismiss

  // Locate the C Realm Field container
  const heroField = page.locator('[data-testid="hero-field"]');
  await heroField.waitFor({ state: 'visible', timeout: 5000 });
  console.log('✓ Hero field container found and visible!');

  // Capture desktop resting state
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'hero-desktop-resting.png') });

  // Move pointer inside hero field container using steps: 10 for continuous motion
  const heroBox = await heroField.boundingBox();
  console.log(`Hero container bounding box: x=${heroBox.x}, y=${heroBox.y}, w=${heroBox.width}, h=${heroBox.height}`);

  // Move from center towards top-right corner
  const startX = heroBox.x + heroBox.width * 0.5;
  const startY = heroBox.y + heroBox.height * 0.5;
  const targetX = heroBox.x + heroBox.width * 0.85;
  const targetY = heroBox.y + heroBox.height * 0.25;

  await page.mouse.move(startX, startY);
  await page.waitForTimeout(100);
  await page.mouse.move(targetX, targetY, { steps: 15 });
  await page.waitForTimeout(400); // allow RAF lerp to interpolate

  // Check transform on center emblem
  const centerTransformActive = await page.locator('[data-testid="center-emblem"]').evaluate(el => el.style.transform);
  console.log('Active transform on center emblem during pointer movement:', centerTransformActive);

  if (centerTransformActive.includes('translate3d') && !centerTransformActive.includes('translate3d(0px, 0px, 0px)')) {
    testResults.desktopCursorReaction = true;
    console.log('✓ Central C emblem dynamically shifted toward pointer coordinates!');
  }

  // Check transform on node elements
  const nodeTransforms = await page.locator('[data-testid^="hero-node-"]').evaluateAll(nodes => 
    nodes.map(n => ({ id: n.getAttribute('data-testid'), transform: n.style.transform }))
  );
  console.log('Node transforms during pointer movement:', nodeTransforms);
  const anyNodeMoved = nodeTransforms.some(n => n.transform.includes('translate3d') && !n.transform.includes('translate3d(0px, 0px, 0px)'));
  if (anyNodeMoved) {
    testResults.surroundingNodesReaction = true;
    console.log('✓ Surrounding nodes exhibited differential displacement!');
  }

  // Capture active pointer state screenshot
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'hero-desktop-cursor-active.png') });

  // Move pointer OUT of the container
  await page.mouse.move(10, 10, { steps: 5 });
  await page.waitForTimeout(900); // allow lerp deceleration back to origin

  const centerTransformResting = await page.locator('[data-testid="center-emblem"]').evaluate(el => el.style.transform);
  console.log('Transform after pointer leave (resting):', centerTransformResting);

  // Check if coordinates smoothly returned close to 0
  if (centerTransformResting.includes('translate3d(0') || centerTransformResting.includes('translate3d(-0') || centerTransformResting.includes('translate3d(0px')) {
    testResults.restingStateReset = true;
    console.log('✓ Smooth lerp restoration to resting origin verified!');
  }

  await page.close();

  // =========================================================================
  // 2. MOBILE TEST (390x844)
  // =========================================================================
  console.log('\n2. Testing Mobile (390x844)...');
  const mobilePage = await browser.newPage({ 
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true
  });

  await mobilePage.goto('http://localhost:5173/');
  await mobilePage.waitForTimeout(4600);

  const mobileHeroField = mobilePage.locator('[data-testid="hero-field"]');
  await mobileHeroField.waitFor({ state: 'visible', timeout: 5000 });

  // Check horizontal overflow
  const mobileOverflow = await mobilePage.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
    };
  });
  console.log(`Mobile dimensions: scrollWidth=${mobileOverflow.scrollWidth}, clientWidth=${mobileOverflow.clientWidth}, hasOverflow=${mobileOverflow.hasOverflow}`);

  if (!mobileOverflow.hasOverflow) {
    testResults.mobileResponsive390px = true;
    console.log('✓ 390px mobile layout has 0 horizontal scroll!');
  }

  // Tap simulation on mobile
  await mobileHeroField.tap();
  await mobilePage.waitForTimeout(400);

  await mobilePage.screenshot({ path: path.join(SCREENSHOT_DIR, 'hero-mobile-390px.png') });
  await mobilePage.close();

  // =========================================================================
  // 3. TABLET TEST (768x1024)
  // =========================================================================
  console.log('\n3. Testing Tablet (768x1024)...');
  const tabletPage = await browser.newPage({ viewport: { width: 768, height: 1024 } });
  await tabletPage.goto('http://localhost:5173/');
  await tabletPage.waitForTimeout(4600);

  const tabletOverflow = await tabletPage.evaluate(() => {
    return document.documentElement.scrollWidth <= document.documentElement.clientWidth;
  });
  if (tabletOverflow) {
    testResults.tabletResponsive768px = true;
    console.log('✓ 768px tablet layout has 0 horizontal scroll!');
  }
  await tabletPage.close();

  // =========================================================================
  // 4. REDUCED MOTION TEST
  // =========================================================================
  console.log('\n4. Testing Reduced Motion Preference...');
  const reducedMotionPage = await browser.newPage({ 
    viewport: { width: 1280, height: 800 },
    reducedMotion: 'reduce'
  });
  await reducedMotionPage.goto('http://localhost:5173/');
  await reducedMotionPage.waitForTimeout(4600);

  const reducedHeroField = reducedMotionPage.locator('[data-testid="hero-field"]');
  await reducedHeroField.waitFor({ state: 'visible', timeout: 5000 });

  // Move mouse across container
  const redBox = await reducedHeroField.boundingBox();
  await reducedMotionPage.mouse.move(redBox.x + redBox.width * 0.9, redBox.y + redBox.height * 0.2, { steps: 10 });
  await reducedMotionPage.waitForTimeout(400);

  const reducedTransform = await reducedMotionPage.locator('[data-testid="center-emblem"]').evaluate(el => el.style.transform);
  console.log('Transform under reduced motion during pointer move:', reducedTransform);

  // Under reduced motion, transform remains empty or static
  if (!reducedTransform || reducedTransform === '') {
    testResults.reducedMotionCompliance = true;
    console.log('✓ Pointer tracking safely disabled under prefers-reduced-motion!');
  }

  await reducedMotionPage.screenshot({ path: path.join(SCREENSHOT_DIR, 'hero-reduced-motion.png') });
  await reducedMotionPage.close();

  // =========================================================================
  // 5. KEYBOARD ACCESSIBILITY TEST
  // =========================================================================
  console.log('\n5. Testing Keyboard Accessibility...');
  const kbPage = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await kbPage.goto('http://localhost:5173/');
  await kbPage.waitForTimeout(4600);

  // Press Tab multiple times to verify focus progression onto primary CTA
  await kbPage.keyboard.press('Tab');
  await kbPage.keyboard.press('Tab');
  await kbPage.keyboard.press('Tab');
  await kbPage.keyboard.press('Tab');
  await kbPage.waitForTimeout(200);

  const activeElementInfo = await kbPage.evaluate(() => {
    const el = document.activeElement;
    return {
      tagName: el ? el.tagName : 'NONE',
      text: el ? el.textContent.trim().slice(0, 30) : '',
      title: el ? el.getAttribute('title') : ''
    };
  });
  console.log('Focused element after tabs:', activeElementInfo);

  if (activeElementInfo.tagName === 'BUTTON' || activeElementInfo.tagName === 'A') {
    testResults.keyboardNavigable = true;
    console.log('✓ Controls are fully keyboard reachable!');
  }

  await kbPage.close();
  await browser.close();

  console.log('\n=============================================================');
  console.log('FINAL HERO VERIFICATION SUMMARY:');
  console.log(JSON.stringify(testResults, null, 2));
  console.log('=============================================================');

  return testResults;
}

verifyHeroAnimation().then(res => {
  const allPassed = res.desktopCursorReaction && 
                    res.surroundingNodesReaction &&
                    res.restingStateReset &&
                    res.mobileResponsive390px && 
                    res.tabletResponsive768px && 
                    res.reducedMotionCompliance && 
                    res.keyboardNavigable &&
                    res.consoleErrors.length === 0;

  if (allPassed) {
    console.log('ALL HERO CRITERIA SATISFIED!');
    process.exit(0);
  } else {
    console.error('Some criteria were not satisfied.');
    process.exit(1);
  }
}).catch(err => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
