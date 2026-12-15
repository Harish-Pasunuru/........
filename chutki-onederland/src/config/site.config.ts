/* =============================================================================
 * site.config.ts — THE SINGLE EDITABLE PERSONALIZATION FILE
 * =============================================================================
 * Everything the family may want to change lives here: names, dates, captions,
 * photo paths, tribute wording, greeting drafts and limits. Edit this file and
 * the whole site updates. No other file needs changing for personalization.
 *
 * ⚠ Telugu text: drafts are included exactly as supplied. Confirm spelling and
 *   wording with the family before publishing.
 * ⚠ The family greeting and tribute lines are SUGGESTED DRAFTS for family
 *   approval — they are NOT attributed quotations from anyone.
 * ========================================================================== */

export interface Bilingual {
  en: string;
  te: string;
}

export interface PhotoEntry {
  /** Path relative to the public/ folder. Replace files, keep the names. */
  path: string;
  caption: string;
  alt: string;
}

export interface SceneEntry {
  id: string;
  name: Bilingual;
}

export const siteConfig = {
  /* --- Identity --------------------------------------------------------- */
  child: {
    fullName: 'Shivakshi',
    nickname: 'Chutki',
  },
  parents: {
    mother: 'Roshini',
    father: 'Manish',
    /** Shown as "With love from …". Subject to parental approval before publishing. */
    displayLine: 'With love from Roshini & Manish',
  },

  /* --- Dates ------------------------------------------------------------
   * First birthday celebration: 15 December 2026.
   * Birth date (inferred from the first birthday; keep editable): 15 Dec 2025. */
  dates: {
    firstBirthdayISO: '2026-12-15',
    firstBirthdayDisplay: '15 December 2026',
    birthDateISO: '2025-12-15',
    birthDateDisplay: '15 December 2025',
  },

  /* --- Experience title & greetings ------------------------------------- */
  title: "Chutki's Magical ONEderland",
  heroGreeting: {
    en: 'Happy 1st Birthday, Shivakshi!',
    te: 'శివాక్షికి మొదటి పుట్టినరోజు శుభాకాంక్షలు!',
  },
  heroSecondary: {
    en: 'Our little Chutki turns ONE.',
    te: 'మన చిన్నారి చుట్కీ ఒకటి అవుతోంది.',
  },

  /* --- Suggested family greeting (EDITABLE DRAFT — not an attributed quote) */
  familyGreeting: {
    en: 'One beautiful year of little smiles and precious moments. May your life be filled with love, laughter and happiness. Happy first birthday, Shivakshi!',
    te: 'చిట్టి చుట్కీ, నీ జీవితం ప్రేమతో, నవ్వులతో, ఆనందంతో నిండిపోవాలి. నీకు మొదటి పుట్టినరోజు శుభాకాంక్షలు!',
  },
  familyGreetingNote: 'Suggested family greeting — editable draft for family approval. Not an attributed quotation.',

  /* --- Creator credit (unspecified → omitted by default) ---------------- */
  creatorCredit: '', // e.g. 'Made with love by …' — leave empty to omit.

  /* --- The 12 gallery photos -------------------------------------------
   * Drop real photos into public/photos/ using these exact filenames.
   * Captions default to "Memory 01 … Memory 12". Only relabel as months if
   * the family confirms chronological order. */
  photos: [
    { path: 'photos/chutki-01.jpg', caption: 'Memory 01', alt: 'A treasured photo of baby Shivakshi, memory 1 of 12.' },
    { path: 'photos/chutki-02.jpg', caption: 'Memory 02', alt: 'A treasured photo of baby Shivakshi, memory 2 of 12.' },
    { path: 'photos/chutki-03.jpg', caption: 'Memory 03', alt: 'A treasured photo of baby Shivakshi, memory 3 of 12.' },
    { path: 'photos/chutki-04.jpg', caption: 'Memory 04', alt: 'A treasured photo of baby Shivakshi, memory 4 of 12.' },
    { path: 'photos/chutki-05.jpg', caption: 'Memory 05', alt: 'A treasured photo of baby Shivakshi, memory 5 of 12.' },
    { path: 'photos/chutki-06.jpg', caption: 'Memory 06', alt: 'A treasured photo of baby Shivakshi, memory 6 of 12.' },
    { path: 'photos/chutki-07.jpg', caption: 'Memory 07', alt: 'A treasured photo of baby Shivakshi, memory 7 of 12.' },
    { path: 'photos/chutki-08.jpg', caption: 'Memory 08', alt: 'A treasured photo of baby Shivakshi, memory 8 of 12.' },
    { path: 'photos/chutki-09.jpg', caption: 'Memory 09', alt: 'A treasured photo of baby Shivakshi, memory 9 of 12.' },
    { path: 'photos/chutki-10.jpg', caption: 'Memory 10', alt: 'A treasured photo of baby Shivakshi, memory 10 of 12.' },
    { path: 'photos/chutki-11.jpg', caption: 'Memory 11', alt: 'A treasured photo of baby Shivakshi, memory 11 of 12.' },
    { path: 'photos/chutki-12.jpg', caption: 'Memory 12', alt: 'A treasured photo of baby Shivakshi, memory 12 of 12.' },
  ] as PhotoEntry[],

  /* --- Family portraits & remembrance artwork --------------------------
   * ⚠ PENDING: the reference photographs and the two imagined composite
   *   artworks have NOT been created or supplied yet. Until the family
   *   supplies them in public/family/, the site shows graceful placeholders
   *   with original-photo fallbacks. See ASSET MANIFEST in the handoff. */
  familyAssets: {
    thathayyaOriginal: 'family/thathayya-original.png',
    thathayyaComposite: 'family/thathayya-holding-chutki.webp',
  },

  /* --- Thathayya remembrance (scene 6) ---------------------------------
   * Family tribute captions — editable drafts, NOT quotes from Thathayya.
   * The scene is skippable and stays calm and dignified. */
  thathayya: {
    heading: "Thathayya's Love, Always Remembered",
    tributeEn: "Though Thathayya is no longer with us, his love and precious memories will always remain a beautiful part of Chutki's life and our family story.",
    tributeTe: '',
    artworkCaption: 'AI-created remembrance portrait',
    artworkLabel: 'AI-created remembrance portrait',
  },

  /* --- Mystery gift rope (playful, inside Teddy Playground) ------------- */
  mysteryGift: {
    /** Which gallery photo rises from the gift box (1-based index). */
    photoIndex: 6,
    greetingEn: 'Happy 1st Birthday, Chutki!',
    greetingTe: 'చుట్కీకి మొదటి పుట్టినరోజు శుభాకాంక్షలు!',
    wishes: [
      'A wish for giggles that tickle the whole room!',
      'A wish for warm cuddles and cozy naps!',
      'A wish for wonder in every little thing!',
      'A wish for songs that make you dance!',
      'A wish for sunny days and soft blankets!',
      'A wish for a lifetime of being loved!',
    ],
  },

  /* --- Balloon wishes (scene 4) ---------------------------------------- */
  balloonWishes: [
    'Pop! A little heart, just for you!',
    'Pop! A twinkling star says hello!',
    'Pop! A friendly teddy waves at you!',
    'Pop! Wishing you endless joy!',
    'Pop! A butterfly of happiness!',
    'Pop! Sweet dreams, little one!',
    'Pop! You are so loved, Chutki!',
    'Pop! A rainbow of smiles!',
  ],

  /* --- Teddy mascot short captions (no chatbot, no data collection) ----- */
  teddyCaptions: [
    { en: "Hi! I'm Chutki's teddy!", te: 'హై! నేను చుట్కీ టెడ్డీ!' },
    { en: 'What a lovely day for a birthday!', te: 'పుట్టినరోజు కోసం ఎంతో అందమైన రోజు!' },
    { en: 'Tap me for a little wave!', te: 'చిన్నగా వేవ్ చేయడానికి నన్ను తాకండి!' },
    { en: 'So many memories to see!', te: 'చూడటానికి చాలా జ్ఞాపకాలు!' },
    { en: 'You are doing great, little one!', te: 'చాలా బాగుంది, చిన్నారి!' },
    { en: 'Hugs from your teddy bear!', te: 'నీ టెడ్డీ నుంచి హగ్గులు!' },
  ],

  /* --- Journey map stations (10 scenes) -------------------------------- */
  scenes: [
    { id: 'welcome', name: { en: 'Welcome Castle', te: 'స్వాగత కోట' } },
    { id: 'express', name: { en: 'Birthday Express', te: 'పుట్టినరోజు రైలు' } },
    { id: 'memories', name: { en: 'Memory Garden', te: 'జ్ఞాపకాల తోట' } },
    { id: 'balloons', name: { en: 'Balloon Kingdom', te: 'గాలిపటాల రాజ్యం' } },
    { id: 'playground', name: { en: 'Teddy Playground', te: 'టెడ్డీ ఆట స్థలం' } },
    { id: 'goldenrope', name: { en: 'Secret Golden Rope', te: 'రహస్య బంగారు తాడు' } },
    { id: 'rainbow', name: { en: 'Rainbow Magic', te: 'ఇంద్రధనస్సు మాయ' } },
    { id: 'cake', name: { en: 'Royal Birthday Cake', te: 'రాజ పుట్టినరోజు కేక్' } },
    { id: 'family', name: { en: 'Family Love & Future Letter', te: 'కుటుంబ ప్రేమ & భవిష్యత్ లేఖ' } },
    { id: 'finale', name: { en: 'Grand Finale', te: 'గ్రాండ్ ఫినాలే' } },
  ] as SceneEntry[],

  /* --- Keepsake print (scene 10 / parent menu) ------------------------- */
  keepsake: {
    /** 1-based index of the gallery photo printed on the keepsake. */
    photoIndex: 1,
    heading: 'Happy 1st Birthday, Shivakshi!',
    subheading: 'Our little Chutki turns ONE',
    showFamilyGreeting: true,
    showThathayyaTribute: true,
  },

  /* --- Limits & behaviour ---------------------------------------------- */
  limits: {
    /** Hard cap on ambient particle elements (stars, petals, confetti, hearts). */
    maxParticles: 28,
    /** Max decorations placed on the cake. */
    maxDecorations: 24,
    /** Gallery family slideshow interval (ms). Slideshow is OFF by default. */
    slideshowMs: 5000,
    /** Rope pull threshold 0..1 before a release opens the surprise. */
    ropeThreshold: 0.55,
    /** Master volume for the quiet synthesized chimes (0..1). */
    soundVolume: 0.22,
  },
};

export type SiteConfig = typeof siteConfig;
