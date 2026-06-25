'use client';

import { motion } from 'framer-motion';
import { useFacility } from '@/components/providers/FacilityManager';
import { LOCATIONS } from '@/lib/constants';

const navLocations = LOCATIONS.filter(l => l.id !== 'boot');

export default function ProgressNav() {
  const { activeLocation } = useFacility();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(`section-${id}`);
    if (el) {
      const sectionTop = el.offsetTop;
      const sectionHeight = el.offsetHeight;
      // Scroll 30% into the section so the sticky content is visible
      const offset = sectionHeight * 0.3;
      window.scrollTo({
        top: sectionTop + offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 4.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-end gap-3"
      aria-label="Section navigation"
    >
      {navLocations.map((loc) => (
        <button
          key={loc.id}
          onClick={() => scrollToSection(loc.id)}
          className="group flex items-center gap-3"
          aria-label={`Navigate to ${loc.label}`}
          aria-current={activeLocation === loc.id ? 'true' : undefined}
        >
          <span
            className={`font-mono text-[10px] tracking-wider uppercase transition-all duration-400 ${activeLocation === loc.id
                ? 'text-[var(--accent-cyan)] opacity-100'
                : 'text-[var(--text-muted)] opacity-0 group-hover:opacity-100'
              }`}
          >
            {loc.label}
          </span>
          <div
            className={`nav-dot ${activeLocation === loc.id ? 'active' : ''}`}
          />
        </button>
      ))}
    </motion.nav>
  );
}
