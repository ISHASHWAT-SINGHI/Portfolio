'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFacility } from '@/components/providers/FacilityManager';

const BOOT_LINES = [
  { text: '> INITIALIZING ENGINEERING SYSTEM...', delay: 300, type: 'command' as const },
  { text: '> AI MODULE ............. ONLINE', delay: 800, type: 'status' as const },
  { text: '> SOFTWARE MODULE ....... ONLINE', delay: 1200, type: 'status' as const },
  { text: '> INFRASTRUCTURE ........ ONLINE', delay: 1600, type: 'status' as const },
  { text: '> ROBOTICS .............. ONLINE', delay: 2000, type: 'status' as const },
  { text: '> COMPETITION ENGINE .... ARMED', delay: 2200, type: 'armed' as const },
  { text: '> ALL SYSTEMS NOMINAL', delay: 2700, type: 'nominal' as const },
  { text: '> ACCESS GRANTED', delay: 3200, type: 'access' as const },
];

export default function BootSequence() {
  const { isBooted, setBooted } = useFacility();
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [isExiting, setIsExiting] = useState(false);

  const skipBoot = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => setBooted(), 500);
  }, [setBooted]);

  useEffect(() => {
    if (isBooted) return;

    const timers: NodeJS.Timeout[] = [];

    BOOT_LINES.forEach((line, index) => {
      timers.push(
        setTimeout(() => {
          setVisibleLines(index + 1);
        }, line.delay)
      );
    });

    // Auto-complete after last line
    timers.push(
      setTimeout(() => {
        setIsExiting(true);
        setTimeout(() => setBooted(), 600);
      }, 3800)
    );

    return () => timers.forEach(clearTimeout);
  }, [isBooted, setBooted]);

  if (isBooted) return null;

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ background: '#000000' }}
        >
          <div className="w-full max-w-xl px-6">
            <div className="font-mono text-sm leading-8">
              {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
                <div
                  key={i}
                  className="boot-line flex items-center gap-3"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <span
                    className={
                      line.type === 'access'
                        ? 'text-[var(--accent-blue)] font-bold'
                        : line.type === 'armed'
                          ? 'text-orange-400'
                          : line.type === 'nominal'
                            ? 'text-[var(--text-primary)]'
                            : line.type === 'status'
                              ? 'text-[var(--text-secondary)]'
                              : 'text-[var(--text-muted)]'
                    }
                  >
                    {line.text}
                  </span>
                  {line.type === 'status' && (
                    <span className="text-[var(--status-online)] text-xs">✓</span>
                  )}
                  {line.type === 'armed' && (
                    <span className="text-orange-400 text-xs">✓</span>
                  )}
                </div>
              ))}
              {visibleLines < BOOT_LINES.length && (
                <span className="boot-cursor" />
              )}
            </div>
          </div>

          {/* Skip button */}
          <button
            onClick={skipBoot}
            className="absolute bottom-8 right-8 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors cursor-pointer"
            aria-label="Skip boot sequence"
          >
            SKIP ▸
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
