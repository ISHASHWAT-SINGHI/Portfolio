'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ARENA, INK, SKY, STEEL } from './palette';
import { countHit, goLive } from './store';

// How far the robot can drive. Kept small enough that it stays clear of the text:
// right of the copy on wide screens, in the gap below the headline on tall ones.
const WIDE = { x: 3.2, back: -3.6, front: 2.4 };
const TALL = { x: 1.5, back: -2.4, front: 1.8 };
type Bounds = typeof WIDE;

function useBounds(): Bounds {
  return useThree((s) => (s.size.width < s.size.height ? TALL : WIDE));
}

const TOP_SPEED = 8;
const DRIVE_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD']);
const FLOOR = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

const clamp = THREE.MathUtils.clamp;
const wrapAngle = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

// Camera shots: [position, look-at]
const SHOTS = {
  wide: [new THREE.Vector3(-4, 5.5, 16), new THREE.Vector3(-4, 3.2, 0)],
  tall: [new THREE.Vector3(0, 7, 20), new THREE.Vector3(0, 1.4, 0)],
  stack: [new THREE.Vector3(-8, 5.5, 12), new THREE.Vector3(-5, 1.6, 0)],
} as const;

function CameraRig({ still }: { still: boolean }) {
  const look = useRef(SHOTS.wide[1].clone());
  const position = useMemo(() => new THREE.Vector3(), []);
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera, size }, delta) => {
    const stack = document.getElementById('stack')?.getBoundingClientRect();
    const remaining =
      document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
    const home = size.width < size.height ? SHOTS.tall : SHOTS.wide;
    // Move in beside the stack card, then back to the opening shot for the contact section.
    const atEnd = remaining < window.innerHeight * 1.5;
    const besideStack = !!stack && stack.top < window.innerHeight && stack.bottom > 0;
    const t = besideStack && !atEnd ? 1 : 0;
    position.lerpVectors(home[0], SHOTS.stack[0], t);
    target.lerpVectors(home[1], SHOTS.stack[1], t);
    // On tall screens the contact links fill the top half, so drop the arena below them.
    if (atEnd && home === SHOTS.tall) target.y = 4.4;

    const ease = still ? 1 : 1 - Math.exp(-5 * delta);
    camera.position.lerp(position, ease);
    look.current.lerp(target, ease);
    camera.lookAt(look.current);
  });
  return null;
}

function useLabel(big: string, small: string, background: string, colour: string) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    const family = getComputedStyle(document.documentElement)
      .getPropertyValue('--font-big-shoulders')
      .trim();
    const draw = () => {
      const ctx = (texture.image as HTMLCanvasElement).getContext('2d');
      if (!ctx) return;
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = colour;
      ctx.textAlign = 'center';
      ctx.font = `900 150px ${family || 'sans-serif'}`;
      ctx.fillText(big, 128, 148);
      ctx.font = `900 76px ${family || 'sans-serif'}`;
      ctx.fillText(small, 128, 222);
      texture.needsUpdate = true;
      invalidate();
    };
    draw();
    if (family) document.fonts.load(`900 100px ${family}`).then(draw, () => {});
    return () => texture.dispose();
  }, [texture, invalidate, big, small, background, colour]);

  return texture;
}

