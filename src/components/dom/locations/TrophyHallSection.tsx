'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ROBOTICS_ACHIEVEMENTS } from '@/lib/constants';

export default function TrophyHallSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { margin: '-20%', once: false });

  return (
    <section
      ref={ref}
      id="section-trophy-hall"
      className="facility-section min-h-[150vh]"
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="section-label mb-12"
        >
          SECTOR: TROPHY-HALL | NATIONAL COMPETITIONS: 4 | MEDALS: 4
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-16 text-center"
        >
          <span className="text-gradient">ROBOTICS</span> TROPHY HALL
        </motion.h2>

        {/* Trophy Pedestals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-2xl w-full">
          {ROBOTICS_ACHIEVEMENTS.map((ach, i) => (
            <motion.div
              key={ach.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              {/* Spotlight glow */}
              <div className="absolute -inset-4 bg-gradient-to-b from-[var(--accent-blue)] to-transparent opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-700" />
              
              <div className="exhibit text-center p-8 relative">
                {/* Spotlight beam */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-6 bg-gradient-to-b from-[var(--accent-cyan)] to-transparent opacity-40" />
                
                <div className="font-display text-xl md:text-2xl font-bold text-[var(--text-primary)] mb-2">
                  {ach.title}
                </div>
                <div className="font-mono text-sm text-[var(--accent-cyan)] mb-1">
                  {ach.event}
                </div>
                {ach.venue && (
                  <div className="font-mono text-xs text-[var(--text-muted)]">
                    {ach.venue}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline connection */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="w-48 h-px bg-gradient-to-r from-transparent via-[var(--accent-blue)] to-transparent mt-12"
        />
      </div>
    </section>
  );
}
