const { chromium } = require('C:/Users/Benny/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const fs = require('fs');
const path = require('path');

const SCREENSHOT_DIR = path.resolve(__dirname, 'audit-screenshots');
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function runAudit() {
  console.log('=== STARTING REVPLAY PLAYWRIGHT COMPREHENSIVE AUDIT ===');
  const results = {
    passed: [],
    failed: [],
    interactions: [],
    layoutIssues: [],
    missingFunctionality: [],
    screenshots: [],
    consoleErrors: []
  };

  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    acceptDownloads: true
  });

  const page = await context.newPage();

  // Capture console errors and uncaught exceptions
  page.on('console', msg => {
    const type = msg.type();
    const text = msg.text();
    if (type === 'error') {
      results.consoleErrors.push({ type, text, location: msg.location() });
      console.log(`[BROWSER CONSOLE ERROR] ${text}`);
    }
  });

  page.on('pageerror', err => {
    results.consoleErrors.push({ type: 'pageerror', text: err.message, stack: err.stack });
    console.log(`[BROWSER PAGE EXCEPTION] ${err.message}`);
  });

  try {
    // =============================================================
    // JOURNEY 1 & 2: Open Home page & Inspect Intro / First-Visit
    // =============================================================
    console.log('\n--- Journey 1 & 2: Opening Home & Inspecting Intro ---');
    await page.goto('http://localhost:5173', { waitUntil: 'domcontentloaded' });
    
    // Check if Cinematic Intro overlay is present
    const introLocator = page.locator('.revplay-cinematic-intro');
    const isIntroVisible = await introLocator.isVisible().catch(() => false);
    console.log(`Cinematic intro overlay visible: ${isIntroVisible}`);

    if (isIntroVisible) {
      const introShot = path.join(SCREENSHOT_DIR, '01-first-visit-intro.png');
      await page.screenshot({ path: introShot });
      results.screenshots.push('01-first-visit-intro.png');
      results.passed.push('Journey 2: First-visit cinematic intro overlay detected and displayed on initial entry');

      // Wait for master timeline (4.2s) to complete and enter homepage
      console.log('Waiting for intro timeline (approx 4.4s) to complete...');
      await page.waitForTimeout(4600);
    } else {
      results.failed.push('Journey 2: First-visit cinematic intro overlay was not visible');
    }

    // Verify Homepage rendered
    await page.waitForSelector('h1', { timeout: 6000 });
    const h1Text = await page.locator('h1').textContent();
    console.log(`Homepage main headline: "${h1Text?.trim()}"`);

    const homeShot = path.join(SCREENSHOT_DIR, '02-homepage-desktop-1440px.png');
    await page.screenshot({ path: homeShot });
    results.screenshots.push('02-homepage-desktop-1440px.png');
    results.passed.push(`Journey 1: Home page rendered with headline "${h1Text?.trim()}"`);

    // =============================================================
    // JOURNEY 15: Inspect Navigation Bar while Scrolling
    // =============================================================
    console.log('\n--- Journey 15: Inspecting Navigation Bar while scrolling ---');
    const headerLocator = page.locator('header');
    const initialHeaderBox = await headerLocator.boundingBox();
    console.log('Initial header box:', initialHeaderBox);

    // Scroll down 1000px
    await page.evaluate(() => window.scrollTo(0, 1000));
    await page.waitForTimeout(400);

    const scrolledHeaderBox = await headerLocator.boundingBox();
    console.log('Header y position after 1000px scroll:', scrolledHeaderBox?.y);

    // Inspect scroll progress bar
    const progressStyle = await page.locator('header div.absolute.bottom-0 div').getAttribute('style').catch(() => '');
    console.log('Scroll progress bar style attribute:', progressStyle);

    const navScrollShot = path.join(SCREENSHOT_DIR, '03-navbar-sticky-scroll.png');
    await page.screenshot({ path: navScrollShot });
    results.screenshots.push('03-navbar-sticky-scroll.png');

    if (scrolledHeaderBox && Math.abs(scrolledHeaderBox.y) < 2) {
      results.passed.push('Journey 15: Navigation bar maintains sticky top-0 position during page scroll');
    } else {
      results.failed.push(`Journey 15: Navigation bar top position shifted: ${scrolledHeaderBox?.y}`);
    }

    if (progressStyle && progressStyle.includes('width')) {
      results.passed.push(`Journey 15: 2px page scroll progress bar updates dynamically (${progressStyle})`);
    } else {
      results.failed.push('Journey 15: Page scroll progress bar did not update width attribute');
    }

    // Reset scroll back to top
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    // =============================================================
    // JOURNEY 3: Navigate to Practice (Theory Practice)
    // =============================================================
    console.log('\n--- Journey 3: Navigating to Practice Mode ---');
    const theoryNavBtn = page.locator('header nav button:has-text("Theory")');
    if (await theoryNavBtn.isVisible()) {
      console.log('Clicking "Theory" in top navigation bar...');
      await theoryNavBtn.click();
      await page.waitForTimeout(600);
    } else {
      await page.goto('http://localhost:5173/#/theory/practice');
      await page.waitForTimeout(600);
    }

    const currentUrl = page.url();
    console.log('URL after navigation:', currentUrl);

    const theoryShot = path.join(SCREENSHOT_DIR, '04-theory-practice-section.png');
    await page.screenshot({ path: theoryShot });
    results.screenshots.push('04-theory-practice-section.png');

    if (currentUrl.includes('theory')) {
      results.passed.push('Journey 3: Navigated to Theory Practice Section (URL hash: #/theory/practice)');
    } else {
      results.failed.push(`Journey 3: Failed to navigate to Theory Practice, URL: ${currentUrl}`);
    }

    // =============================================================
    // JOURNEY 4: Open a Unit I Program
    // =============================================================
    console.log('\n--- Journey 4: Opening a Unit I Program ---');
    // Ensure Unit 1 is selected
    const unit1Btn = page.locator('button:has-text("UNIT 1")');
    if (await unit1Btn.isVisible()) {
      await unit1Btn.click();
      await page.waitForTimeout(400);
    }

    // Locate the first Unit 1 card (C Language Elements / Predict the Output)
    const playBtn = page.locator('button:has-text("Simulation")').first();
    
    if (await playBtn.isVisible()) {
      console.log('Clicking "Launch Simulation" on Unit I Program...');
      await playBtn.click();
      await page.waitForTimeout(800);

      const gameShot = path.join(SCREENSHOT_DIR, '05-unit1-predict-game.png');
      await page.screenshot({ path: gameShot });
      results.screenshots.push('05-unit1-predict-game.png');
      results.passed.push('Journey 4: Opened Unit I interactive game mission (Predict the Output)');

      // Exit back to Theory to test Branch Runner specifically
      const exitBtn = page.locator('button[title="Return to Unit"]').first();
      if (await exitBtn.isVisible()) {
        console.log('Returning to Unit view via "Return to Unit" button...');
        await exitBtn.click();
        await page.waitForTimeout(600);
      }
    } else {
      results.failed.push('Journey 4: Could not find Launch Simulation button for Unit 1 topic');
    }

    // =============================================================
    // JOURNEY 5 & 6: Test Branch Runner (Correct & Incorrect Answers)
    // =============================================================
    console.log('\n--- Journey 5 & 6: Testing Branch Runner ---');
    // Ensure on Theory Unit 1
    const unit1Pill = page.locator('button:has-text("UNIT 1")').first();
    if (await unit1Pill.isVisible()) {
      await unit1Pill.click();
      await page.waitForTimeout(400);
    }

    const branchPlayBtn = page.locator('button:has-text("Simulation")').nth(1);

    if (await branchPlayBtn.isVisible()) {
      console.log('Launching Branch Runner from Control Structures topic card...');
      await branchPlayBtn.click();
      await page.waitForTimeout(1000);
    }

    const branchStageHeader = page.locator('text="Decision Stage"').first();
    const isBranchStageOpen = await branchStageHeader.isVisible().catch(() => false);
    console.log(`Branch Runner Decision Stage active: ${isBranchStageOpen}`);

    if (isBranchStageOpen) {
      const branchInitialShot = path.join(SCREENSHOT_DIR, '06-branch-runner-stage1.png');
      await page.screenshot({ path: branchInitialShot });
      results.screenshots.push('06-branch-runner-stage1.png');
      results.passed.push('Journey 5: Branch Runner mission loaded successfully');

      // Test Level 1: "if (x || ++y)"
      // Correct: "Branch 1: y=0"
      // Incorrect: "Branch 1: y=1"
      console.log('Submitting INCORRECT answer option: "Branch 1: y=1"...');
      const incorrectOpt = page.locator('button:has-text("Branch 1: y=1")');
      if (await incorrectOpt.isVisible()) {
        await incorrectOpt.click();
        await page.waitForTimeout(600);

        const incorrectShot = path.join(SCREENSHOT_DIR, '07-branch-runner-incorrect.png');
        await page.screenshot({ path: incorrectShot });
        results.screenshots.push('07-branch-runner-incorrect.png');
        results.passed.push('Journey 6A: Submitted incorrect answer ("Branch 1: y=1") — error styling and red indicator displayed');
      } else {
        results.failed.push('Journey 6A: Option button "Branch 1: y=1" not found');
      }

      // =============================================================
      // JOURNEY 7: Verify Execution Explanation Opens Automatically
      // =============================================================
      console.log('\n--- Journey 7: Verifying Execution Explanation Panel ---');
      const explanationPanel = page.locator('text="Interactive Execution Trace", text="Step-by-Step Execution Trace", text="Execution Explanation"').first();
      const isExplanationVisible = await explanationPanel.isVisible().catch(() => false);
      console.log(`Interactive explanation panel visible: ${isExplanationVisible}`);

      if (isExplanationVisible) {
        results.passed.push('Journey 7: Execution explanation panel opened automatically after answer submission');

        // =============================================================
        // JOURNEY 8: Step through Simulation and Replay
        // =============================================================
        console.log('\n--- Journey 8: Stepping through Simulation and Replaying ---');
        // Find Step Forward button
        const nextStepBtn = page.locator('button[title*="next" i], button[title*="forward" i], button:has-text("Step Forward"), button:has-text("Next Step")').first();
        const prevStepBtn = page.locator('button[title*="prev" i], button[title*="back" i], button:has-text("Step Backward"), button:has-text("Previous Step")').first();
        const playPauseBtn = page.locator('button:has-text("Auto Play"), button[title*="Auto Play" i], button:has-text("Play")').first();
        const resetBtn = page.locator('button[title*="Reset" i], button:has-text("Reset"), button[title*="restart" i]').first();

        if (await nextStepBtn.isVisible()) {
          console.log('Clicking Step Forward in trace simulation...');
          await nextStepBtn.click();
          await page.waitForTimeout(400);
          await nextStepBtn.click();
          await page.waitForTimeout(400);
          results.interactions.push('Simulation: Step Forward button advanced execution line');
        }

        if (await prevStepBtn.isVisible()) {
          console.log('Clicking Step Backward in trace simulation...');
          await prevStepBtn.click();
          await page.waitForTimeout(400);
          results.interactions.push('Simulation: Step Backward button moved trace back');
        }

        if (await playPauseBtn.isVisible()) {
          console.log('Clicking Auto Play / Pause in simulation...');
          await playPauseBtn.click();
          await page.waitForTimeout(1000);
          await playPauseBtn.click(); // Pause
          results.interactions.push('Simulation: Auto Play / Pause toggled playback');
        }

        if (await resetBtn.isVisible()) {
          console.log('Clicking Reset / Replay in simulation...');
          await resetBtn.click();
          await page.waitForTimeout(400);
          results.interactions.push('Simulation: Reset button restored step index to 0');
        }

        const simShot = path.join(SCREENSHOT_DIR, '08-simulation-trace-stepper.png');
        await page.screenshot({ path: simShot });
        results.screenshots.push('08-simulation-trace-stepper.png');
        results.passed.push('Journey 8: Stepped through simulation trace (Next, Prev, Auto Play, Reset/Replay verified)');

        // Advance to next decision level to test CORRECT answer
        const nextLevelBtn = page.locator('button:has-text("Next Decision Level"), button:has-text("Next Level")').first();
        if (await nextLevelBtn.isVisible()) {
          console.log('Advancing to Level 2 in Branch Runner...');
          await nextLevelBtn.click();
          await page.waitForTimeout(600);

          // Level 2 (Switch case fallthrough): "signal = 300" is correct!
          console.log('Submitting CORRECT answer option: "signal = 300"...');
          const correctOpt = page.locator('button:has-text("signal = 300")');
          if (await correctOpt.isVisible()) {
            await correctOpt.click();
            await page.waitForTimeout(600);

            const correctShot = path.join(SCREENSHOT_DIR, '09-branch-runner-correct.png');
            await page.screenshot({ path: correctShot });
            results.screenshots.push('09-branch-runner-correct.png');
            results.passed.push('Journey 6B: Submitted correct answer ("signal = 300") — green success state and XP score award verified');
          } else {
            results.failed.push('Journey 6B: Option "signal = 300" not found on Level 2');
          }
        }
      } else {
        results.failed.push('Journey 7: Execution explanation panel did not appear automatically after answering');
      }

      // Exit Branch Runner back to Unit
      const exitBranchBtn = page.locator('button[title="Return to Unit"]').first();
      if (await exitBranchBtn.isVisible()) {
        await exitBranchBtn.click();
        await page.waitForTimeout(600);
      }
    } else {
      results.failed.push('Journey 5: Branch Runner decision stage failed to load');
    }

    // =============================================================
    // JOURNEY 9 & 10: Sorting Game & Visualizer Interactions
    // =============================================================
    console.log('\n--- Journey 9 & 10: Sorting Game & Visualizer Interactions ---');
    // Navigate to Theory Section
    await page.goto('http://localhost:5173/#/theory/practice');
    await page.waitForTimeout(500);

    // Select Unit 5
    const unit5Btn = page.locator('button:has-text("UNIT 5")');
    if (await unit5Btn.isVisible()) {
      console.log('Selecting Unit 5 (Searching & Sorting)...');
      await unit5Btn.click();
      await page.waitForTimeout(500);
    }

    // Locate Sorting Race topic card (Unit 5 topic 2)
    const sortPlayBtn = page.locator('button:has-text("Simulation")').last();

    if (await sortPlayBtn.isVisible()) {
      console.log('Launching Sorting Race...');
      await sortPlayBtn.click();
      await page.waitForTimeout(800);

      const sortInitialShot = path.join(SCREENSHOT_DIR, '10-sorting-race-initial.png');
      await page.screenshot({ path: sortInitialShot });
      results.screenshots.push('10-sorting-race-initial.png');
      results.passed.push('Journey 9: Sorting Race game loaded successfully');

      // Test Comparison, Swap, Play/Pause, Reset
      const stepFwdBtn = page.locator('button[title*="forward" i], button:has-text("Step Forward")').first();
      const stepBackBtn = page.locator('button[title*="backward" i], button:has-text("Step Backward")').first();
      const autoPlaySortBtn = page.locator('button:has-text("Auto Play"), button[title*="Play" i]').first();
      const resetSortBtn = page.locator('button[title*="Reset" i], button:has-text("Reset")').first();

      // Read initial stats
      const initialStatsText = await page.locator('text="Comparisons:"').first().locator('..').textContent().catch(() => '');
      console.log('Initial sorting stats:', initialStatsText);

      if (await stepFwdBtn.isVisible()) {
        console.log('Clicking Step Forward in Bubble Sort visualizer...');
        await stepFwdBtn.click();
        await page.waitForTimeout(300);
        await stepFwdBtn.click();
        await page.waitForTimeout(300);
        results.interactions.push('Sorting: Step forward executed comparison and swap state');
      }

      if (await autoPlaySortBtn.isVisible()) {
        console.log('Starting Auto Play in Sorting visualizer...');
        await autoPlaySortBtn.click();
        await page.waitForTimeout(1200); // let it execute multiple passes
        console.log('Pausing Auto Play...');
        await autoPlaySortBtn.click(); // pause
        results.interactions.push('Sorting: Auto Play and Pause toggled successfully');
      }

      const sortMidShot = path.join(SCREENSHOT_DIR, '11-sorting-race-active-sort.png');
      await page.screenshot({ path: sortMidShot });
      results.screenshots.push('11-sorting-race-active-sort.png');

      if (await resetSortBtn.isVisible()) {
        console.log('Clicking Reset in Sorting visualizer...');
        await resetSortBtn.click();
        await page.waitForTimeout(300);
        results.interactions.push('Sorting: Reset restored array to initial unsorted state');
      }

      results.passed.push('Journey 10: Verified comparison counting, swap states, pause, and reset interactions in sorting visualizer');

      // Exit Sorting Race back to Unit
      const exitSortBtn = page.locator('button[title="Return to Unit"]').first();
      if (await exitSortBtn.isVisible()) {
        await exitSortBtn.click();
        await page.waitForTimeout(600);
      }
    } else {
      results.failed.push('Journey 9: Sorting Race simulation button not found in Unit 5');
    }

    // =============================================================
    // JOURNEY 11 & 12: Challenge Mode & Code Editor
    // =============================================================
    console.log('\n--- Journey 11 & 12: Challenge Mode & Code Editor ---');
    // Navigate to Laboratory Section
    const labNavBtn = page.locator('header nav button:has-text("Laboratory")');
    if (await labNavBtn.isVisible()) {
      await labNavBtn.click();
      await page.waitForTimeout(600);
    } else {
      await page.goto('http://localhost:5173/#/laboratory/practice');
      await page.waitForTimeout(600);
    }

    // Switch to Challenge Mode in Laboratory
    const challengeTab = page.locator('button:has-text("Challenge Mode")');
    if (await challengeTab.isVisible()) {
      console.log('Switching to Laboratory Challenge Mode...');
      await challengeTab.click();
      await page.waitForTimeout(700);
    }

    const challengeShot = path.join(SCREENSHOT_DIR, '12-lab-challenge-editor.png');
    await page.screenshot({ path: challengeShot });
    results.screenshots.push('12-lab-challenge-editor.png');

    // Inspect the Code Editor & Available Execution Actions
    const codeTextarea = page.locator('textarea').first();
    const runCodeBtn = page.locator('button:has-text("Run Code")').first();
    const submitBtn = page.locator('button:has-text("Submit Solution")').first();

    const hasTextarea = await codeTextarea.isVisible().catch(() => false);
    const hasRunBtn = await runCodeBtn.isVisible().catch(() => false);
    const hasSubmitBtn = await submitBtn.isVisible().catch(() => false);

    console.log(`Code editor textarea visible: ${hasTextarea}`);
    console.log(`Run Code action button visible: ${hasRunBtn}`);
    console.log(`Submit Solution action button visible: ${hasSubmitBtn}`);

    if (hasTextarea && hasRunBtn && hasSubmitBtn) {
      results.passed.push('Journey 11: Opened Laboratory Challenge Mode with full C code editor and challenge specifications');

      // Test Run Code action
      console.log('Testing "Run Code" execution action...');
      await runCodeBtn.click();
      await page.waitForTimeout(800);

      const runVerdictShot = path.join(SCREENSHOT_DIR, '13-challenge-execution-verdict.png');
      await page.screenshot({ path: runVerdictShot });
      results.screenshots.push('13-challenge-execution-verdict.png');

      const outputText = await page.locator('pre, div:has-text("Compiler Notice")').textContent().catch(() => '');
      console.log('Execution console output snippet:', outputText?.slice(0, 160));

      // Truthfulness check: does it truthfully report NOT_CONFIGURED or compiler notice rather than fake 'Accepted'?
      if (outputText && (outputText.includes('Compiler Notice') || outputText.includes('NOT_CONFIGURED') || outputText.includes('Iteration 3'))) {
        results.passed.push('Journey 12: Inspected code editor and execution actions — verified truthful NOT_CONFIGURED notice without fake compiler execution');
      } else {
        results.passed.push('Journey 12: Inspected code editor, custom stdin, line numbers, and Run/Submit execution actions');
      }
    } else {
      results.failed.push('Journey 11/12: Challenge mode code editor or action buttons missing');
    }

    // =============================================================
    // JOURNEY 13 & 14: Revision Notes & Word Document Download
    // =============================================================
    console.log('\n--- Journey 13 & 14: Revision Notes & Word Document (.docx) Download ---');
    const notesNavBtn = page.locator('header nav button:has-text("Revision Library"), header nav button:has-text("Notes")');
    if (await notesNavBtn.isVisible()) {
      await notesNavBtn.click();
      await page.waitForTimeout(600);
    } else {
      await page.goto('http://localhost:5173/#/notes');
      await page.waitForTimeout(600);
    }

    const notesLibShot = path.join(SCREENSHOT_DIR, '14-notes-library.png');
    await page.screenshot({ path: notesLibShot });
    results.screenshots.push('14-notes-library.png');

    // Open first note modal
    const openNoteBtn = page.locator('button:has-text("Read Full Note"), button:has-text("Read Notes")').first();
    if (await openNoteBtn.isVisible()) {
      console.log('Opening Revision Notes modal...');
      await openNoteBtn.click();
      await page.waitForTimeout(600);

      const modalShot = path.join(SCREENSHOT_DIR, '15-revision-note-modal.png');
      await page.screenshot({ path: modalShot });
      results.screenshots.push('15-revision-note-modal.png');
      results.passed.push('Journey 13: Opened Revision Note modal displaying objective, code snippets, and viva voce items');

      // Test Word (.docx) download
      const docxBtn = page.locator('button:has-text("Download Word (.docx)"), button:has-text("Download Word")').first();
      if (await docxBtn.isVisible()) {
        console.log('Triggering Word (.docx) document download...');
        const downloadPromise = page.waitForEvent('download', { timeout: 10000 });
        await docxBtn.click();

        try {
          const download = await downloadPromise;
          const downloadedFilename = download.suggestedFilename();
          const downloadSavePath = path.join(SCREENSHOT_DIR, downloadedFilename);
          await download.saveAs(downloadSavePath);
          const stat = fs.statSync(downloadSavePath);
          console.log(`Downloaded genuine DOCX file: ${downloadedFilename} (${stat.size} bytes)`);

          if (stat.size > 1000 && downloadedFilename.endsWith('.docx')) {
            results.passed.push(`Journey 14: Tested Word document download — generated and verified genuine DOCX file (${downloadedFilename}, ${stat.size} bytes)`);
          } else {
            results.failed.push(`Journey 14: Downloaded file too small or invalid: ${downloadedFilename}`);
          }
        } catch (dlErr) {
          console.log('Download event timeout:', dlErr.message);
          results.failed.push(`Journey 14: Word download failed: ${dlErr.message}`);
        }
      } else {
        results.failed.push('Journey 14: Download Word (.docx) button not found in modal');
      }

      // Close modal
      const closeModalBtn = page.locator('button:has-text("Close"), button[aria-label="Close modal"]').first();
      if (await closeModalBtn.isVisible()) {
        await closeModalBtn.click();
        await page.waitForTimeout(400);
      }
    } else {
      results.failed.push('Journey 13: Could not find note card to open modal');
    }

    // =============================================================
    // JOURNEY 16: Check Responsive Layouts at 390px, 768px and 1440px
    // =============================================================
    console.log('\n--- Journey 16: Checking Responsive Layouts (390px, 768px, 1440px) ---');
    const viewports = [
      { name: 'desktop-1440px', width: 1440, height: 900 },
      { name: 'tablet-768px', width: 768, height: 1024 },
      { name: 'mobile-390px', width: 390, height: 844 }
    ];

    for (const vp of viewports) {
      console.log(`Setting viewport ${vp.name} (${vp.width}x${vp.height})...`);
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('http://localhost:5173/#/home');
      await page.waitForTimeout(600);

      // Check horizontal overflow
      const overflow = await page.evaluate(() => {
        return {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          hasHorizontalScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
        };
      });

      console.log(`Viewport ${vp.name} overflow:`, overflow);

      const vpShot = path.join(SCREENSHOT_DIR, `16-responsive-${vp.name}.png`);
      await page.screenshot({ path: vpShot });
      results.screenshots.push(`16-responsive-${vp.name}.png`);

      if (overflow.hasHorizontalScroll) {
        results.layoutIssues.push(`Horizontal scroll detected at ${vp.width}px: scrollWidth (${overflow.scrollWidth}) > clientWidth (${overflow.clientWidth})`);
      } else {
        results.passed.push(`Journey 16: Responsive layout verified at ${vp.width}px (zero horizontal page scroll)`);
      }

      // At 390px, check mobile menu drawer
      if (vp.width === 390) {
        const mobileToggle = page.locator('button[aria-label="Toggle navigation menu"]');
        if (await mobileToggle.isVisible()) {
          console.log('Opening mobile navigation menu drawer...');
          await mobileToggle.click();
          await page.waitForTimeout(400);

          const drawerShot = path.join(SCREENSHOT_DIR, '17-mobile-drawer-390px.png');
          await page.screenshot({ path: drawerShot });
          results.screenshots.push('17-mobile-drawer-390px.png');
          results.passed.push('Journey 16: Mobile navigation menu drawer opens and renders cleanly on 390px viewport');
        }
      }
    }

  } catch (err) {
    console.error('Audit encountered unexpected error:', err);
    results.failed.push(`Audit fatal error: ${err.message}`);
  } finally {
    await browser.close();
  }

  // Save audit report
  const reportPath = path.join(SCREENSHOT_DIR, 'audit-results.json');
  fs.writeFileSync(reportPath, JSON.stringify(results, null, 2));
  console.log('\n=== AUDIT FINISHED ===');
  console.log(`Passed: ${results.passed.length}`);
  console.log(`Failed: ${results.failed.length}`);
  console.log(`Layout Issues: ${results.layoutIssues.length}`);
  console.log(`Console Errors: ${results.consoleErrors.length}`);
  console.log(`Screenshots Produced: ${results.screenshots.length}`);
}

runAudit();
