'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 1500;

export default function AmbientParticles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const positions: [number, number, number][] = [];
    const velocities: [number, number, number][] = [];
    const scales: number[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions.push([
        (Math.random() - 0.5) * 120,
        Math.random() * 15 + 0.5,
        (Math.random() - 0.5) * 120,
      ]);
      velocities.push([
        (Math.random() - 0.5) * 0.005,
        (Math.random() - 0.5) * 0.002,
        (Math.random() - 0.5) * 0.005,
      ]);
      scales.push(Math.random() * 0.03 + 0.01);
    }

    return { positions, velocities, scales };
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const [px, py, pz] = particles.positions[i];
      const [vx, vy, vz] = particles.velocities[i];

      dummy.position.set(
        px + Math.sin(time * 0.3 + i) * vx * 50,
        py + Math.sin(time * 0.5 + i * 0.7) * vy * 20,
        pz + Math.cos(time * 0.3 + i) * vz * 50
      );
      dummy.scale.setScalar(particles.scales[i]);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <sphereGeometry args={[1, 4, 4]} />
      <meshBasicMaterial
        color="#0066FF"
        transparent
        opacity={0.4}
        depthWrite={false}
      />
    </instancedMesh>
  );
}
