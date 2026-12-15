import { useRef, useState, type CSSProperties } from 'react';
import { SceneShell } from '../components/SceneShell';
import { ConfettiRain, SparkleBurst } from '../components/Particles';
import { BalloonSvg, CherryIcon, HeartIcon, StarIcon, StrawberryIcon } from '../art/Icons';
import { Teddy } from '../art/Teddy';
import { siteConfig } from '../config/site.config';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';

type DecorKind = 'strawberry' | 'cherry' | 'heart' | 'star';

interface Decoration {
  id: number;
  kind: DecorKind;
  x: number;
  y: number;
}

const DECOR_META: Record<DecorKind, { label: string; render: (size: number) => JSX.Element }> = {
  strawberry: { label: 'Strawberry', render: (s) => <StrawberryIcon size={s} /> },
  cherry: { label: 'Cherry', render: (s) => <CherryIcon size={s} /> },
  heart: { label: 'Heart', render: (s) => <HeartIcon size={s} /> },
  star: { label: 'Star', render: (s) => <StarIcon size={s} /> },
};

/**
 * Scene 9 — Royal Birthday Cake.
 * Original pastel 3D teddy-bear-themed cake (pure CSS 3D + SVG, no bakery
 * photos). Large decoration controls place strawberries, cherries, hearts and
 * stars on the cake with undo and reset. Tapping the glowing number 1 candle
 * extinguishes it and triggers gentle confetti, rising balloons, a teddy
 * celebration and a birthday greeting. Replay and reduced-motion friendly.
 * No microphone, no physical candle instructions, no flashing.
 */
