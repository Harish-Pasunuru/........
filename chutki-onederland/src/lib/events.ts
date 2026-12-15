/** Tiny decoupled event helpers (no external bus dependency). */
export function openParentsMenu(): void {
  window.dispatchEvent(new CustomEvent('chutki:open-parents'));
}

export function onOpenParentsMenu(handler: () => void): () => void {
  window.addEventListener('chutki:open-parents', handler);
  return () => window.removeEventListener('chutki:open-parents', handler);
}
