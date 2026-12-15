import { useState } from 'react';
import { SceneShell } from '../components/SceneShell';
import { SparkleBurst } from '../components/Particles';
import { BiText } from '../components/BiText';
import { TrainSvg } from '../art/Scenery';
import { BellIcon, CakeIcon, GiftIcon, HeartIcon, HouseIcon, StarIcon } from '../art/Icons';
import { siteConfig } from '../config/site.config';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';

const STATION_COLORS = [
  'linear-gradient(180deg,#fff,#FFD9E3)',
  'linear-gradient(180deg,#fff,#FFE1C9)',
  'linear-gradient(180deg,#fff,#D8F5E6)',
  'linear-gradient(180deg,#fff,#E8DDFF)',
  'linear-gradient(180deg,#fff,#D9EDFF)',
  'linear-gradient(180deg,#fff,#F6D36B)',
  'linear-gradient(180deg,#fff,#FFD9E3)',
  'linear-gradient(180deg,#fff,#D8F5E6)',
  'linear-gradient(180deg,#fff,#FFE1C9)',
  'linear-gradient(180deg,#fff,#E8DDFF)',
];

const STATION_ICONS = [
  <HouseIcon key="a" size={34} />,
  <StarIcon key="b" size={34} />,
  <HeartIcon key="c" size={34} />,
  <StarIcon key="d" size={34} />,
  <GiftIcon key="e" size={34} />,
  <GiftIcon key="f" size={34} />,
  <CakeIcon key="g" size={34} />,
  <HeartIcon key="h" size={34} />,
  <StarIcon key="i" size={34} />,
];

/**
 * Scene 2 — Birthday Express.
 * The visual journey map: an animated miniature train on a winding roadmap
 * with large station buttons for direct navigation to all ten scenes,
 * plus the tap-to-ring station bell. Vertical roadmap layout on phones.
 */
export default function BirthdayExpressScene() {
  const { scene, goToScene, playSound, motionSoft } = useApp();
  const { t } = useLang();
  const [bellRinging, setBellRinging] = useState(false);
  const [bellSparkle, setBellSparkle] = useState(false);

  const progress = siteConfig.scenes.length > 1 ? scene / (siteConfig.scenes.length - 1) : 0;

  return (
    <SceneShell
      index={1}
      title={{ en: 'Birthday Express', te: 'పుట్టినరోజు రైలు' }}
      subtitle={{
        en: 'All aboard! Tap any station on the journey map.',
        te: 'రైలు బయలుదేరింది! మ్యాప్‌లో ఏ స్టేషన్‌నైనా తాకండి.',
      }}
    >
      <div className="journey-map">
        {/* Winding roadmap decoration (horizontal on desktop, vertical feel on phones) */}
        <svg className="journey-path-svg" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M 30 170 C 180 60, 340 210, 500 110 S 820 30, 970 120"
            fill="none"
            stroke="rgba(217,106,141,0.35)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray="2 26"
          />
        </svg>

        {/* The miniature train rides the roadmap, positioned by journey progress */}
        <div className="train-layer" aria-hidden="true">
          <div
            className="train-move"
            style={{
              position: 'absolute',
              left: `calc(2% + ${progress * 88}%)`,
              top: `${58 - Math.sin(progress * Math.PI * 2) * 16}%`,
              transitionProperty: 'left, top, transform',
              transitionDuration: motionSoft ? '0.2s' : '1.2s',
            }}
          >
            <TrainSvg size={130} />
          </div>
        </div>

        <div className="stations-grid" style={{ marginTop: 12 }}>
          {siteConfig.scenes.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={`station-btn ${i === scene ? 'is-current' : ''}`}
              style={{ ['--btn-station' as string]: STATION_COLORS[i % STATION_COLORS.length] }}
              onClick={() => {
                playSound('whoosh');
                goToScene(i);
              }}
              aria-current={i === scene ? 'step' : undefined}
            >
              <span className="station-num">{i + 1}</span>
              {STATION_ICONS[i]}
              <BiText value={s.name} />
            </button>
          ))}
        </div>
      </div>

      <div className="activity-card" style={{ marginTop: 20, textAlign: 'center' }}>
        <h2 className="activity-title">Station Bell</h2>
        <p className="scene-subheading" style={{ marginBottom: 8 }}>
          {t('ringBell')} — gentle chimes only when sound is on.
        </p>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <button
            type="button"
            className="btn3d btn3d--round btn3d--primary"
            style={{
              width: 96,
              height: 96,
              minWidth: 96,
              transform: bellRinging ? 'rotate(-12deg)' : undefined,
              transition: 'transform 0.25s ease',
            }}
            aria-label={t('ringBell')}
            onClick={() => {
              setBellRinging(true);
              setBellSparkle(true);
              playSound('bell');
              window.setTimeout(() => setBellRinging(false), 700);
              window.setTimeout(() => setBellSparkle(false), 900);
            }}
          >
            <BellIcon size={56} />
          </button>
          {bellSparkle && <SparkleBurst x={50} y={40} count={8} />}
        </div>
      </div>
    </SceneShell>
  );
}