export default function BirthdayCakeScene() {
  const { playSound, motionSoft } = useApp();
  const { t } = useLang();
  const [decorations, setDecorations] = useState<Decoration[]>([]);
  const [armed, setArmed] = useState<DecorKind>('strawberry');
  const [flameOut, setFlameOut] = useState(false);
  const [celebrated, setCelebrated] = useState(false);
  const nextId = useRef(1);

  const placeDecoration = (e: React.MouseEvent<HTMLDivElement>) => {
    if (flameOut) return; // after the wish, the cake is complete
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    if (decorations.length >= siteConfig.limits.maxDecorations) return;
    setDecorations((d) => [...d, { id: nextId.current++, kind: armed, x: Math.max(4, Math.min(96, x)), y: Math.max(6, Math.min(94, y)) }]);
    playSound('cakeDecor');
  };

  const undo = () => {
    setDecorations((d) => d.slice(0, -1));
    playSound('whoosh');
  };

  const resetAll = () => {
    setDecorations([]);
    setFlameOut(false);
    setCelebrated(false);
    playSound('pluck');
  };

  return (
    <SceneShell
      index={7}
      title={{ en: 'Royal Birthday Cake', te: 'రాజ పుట్టినరోజు కేక్' }}
      subtitle={{
        en: 'Decorate the cake, then tap the candle to make a wish!',
        te: 'కేక్‌ను అలంకరించి, కోరిక కోసం కొవ్వొత్తిని తాకండి!',
      }}
    >
      <div className="cake-stage">
        {/* Rising balloons after the wish */}
        {celebrated &&
          !motionSoft &&
          [0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="floating-heart"
              style={{ ['--x' as string]: `${10 + i * 19}%`, ['--dur' as string]: `${7 + i}s`, ['--delay' as string]: `${i * 0.5}s` }}
              aria-hidden="true"
            >
              <BalloonSvg size={54} color={['#F48FB1', '#F6D36B', '#6FCF9C', '#7FB6E8', '#AB8BE0'][i]} />
            </span>
          ))}

        <div className="cake-3d" role="group" aria-label="Birthday cake decoration area">
          {/* Candle (large, glowing number 1) */}
          <button
            type="button"
            className="candle-wrap"
            onClick={() => {
              if (flameOut) return;
              setFlameOut(true);
              setCelebrated(true);
              playSound('candle');
            }}
            aria-label={`${t('tapCandle')}${flameOut ? ' (candle is out)' : ''}`}
          >
            {!flameOut && !motionSoft && <span className="flame" aria-hidden="true" />}
            {!flameOut && motionSoft && <span className="flame" style={{ animation: 'none' }} aria-hidden="true" />}
            {flameOut && <span className="smoke-wisp" aria-hidden="true" />}
            <span className="candle-one" aria-hidden="true">
              1
            </span>
          </button>

          {/* Tap-to-place decoration layer */}
          <div
            className="cake-decor-layer"
            onClick={placeDecoration}
            role="presentation"
            title={t('placeDecorations')}
          >
            {decorations.map((d) => (
              <span
                key={d.id}
                className="cake-decor"
                style={{ left: `${d.x}%`, top: `${d.y}%`, ['--x' as string]: '0%' } as CSSProperties}
              >
                {DECOR_META[d.kind].render(38)}
              </span>
            ))}
          </div>

          <div className="cake-tier cake-tier--top">
            <svg className="cake-drips" viewBox="0 0 200 30" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0 H200 V12 Q 186 26 172 12 Q 158 28 144 12 Q 130 24 116 12 Q 102 28 88 12 Q 74 22 60 12 Q 46 26 32 12 Q 18 24 0 12 Z" fill="rgba(255,255,255,0.85)" />
            </svg>
          </div>
          <div className="cake-tier cake-tier--middle">
            <svg className="cake-drips" viewBox="0 0 200 30" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0 H200 V12 Q 186 26 172 12 Q 158 28 144 12 Q 130 24 116 12 Q 102 28 88 12 Q 74 22 60 12 Q 46 26 32 12 Q 18 24 0 12 Z" fill="rgba(255,255,255,0.8)" />
            </svg>
          </div>
          <div className="cake-tier cake-tier--bottom">
            <svg className="cake-drips" viewBox="0 0 200 30" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0 H200 V12 Q 186 26 172 12 Q 158 28 144 12 Q 130 24 116 12 Q 102 28 88 12 Q 74 22 60 12 Q 46 26 32 12 Q 18 24 0 12 Z" fill="rgba(255,255,255,0.8)" />
            </svg>
          </div>

          {/* Teddy celebration topper */}
          <div className={`teddy-cel ${celebrated && !motionSoft ? 'celebrating' : ''}`} aria-hidden="true">
            <Teddy size={118} waving={celebrated} />
          </div>

          {celebrated && <ConfettiRain active count={26} />}
        </div>

        {/* Decorations palette — large controls */}
        <div className="decor-palette" role="group" aria-label="Cake decorations">
          {(Object.keys(DECOR_META) as DecorKind[]).map((kind) => (
            <button
              key={kind}
              type="button"
              className="btn3d decor-btn"
              aria-pressed={armed === kind}
              onClick={() => {
                setArmed(kind);
                playSound('pluck');
              }}
            >
              {DECOR_META[kind].render(34)}
              <span>{DECOR_META[kind].label}</span>
            </button>
          ))}
        </div>

        <div className="scene-row" style={{ marginTop: 12 }}>
          <button type="button" className="btn3d btn3d--small btn3d--lavender" onClick={undo} disabled={decorations.length === 0}>
            {t('undo')}
          </button>
          <button type="button" className="btn3d btn3d--small btn3d--mint" onClick={resetAll}>
            {t('reset')}
          </button>
          <span className="badge-note">{t('placeDecorations')}</span>
        </div>
      </div>

      {/* Greeting after the wish */}
      {celebrated && (
        <div className="scene-card" style={{ marginTop: 18, textAlign: 'center', position: 'relative' }}>
          <h2 className="scene-heading" style={{ fontSize: 'clamp(1.45rem, 5vw, 2.2rem)' }}>
            Happy 1st Birthday, {siteConfig.child.fullName}!
          </h2>
          <p>Your wish is on its way to the stars. 🌟</p>
          {!motionSoft && <SparkleBurst x={50} y={30} count={10} />}
          <button type="button" className="btn3d btn3d--peach" onClick={resetAll}>
            {t('replay')}
          </button>
        </div>
      )}
    </SceneShell>
  );
}
