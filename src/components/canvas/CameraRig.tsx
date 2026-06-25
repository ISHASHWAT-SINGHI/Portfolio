'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { cameraPath, lookAtPath } from '@/lib/cameraPath';

export default function CameraRig() {
  const { camera } = useThree();
  const scrollProgress = useRef(0);
  const targetProgress = useRef(0);
  const tempPos = useRef(new THREE.Vector3());
  const tempLookAt = useRef(new THREE.Vector3());

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetProgress.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((_, delta) => {
    // Smooth lerp toward target
    scrollProgress.current += (targetProgress.current - scrollProgress.current) * Math.min(delta * 3, 1);

    const t = Math.max(0, Math.min(1, scrollProgress.current));

    // Get position on spline
    cameraPath.getPointAt(t, tempPos.current);
    lookAtPath.getPointAt(t, tempLookAt.current);

    // Apply
    camera.position.lerp(tempPos.current, 0.1);

    // Smooth lookAt
    const lookAtTarget = tempLookAt.current;
    const currentDirection = new THREE.Vector3();
    camera.getWorldDirection(currentDirection);
    const targetDirection = new THREE.Vector3().subVectors(lookAtTarget, camera.position).normalize();
    currentDirection.lerp(targetDirection, 0.05);
    const lookPoint = new THREE.Vector3().addVectors(camera.position, currentDirection);
    camera.lookAt(lookPoint);
  });

  return null;
}
