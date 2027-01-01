import { useSyncExternalStore } from 'react';

// Shared between the 3D scene and the hint text in the hero.
interface ArenaState {
  live: boolean; // the scene loaded and can be driven
  hits: number;
}

let state: ArenaState = { live: false, hits: 0 };
const initial = state;
const listeners = new Set<() => void>();

function update(next: Partial<ArenaState>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

export const goLive = () => update({ live: true });
export const countHit = () => update({ hits: state.hits + 1 });

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useArena(): ArenaState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => initial
  );
}
