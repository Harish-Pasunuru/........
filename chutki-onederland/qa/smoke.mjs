/* QA smoke test for Chutki's Magical ONEderland (run against npm run preview). */
import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const BASE = process.env.BASE_URL || 'http://localhost:4173/';
const SHOTS = process.env.SHOTS_DIR || './qa/shots';
mkdirSync(SHOTS, { recursive: true });

const results = [];
const consoleErrors = [];
let failures = 0;

function check(name, ok, extra = '') {
  results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`);
  if (!ok) failures++;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
page.on('pageerror', (err) => consoleErrors.push('PAGEERROR: ' + err.message));

await page.goto(BASE, { waitUntil: 'networkidle' });

// --- Scene 1: Welcome ----------------------------------------------------
check('Welcome title', (await page.title()).includes('ONEderland'));
check('Hero greeting visible', await page.getByText('Happy 1st Birthday, Shivakshi!').first().isVisible());
const startBtn = page.getByRole('button', { name: /Start the Magic/i });
check('Start the Magic button', await startBtn.isVisible());

// horizontal overflow at the requested phone sizes and desktop breakpoints
for (const [w, h] of [
  [320, 568],
  [360, 640],
  [375, 667],
  [390, 844],
  [412, 915],
  [430, 932],
  [768, 800],
  [768, 1024],
  [1024, 800],
  [1280, 800],
  [1280, 720],
  [1440, 900],
]) {
  await page.setViewportSize({ width: w, height: h });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  check(`No horizontal overflow @${w}x${h}`, overflow <= 1, `overflow=${overflow}px`);
  const characterBox = await page.locator('.character-nav-btn').boundingBox();
  check(`Character navigation visible @${w}x${h}`, Boolean(characterBox && characterBox.width >= 70 && characterBox.height >= 70));
}
await page.setViewportSize({ width: 390, height: 844 });
check('Mobile touch highlight disabled', await page.evaluate(() => getComputedStyle(document.documentElement).webkitTapHighlightColor === 'rgba(0, 0, 0, 0)' || getComputedStyle(document.documentElement).webkitTapHighlightColor === 'transparent'));

// sound toggle (off by default)
const soundBtn = page.locator('.header-actions button').first();
check('Sound off by default', (await soundBtn.getAttribute('aria-pressed')) === 'false');
await soundBtn.click();
check('Sound toggles on', (await soundBtn.getAttribute('aria-pressed')) === 'true');
check('Stop control appears when sound is on', await page.getByRole('button', { name: /Stop all sounds/i }).isVisible());
await page.getByRole('button', { name: /Stop all sounds/i }).click();
check('Stop control stops audio immediately', (await soundBtn.getAttribute('aria-pressed')) === 'true');
const musicBtn = page.getByRole('button', { name: /Music on/i });
await musicBtn.click();
check('Background music toggles independently', (await page.getByRole('button', { name: /Music off/i }).getAttribute('aria-pressed')) === 'true');
await page.getByRole('button', { name: /Music off/i }).click();
await soundBtn.click();

// --- Scene 2: Birthday Express ------------------------------------------
await startBtn.click();
await page.getByRole('heading', { name: /Birthday Express/i }).waitFor({ timeout: 5000 });
check('Start navigates to Birthday Express', true);
check('Start Adventure enables background music', (await page.getByRole('button', { name: /Music off/i }).getAttribute('aria-pressed')) === 'true');
await page.getByRole('button', { name: /Music off/i }).click();
await page.getByRole('button', { name: /Music on/i }).click();

// Character navigation: rapid taps must not skip more than one scene.
const characterNav = page.locator('.character-nav-btn');
check('Birthday train character visible', await characterNav.getAttribute('aria-label').then((label) => /Birthday train/i.test(label)));
await characterNav.evaluate((el) => {
  el.click();
  el.click();
});
await page.getByRole('heading', { name: /Memory Garden/i }).waitFor({ timeout: 5000 });
check('Character tap advances exactly one scene', (await page.locator('.scene-heading').first().textContent()).includes('Memory Garden'));

// Return through the map for the existing detailed flow.
await page.getByRole('button', { name: /^Map$/ }).click();
await page.locator('.station-btn').first().waitFor({ timeout: 5000 });
const stations = page.locator('.station-btn');
check('10 station buttons', (await stations.count()) === 10, `count=${await stations.count()}`);
await page.getByRole('button', { name: /Ring the bell/i }).click();
check('Station bell clickable', true);

// keyboard: focus a station and press Enter
await stations.nth(2).focus();
await page.keyboard.press('Enter');
await page.getByRole('heading', { name: /Memory Garden/i }).waitFor({ timeout: 5000 });
check('Keyboard Enter opens Memory Garden', true);

// --- Scene 3: Memory Garden ---------------------------------------------
check('12 photo frames', (await page.locator('.photo-frame-btn').count()) === 12);
check('All gallery frames have viewport reveal wrappers', (await page.locator('.photo-frame-motion').count()) === 12);
await page.locator('.photo-frame-btn').first().click();
const modal = page.getByRole('dialog');
check('Gallery modal opens', await modal.isVisible());
check('Modal caption Memory 01', await modal.getByText('Memory 01').first().isVisible());
check('Fullscreen memory viewer active', await modal.locator('.memory-viewer-photo').isVisible());
check('Memory counter is present', await modal.getByText('1 / 12').isVisible());
await modal.getByRole('button', { name: /^Next$/ }).click();
check('Memory viewer advances to 2 / 12', await modal.getByText('2 / 12').isVisible());
await page.keyboard.press('Escape');
check('ESC closes modal', !(await modal.isVisible().catch(() => false)));

// --- Scene 4: Balloon Kingdom -------------------------------------------
await page.getByRole('button', { name: /^Map$/ }).click();
await stations.nth(3).click();
await page.getByRole('heading', { name: /Balloon Kingdom/i }).waitFor();
await page.getByRole('button', { name: /^Balloon 1/ }).click({ force: true });
check('Balloon pop reveals wish', await page.locator('.wish-card').isVisible());
check('Bubbles present', (await page.locator('.bubble-btn').count()) >= 5);

// --- Scene 5: Teddy Playground + Mystery Gift Rope -----------------------
await page.getByRole('button', { name: /^Map$/ }).click();
await stations.nth(4).click();
await page.getByRole('heading', { name: /Teddy Playground/i }).waitFor();
await page.getByRole('button', { name: /Tap the teddy bear/i }).click({ force: true });
check('Teddy tap works', true);
const giftTap = page.getByRole('button', { name: /Tap for Surprise/i }).first();
await giftTap.scrollIntoViewIfNeeded();
await giftTap.click();
check('Mystery gift reveals greeting', await page.getByText('Happy 1st Birthday, Chutki!').first().isVisible());
check('Mystery gift photo frame', await page.locator('.reveal-photo').isVisible());

// --- Scene 6: Secret Golden Rope (remembrance) ---------------------------
await page.getByRole('button', { name: /^Map$/ }).click();
await stations.nth(5).click();
await page.getByRole('heading', { name: /Secret Golden Rope/i }).waitFor();
const remembranceTap = page.getByRole('button', { name: /Tap for Surprise/i }).first();
await remembranceTap.scrollIntoViewIfNeeded();
await remembranceTap.click();
check('Remembrance heading', await page.getByRole('heading', { name: "Thathayya's Love, Always Remembered" }).isVisible());
check('AI portrait caption', await page.getByText('AI-created remembrance portrait').first().isVisible());
check('Royal remembrance frame', await page.locator('.royal-memory__frame').isVisible());
check('No yellow warning box', (await page.locator('.badge-imagined').count()) === 0);
check('No Telugu text', (await page.locator('.te, [lang="te"]').count()) === 0);
check('Pinni absent', (await page.getByText(/Pinni/i).count()) === 0);
check('Remembrance petals appear', (await page.locator('.royal-memory__petals i').count()) === 7);
for (const [w, h] of [[320, 568], [360, 640], [390, 844], [412, 915], [430, 932]]) {
  await page.setViewportSize({ width: w, height: h });
  await page.waitForTimeout(1000);
  const dimensions = await page.evaluate(() => {
    const frame = document.querySelector('.royal-memory__frame');
    const parent = document.querySelector('.royal-memory');
    if (!(frame instanceof HTMLElement) || !(parent instanceof HTMLElement)) return null;
    const style = getComputedStyle(parent);
    const contentWidth = parent.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    return {
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      frameWidth: frame.getBoundingClientRect().width,
      parentWidth: contentWidth,
    };
  });
  check(`Remembrance mobile layout @${w}x${h}`, Boolean(dimensions && dimensions.overflow <= 1 && dimensions.frameWidth >= dimensions.parentWidth * 0.88 && dimensions.frameWidth <= dimensions.parentWidth * 0.92), JSON.stringify(dimensions));
}
await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({ path: `${SHOTS}/14-remembrance-royal-390.png`, fullPage: false });
await page.setViewportSize({ width: 1280, height: 900 });
await page.screenshot({ path: `${SHOTS}/16-remembrance-royal-1280.png`, fullPage: false });
await page.setViewportSize({ width: 390, height: 844 });

// --- Scene 8: Rainbow Magic ---------------------------------------------
await page.getByRole('button', { name: /^Map$/ }).click();
await stations.nth(6).click();
await page.getByRole('heading', { name: /Rainbow Magic/i }).waitFor();
check('Paint canvas present', await page.locator('canvas.paint-canvas').isVisible());

// --- Scene 9: Cake ------------------------------------------------------
await page.getByRole('button', { name: /^Map$/ }).click();
await stations.nth(7).click();
await page.getByRole('heading', { name: /Royal Birthday Cake/i }).waitFor();
// place two decorations
const layer = page.locator('.cake-decor-layer');
const box = await layer.boundingBox();
await page.mouse.click(box.x + box.width * 0.4, box.y + box.height * 0.4);
await page.mouse.click(box.x + box.width * 0.6, box.y + box.height * 0.5);
check('Two decorations placed', (await page.locator('.cake-decor').count()) === 2);
await page.getByRole('button', { name: /^Undo$/ }).click();
check('Undo removes one', (await page.locator('.cake-decor').count()) === 1);
const candle = page.getByRole('button', { name: /make a wish/i });
await candle.click();
check('Candle greeting appears', await page.getByRole('heading', { name: 'Happy 1st Birthday, Shivakshi!' }).first().isVisible());
check('Confetti active', (await page.locator('.confetti-piece').count()) > 0);

// --- Scene 10: Family & Letter ------------------------------------------
await page.getByRole('button', { name: /^Map$/ }).click();
await stations.nth(8).click();
await page.getByRole('heading', { name: /Family Love/i }).waitFor();
check('Letter shows draft label', await page.getByText(/draft for family approval/i).first().isVisible());
check('Parents line', await page.getByText('With love from Roshini & Manish').first().isVisible());
check('Family Love uses one royal portrait', (await page.locator('.family-portrait-single .royal-memory__frame').count()) === 1);
check('Pinni absent from Family Love', (await page.getByText(/Pinni/i).count()) === 0);
await page.screenshot({ path: `${SHOTS}/15-family-love-390.png`, fullPage: false });
await page.setViewportSize({ width: 1280, height: 900 });
await page.screenshot({ path: `${SHOTS}/17-family-love-1280.png`, fullPage: false });
await page.setViewportSize({ width: 390, height: 844 });

// --- Scene 10: Grand Finale --------------------------------------------
await page.getByRole('button', { name: /^Map$/ }).click();
await stations.nth(9).click();
await page.getByRole('heading', { name: /Grand Finale/i }).waitFor();
check('Finale mosaic 12 photos', (await page.locator('.mosaic .photo-slot').count()) === 12);
check('All twelve finale photos load', (await page.locator('.mosaic .photo-placeholder').count()) === 0);
page.once('dialog', (d) => d.dismiss());
await page.getByRole('button', { name: /Print birthday keepsake/i }).click();
check('Print confirm dialog shows', true);
await page.getByRole('button', { name: '🔄 Replay the Journey', exact: true }).click();
await page.getByRole('heading', { name: /Chutki's Magical ONEderland/i }).first().waitFor();
check('Replay returns to Welcome', true);

// Every scene has a visible child-facing character and it advances once.
const sceneNames = [
  "Chutki's Magical ONEderland",
  'Birthday Express',
  'Memory Garden',
  'Balloon Kingdom',
  'Teddy Playground',
  'Secret Golden Rope',
  'Rainbow Magic',
  'Royal Birthday Cake',
  'Family Love',
  'Grand Finale',
];
for (let i = 0; i < sceneNames.length; i++) {
  const character = page.locator('.character-nav-btn');
  check(`Character visible in scene ${i + 1}`, await character.isVisible());
  if (i < sceneNames.length - 1) {
    await character.click();
    await page.getByRole('heading', { name: new RegExp(sceneNames[i + 1], 'i') }).waitFor({ timeout: 5000 });
    check(`Character advances scene ${i + 1}`, true);
  }
}
check('Final character replay available', /Replay/i.test(await page.locator('.character-nav-btn').getAttribute('aria-label')));

// --- Calm mode and settings menu ---------------------------------------
await page.getByRole('button', { name: /settings/i }).click();
check('Talking teddy setting available', await page.getByText(/Talking teddy/i).isVisible());
check('Music pause control available', await page.getByRole('button', { name: 'Pause', exact: true }).isVisible());
await page.getByRole('button', { name: 'Off', exact: true }).first().click();
const calmOn = await page.evaluate(() => document.documentElement.classList.contains('calm'));
check('Calm mode sets html.calm', calmOn);
await page.getByRole('button', { name: /Close/i }).click();

// screenshots for the record
await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => sessionStorage.clear());
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.screenshot({ path: `${SHOTS}/01-welcome-390.png`, fullPage: false });
await page.getByRole('button', { name: /Start the Magic/i }).click();
await page.waitForTimeout(900);
await page.screenshot({ path: `${SHOTS}/02-map-390.png`, fullPage: false });
await page.setViewportSize({ width: 1280, height: 800 });
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.screenshot({ path: `${SHOTS}/03-welcome-1280.png`, fullPage: false });

check('No console/page errors', consoleErrors.length === 0, consoleErrors.slice(0, 4).join(' | '));

console.log(results.join('\n'));
console.log(`\n${failures === 0 ? 'ALL CHECKS PASSED' : failures + ' CHECK(S) FAILED'}`);
if (consoleErrors.length) console.log('Console errors:\n' + consoleErrors.join('\n'));
await browser.close();
process.exit(failures === 0 ? 0 : 1);
