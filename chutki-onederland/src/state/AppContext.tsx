/* =============================================================================
 * state/AppContext.tsx — scene navigation, sound, calm mode, pause, language.
 * Navigation state persists within the session (sessionStorage), never leaves
 * the device. There is NO automatic navigation between scenes.
 * ========================================================================== */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { loadSession, saveSession } from '../lib/session';
import { soundEngine } from '../lib/sound';
import { voiceGuide } from '../lib/voice';
import type { LangMode } from '../i18n/strings';

export interface Prefs {
  scene: number;
  soundOn: boolean;
  calm: boolean;
  paused: boolean;
  langMode: LangMode;
  slideshow: boolean;
  musicOn: boolean;
  musicPaused: boolean;
  voiceOn: boolean;
}

const DEFAULT_PREFS: Prefs = {
  scene: 0,
  soundOn: true,
  calm: false,
  paused: false,
  langMode: 'both',
  slideshow: false, // family slideshow is OFF by default
  musicOn: true,
  musicPaused: false,
  voiceOn: false,
};

interface AppContextValue extends Prefs {
  totalScenes: number;
  goToScene: (index: number) => void;
  goNext: () => void;
  goPrev: () => void;
  goHome: () => void;
  goMap: () => void;
  setSoundOn: (on: boolean) => void;
  stopSounds: () => void;
  setCalm: (on: boolean) => void;
  setPaused: (on: boolean) => void;
  setLangMode: (m: LangMode) => void;
  setSlideshow: (on: boolean) => void;
  setMusicOn: (on: boolean) => void;
  setMusicPaused: (paused: boolean) => void;
  setVoiceOn: (on: boolean) => void;
  playSound: (name: Parameters<typeof soundEngine.play>[0]) => void;
  speak: (en: string, te: string) => void;
  /** True when motion should be minimal (calm mode, reduced motion or paused). */
  motionSoft: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children, totalScenes }: { children: ReactNode; totalScenes: number }) {
  const [prefs, setPrefs] = useState<Prefs>(() => loadSession<Prefs>('prefs', DEFAULT_PREFS));
  const [systemReduced, setSystemReduced] = useState(false);
  const firstRun = useRef(true);

  // System reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSystemReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Persist prefs within the session
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    saveSession('prefs', prefs);
  }, [prefs]);

  // Keep the sound engine in sync
  useEffect(() => {
    soundEngine.enabled = prefs.soundOn;
    soundEngine.volume = 0.22;
    voiceGuide.enabled = prefs.voiceOn && prefs.soundOn;
    if (prefs.calm || prefs.musicPaused) soundEngine.stopMusic();
    if (!prefs.soundOn) voiceGuide.stop();
  }, [prefs.calm, prefs.musicPaused, prefs.soundOn, prefs.voiceOn]);

  // Attempt autoplay immediately; browsers that block it resume on the first
  // user interaction without creating a second music loop.
  useEffect(() => {
    if (prefs.musicOn && !prefs.musicPaused && !prefs.calm) soundEngine.startMusic();
    const unlock = () => {
      if (prefs.musicOn && !prefs.musicPaused && !prefs.calm) soundEngine.startMusic();
    };
    document.addEventListener('pointerdown', unlock, { once: true });
    document.addEventListener('keydown', unlock, { once: true });
    return () => {
      document.removeEventListener('pointerdown', unlock);
      document.removeEventListener('keydown', unlock);
    };
  }, [prefs.calm, prefs.musicOn, prefs.musicPaused]);

  // Pause ambient work when the tab is hidden (also flips a body class)
  useEffect(() => {
    const onVis = () => {
      document.documentElement.classList.toggle('tab-hidden', document.hidden);
      if (document.hidden) {
        soundEngine.stopMusic();
        voiceGuide.stop();
      } else if (prefs.musicOn && !prefs.musicPaused && !prefs.calm) {
        soundEngine.startMusic();
      }
    };
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [prefs.calm, prefs.musicOn, prefs.musicPaused]);

  // Reflect calm/paused state on <html> for CSS
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('calm', prefs.calm || systemReduced);
    root.classList.toggle('paused', prefs.paused);
  }, [prefs.calm, prefs.paused, systemReduced]);

  const patch = useCallback((p: Partial<Prefs>) => setPrefs((old) => ({ ...old, ...p })), []);

  const goToScene = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalScenes - 1, index));
      patch({ scene: clamped });
    },
    [patch, totalScenes],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      ...prefs,
      totalScenes,
      goToScene,
      goNext: () => goToScene(prefs.scene + 1),
      goPrev: () => goToScene(prefs.scene - 1),
      goHome: () => goToScene(0),
      goMap: () => goToScene(1),
      setSoundOn: (on: boolean) => {
        patch({ soundOn: on });
        if (on) {
          soundEngine.enabled = true;
          soundEngine.play('chime'); // explicit enable → gentle confirmation
          if (prefs.musicOn && !prefs.musicPaused) soundEngine.startMusic();
        } else {
          soundEngine.stopAll();
          voiceGuide.stop();
        }
      },
      stopSounds: () => {
        soundEngine.stopAll();
        soundEngine.stopMusic(true);
        voiceGuide.stop();
        patch({ soundOn: false, musicOn: false, musicPaused: false });
      },
      setCalm: (on: boolean) => {
        patch({ calm: on });
        if (on) soundEngine.stopMusic();
        else if (prefs.musicOn && !prefs.musicPaused) soundEngine.startMusic();
      },
      setPaused: (on: boolean) => patch({ paused: on }),
      setLangMode: (m: LangMode) => patch({ langMode: m }),
      setSlideshow: (on: boolean) => patch({ slideshow: on }),
      setMusicOn: (on: boolean) => {
        patch({ musicOn: on, musicPaused: false });
        if (on && !prefs.calm) soundEngine.startMusic();
        else soundEngine.stopMusic(true);
      },
      setMusicPaused: (paused: boolean) => {
        patch({ musicPaused: paused });
        if (paused) soundEngine.stopMusic();
        else if (prefs.musicOn && !prefs.calm) soundEngine.startMusic();
      },
      setVoiceOn: (on: boolean) => {
        patch({ voiceOn: on });
        voiceGuide.setEnabled(on && prefs.soundOn);
      },
      playSound: (name) => soundEngine.play(name),
      speak: (en, te) => voiceGuide.speak(en, te),
      motionSoft: prefs.calm || systemReduced || prefs.paused,
    }),
    [prefs, totalScenes, goToScene, patch],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