function Wheel({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0.42, z]} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.42, 0.42, 0.36, 24]} />
        <meshStandardMaterial color={INK} roughness={0.9} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.18, 0.18, 0.38, 6]} />
        <meshStandardMaterial color={STEEL} metalness={0.4} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Fight({ still }: { still: boolean }) {
  const { camera } = useThree();
  const plate = useLabel('200', 'OK', INK, ARENA);
  const error = useLabel('500', 'ERROR', STEEL, INK);
  const bounds = useBounds();
  const bot = useRef<THREE.Group>(null);
  const drum = useRef<THREE.Group>(null);
  const box = useRef<THREE.Mesh>(null);

  // Everything that changes per frame, kept out of React state.
  const sim = useRef({
    x: 2,
    z: -1.6,
    heading: -0.6,
    speed: 0,
    target: null as { x: number; z: number } | null,
    keys: new Set<string>(),
    clock: 0,
    started: false,
    pos: new THREE.Vector3(-1.6, 0.5, 1),
    vel: new THREE.Vector3(),
    spin: new THREE.Vector3(),
    cooldown: 0,
  });

  useEffect(() => {
    if (still) return;
    goLive();
    const s = sim.current;
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const hit = new THREE.Vector3();

    const onClick = (e: MouseEvent) => {
      const el = e.target as Element | null;
      if (!el?.closest('[data-arena]') || el.closest('a, button')) return;
      ndc.set((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
      raycaster.setFromCamera(ndc, camera);
      if (raycaster.ray.intersectPlane(FLOOR, hit)) {
        s.started = true;
        s.target = {
          x: clamp(hit.x, -bounds.x, bounds.x),
          z: clamp(hit.z, bounds.back, bounds.front),
        };
      }
    };
    const onDown = (e: KeyboardEvent) => {
      if (!DRIVE_KEYS.has(e.code) || e.metaKey || e.ctrlKey || e.altKey) return;
      s.keys.add(e.code);
      s.started = true;
      s.target = null;
    };
    const onUp = (e: KeyboardEvent) => s.keys.delete(e.code);
    const release = () => s.keys.clear();

    window.addEventListener('click', onClick);
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', release);
    return () => {
      window.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', release);
    };
  }, [camera, still, bounds]);

  useFrame((_, rawDelta) => {
    const s = sim.current;
    const dt = Math.min(rawDelta, 0.05);
    if (!bot.current || !drum.current || !box.current) return;
    s.x = clamp(s.x, -bounds.x, bounds.x);
    s.z = clamp(s.z, bounds.back, bounds.front);
    const wall = bounds.x - 0.2;

    if (!still) {
      s.clock += dt;
      // Opening move: after a beat, the robot goes for the box on its own.
      if (!s.started && s.clock > 1.4) {
        s.started = true;
        s.target = { x: s.pos.x, z: s.pos.z };
      }

      let throttle = 0;
      let turn = 0;
      if (s.keys.size) {
        throttle = (s.keys.has('KeyW') ? 1 : 0) - (s.keys.has('KeyS') ? 0.6 : 0);
        turn = (s.keys.has('KeyA') ? 1 : 0) - (s.keys.has('KeyD') ? 1 : 0);
      } else if (s.target) {
        const dx = s.target.x - s.x;
        const dz = s.target.z - s.z;
        const distance = Math.hypot(dx, dz);
        if (distance < 0.5) {
          s.target = null;
        } else {
          const off = wrapAngle(Math.atan2(dx, dz) - s.heading);
          turn = clamp(off * 3, -1, 1);
          throttle = Math.max(0, Math.cos(off)) ** 3 * Math.min(1, 0.25 + distance / 3);
        }
      }

      s.heading = wrapAngle(s.heading + turn * 4.2 * dt);
      s.speed += (throttle * TOP_SPEED - s.speed) * (1 - Math.exp(-5 * dt));
      const fx = Math.sin(s.heading);
      const fz = Math.cos(s.heading);
      s.x = clamp(s.x + fx * s.speed * dt, -bounds.x, bounds.x);
      s.z = clamp(s.z + fz * s.speed * dt, bounds.back, bounds.front);

      drum.current.rotation.x += (10 + Math.abs(s.speed) * 3) * dt;

      // The box: gravity, bounce, walls.
      s.vel.y -= 16 * dt;
      s.pos.addScaledVector(s.vel, dt);
      if (s.pos.y < 0.5) {
        s.pos.y = 0.5;
        s.vel.y = s.vel.y < -2.5 ? -s.vel.y * 0.4 : 0;
        const drag = Math.exp(-5 * dt);
        s.vel.x *= drag;
        s.vel.z *= drag;
        s.spin.multiplyScalar(drag);
        if (s.vel.y === 0) {
          // Settle flat on the nearest face.
          const r = box.current.rotation;
          const quarter = Math.PI / 2;
          const settle = 1 - Math.exp(-10 * dt);
          r.x += (Math.round(r.x / quarter) * quarter - r.x) * settle;
          r.z += (Math.round(r.z / quarter) * quarter - r.z) * settle;
        }
      }
      if (Math.abs(s.pos.x) > wall) {
        s.pos.x = Math.sign(s.pos.x) * wall;
        s.vel.x *= -0.5;
      }
      if (s.pos.z > bounds.front || s.pos.z < bounds.back) {
        s.pos.z = clamp(s.pos.z, bounds.back, bounds.front);
        s.vel.z *= -0.5;
      }
      box.current.rotation.x += s.spin.x * dt;
      box.current.rotation.z += s.spin.z * dt;

      // Contact: the drum reaches the box.
      s.cooldown -= dt;
      const bx = s.pos.x - (s.x + fx * 1.3);
      const bz = s.pos.z - (s.z + fz * 1.3);
      if (s.cooldown <= 0 && s.pos.y < 1 && Math.hypot(bx, bz) < 1) {
        const power = 3 + Math.abs(s.speed) * 0.7;
        s.vel.set(fx * power + bx, 6.5 + Math.abs(s.speed) * 0.35, fz * power + bz);
        s.spin.set(7 * fz + 2, 0, -7 * fx);
        s.speed *= -0.35;
        s.target = null;
        s.cooldown = 0.7;
        countHit();
      }
    }

    bot.current.position.set(s.x, 0, s.z);
    bot.current.rotation.y = s.heading;
    box.current.position.copy(s.pos);
  });

  return (
    <>
      <group ref={bot}>
        <mesh position={[0, 0.48, -0.15]} castShadow>
          <boxGeometry args={[1.5, 0.5, 1.9]} />
          <meshStandardMaterial color={STEEL} metalness={0.25} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.79, -0.25]} castShadow>
          <boxGeometry args={[1.2, 0.12, 1.3]} />
          <meshStandardMaterial color={INK} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.86, -0.25]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.05, 1.05]} />
          <meshBasicMaterial map={plate} toneMapped={false} />
        </mesh>
        <Wheel x={-0.98} z={0.35} />
        <Wheel x={0.98} z={0.35} />
        <Wheel x={-0.98} z={-0.7} />
        <Wheel x={0.98} z={-0.7} />
        {[-0.74, 0.74].map((x) => (
          <mesh key={x} position={[x, 0.48, 1.05]} castShadow>
            <boxGeometry args={[0.14, 0.42, 0.9]} />
            <meshStandardMaterial color={INK} roughness={0.7} />
          </mesh>
        ))}
        <group ref={drum} position={[0, 0.48, 1.25]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.27, 0.27, 1.3, 20]} />
            <meshStandardMaterial color={SKY} metalness={0.2} roughness={0.4} />
          </mesh>
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.3, 0.3 * side, 0]} castShadow>
              <boxGeometry args={[0.35, 0.2, 0.16]} />
              <meshStandardMaterial color={STEEL} metalness={0.5} roughness={0.3} />
            </mesh>
          ))}
        </group>
      </group>

      <mesh ref={box} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial map={error} roughness={0.8} />
      </mesh>
    </>
  );
}

