import { useEffect, useRef } from 'react';

/**
 * Hold-to-open gesture (used for the parent menu so little hands don't wander
 * into adult controls by accident). Fires after `ms` of continuous pressing.
 * Keyboard: Enter/Space triggers immediately via onKeyDown (call holdNow).
 */
export function useHoldGesture(ms = 1600, onHold: () => void) {
  const timer = useRef<number | null>(null);
  const cb = useRef(onHold);
  cb.current = onHold;

  const start = () => {
    stop();
    timer.current = window.setTimeout(() => {
      timer.current = null;
      cb.current();
    }, ms);
  };
  const stop = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  useEffect(() => stop, []);

  return {
    onPointerDown: start,
    onPointerUp: stop,
    onPointerLeave: stop,
    onPointerCancel: stop,
    /** Keyboard alternative: hold Enter/Space, or press Enter when focused. */
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        cb.current();
      }
    },
  };
}
