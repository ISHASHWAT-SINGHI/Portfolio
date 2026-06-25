'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ACHIEVEMENTS } from '@/lib/constants';

export default function AchievementsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { margin: '-20%', once: false });

  return (
    <section
      ref={ref}
      id="section-achievements"
      className="facility-section min-h-[250vh]"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="section-label mb-4"
        >
          SECTOR: ACHIEVEMENT-CORRIDOR | EXHIBITS ACTIVE
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-16"
        >
          ACHIEVEMENT
          <br />
          <span className="text-gradient">CORRIDOR</span>
        </motion.h2>

        {/* Exhibit alcoves */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
          {ACHIEVEMENTS.map((ach, i) => (
            <motion.div
              key={ach.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
              className="exhibit p-5 group hover:border-[rgba(0,102,255,0.2)] transition-colors duration-500"
            >
              {/* Spotlight */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-px bg-gradient-to-r from-transparent via-[var(--accent-blue)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] mb-1">
                {ach.title}
              </h3>
              {ach.subtitle && (
                <p className="font-mono text-xs text-[var(--text-muted)] tracking-wider">
                  {ach.subtitle}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
