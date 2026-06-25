'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ROBOTICS_CAPABILITIES, ROBOTICS_ACHIEVEMENTS } from '@/lib/constants';

export default function RoboticsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { margin: '-20%', once: false });

  return (
    <section
      ref={ref}
      id="section-robotics"
      className="facility-section min-h-[350vh]"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 w-full max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center w-full">
          {/* Left Column: Story & Narrative */}
          <div className="flex flex-col gap-10">
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                className="section-label mb-4"
              >
                SECTOR: ROBOTICS-HANGAR | COMPETITION MODE
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-2"
              >
                ROBOTICS
                <br />
                <span className="text-gradient">HANGAR</span>
              </motion.h2>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="pl-8 border-l-2 border-[var(--accent-orange)]"
            >
              <p className="text-xl md:text-2xl text-[var(--text-secondary)] italic leading-relaxed">
                &ldquo;Engineering extends beyond software.<br />
                <span className="text-[var(--text-primary)]">Design. Build. Compete. Win.</span>&rdquo;
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="flex flex-col gap-4"
            >
              <div className="text-[10px] font-mono text-[var(--text-muted)] tracking-widest uppercase">Core Capabilities</div>
              <div className="flex flex-wrap gap-2">
                {ROBOTICS_CAPABILITIES.map((cap, i) => (
                  <motion.span
                    key={cap}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.7 + i * 0.05 }}
                    className="px-3 py-1.5 rounded-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] text-[11px] font-mono text-[var(--text-secondary)] tracking-wider"
                  >
                    {cap}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1.0 }}
              className="flex flex-col gap-4"
            >
              <div className="text-[10px] font-mono text-[var(--text-muted)] tracking-widest uppercase">Leadership & Roles</div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 font-mono text-xs text-[var(--text-primary)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] opacity-70"></span>
                  DRONE WORKSHOP INSTRUCTOR <span className="text-[var(--text-muted)]">— REGIONAL SCIENCE CITY</span>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs text-[var(--text-primary)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] opacity-70"></span>
                  ROBOTICS CLUB COORDINATOR
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Blueprints & Achievements */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="project-card w-full"
            >
              <div className="font-mono text-xs text-[var(--accent-orange)] mb-6 tracking-widest uppercase flex items-center justify-between">
                <span>Combat Robot Schematic</span>
                <span className="text-[10px] text-[var(--text-muted)]">REV 3.2</span>
              </div>
              <div className="flex flex-col gap-8">
                {/* Visual Schematic Diagram */}
                <div className="bg-[rgba(0,0,0,0.4)] border border-[rgba(255,255,255,0.05)] rounded-lg p-6 md:p-8 relative overflow-hidden">
                  {/* Background grid */}
                  <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                  <div className="relative z-10 flex flex-col gap-6 md:gap-8">
                    <div className="flex gap-2 md:gap-4 items-center">
                      <div className="flex-1 border border-[var(--accent-cyan)] bg-[rgba(0,212,255,0.05)] px-2 py-3 md:p-4 rounded-lg flex flex-col items-center justify-center text-center overflow-hidden">
                        <span className="text-[10px] font-mono text-[var(--accent-cyan)] opacity-90 mb-1">CORE 01</span>
                        <span className="text-[10px] md:text-xs font-mono text-white tracking-wider truncate w-full">WEAPON SYSTEM</span>
                      </div>
                      <div className="w-4 md:w-8 h-px bg-[rgba(255,255,255,0.2)] shrink-0"></div>
                      <div className="flex-1 border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.04)] px-2 py-3 md:p-4 rounded-lg flex flex-col items-center justify-center text-center overflow-hidden">
                        <span className="text-[10px] font-mono text-white opacity-60 mb-1">CORE 02</span>
                        <span className="text-[10px] md:text-xs font-mono text-white tracking-wider truncate w-full">DRIVE TRAIN</span>
                      </div>
                    </div>

                    <div className="flex gap-2 md:gap-4 items-center">
                      <div className="flex-1 border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.04)] px-2 py-3 md:p-4 rounded-lg flex flex-col items-center justify-center text-center overflow-hidden">
                        <span className="text-[10px] font-mono text-white opacity-60 mb-1">SHELL</span>
                        <span className="text-[10px] md:text-xs font-mono text-white tracking-wider truncate w-full">ARMOR PLATE</span>
                      </div>
                      <div className="w-4 md:w-8 h-px bg-[rgba(255,255,255,0.2)] shrink-0"></div>
                      <div className="flex-1 border border-[var(--accent-orange)] bg-[rgba(255,138,80,0.05)] px-2 py-3 md:p-4 rounded-lg flex flex-col items-center justify-center text-center overflow-hidden">
                        <span className="text-[10px] font-mono text-[var(--accent-orange)] opacity-90 mb-1">BRAIN</span>
                        <span className="text-[10px] md:text-xs font-mono text-white tracking-wider truncate w-full">CONTROL UNIT</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Competition Data HUD */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] rounded p-3 text-center">
                    <div className="text-[9px] font-mono text-[var(--text-muted)] mb-1 uppercase tracking-wider">Weight Class</div>
                    <div className="text-xs font-mono text-[var(--accent-cyan)] font-bold">30KG / 8KG</div>
                  </div>
                  <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] rounded p-3 text-center">
                    <div className="text-[9px] font-mono text-[var(--text-muted)] mb-1 uppercase tracking-wider">Competitions</div>
                    <div className="text-xs font-mono text-[var(--accent-cyan)] font-bold">4 NATIONAL</div>
                  </div>
                  <div className="bg-[rgba(255,138,80,0.05)] border border-[rgba(255,138,80,0.2)] rounded p-3 text-center">
                    <div className="text-[9px] font-mono text-[var(--accent-orange)] mb-1 uppercase tracking-wider">Status</div>
                    <div className="text-xs font-mono text-white font-bold">CHAMPION</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="flex flex-col gap-3">
              {ROBOTICS_ACHIEVEMENTS.map((ach, i) => (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1.0 + i * 0.15 }}
                  className="px-5 py-4 border border-[rgba(0,102,255,0.15)] rounded-lg bg-[rgba(0,102,255,0.02)] backdrop-blur-sm flex justify-between items-center"
                >
                  <div className="flex flex-col gap-1">
                    <div className="font-display text-sm md:text-base text-[var(--text-primary)] font-semibold">{ach.title}</div>
                    <div className="font-mono text-[10px] text-[var(--text-muted)]">
                      {ach.event}{ach.venue ? ` // ${ach.venue}` : ''}
                    </div>
                  </div>
                  <div className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[rgba(255,138,80,0.1)] border border-[rgba(255,138,80,0.2)]">
                    <svg className="w-4 h-4 text-[var(--accent-orange)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
