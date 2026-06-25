'use client';

import { motion } from 'framer-motion';
import { useFacility } from '@/components/providers/FacilityManager';

const LOCATION_DATA: Record<string, { sector: string; status: string }> = {
  'identity': { sector: 'MAIN-GATE', status: 'SYS ONLINE' },
  'core': { sector: 'CONTROL-CENTER', status: '4 ACTIVE MODULES' },
  'ai-lab': { sector: 'AI-RESEARCH', status: 'CLEARANCE LEVEL 3' },
  'software': { sector: 'SOFTWARE-WING', status: 'SYSTEMS ACTIVE' },
  'infrastructure': { sector: 'INFRA-CORE', status: 'NETWORK NOMINAL' },
  'robotics': { sector: 'ROBOTICS-HANGAR', status: 'COMPETITION MODE' },
  'trophy-hall': { sector: 'TROPHY-HALL', status: 'MEDALS: 4' },
  'achievements': { sector: 'ACHIEVEMENT-CORRIDOR', status: 'EXHIBITS ACTIVE' },
  'future': { sector: 'OBSERVATION-DECK', status: 'PANORAMIC VIEW' },
};

export default function SystemStatus() {
  const { activeLocation, scrollProgress } = useFacility();
  const data = LOCATION_DATA[activeLocation] || LOCATION_DATA['identity'];
  const depth = (scrollProgress * 8.5).toFixed(1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 5, duration: 1 }}
      className="fixed top-6 right-6 z-10 font-mono text-[11px] text-[var(--text-muted)] tracking-wider hidden lg:block"
    >
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-online)] animate-pulse" />
          {data.status}
        </span>
        <span className="text-[var(--text-muted)] opacity-50">|</span>
        <span>SECTOR: {data.sector}</span>
        <span className="text-[var(--text-muted)] opacity-50">|</span>
        <span>DEPTH: {depth}km</span>
      </div>
    </motion.div>
  );
}
