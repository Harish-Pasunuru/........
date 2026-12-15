import { useCallback, useEffect, useRef } from 'react';
import { useLang } from '../i18n/LanguageContext';
import { useApp } from '../state/AppContext';

const PAINT_COLORS = ['#F48FB1', '#F5A868', '#F6D36B', '#6FCF9C', '#7FB6E8', '#AB8BE0', '#D96A8D'];

/**
 * Touch-to-paint rainbow: draw gentle pastel streaks on the sky with finger,
 * mouse or stylus. Bounded canvas (DPR capped at 2), cleaned up on unmount.
 */
export function PaintRainbow() {
  const { t } = useLang();
  const { playSound } = useApp();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const colorIdx = useRef(0);
  const last = useRef<{ x: number; y: number } | null>(null);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = parent.clientWidth * dpr;
    canvas.height = parent.clientHeight * dpr;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
  }, []);

  useEffect(() => {
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [resize]);

  const point = (e: React.PointerEvent) => {
    const rect = (e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const start = (e: React.PointerEvent) => {
    playSound('rainbow');
    drawing.current = true;
    last.current = point(e);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const move = (e: React.PointerEvent) => {
    if (!drawing.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    const p = point(e);
    const from = last.current ?? p;
    ctx.strokeStyle = PAINT_COLORS[colorIdx.current % PAINT_COLORS.length];
    ctx.lineWidth = 14;
    ctx.shadowColor = 'rgba(255,255,255,0.8)';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
    colorIdx.current += 1;
  };

  const end = () => {
    drawing.current = false;
    last.current = null;
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="activity-card">
      <h3 className="activity-title">Paint the Rainbow</h3>
      <p className="scene-subheading">{t('paintRainbow')}</p>
      <div className="paint-stage" style={{ minHeight: 280 }}>
        <canvas
          ref={canvasRef}
          className="paint-canvas"
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
          aria-label="Rainbow painting canvas. Touch and drag to paint."
          role="img"
        />
      </div>
      <div className="scene-row" style={{ marginTop: 10 }}>
        <button type="button" className="btn3d btn3d--small btn3d--lavender" onClick={() => { playSound('buttonPress'); clear(); }}>
          {t('clearPaint')}
        </button>
      </div>
    </div>
  );
}
