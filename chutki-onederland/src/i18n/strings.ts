/* =============================================================================
 * i18n/strings.ts — UI strings (English + Telugu draft)
 * Telugu UI terms are gentle drafts; confirm with family before publishing.
 * ========================================================================== */

export type LangMode = 'both' | 'en' | 'te';

export interface UIStrings {
  startMagic: string;
  next: string;
  previous: string;
  home: string;
  map: string;
  soundOn: string;
  soundOff: string;
  stopSound: string;
  musicOn: string;
  musicOff: string;
  calmOn: string;
  calmOff: string;
  pause: string;
  resume: string;
  language: string;
  parents: string;
  replay: string;
  reset: string;
  undo: string;
  close: string;
  openSurprise: string;
  tapForSurprise: string;
  pullRope: string;
  slideshow: string;
  slideshowOn: string;
  slideshowOff: string;
  skipScene: string;
  printKeepsake: string;
  sceneOf: string;
  greetingLabel: string;
  familyGreetingLabel: string;
  tributeLabel: string;
  imaginedArtwork: string;
  photoComingSoon: string;
  replacePhotoHint: string;
  ringBell: string;
  popBubble: string;
  bloomFlower: string;
  paintRainbow: string;
  clearPaint: string;
  placeDecorations: string;
  blowCandle: string;
  tapCandle: string;
  balloonsLeft: string;
  replayHint: string;
}

export const uiStrings: Record<'en' | 'te', UIStrings> = {
  en: {
    startMagic: 'Start the Magic',
    next: 'Next',
    previous: 'Back',
    home: 'Home',
    map: 'Map',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    stopSound: 'Stop all sounds',
    musicOn: 'Music on',
    musicOff: 'Music off',
    calmOn: 'Calm mode on',
    calmOff: 'Calm mode off',
    pause: 'Pause animations',
    resume: 'Resume animations',
    language: 'Language',
    parents: 'Parents',
    replay: 'Play again',
    reset: 'Reset',
    undo: 'Undo',
    close: 'Close',
    openSurprise: 'Tap for Surprise',
    tapForSurprise: 'Tap for Surprise',
    pullRope: 'Pull the rope gently',
    slideshow: 'Family slideshow',
    slideshowOn: 'Slideshow on',
    slideshowOff: 'Slideshow off',
    skipScene: 'Skip this scene',
    printKeepsake: 'Print birthday keepsake',
    sceneOf: 'Scene {n} of {total}',
    greetingLabel: 'Happy 1st Birthday',
    familyGreetingLabel: 'A greeting for Chutki',
    tributeLabel: 'In loving memory',
    imaginedArtwork: 'Imagined family artwork',
    photoComingSoon: 'A beautiful photo will appear here soon',
    replacePhotoHint: 'Add the photo file to see it here',
    ringBell: 'Ring the bell',
    popBubble: 'Tap a bubble',
    bloomFlower: 'Tap a bud to bloom',
    paintRainbow: 'Touch and drag to paint',
    clearPaint: 'Clear the sky',
    placeDecorations: 'Tap the cake to place',
    blowCandle: 'Tap the candle',
    tapCandle: 'Tap the candle to make a wish',
    balloonsLeft: 'Balloons float here',
    replayHint: 'Tap play again for another turn',
  },
  te: {
    startMagic: 'మాయను ప్రారంభించు',
    next: 'తదుపరి',
    previous: 'వెనుకకు',
    home: 'ఇల్లు',
    map: 'మ్యాప్',
    soundOn: 'ధ్వని ఆన్',
    soundOff: 'ధ్వని ఆఫ్',
    stopSound: 'అన్ని శబ్దాలు ఆపు',
    musicOn: 'సంగీతం ఆన్',
    musicOff: 'సంగీతం ఆఫ్',
    calmOn: 'ప్రశాంత మోడ్ ఆన్',
    calmOff: 'ప్రశాంత మోడ్ ఆఫ్',
    pause: 'యానిమేషన్‌లు ఆపు',
    resume: 'యానిమేషన్‌లు కొనసాగించు',
    language: 'భాష',
    parents: 'తల్లిదండ్రులు',
    replay: 'మళ్లీ ఆడు',
    reset: 'రీసెట్',
    undo: 'రద్దు',
    close: 'మూసివేయి',
    openSurprise: 'ఆశ్చర్యం కోసం తాకండి',
    tapForSurprise: 'ఆశ్చర్యం కోసం తాకండి',
    pullRope: 'తాడును మెల్లగా లాగండి',
    slideshow: 'కుటుంబ స్లైడ్‌షో',
    slideshowOn: 'స్లైడ్‌షో ఆన్',
    slideshowOff: 'స్లైడ్‌షో ఆఫ్',
    skipScene: 'ఈ దృశ్యాన్ని దాటు',
    printKeepsake: 'పుట్టినరోజు జ్ఞాపిక ముద్రించు',
    sceneOf: 'దృశ్యం {n} / {total}',
    greetingLabel: 'మొదటి పుట్టినరోజు శుభాకాంక్షలు',
    familyGreetingLabel: 'చుట్కీకి ఒక శుభాకాంక్ష',
    tributeLabel: 'ప్రేమపూర్వక స్మరణలో',
    imaginedArtwork: 'ఊహాత్మక కుటుంబ కళాఖండం',
    photoComingSoon: 'ఇక్కడ త్వరలో ఒక అందమైన ఫోటో కనిపిస్తుంది',
    replacePhotoHint: 'ఫోటో ఫైల్‌ను జోడించండి',
    ringBell: 'గంట మోగించు',
    popBubble: 'బుడగను తాకండి',
    bloomFlower: 'మొగ్గను తాకి పూయించు',
    paintRainbow: 'తాకి, లాగి రంగులు వేయండి',
    clearPaint: 'ఆకాశాన్ని శుభ్రం చేయి',
    placeDecorations: 'కేక్‌పై తాకి అలంకరించు',
    blowCandle: 'కొవ్వొత్తిని తాకండి',
    tapCandle: 'కోరిక కోసం కొవ్వొత్తిని తాకండి',
    balloonsLeft: 'గాలిపటాలు ఇక్కడ తేలుతాయి',
    replayHint: 'మళ్లీ ఆడటానికి బటన్ నొక్కండి',
  },
};

/** Fill {n}/{total} placeholders. */
export function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_m, key: string) => String(vars[key] ?? ''));
}
