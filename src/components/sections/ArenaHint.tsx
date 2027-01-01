'use client';

import { useArena } from '@/components/arena/store';

export default function ArenaHint() {
  const { live, hits } = useArena();
  if (!live) return null;

  return (
    <p className="max-w-xs text-lg leading-snug font-medium">
      That robot is yours. Tap the floor to drive it
      <span className="hidden md:inline">, or use W A S D</span>.
      <span className="block">
        {hits === 0 ? 'The box has it coming.' : `Box hit ${hits} ${hits === 1 ? 'time' : 'times'}.`}
      </span>
    </p>
  );
}
