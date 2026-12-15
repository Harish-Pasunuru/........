import { useMemo } from 'react';
import { SceneShell } from '../components/SceneShell';
import { SparkleBurst } from '../components/Particles';
import { BiParagraphs, BiText } from '../components/BiText';
import { CastleSvg } from '../art/Scenery';
import { StarIcon } from '../art/Icons';
import { siteConfig } from '../config/site.config';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';
import { openParentsMenu } from '../lib/events';

/**
 * Scene 1 — Welcome Castle.
 * Title, animated dimensional number ONE, floating stars, bilingual greeting,
 * a huge Start the Magic button and a parent-accessible skip option.
 */
export default function WelcomeScene() {
  const { goNext, playSound, setMusicOn } = useApp();
  const { t } = useLang();

  const stars = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 9.7) % 88)}%`,
        top: `${8 + ((i * 17.3) % 76)}%`,
        delay: `${(i % 5) * 0.7}s`,
        size: 18 + ((i * 7) % 22),
      })),
    [],
  );

  return (
    <SceneShell
      index={0}
      title={{ en: siteConfig.title, te: 'చుట్కీ మాయా వండర్‌ల్యాండ్' }}
      subtitle={{
        en: `Happy 1st Birthday, ${siteConfig.child.fullName}!`,
        te: siteConfig.heroGreeting.te,
      }}
    >
      <div className="welcome-wrap">
        <div className="star-field" aria-hidden="true">
          {stars.map((s) => (
            <span key={s.id} className="float-star" style={{ left: s.left, top: s.top, animationDelay: s.delay }}>
              <StarIcon size={s.size} />
            </span>
          ))}
        </div>

        <CastleSvg size={240} />

        <div className="big-one" aria-hidden="true">
          1
          <SparkleBurst x={72} y={20} count={8} />
        </div>
        <p className="sr-only">The number one, for Chutki's first birthday.</p>

        <h2 className="scene-subheading" style={{ fontSize: 'clamp(1.25rem, 4vw, 1.8rem)' }}>
          <BiText value={siteConfig.heroGreeting} />
        </h2>
        <p className="scene-subheading">
          <BiText value={siteConfig.heroSecondary} />
        </p>

        <div className="scene-row" style={{ marginTop: 18 }}>
          <button
            type="button"
            className="btn3d btn3d--primary"
            onClick={() => {
              playSound('chime');
              setMusicOn(true);
              goNext();
            }}
          >
            ✨ {t('startMagic')} ✨
          </button>
        </div>

        <div className="scene-row" style={{ marginTop: 16 }}>
          <button type="button" className="btn3d btn3d--small btn3d--lavender" onClick={openParentsMenu}>
            {t('parents')}: skip the magic →
          </button>
        </div>

        <div style={{ maxWidth: 560, margin: '18px auto 0', textAlign: 'center' }}>
          <p className="draft-label">{siteConfig.familyGreetingNote}</p>
          <BiParagraphs value={siteConfig.familyGreeting} />
          {siteConfig.creatorCredit && <p className="draft-label">{siteConfig.creatorCredit}</p>}
        </div>
      </div>
    </SceneShell>
  );
}
