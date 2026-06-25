'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { DISCIPLINES } from '@/lib/constants';

// Orbit radius (% of container) — dots sit on the connection-line vertices.
const ORBIT_R = 42;

// Which way each label hangs, keyed off the node's screen position.
const LABEL_SIDE: Record<string, string> = {
  ai: 'bottom-full left-1/2 -translate-x-1/2 mb-3', // top node → label above
  software: 'left-full top-1/2 -translate-y-1/2 ml-3', // right node → label right
  infrastructure: 'top-full left-1/2 -translate-x-1/2 mt-3', // bottom node → label below
  robotics: 'right-full top-1/2 -translate-y-1/2 mr-3', // left node → label left
};

const NODES = DISCIPLINES.map((d) => {
  const rad = (d.angle - 90) * (Math.PI / 180);
  return {
    ...d,
    x: 50 + Math.cos(rad) * ORBIT_R,
    y: 50 + Math.sin(rad) * ORBIT_R,
  };
});

export default function EngineeringCoreSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { margin: '-20%', once: false });

  return (
    <section
      ref={ref}
      id="section-core"
      className="facility-section min-h-[200vh]"
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="section-label mb-8"
        >
          SECTOR: CONTROL-CENTER | 4 ACTIVE MODULES
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-16"
        >
          <span className="text-gradient">ENGINEERING</span>
          <br />
          <span className="text-[var(--text-primary)]">CORE</span>
        </motion.h2>

        {/* Discipline nodes */}
        <div className="relative w-60 h-60 md:w-72 md:h-72 my-20">
          {/* Connection lines (diamond through the four vertices) */}
          <svg
            className="absolute inset-0 w-full h-full overflow-visible"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {NODES.map((node, i) => {
              const next = NODES[(i + 1) % NODES.length];
              return (
                <motion.line
                  key={node.id}
                  x1={node.x}
                  y1={node.y}
                  x2={next.x}
                  y2={next.y}
                  stroke="rgba(0, 102, 255, 0.25)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.15, duration: 0.8 }}
                />
              );
            })}
          </svg>

          {/* Center hub — positioning is static; Framer only animates scale */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="w-3 h-3 rounded-full bg-[var(--accent-blue)] glow-blue"
            />
          </div>

          {/* Discipline nodes — static wrapper centers on the vertex,
              motion handles scale/opacity, label hangs outward */}
          {NODES.map((node, i) => (
            <div
              key={node.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.15, duration: 0.6 }}
                className="relative"
              >
                <div className="w-3.5 h-3.5 rounded-full bg-[var(--accent-cyan)] glow-cyan" />
                <span
                  className={`absolute whitespace-nowrap font-mono text-xs tracking-wider text-[var(--text-secondary)] uppercase ${LABEL_SIDE[node.id] ?? ''}`}
                >
                  {node.label}
                </span>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="max-w-md"
        >
          <p className="text-xl md:text-2xl text-[var(--text-secondary)] italic leading-relaxed">
            &ldquo;Systems thinking.<br />End-to-end engineering.&rdquo;
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
          className="measurement mt-8"
        >
          NODE COUNT: 4 | CONNECTIONS: 6
        </motion.div>
      </div>
    </section>
  );
}
