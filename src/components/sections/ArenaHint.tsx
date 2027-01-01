'use client';

import { useArena } from '@/components/arena/store';

export default function ArenaHint() {
  const { live, hits } = useArena();
  if (!live) return null;

  return (
    <p className="max-w-xs text-lg leading-snug font-medium">
      The robot is a 200. The box is a 500. Tap the floor to drive
      <span className="hidden md:inline">, or use W A S D</span>.
      <span className="block">
        {hits === 0 ? 'Clear the error.' : `Errors cleared: ${hits}`}
      </span>
    </p>
  );
}
