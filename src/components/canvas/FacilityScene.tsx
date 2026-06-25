'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import CameraRig from './CameraRig';
import FloorGrid from './environment/FloorGrid';
import AmbientParticles from './environment/AmbientParticles';

export default function FacilityScene() {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ fov: 60, near: 0.1, far: 200, position: [0, 2, 30] }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: '#050505' }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.15} />
          <pointLight position={[0, 10, 0]} intensity={0.5} color="#0066FF" />
          <pointLight position={[-20, 5, -10]} intensity={0.3} color="#00D4FF" />

          {/* Fog for depth */}
          <fog attach="fog" args={['#050505', 20, 80]} />

          {/* Camera */}
          <CameraRig />

          {/* Environment */}
          <FloorGrid />
          <AmbientParticles />
        </Suspense>
      </Canvas>
    </div>
  );
}
