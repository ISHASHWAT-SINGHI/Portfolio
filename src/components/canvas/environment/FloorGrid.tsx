'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FloorGrid() {
  const gridRef = useRef<THREE.Group>(null);

  const gridGeometry = useMemo(() => {
    const points: number[] = [];
    const size = 100;
    const divisions = 60;
    const step = size / divisions;
    const half = size / 2;

    for (let i = 0; i <= divisions; i++) {
      const pos = -half + i * step;
      // Lines along X
      points.push(-half, 0, pos, half, 0, pos);
      // Lines along Z
      points.push(pos, 0, -half, pos, 0, half);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    return geometry;
  }, []);

  return (
    <group ref={gridRef}>
      <lineSegments geometry={gridGeometry}>
        <lineBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.03}
          depthWrite={false}
        />
      </lineSegments>

      {/* Subtle ground plane for depth */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshBasicMaterial
          color="#050505"
          transparent
          opacity={0.95}
        />
      </mesh>
    </group>
  );
}
