const { test, chromium } = require('@playwright/test');

test('Login only - 6 Accounts Parallel', async () => {
    test.setTimeout(24000000);

    // List your 6 accounts here
    const accounts = [
    { phone: '9134672016', password: 'Sunday$200' },

    { phone: '07044202312', password: 'Bouncer1234' },
    { phone: '9038400175', password: 'Xdollar1234' }
 ];

    let browser;

    try {
        browser = await chromium.launch();

        // Map each account to a worker promise to run them all at the same time
        const accountPromises = accounts.map(async (account, index) => {
            const accountLabel = `[Account ${index + 1} - ${account.phone}]`;
            let context;

            try {
                context = await browser.newContext({
                    headless: true,
                    viewport: {
                        width: 691,
                        height: 1536
                    },
                    deviceScaleFactor: 1,
                    isMobile: true,
                    hasTouch: true,
                    userAgent:
                        'Mozilla/5.0 (Linux; Android 10; Mobile; rv:89.0) Gecko/89.0 Firefox/89.0',
                    recordVideo: {
                        dir: `videos/account_${index + 1}/`,
                        size: {
                            width: 691,
                            height: 1536
                        }
                    }
                });

                const page = await context.newPage();

                const loginUrl = 'https://www.football.com/ng/m/home';
                console.log(`${accountLabel} Navigating to: ${loginUrl}`);

                await page.goto(loginUrl, {
                    timeout: 60000
                });

                await page.waitForLoadState('networkidle');
                await page.waitForTimeout(3000);

                // ==========================
                // Login
                // ==========================
                console.log(`${accountLabel} Performing login...`);

                const nigeriaButton = page.getByText('Nigeria', {
                    exact: true
                });

                await nigeriaButton.waitFor({
                    state: 'visible',
                    timeout: 60000
                });

                await nigeriaButton.scrollIntoViewIfNeeded();
                await page.waitForTimeout(2000);
                await nigeriaButton.click();

                await page.click('text=Login', {
                    timeout: 60000
                });

                await page.fill(
                    'input[placeholder="Mobile Number"]',
                    account.phone
                );

                await page.fill(
                    'input[placeholder="Password"]',
                    account.password
                );

                await page.click('button.login-btn', {
                    timeout: 60000
                });

                await page.waitForTimeout(5000);

                // ==========================
                // Open Match Loop
                // ==========================
                for (let i = 1; i <= 12; i++) {
                    console.log(`${accountLabel} Starting loop ${i} of 12`);

                    let restart = false;

                    await page.goto(
                        'https://www.football.com/ng/m/sport/football/International/World_Cup/Spain_vs_Argentina/sr:match:53452537',
                        {
                            timeout: 60000
                        }
                    );

                    await page.waitForLoadState('networkidle');
                    await page.waitForTimeout(3000);

                    // ==========================
                    // Draw Marker
                    // ==========================
                    await page.evaluate(() => {
                        const oldMarker = document.getElementById('tap-marker');

                        if (oldMarker) {
                            oldMarker.remove();
                        }

                        const marker = document.createElement('div');

                        marker.id = 'tap-marker';
                        marker.style.position = 'fixed';
                        marker.style.left = '361px';
                        marker.style.top = '1429px';
                        marker.style.width = '20px';
                        marker.style.height = '20px';
                        marker.style.borderRadius = '50%';
                        marker.style.background = 'lime';
                        marker.style.border = '2px solid white';
                        marker.style.transform = 'translate(-50%, -50%)';
                        marker.style.zIndex = '999999';
                        marker.style.pointerEvents = 'none';

                        document.body.appendChild(marker);
                    });

                    await page.waitForTimeout(5000);

                    // ==========================
                    // Initial Taps
                    // ==========================
                    console.log(`${accountLabel} Clicking first coordinate...`);
                    await page.touchscreen.tap(678, 1346);

                    await page.waitForTimeout(1000);

                    console.log(`${accountLabel} Clicking second coordinate...`);
                    await page.touchscreen.tap(679, 1375);

                    await page.waitForTimeout(1000);

                    // ==========================
                    // Four Coordinates
                    // ==========================
                    console.log(`${accountLabel} Clicking the 4 coordinates...`);

                    await page.touchscreen.tap(490, 559);
                    await page.waitForTimeout(1000);

                    await page.touchscreen.tap(490, 580);
                    await page.waitForTimeout(1000);

                    await page.touchscreen.tap(486, 533);
                    await page.waitForTimeout(1000);

                    console.log(`${accountLabel} Finished clicking the 4 coordinates.`);

                    // ==========================
                    // Keep Tapping Until View or Bet Now Appears
                    // ==========================
                    console.log(`${accountLabel} Waiting until "View" or "Bet Now" appears...`);

                    const startTime = Date.now();
                    const timeout = 10* 60 * 1000;

                    while (true) {
                        if (Date.now() - startTime >= timeout) {
                            console.log(`${accountLabel} Timed out after 1 minute.`);
                            restart = false;
                            break;
                        }

                        await page.touchscreen.tap(361, 1429);

                        const viewVisible = await page
                            .getByText('View', {
                                exact: true
                            })
                            .isVisible()
                            .catch(() => false);

                        const betNowVisible = await page
                            .getByText('Bet Now', {
                                exact: true
                            })
                            .isVisible()
                            .catch(() => false);

                        if (viewVisible || betNowVisible) {
                            console.log(`${accountLabel} "View" or "Bet Now" detected. Restarting...`);
                            restart = true;
                            break;
                        }

                        await page.waitForTimeout(100);
                    }

                    if (restart) {
                        continue;
                    }

                    break;
                }

                console.log(`${accountLabel} Ending test execution.`);
                await page.waitForTimeout(10000);

            } catch (innerError) {
                console.error(`Error in execution for ${accountLabel}:`, innerError);
            } finally {
                if (context) {
                    await context.close();
                }
            }
        });

        // Run all 6 account pipelines concurrently
        await Promise.all(accountPromises);

    } catch (error) {
        console.error(error);

    } finally {
        if (browser) {
            await browser.close();
        }
    }
});
