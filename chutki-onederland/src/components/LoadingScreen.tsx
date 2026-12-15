import { LogoBadge } from '../art/Icons';

/** Short, non-blocking loading card (used as the Suspense fallback). */
export function LoadingScreen() {
  return (
    <div className="scene" role="status" aria-live="polite" style={{ textAlign: 'center' }}>
      <LogoBadge size={64} />
      <h2 className="scene-heading" style={{ fontSize: '1.4rem' }}>
        Sprinkling stardust…
      </h2>
    </div>
  );
}
