import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';
import { ChevronIcon, HouseIcon, StarIcon } from '../art/Icons';
import { CharacterNavigator } from './CharacterNavigator';

/**
 * Huge, always-reachable navigation: Back / Home / Map / Next, plus a progress
 * bar. Fixed at the bottom with safe-area padding. Buttons never move around.
 */
export function SceneNav() {
  const { scene, totalScenes, goNext, goPrev, goHome, goMap } = useApp();
  const { t } = useLang();

  const pct = totalScenes > 1 ? (scene / (totalScenes - 1)) * 100 : 0;

  return (
    <nav className="scene-nav" aria-label="Journey navigation">
      <div
        className="nav-progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={totalScenes}
        aria-valuenow={scene + 1}
        aria-label={t('sceneOf', { n: scene + 1, total: totalScenes })}
      >
        <div className="nav-progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="nav-btn-wrap">
        <button
          type="button"
          className="btn3d btn3d--round btn3d--lavender"
          onClick={goPrev}
          disabled={scene === 0}
          aria-label={t('previous')}
        >
          <ChevronIcon dir="left" size={30} />
        </button>
        <span className="nav-label">{t('previous')}</span>
      </div>

      <div className="nav-btn-wrap">
        <button type="button" className="btn3d btn3d--round btn3d--mint" onClick={goHome} aria-label={t('home')}>
          <HouseIcon size={34} />
        </button>
        <span className="nav-label">{t('home')}</span>
      </div>

      <div className="nav-btn-wrap">
        <button type="button" className="btn3d btn3d--round btn3d--peach" onClick={goMap} aria-label={t('map')}>
          <StarIcon size={32} />
        </button>
        <span className="nav-label">{t('map')}</span>
      </div>

      <CharacterNavigator />
    </nav>
  );
}
