/* =============================================================================
 * lib/session.ts — tiny sessionStorage helpers (safe in private browsing).
 * Keeps navigation state and preferences within the session only.
 * No tracking, no network, no analytics.
 * ========================================================================== */

const PREFIX = 'chutki:onederland:';

export function loadSession<T>(key: string, fallback: T): T {
  try {
    const raw = window.sessionStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    return { ...fallback, ...(JSON.parse(raw) as object) } as T;
  } catch {
    return fallback;
  }
}

export function saveSession(key: string, value: unknown): void {
  try {
    window.sessionStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* private mode / quota — preferences simply won't persist */
  }
}

export function clearSession(): void {
  try {
    Object.keys(window.sessionStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => window.sessionStorage.removeItem(k));
  } catch {
    /* ignore */
  }
}
