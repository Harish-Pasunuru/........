import { chromium } from 'playwright';

const BASE = 'http://localhost:4173/';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.screenshot({ path: '/home/user/qa/shots/10-welcome-telugu-390.png' });

// Language toggle to Telugu-only and screenshot again
await page.locator('.header-actions button').nth(3).click(); // language cycle: both -> en
await page.locator('.header-actions button').nth(3).click(); // en -> te
await page.waitForTimeout(300);
await page.screenshot({ path: '/home/user/qa/shots/11-welcome-te-only.png' });

// Golden rope scene reveal
await page.locator('.header-actions button').nth(3).click(); // back to both
await page.getByRole('button', { name: /Start the Magic/i }).click();
await page.waitForTimeout(600);
await page.locator('.station-btn').nth(5).click();
await page.waitForTimeout(600);
await page.getByRole('button', { name: /Tap for Surprise/i }).first().click();
await page.waitForTimeout(1800);
await page.screenshot({ path: '/home/user/qa/shots/12-remembrance-390.png' });

// Cake scene desktop
await page.setViewportSize({ width: 1280, height: 900 });
await page.getByRole('button', { name: /^Map$/ }).click();
await page.waitForTimeout(500);
await page.locator('.station-btn').nth(8).click();
await page.waitForTimeout(700);
await page.screenshot({ path: '/home/user/qa/shots/13-cake-1280.png' });

console.log('pageerrors:', errors.length ? errors : 'none');
await browser.close();
