import { useCallback, useMemo, useState } from 'react';
import { SceneShell } from '../components/SceneShell';
import { SparkleBurst } from '../components/Particles';
import { BalloonSvg, BubbleSvg, HeartIcon, StarIcon } from '../art/Icons';
import { Teddy } from '../art/Teddy';
import { siteConfig } from '../config/site.config';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';

const BALLOON_COLORS = ['#F48FB1', '#F6D36B', '#6FCF9C', '#7FB6E8', '#AB8BE0', '#F5A868', '#FFB6C9', '#A8D8FF'];

interface BalloonState {
  id: number;
  x: number;
  y: number;
  color: string;
  popped: boolean;
  reveal: number;
}

const REVEAL_ICONS = [HeartIcon, StarIcon, StarIcon, HeartIcon];

/**
 * Scene 4 — Balloon Kingdom.
 * Gentle floating balloons; tapping pops one with a soft sparkle and reveals a
 * heart, star, animal (teddy) or birthday wish. No timers, no score, no
 * failure states and no startling sounds. Balloons replenish; replay resets.
 * Also includes the gentle bubble-popping activity.
 */
export default function BalloonKingdomScene() {
  const { playSound, motionSoft } = useApp();
  const { t } = useLang();
  const [popCount, setPopCount] = useState(0);
  const [bubblesPopped, setBubblesPopped] = useState<Record<number, boolean>>({});

  const initialBalloons = useMemo<BalloonState[]>(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        x: 6 + ((i * 12.3) % 80),
        y: 8 + ((i * 17.7) % 55),
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
        popped: false,
        reveal: i % siteConfig.balloonWishes.length,
      })),
    [],
  );

  const [balloons, setBalloons] = useState<BalloonState[]>(initialBalloons);
  const [lastReveal, setLastReveal] = useState<number | null>(null);

  const popBalloon = useCallback(
    (id: number) => {
      playSound('balloonPop');
      setPopCount((c) => c + 1);
      setBalloons((list) => {
        const idx = list.findIndex((b) => b.id === id);
        if (idx < 0 || list[idx].popped) return list;
        const next = [...list];
        next[idx] = { ...next[idx], popped: true };
        // Replenish after a gentle delay so the field stays joyful.
        window.setTimeout(() => {
          setBalloons((cur) =>
            cur.map((b) =>
              b.id === id
                ? {
                    ...b,
                    popped: false,
                    x: 6 + Math.random() * 78,
                    y: 8 + Math.random() * 52,
                    reveal: Math.floor(Math.random() * siteConfig.balloonWishes.length),
                  }
                : b,
            ),
          );
        }, motionSoft ? 400 : 1600);
        return next;
      });
      const b = balloons.find((x) => x.id === id);
      if (b) setLastReveal(b.reveal);
    },
    [balloons, motionSoft, playSound],
  );

  const replay = () => {
    setBalloons(initialBalloons.map((b) => ({ ...b })));
    setLastReveal(null);
    setBubblesPopped({});
  };

  const RevealIcon = lastReveal === null ? null : REVEAL_ICONS[lastReveal % REVEAL_ICONS.length];

  return (
    <SceneShell
      index={3}
      title={{ en: 'Balloon Kingdom', te: 'గాలిపటాల రాజ్యం' }}
      subtitle={{
        en: 'Tap a balloon for a gentle surprise. There is no score — just smiles!',
        te: 'మెత్తని ఆశ్చర్యం కోసం గాలిపటాన్ని తాకండి.',
      }}
    >
      <div className="balloon-field">
        {balloons.map((b) => (
          <button
            key={b.id}
            type="button"
            className={`balloon-btn ${b.popped ? 'popped' : ''}`}
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              ['--dur' as string]: `${6 + (b.id % 4)}s`,
              ['--delay' as string]: `${(b.id % 5) * 0.6}s`,
            }}
            onClick={() => popBalloon(b.id)}
            aria-label={`Balloon ${b.id + 1}. Tap for a surprise.`}
          >
            <BalloonSvg size={86} color={b.color} />
          </button>
        ))}

        {lastReveal !== null && (
          <div className="wish-card" style={{ position: 'absolute', left: '50%', top: '46%', transform: 'translate(-50%,-50%)' }}>
            {RevealIcon ? <RevealIcon size={44} /> : <StarIcon size={44} />}
            <span>{siteConfig.balloonWishes[lastReveal]}</span>
          </div>
        )}
      </div>

      <div className="scene-row" style={{ marginTop: 14 }}>
        <button type="button" className="btn3d btn3d--small btn3d--peach" onClick={replay}>
          {t('replay')}
        </button>
        <span className="badge-note">{t('balloonsLeft')}</span>
      </div>

      {/* Gentle bubble popping */}
      <div className="activity-card" style={{ marginTop: 20 }}>
        <h2 className="activity-title">Bubble Garden</h2>
        <p className="scene-subheading">{t('popBubble')}</p>
        <div style={{ position: 'relative', height: 220, overflow: 'hidden', borderRadius: 18, background: 'linear-gradient(180deg,#D9EDFF,#EAF6FF)' }}>
          {Array.from({ length: 7 }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`bubble-btn ${bubblesPopped[i] ? 'popped' : ''}`}
              style={{
                left: `${8 + ((i * 13.5) % 80)}%`,
                bottom: 10 + ((i * 9) % 60),
                ['--dur' as string]: `${8 + (i % 4) * 2}s`,
                ['--delay' as string]: `${i * 0.9}s`,
              }}
              onClick={() => {
                playSound('bubblePop');
                setBubblesPopped((s) => ({ ...s, [i]: true }));
                window.setTimeout(() => setBubblesPopped((s) => ({ ...s, [i]: false })), 1400);
              }}
              aria-label={`Bubble ${i + 1}. Tap to pop gently.`}
            >
              <BubbleSvg size={52} />
            </button>
          ))}
        </div>
      </div>

      <div className="scene-row" style={{ marginTop: 16 }}>
        <Teddy size={72} title="Teddy loves balloons" />
        <span className="badge-note">Balanced play: every tap is celebrated, nothing to lose.</span>
        {popCount > 0 && <SparkleBurst x={50} y={30} count={6} />}
      </div>
    </SceneShell>
  );
}
