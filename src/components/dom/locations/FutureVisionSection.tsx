'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { IDENTITY, CONTACT } from '@/lib/constants';

const links = [
  { label: 'GitHub', href: CONTACT.github, icon: '◉' },
  { label: 'LinkedIn', href: CONTACT.linkedin, icon: '◉' },
  { label: 'Email', href: `mailto:${CONTACT.email}`, icon: '◉' },
  { label: 'Phone', href: `tel:${CONTACT.phone}`, icon: '◉' },
  { label: 'Resume', href: CONTACT.resume, icon: '◉' },
];

export default function FutureVisionSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { margin: '-20%', once: false });

  return (
    <section
      ref={ref}
      id="section-future"
      className="facility-section min-h-[200vh]"
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="section-label mb-8"
        >
          SECTOR: OBSERVATION-DECK | PANORAMIC VIEW
        </motion.div>

        {/* Final statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mb-16"
        >
          <p className="font-display text-3xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-gradient">
            I design, build, deploy, and compete — building intelligent systems that transform ideas into scalable reality.
          </p>
        </motion.div>

        {/* Contact links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="magnetic-btn"
            >
              <span className="text-[var(--accent-cyan)]">{link.icon}</span>
              {link.label}
            </motion.a>
          ))}
        </motion.div>

        {/* Bottom signature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12"
        >
          <div className="font-mono text-xs text-[var(--text-muted)] tracking-widest">
            © {new Date().getFullYear()} {IDENTITY.name} — All systems operational
          </div>
        </motion.div>
      </div>
    </section>
  );
}
