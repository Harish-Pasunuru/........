import { SceneShell } from '../components/SceneShell';
import { PhotoSlot } from '../components/PhotoSlot';
import { ConfettiRain, FloatingHearts } from '../components/Particles';
import { BiText } from '../components/BiText';
import { CastleSvg } from '../art/Scenery';
import { siteConfig } from '../config/site.config';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';

/**
 * Scene 10 — Grand Finale.
 * A photo mosaic of all twelve memories, floating hearts, gentle confetti,
 * the birthday greeting and a Replay the Journey button. Includes the
 * parent-gated print-friendly keepsake (browser print only — photos never
 * leave the device).
 */
export default function GrandFinaleScene() {
  const { goHome, goMap, playSound, motionSoft } = useApp();
  const { t } = useLang();

  const printKeepsake = () => {
    const ok = window.confirm(
      'Parent check: print the birthday keepsake using this device’s printer? Photos stay on this device — nothing is uploaded.',
    );
    if (ok) window.print();
  };

  return (
    <SceneShell
      index={9}
      title={{ en: 'Grand Finale', te: 'గ్రాండ్ ఫినాలే' }}
      subtitle={{
        en: `Happy 1st Birthday, ${siteConfig.child.fullName}!`,
        te: siteConfig.heroGreeting.te,
      }}
    >
      <div className="finale-banner" style={{ position: 'relative' }}>
        <CastleSvg size={200} />
        <h2>Happy 1st Birthday, {siteConfig.child.nickname}! 🎂</h2>
        <BiText value={siteConfig.heroSecondary} />
        {!motionSoft && <FloatingHearts count={8} />}
        {!motionSoft && <ConfettiRain active count={20} />}
      </div>

      <h3 className="activity-title" style={{ marginTop: 12 }}>
        All Twelve Memories
      </h3>
      <div className="mosaic" style={{ marginTop: 10 }}>
        {siteConfig.photos.map((p, i) => (
          <div key={p.path} className="mosaic-item">
            <PhotoSlot src={p.path} alt={p.alt} />
            <span className="sr-only">
              {p.caption} ({i + 1} of 12)
            </span>
          </div>
        ))}
      </div>

      <div className="scene-card" style={{ marginTop: 18, textAlign: 'center' }}>
        <BiText value={siteConfig.familyGreeting} />
        <span className="draft-label">{siteConfig.familyGreetingNote}</span>
        <p style={{ marginTop: 8 }}>{siteConfig.parents.displayLine}</p>
        {siteConfig.creatorCredit && <p className="draft-label">{siteConfig.creatorCredit}</p>}
      </div>

      <div className="scene-row" style={{ marginTop: 18 }}>
        <button
          type="button"
          className="btn3d btn3d--primary"
          onClick={() => {
            playSound('finale');
            goHome();
          }}
        >
          🔄 Replay the Journey
        </button>
        <button
          type="button"
          className="btn3d btn3d--lavender"
          onClick={() => {
            playSound('whoosh');
            goMap();
          }}
        >
          {t('map')}
        </button>
        <button type="button" className="btn3d btn3d--peach" onClick={printKeepsake}>
          🖨 {t('printKeepsake')} ({t('parents')})
        </button>
      </div>
    </SceneShell>
  );
}
