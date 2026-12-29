import { useSyncExternalStore } from 'react';

let revealed = false;
const listeners = new Set<() => void>();

/** El preloader terminó (o se omitió): el hero puede arrancar su secuencia */
export function markPreloaderRevealed() {
  if (revealed) return;
  revealed = true;
  listeners.forEach((l) => l());
}

/** true si el preloader ya corrió en esta carga de página (navegación interna, p. ej. cambio de idioma) */
export function isPreloaderRevealed() {
  return revealed;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function usePreloaderRevealed() {
  return useSyncExternalStore(
    subscribe,
    () => revealed,
    () => false,
  );
}
