'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { PROJECTS } from '@/lib/constants';

const stockProject = PROJECTS.stockPro;

function ProjectCard({
  project,
  delayBase = 0,
  isInView,
}: {
  project: typeof stockProject;
  delayBase?: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: delayBase, duration: 0.8 }}
      className="project-card w-full max-w-4xl"
    >
      {/* Architecture / Pipeline Header */}
      <div className="flex flex-wrap items-center gap-2 md:gap-0 mb-8 pb-6 border-b border-[rgba(255,255,255,0.05)]">
        {project.stages.map((stage, i) => (
          <motion.div
            key={stage}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: delayBase + 0.3 + i * 0.1, duration: 0.5 }}
            className="flex items-center"
          >
            <div className="px-3 py-1.5 bg-[rgba(0,102,255,0.1)] border border-[rgba(0,102,255,0.2)] rounded text-[10px] md:text-xs font-mono text-[var(--accent-cyan)] tracking-wider">
              {stage.toUpperCase()}
            </div>
            {i < project.stages.length - 1 && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: delayBase + 0.5 + i * 0.1, duration: 0.4 }}
                className="hidden md:block w-4 md:w-6 h-px bg-[var(--accent-blue)] origin-left mx-1 opacity-50"
              />
            )}
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-8 justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-3">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
              {project.title}
            </h3>
            <div className="flex gap-2">
              {project.github && project.github !== '#' && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors"
                  title="View Source"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
              )}
              {project.live && project.live !== '#' && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors"
                  title="View Live Site"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          <div className="font-mono text-xs text-[var(--accent-blue)] mb-6">
            ROLE: {project.role.toUpperCase()}
          </div>

          <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
            {project.description}
          </p>

          <ul className="space-y-3 mb-8">
            {project.highlights?.map((highlight, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-[var(--text-muted)]">
                <span className="text-[var(--accent-cyan)] opacity-70 mt-1">▹</span>
                <span className="leading-relaxed">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Tech Stack Side */}
        <div className="w-full md:w-48 shrink-0 flex flex-col justify-start">
          <div className="text-xs font-mono text-[var(--text-muted)] mb-3 tracking-widest uppercase">
            Tech Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tech?.map((t) => (
              <span key={t} className="tech-pill">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function SoftwareHubSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { margin: '-30%', once: false });

  return (
    <section
      ref={ref}
      id="section-software"
      className="facility-section min-h-[400vh]"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="section-label mb-4"
        >
          SECTOR: SOFTWARE-WING | SYSTEMS ACTIVE
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-16"
        >
          SOFTWARE
          <br />
          <span className="text-gradient">ENGINEERING</span>
        </motion.h2>

        <div className="flex flex-col gap-12 w-full">
          <ProjectCard project={stockProject} delayBase={0.6} isInView={isInView} />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
          className="measurement mt-12"
        >
          SYSTEMS SCALING: NOMINAL | UPTIME: 99.99%
        </motion.div>
      </div>
    </section>
  );
}
