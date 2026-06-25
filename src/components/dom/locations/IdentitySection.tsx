'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { IDENTITY } from '@/lib/constants';

export default function IdentitySection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section
      ref={ref}
      id="section-identity"
      className="facility-section min-h-[150vh]"
    >
      <motion.div
        style={{ opacity, y }}
        className="fixed top-0 left-0 w-full h-screen flex flex-col items-center justify-center text-center px-6"
      >
        {/* Subtle top annotation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.5, duration: 1 }}
          className="section-label mb-12"
        >
          SYS ONLINE | SECTOR: MAIN-GATE
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-6xl md:text-8xl lg:text-[120px] font-bold tracking-tight leading-none mb-6"
        >
          <span className="text-gradient">{IDENTITY.name.split(' ')[0].toUpperCase()}</span>
          <br />
          <span className="text-[var(--text-primary)]">{IDENTITY.name.split(' ')[1].toUpperCase()}</span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 4.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-[var(--accent-blue)] to-transparent mb-8"
        />

        {/* Roles */}
        <div className="flex flex-col gap-2 mb-10">
          {IDENTITY.roles.map((role, i) => (
            <motion.span
              key={role}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 5 + i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg md:text-xl text-[var(--text-secondary)] tracking-wide"
            >
              {role}
            </motion.span>
          ))}
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5.6, duration: 1 }}
          className="text-base md:text-lg text-[var(--text-muted)] max-w-lg leading-relaxed"
        >
          {IDENTITY.tagline}
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 6.2, duration: 1 }}
          className="absolute bottom-12 flex flex-col items-center gap-3"
        >
          <span className="section-label text-[10px]">SCROLL TO EXPLORE</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-[var(--accent-blue)] to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
