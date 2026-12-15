import { Suspense, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AppProvider, useApp, type Prefs } from './state/AppContext';
import { LanguageProvider } from './i18n/LanguageContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoadingScreen } from './components/LoadingScreen';
import { Header } from './components/Header';
import { SceneNav } from './components/SceneNav';
import { TeddyMascot } from './components/TeddyMascot';
import { ParentMenu } from './components/ParentMenu';
import { KeepsakePrint } from './components/KeepsakePrint';
import { SCENE_COMPONENTS } from './scenes';
import { siteConfig } from './config/site.config';
import { loadSession } from './lib/session';
import { onOpenParentsMenu } from './lib/events';

const DEFAULTS: Prefs = {
  scene: 0,
  soundOn: false,
  calm: false,
  paused: false,
  langMode: 'both',
  slideshow: false,
  musicOn: false,
  musicPaused: false,
  voiceOn: false,
};

function LangBridge({ children, initialMode }: { children: ReactNode; initialMode: Prefs['langMode'] }) {
  const { setLangMode } = useApp();
  return (
    <LanguageProvider initialMode={initialMode} onModeChange={setLangMode}>
      {children}
    </LanguageProvider>
  );
}

function AppFrame() {
  const app = useApp();
  const [parentsOpen, setParentsOpen] = useState(false);

  useEffect(() => onOpenParentsMenu(() => setParentsOpen(true)), []);

  const CurrentScene = useMemo(() => SCENE_COMPONENTS[Math.min(app.scene, SCENE_COMPONENTS.length - 1)], [app.scene]);
  const sceneName = siteConfig.scenes[Math.min(app.scene, siteConfig.scenes.length - 1)];

  return (
    <div className="app-shell">
      <a href="#main-content" className="sr-only">
        Skip to the journey
      </a>
      <Header onOpenParents={() => setParentsOpen(true)} />
      <TeddyMascot />

      <p className="sr-only" aria-live="polite">
        {`Scene ${app.scene + 1} of ${siteConfig.scenes.length} — ${sceneName.name.en}`}
      </p>

      <main id="main-content" className="app-main">
        <AnimatePresence mode="wait" initial={false}>
          <Suspense key={app.scene} fallback={<LoadingScreen />}>
            <CurrentScene />
          </Suspense>
        </AnimatePresence>
      </main>

      <SceneNav />
      <ParentMenu open={parentsOpen} onClose={() => setParentsOpen(false)} />
      <KeepsakePrint />
    </div>
  );
}

export default function App() {
  const seed = loadSession<Prefs>('prefs', DEFAULTS);
  return (
    <ErrorBoundary>
      <AppProvider totalScenes={siteConfig.scenes.length}>
        <LangBridge initialMode={seed.langMode}>
          <AppFrame />
        </LangBridge>
      </AppProvider>
    </ErrorBoundary>
  );
}
