import { useMemo, type CSSProperties } from 'react';
import { useApp } from '../state/AppContext';
import { siteConfig } from '../config/site.config';
import { HeartIcon, SparkleIcon } from '../art/Icons';

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const CONFETTI_COLORS = ['#F48FB1', '#F6D36B', '#6FCF9C', '#7FB6E8', '#AB8BE0', '#F5A868'];

/** Small burst of sparkles around a point (x/y are % within the parent). */
export function SparkleBurst({ x = 50, y = 50, count = 10 }: { x?: number; y?: number; count?: number }) {
  const { motionSoft } = useApp();
  const pieces = useMemo(() => {
    const n = Math.min(count, siteConfig.limits.maxParticles, motionSoft ? 6 : 12);
    return Array.from({ length: n }, (_, i) => ({
      id: i,
      style: {
        '--x': `${x + rand(-8, 8)}%`,
        '--y': `${y + rand(-8, 8)}%`,
        '--tx': `${rand(-70, 70)}px`,
        '--ty': `${rand(-70, 70)}px`,
        '--rot': `${rand(-160, 160)}deg`,
        '--delay': `${rand(0, 0.15)}s`,
      } as CSSProperties,
    }));
  }, [x, y, count, motionSoft]);

  return (
    <div className="burst" aria-hidden="true">
      {pieces.map((p) => (
        <span key={p.id} className="burst-piece" style={p.style}>
          <SparkleIcon size={16} />
        </span>
      ))}
    </div>
  );
}

/** Gentle confetti falling from the top of the parent container. */
export function ConfettiRain({ active, count = 24 }: { active: boolean; count?: number }) {
  const { motionSoft } = useApp();
  const pieces = useMemo(() => {
    if (!active) return [];
    const n = Math.min(count, siteConfig.limits.maxParticles, motionSoft ? 8 : count);
    return Array.from({ length: n }, (_, i) => ({
      id: i,
      style: {
        '--x': `${rand(2, 96)}%`,
        '--w': `${rand(7, 13)}px`,
        '--h': `${rand(11, 20)}px`,
        '--color': pick(CONFETTI_COLORS),
        '--dur': `${rand(2.6, 4.2)}s`,
        '--delay': `${rand(0, 1.1)}s`,
        '--fall': `${rand(300, 520)}px`,
        '--rot': `${rand(180, 520)}deg`,
      } as CSSProperties,
    }));
  }, [active, count, motionSoft]);

  if (!active) return null;
  return (
    <div className="burst" aria-hidden="true">
      {pieces.map((p) => (
        <span key={p.id} className="confetti-piece" style={p.style} />
      ))}
    </div>
  );
}

/** Hearts drifting upward inside the parent container. */
export function FloatingHearts({ count = 8 }: { count?: number }) {
  const { motionSoft } = useApp();
  const pieces = useMemo(() => {
    const n = Math.min(count, siteConfig.limits.maxParticles, motionSoft ? 4 : count);
    return Array.from({ length: n }, (_, i) => ({
      id: i,
      style: {
        '--x': `${rand(2, 92)}%`,
        '--dur': `${rand(7, 11)}s`,
        '--delay': `${rand(0, 5)}s`,
      } as CSSProperties,
    }));
  }, [count, motionSoft]);

  return (
    <div className="burst" aria-hidden="true">
      {pieces.map((p) => (
        <span key={p.id} className="floating-heart" style={p.style}>
          <HeartIcon size={26} />
        </span>
      ))}
    </div>
  );
}

/** Soft petals falling (Thathayya remembrance scene). */
export function FallingPetals({ count = 12 }: { count?: number }) {
  const { motionSoft } = useApp();
  const petals = useMemo(() => {
    const n = Math.min(count, siteConfig.limits.maxParticles, motionSoft ? 5 : count);
    return Array.from({ length: n }, (_, i) => ({
      id: i,
      style: {
        '--x': `${rand(4, 94)}%`,
        '--delay': `${rand(0, 4)}s`,
      } as CSSProperties,
      hue: pick(['#FFD9E3', '#F6D36B', '#FFE1C9', '#E8DDFF']),
      size: rand(12, 20),
    }));
  }, [count, motionSoft]);

  return (
    <div className="burst" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="falling-petal"
          style={{ ...p.style, animationDuration: `${rand(5, 8)}s` }}
        >
          <svg width={p.size} height={p.size} viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 2 C 16 4, 18 12, 10 18 C 2 12, 4 4, 10 2 Z" fill={p.hue} stroke="rgba(122,90,120,0.25)" />
          </svg>
        </span>
      ))}
    </div>
  );
}