function Floor() {
  const bounds = useBounds();
  const lines = useMemo(() => {
    const points: number[] = [];
    for (let i = -24; i <= 24; i += 2) {
      points.push(i, 0, -24, i, 0, 24, -24, 0, i, 24, 0, i);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    return geometry;
  }, []);
  const width = bounds.x * 2 + 2.4;
  const depth = bounds.front - bounds.back + 2.6;
  const centre = (bounds.front + bounds.back) / 2;

  return (
    <>
      <lineSegments geometry={lines} position={[0, 0.002, 0]}>
        <lineBasicMaterial color={INK} transparent opacity={0.13} />
      </lineSegments>
      {/* Painted edge of the arena */}
      {[
        { at: [0, centre - depth / 2], size: [width, 0.18] },
        { at: [0, centre + depth / 2], size: [width, 0.18] },
        { at: [-width / 2, centre], size: [0.18, depth] },
        { at: [width / 2, centre], size: [0.18, depth] },
      ].map(({ at, size }, i) => (
        <mesh key={i} position={[at[0], 0.004, at[1]]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[size[0], size[1]]} />
          <meshBasicMaterial color={STEEL} />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <shadowMaterial color={INK} opacity={0.4} transparent />
      </mesh>
    </>
  );
}

export default function Scene({ running, still }: { running: boolean; still: boolean }) {
  return (
    <Canvas
      flat
      shadows
      dpr={[1, 1.75]}
      frameloop={running ? 'always' : 'demand'}
      camera={{ fov: 38, near: 0.1, far: 80, position: [-4, 5.5, 16] }}
    >
      <color attach="background" args={[ARENA]} />
      <fog attach="fog" args={[ARENA, 20, 40]} />
      <ambientLight intensity={1.5} />
      <directionalLight
        position={[6, 12, 5]}
        intensity={2.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      />
      <CameraRig still={still} />
      <Floor />
      <Fight still={still} />
    </Canvas>
  );
}
