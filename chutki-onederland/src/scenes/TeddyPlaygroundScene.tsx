import { useState } from 'react';
import { SceneShell } from '../components/SceneShell';
import { SparkleBurst } from '../components/Particles';
import { Teddy } from '../art/Teddy';
import { ButterflyIcon, FlowerIcon, StarIcon } from '../art/Icons';
import { RainbowSvg } from '../art/Scenery';
import { ColorMatch } from '../activities/ColorMatch';
import { MysteryGiftRope } from '../activities/MysteryGiftRope';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';

const FLOWER_COLORS = ['#FFD9E3', '#F6D36B', '#E8DDFF', '#D8F5E6', '#FFE1C9'];

/**
 * Scene 5 — Teddy Playground (Play Garden).
 * Tap the teddy to wave, butterflies to flutter, stars to light up the rainbow,
 * bloom the flower patch — plus the colour match and the playful Mystery Gift
 * Rope (a SEPARATE activity from the Secret Golden Rope remembrance station).
 */
export default function TeddyPlaygroundScene() {
  const { playSound, motionSoft } = useApp();
  const { t } = useLang();
  const [waving, setWaving] = useState(false);
  const [flutterId, setFlutterId] = useState<number | null>(null);
  const [litStars, setLitStars] = useState<number[]>([]);
  const [blooms, setBlooms] = useState<number[]>([]);

  const rainbowLit = litStars.length >= 3;

  return (
    <SceneShell
      index={4}
      title={{ en: 'Teddy Playground', te: 'టెడ్డీ ఆట స్థలం' }}
      subtitle={{
        en: 'So many gentle things to tap — and every tap makes something happy!',
        te: 'తాకటానికి చాలా మెత్తని ఆటలు — ప్రతి తాకిడి ఏదో ఆనందాన్ని ఇస్తుంది!',
      }}
    >
      <div className="playground-stage">
        <div className="scene-row" style={{ justifyContent: 'space-around' }}>
          <button
            type="button"
            className="tap-target"
            aria-label="Tap the teddy bear to make it wave"
            onClick={() => {
              setWaving(true);
              playSound('teddy');
              window.setTimeout(() => setWaving(false), 2800);
            }}
          >
            <span className={`teddy-wrap ${waving ? 'waving' : ''}`} style={{ display: 'inline-block' }}>
              <Teddy size={150} waving={waving} title="Waving teddy bear" />
            </span>
          </button>

          <div>
            {[0, 1].map((i) => (
              <button
                key={i}
                type="button"
                className={`tap-target butterfly-btn butterfly-drift ${flutterId === i ? 'flutter' : ''}`}
                style={{ ['--delay' as string]: `${i * 1.6}s`, display: 'inline-block' }}
                aria-label={`Butterfly ${i + 1}. Tap to make it flutter.`}
                onClick={() => {
                  setFlutterId(i);
                  playSound('flutter');
                  window.setTimeout(() => setFlutterId(null), 1600);
                }}
              >
                <ButterflyIcon size={72} />
              </button>
            ))}
          </div>
        </div>

        <div className="scene-row" style={{ marginTop: 8 }}>
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              type="button"
              className={`tap-target star-btn ${litStars.includes(i) ? 'lit' : ''}`}
              aria-label={`Star ${i + 1}. Tap to light it up.`}
              aria-pressed={litStars.includes(i)}
              onClick={() => {
                setLitStars((s) => (s.includes(i) ? s : [...s, i]));
                playSound('twinkle');
              }}
            >
              <StarIcon size={52} />
            </button>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 4 }}>
          {rainbowLit ? (
            <>
              <RainbowSvg size={330} animated={!motionSoft} />
              <p className="badge-note" aria-live="polite">
                All three stars are lit — the rainbow appeared! ✨
              </p>
            </>
          ) : (
            <p className="badge-note">Light up all three stars to wake the rainbow.</p>
          )}
        </div>
      </div>

      {/* Tap-to-bloom flower patch */}
      <div className="activity-card" style={{ marginTop: 18 }}>
        <h3 className="activity-title">Flower Patch</h3>
        <p className="scene-subheading">{t('bloomFlower')}</p>
        <div className="flower-patch">
          {FLOWER_COLORS.map((c, i) => (
            <button
              key={i}
              type="button"
              className={`flower-btn ${blooms.includes(i) ? 'bloomed' : ''}`}
              aria-label={`Flower bud ${i + 1}. Tap to bloom.`}
              aria-pressed={blooms.includes(i)}
              onClick={() => {
                setBlooms((b) => (b.includes(i) ? b : [...b, i]));
                playSound('bloom');
              }}
            >
              <svg width="58" height="72" viewBox="0 0 58 72" aria-hidden="true">
                <path d="M29 70 L29 36" stroke="#3F9E73" strokeWidth="4" strokeLinecap="round" />
                <path d="M29 52 Q 40 46 44 52" stroke="#3F9E73" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                <g className="petal">
                  {[0, 72, 144, 216, 288].map((deg) => (
                    <ellipse key={deg} cx="29" cy="18" rx="8.5" ry="12" fill={c} stroke="rgba(122,90,120,0.3)" strokeWidth="1.4" transform={`rotate(${deg} 29 30)`} />
                  ))}
                  <circle cx="29" cy="30" r="7" fill="#F6D36B" stroke="#D8A62E" strokeWidth="1.5" />
                </g>
              </svg>
            </button>
          ))}
          {blooms.length > 0 && <SparkleBurst x={50} y={60} count={6} />}
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <ColorMatch />
      </div>

      {/* Playful mystery gift rope — distinct from the remembrance station */}
      <div style={{ marginTop: 18 }}>
        <MysteryGiftRope />
        <p className="draft-label" style={{ textAlign: 'center' }}>
          This playful gift is a separate activity from the Secret Golden Rope remembrance station — the two are
          never combined.
        </p>
      </div>
    </SceneShell>
  );
}
