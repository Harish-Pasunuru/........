/* Assembles CHUTKI_VSCODE_AGENT.txt from the verified project sources. */
import { readFileSync, writeFileSync, existsSync, statSync } from 'fs';
import { join } from 'path';

const ROOT = '/home/user/chutki-onederland';
const OUT = '/home/user/CHUTKI_VSCODE_AGENT.txt';

const FILES = [
  'package.json',
  'tsconfig.json',
  'vite.config.ts',
  'index.html',
  '.gitignore',
  'README.md',
  'public/photos/README.txt',
  'public/family/README.txt',
  'qa/smoke.mjs',
  'src/main.tsx',
  'src/App.tsx',
  'src/config/site.config.ts',
  'src/i18n/strings.ts',
  'src/i18n/LanguageContext.tsx',
  'src/lib/session.ts',
  'src/lib/sound.ts',
  'src/lib/events.ts',
  'src/state/AppContext.tsx',
  'src/hooks/useFocusTrap.ts',
  'src/hooks/useHoldGesture.ts',
  'src/art/Icons.tsx',
  'src/art/Teddy.tsx',
  'src/art/Scenery.tsx',
  'src/components/ErrorBoundary.tsx',
  'src/components/LoadingScreen.tsx',
  'src/components/Modal.tsx',
  'src/components/PhotoSlot.tsx',
  'src/components/Particles.tsx',
  'src/components/BiText.tsx',
  'src/components/Header.tsx',
  'src/components/SceneNav.tsx',
  'src/components/TeddyMascot.tsx',
  'src/components/SceneShell.tsx',
  'src/components/ParentMenu.tsx',
  'src/components/KeepsakePrint.tsx',
  'src/activities/RopePull.tsx',
  'src/activities/MysteryGiftRope.tsx',
  'src/activities/ColorMatch.tsx',
  'src/activities/PaintRainbow.tsx',
  'src/scenes/index.ts',
  'src/scenes/WelcomeScene.tsx',
  'src/scenes/BirthdayExpressScene.tsx',
  'src/scenes/MemoryGardenScene.tsx',
  'src/scenes/BalloonKingdomScene.tsx',
  'src/scenes/TeddyPlaygroundScene.tsx',
  'src/scenes/GoldenRopeScene.tsx',
  'src/scenes/PinniGardenScene.tsx',
  'src/scenes/RainbowMagicScene.tsx',
  'src/scenes/BirthdayCakeScene.tsx',
  'src/scenes/FamilyLoveScene.tsx',
  'src/scenes/GrandFinaleScene.tsx',
  'src/styles/global.css',
];

let out = readFileSync('/home/user/handoff-header.txt', 'utf8');
let totalBytes = 0;

for (const rel of FILES) {
  const abs = join(ROOT, rel);
  if (!existsSync(abs)) {
    console.error('MISSING: ' + rel);
    process.exit(1);
  }
  const content = readFileSync(abs, 'utf8');
  out += `\n=== BEGIN FILE: ${rel} ===\n`;
  out += content.endsWith('\n') ? content : content + '\n';
  out += `=== END FILE: ${rel} ===\n`;
  totalBytes += statSync(abs).size;
}

out += readFileSync('/home/user/handoff-footer.txt', 'utf8');

writeFileSync(OUT, out);
const kb = (out.length / 1024).toFixed(1);
console.log(`Wrote ${OUT}`);
console.log(`Files embedded: ${FILES.length} (source bytes: ${(totalBytes / 1024).toFixed(1)} KB)`);
console.log(`Handoff size: ${kb} KB, ${out.split('\n').length} lines`);
