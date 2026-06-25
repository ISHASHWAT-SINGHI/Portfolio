'use client';

import dynamic from 'next/dynamic';
import { FacilityManager } from '@/components/providers/FacilityManager';
import { SmoothScroll } from '@/components/providers/SmoothScroll';
import BootSequence from '@/components/boot/BootSequence';
import ProgressNav from '@/components/ui/ProgressNav';
import SystemStatus from '@/components/dom/annotations/SystemStatus';
import IdentitySection from '@/components/dom/locations/IdentitySection';
import EngineeringCoreSection from '@/components/dom/locations/EngineeringCoreSection';
import AILabSection from '@/components/dom/locations/AILabSection';
import SoftwareHubSection from '@/components/dom/locations/SoftwareHubSection';
import InfrastructureSection from '@/components/dom/locations/InfrastructureSection';
import RoboticsSection from '@/components/dom/locations/RoboticsSection';
import TrophyHallSection from '@/components/dom/locations/TrophyHallSection';
import AchievementsSection from '@/components/dom/locations/AchievementsSection';
import FutureVisionSection from '@/components/dom/locations/FutureVisionSection';

// Dynamic import for Three.js (client-only, no SSR)
const FacilityScene = dynamic(
  () => import('@/components/canvas/FacilityScene'),
  { ssr: false }
);

export default function Home() {
  return (
    <FacilityManager>
      <SmoothScroll>
        {/* Boot Sequence */}
        <BootSequence />

        {/* 3D Canvas (fixed, behind everything) */}
        <FacilityScene />

        {/* Engineering Annotations HUD */}
        <SystemStatus />

        {/* Side navigation */}
        <ProgressNav />

        {/* Scrolling DOM content */}
        <main className="scroll-container">
          <IdentitySection />
          <EngineeringCoreSection />
          <AILabSection />
          <SoftwareHubSection />
          <InfrastructureSection />
          <RoboticsSection />
          <TrophyHallSection />
          <AchievementsSection />
          <FutureVisionSection />
        </main>
      </SmoothScroll>
    </FacilityManager>
  );
}
