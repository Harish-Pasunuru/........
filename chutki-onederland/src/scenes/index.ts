import { lazy } from 'react';

/** Lazy-loaded scene chunks — heavy scenes load only when visited. */
export const SCENE_COMPONENTS = [
  lazy(() => import('./WelcomeScene')),
  lazy(() => import('./BirthdayExpressScene')),
  lazy(() => import('./MemoryGardenScene')),
  lazy(() => import('./BalloonKingdomScene')),
  lazy(() => import('./TeddyPlaygroundScene')),
  lazy(() => import('./GoldenRopeScene')),
  lazy(() => import('./RainbowMagicScene')),
  lazy(() => import('./BirthdayCakeScene')),
  lazy(() => import('./FamilyLoveScene')),
  lazy(() => import('./GrandFinaleScene')),
];
