'use client';

import { Component, useEffect, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';

const Scene = dynamic(() => import('./Scene'), { ssr: false });

// Without WebGL the page is still complete, just without the robot.
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Arena() {
  const [visible, setVisible] = useState(true);
  const [still, setStill] = useState<boolean | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setStill(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  // Sections marked data-arena are see-through. Stop drawing when none is on screen.
  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
      setVisible(onScreen.size > 0);
    });
    document.querySelectorAll('[data-arena]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (still === null) return null;

  return (
    <div className="pointer-events-none fixed inset-0" aria-hidden="true">
      <SceneBoundary>
        <Scene running={visible && !still} still={still} />
      </SceneBoundary>
    </div>
  );
}
