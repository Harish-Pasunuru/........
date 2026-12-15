import { useCallback, useRef, useState, type ReactNode } from 'react';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';

interface RopePullProps {
  /** 0..1 — how far a release must pull before completing. */
  threshold?: number;
  onComplete: () => void;
  disabled?: boolean;
  /** Visual length of the rope in px. */
  length?: number;
  children?: ReactNode;
  label: string;
}

/**
 * The shared virtual rope gesture (screen-only play):
 * - pointer drag downward (pointer events with capture),
 * - keyboard: Enter/Space completes immediately,
 * - large "Tap for Surprise" button fallback.
 * Buttons never evade the touch; the tap button is always available.
 */
export function RopePull({ threshold = 0.55, onComplete, disabled = false, length = 190, children, label }: RopePullProps) {
  const { motionSoft, playSound } = useApp();
  const { t } = useLang();
  const [progress, setProgress] = useState(0);
  const dragging = useRef(false);
  const startY = useRef(0);
  const areaRef = useRef<HTMLDivElement>(null);

  const finish = useCallback(() => {
    setProgress(0);
    playSound('ropePull');
    onComplete();
  }, [onComplete, playSound]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (disabled) return;
    dragging.current = true;
    startY.current = e.clientY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current || disabled) return;
    const dy = Math.max(0, e.clientY - startY.current);
    const p = Math.max(0, Math.min(1, dy / (length * 1.2)));
    setProgress(p);
  };

  const onPointerUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    setProgress((p) => {
      if (p >= threshold) {
        window.setTimeout(finish, 0);
        return 0;
      }
      return 0;
    });
  };

  return (
    <div className="rope-area" ref={areaRef} aria-label={label}>
      <div
        role="button"
        tabIndex={0}
        aria-label={`${label}. ${t('pullRope')}.`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            finish();
          }
        }}
        style={{ touchAction: 'none', cursor: disabled ? 'not-allowed' : 'grab', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        {/* Golden braided rope */}
        <svg
          className="rope-visual"
          width="30"
          height={length}
          viewBox={`0 0 30 ${length}`}
          style={{ transform: `translateY(${progress * length * 0.5}px) scaleY(${1 + progress * 0.35})` }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ropeGold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#A97C1C" />
              <stop offset="35%" stopColor="#F6D36B" />
              <stop offset="65%" stopColor="#FCE9A8" />
              <stop offset="100%" stopColor="#A97C1C" />
            </linearGradient>
          </defs>
          <rect x="8" y="0" width="14" height={length} rx="7" fill="url(#ropeGold)" stroke="#8A6114" strokeWidth="2" />
          {Array.from({ length: Math.floor(length / 18) }, (_, i) => (
            <path key={i} d={`M 8 ${12 + i * 18} Q 15 ${18 + i * 18} 22 ${12 + i * 18}`} stroke="#8A6114" strokeWidth="2" fill="none" opacity="0.7" />
          ))}
          <circle cx="15" cy={length - 8} r="9" fill="#F6D36B" stroke="#A97C1C" strokeWidth="2.5" />
        </svg>
        <p className="badge-note" style={{ marginTop: 6 }}>
          {t('pullRope')}
        </p>
      </div>

      <div className="pull-meter" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label="Rope pull progress">
        <div className="pull-meter-fill" style={{ width: `${progress * 100}%` }} />
      </div>

      <button type="button" className="btn3d btn3d--primary" onClick={finish} disabled={disabled}>
        🎁 {t('tapForSurprise')}
      </button>

      {children}
    </div>
  );
}
