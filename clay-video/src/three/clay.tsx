import React, {useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBox} from '@react-three/drei';

// ---------- clay material: soft matte + fingerprint-ish bump ----------
let bumpTex: THREE.CanvasTexture | null = null;
const getBump = () => {
  if (bumpTex) return bumpTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#808080';
  g.fillRect(0, 0, 256, 256);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 2600; i++) {
    const v = Math.floor(100 + rnd() * 60);
    g.fillStyle = `rgba(${v},${v},${v},0.35)`;
    g.beginPath();
    g.arc(rnd() * 256, rnd() * 256, 1 + rnd() * 3, 0, Math.PI * 2);
    g.fill();
  }
  // a few thumb-print strokes
  g.strokeStyle = 'rgba(150,150,150,0.25)';
  for (let k = 0; k < 6; k++) {
    const cx = rnd() * 256, cy = rnd() * 256;
    for (let r = 4; r < 40; r += 4) {
      g.beginPath();
      g.arc(cx, cy, r, rnd() * 3, rnd() * 3 + 2);
      g.stroke();
    }
  }
  bumpTex = new THREE.CanvasTexture(c);
  bumpTex.wrapS = bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(2, 2);
  return bumpTex;
};

export const Clay: React.FC<{color: string; rough?: number; emissive?: number; transparent?: number}> = ({color, rough = 0.78, emissive = 0.06, transparent}) => {
  const bump = useMemo(getBump, []);
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={rough}
      metalness={0}
      sheen={0.6}
      sheenRoughness={0.8}
      sheenColor={'#ffffff'}
      bumpMap={bump}
      bumpScale={0.6}
      emissive={color}
      emissiveIntensity={emissive}
      transparent={transparent !== undefined}
      opacity={transparent ?? 1}
    />
  );
};

type V3 = [number, number, number];
const Ball: React.FC<{p?: V3; s?: V3 | number; c: string; r?: V3}> = ({p = [0, 0, 0], s = 1, c, r = [0, 0, 0]}) => (
  <mesh position={p} scale={s as any} rotation={r} castShadow receiveShadow>
    <sphereGeometry args={[1, 48, 32]} />
    <Clay color={c} />
  </mesh>
);
const Caps: React.FC<{p?: V3; r?: V3; rad: number; len: number; c: string}> = ({p = [0, 0, 0], r = [0, 0, 0], rad, len, c}) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <capsuleGeometry args={[rad, len, 12, 24]} />
    <Clay color={c} />
  </mesh>
);
const Cyl: React.FC<{p?: V3; r?: V3; rt: number; rb: number; h: number; c: string; seg?: number}> = ({p = [0, 0, 0], r = [0, 0, 0], rt, rb, h, c, seg = 40}) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <cylinderGeometry args={[rt, rb, h, seg]} />
    <Clay color={c} />
  </mesh>
);

// ---------- the character ----------
export type Expr = 'shock' | 'happy' | 'smirk' | 'worried' | 'determined';
export type Pose = {
  armL?: number; // shoulder z rotation (+ = up)
  armR?: number;
  armLx?: number;
  armRx?: number;
  headTilt?: number;
  headTurn?: number;
  lean?: number;
  hairSway?: number;
};

const SKIN = '#ffcfb0';
const HAIR = '#6b3df0';
const HAIR2 = '#8b62ff';
const TOP = '#ff5a8a';
const SKIRT = '#ffb703';
const SHOE = '#ffffff';

const Arm: React.FC<{side: 1 | -1; z: number; x: number}> = ({side, z, x}) => (
  <group position={[0.52 * side, 1.62, 0]} rotation={[x, 0, side * (0.3 + z)]}>
    <Caps p={[0, -0.38, 0]} rad={0.13} len={0.5} c={TOP} />
    <Caps p={[0, -0.82, 0]} rad={0.11} len={0.3} c={SKIN} />
    <Ball p={[0, -1.08, 0]} s={0.17} c={SKIN} />
  </group>
);

export const Girl: React.FC<{expr: Expr; mouth?: number; blink?: number; pose?: Pose}> = ({expr, mouth = 0, blink = 0, pose = {}}) => {
  const {armL = 0, armR = 0, armLx = 0, armRx = 0, headTilt = 0, headTurn = 0, lean = 0, hairSway = 0} = pose;
  const eyeScaleY = Math.max(0.08, 1 - blink) * (expr === 'shock' ? 1.25 : expr === 'happy' ? 0.85 : 1);
  const pupil = expr === 'shock' ? 0.07 : 0.1;
  const browY = expr === 'shock' ? 0.48 : expr === 'worried' ? 0.4 : 0.38;
  const browRot = expr === 'determined' ? 0.35 : expr === 'worried' ? -0.35 : expr === 'smirk' ? 0.15 : -0.1;
  const open = Math.min(1, mouth + (expr === 'shock' ? 0.55 : 0));

  return (
    <group rotation={[lean, 0, 0]}>
      {/* legs + shoes */}
      <Caps p={[-0.2, 0.45, 0]} rad={0.12} len={0.6} c={SKIN} />
      <Caps p={[0.2, 0.45, 0]} rad={0.12} len={0.6} c={SKIN} />
      <Ball p={[-0.22, 0.08, 0.08]} s={[0.17, 0.12, 0.26]} c={SHOE} />
      <Ball p={[0.22, 0.08, 0.08]} s={[0.17, 0.12, 0.26]} c={SHOE} />
      {/* skirt + top */}
      <Cyl p={[0, 1.02, 0]} rt={0.36} rb={0.68} h={0.55} c={SKIRT} />
      <Caps p={[0, 1.5, 0]} rad={0.4} len={0.35} c={TOP} />
      <Arm side={-1} z={armL} x={armLx} />
      <Arm side={1} z={armR} x={armRx} />
      <Caps p={[0, 1.98, 0]} rad={0.11} len={0.12} c={SKIN} />

      {/* head */}
      <group position={[0, 2.68, 0]} rotation={[0, headTurn, headTilt]}>
        <Ball s={[0.72, 0.68, 0.66]} c={SKIN} />
        {/* hair cap + bangs */}
        <Ball p={[0, 0.2, -0.2]} s={[0.78, 0.7, 0.7]} c={HAIR} />
        {[-0.42, -0.2, 0.02, 0.24, 0.44].map((x, i) => (
          <Ball key={i} p={[x, 0.46 - Math.abs(x) * 0.25, 0.42 - Math.abs(x) * 0.35]} s={[0.2, 0.16, 0.16]} c={i % 2 ? HAIR2 : HAIR} r={[0, 0, x]} />
        ))}
        {/* space buns */}
        <Ball p={[-0.55, 0.62, -0.1]} s={0.26} c={HAIR2} />
        <Ball p={[0.55, 0.62, -0.1]} s={0.26} c={HAIR2} />
        {/* ponytail */}
        <group position={[0, 0.1, -0.68]} rotation={[0.4 + hairSway * 0.3, hairSway, 0]}>
          <Ball p={[0, -0.15, -0.1]} s={[0.24, 0.3, 0.24]} c={HAIR} />
          <Ball p={[0, -0.5, -0.18]} s={[0.2, 0.26, 0.2]} c={HAIR2} />
          <Ball p={[0, -0.8, -0.2]} s={[0.15, 0.2, 0.15]} c={HAIR} />
        </group>

        {/* eyes */}
        {[-1, 1].map((sd) => (
          <group key={sd} position={[0.25 * sd, 0.06, 0.56]}>
            <Ball s={[0.15, 0.17 * eyeScaleY, 0.08]} c={'#ffffff'} />
            <Ball p={[0, -0.01, 0.06]} s={[pupil, pupil * 1.15 * Math.min(1, eyeScaleY), 0.05]} c={'#1d1033'} />
            <Ball p={[0.03, 0.04, 0.1]} s={0.025} c={'#ffffff'} />
            {/* brow */}
            <Caps p={[0, browY - 0.06, 0.06]} r={[0, 0, Math.PI / 2 + sd * browRot]} rad={0.03} len={0.14} c={HAIR} />
            {/* lashes */}
            <Caps p={[0.13 * sd, 0.12 * eyeScaleY, 0.02]} r={[0, 0, sd * -0.9]} rad={0.02} len={0.06} c={'#1d1033'} />
          </group>
        ))}
        {/* nose + blush */}
        <Ball p={[0, -0.1, 0.66]} s={[0.06, 0.05, 0.05]} c={'#ffb894'} />
        <Ball p={[-0.42, -0.16, 0.46]} s={[0.11, 0.06, 0.04]} c={'#ff8fa8'} />
        <Ball p={[0.42, -0.16, 0.46]} s={[0.11, 0.06, 0.04]} c={'#ff8fa8'} />
        {/* mouth */}
        {expr === 'happy' || expr === 'smirk' || expr === 'determined' ? (
          <group position={[expr === 'smirk' ? 0.06 : 0, -0.3, 0.6]}>
            <mesh rotation={[0, 0, Math.PI + (expr === 'smirk' ? 0.25 : 0)]} scale={[1, 0.8 + open * 1.2, 1]}>
              <torusGeometry args={[0.12, 0.035, 12, 24, Math.PI]} />
              <Clay color={'#7a1f3d'} />
            </mesh>
            {open > 0.15 && <Ball p={[0, -0.05, -0.02]} s={[0.1, 0.07 * open, 0.03]} c={'#7a1f3d'} />}
          </group>
        ) : (
          <group position={[0, -0.32, 0.6]}>
            <Ball s={[0.11 + open * 0.03, 0.04 + open * 0.14, 0.05]} c={'#7a1f3d'} />
            <Ball p={[0, -0.04 * open, 0.02]} s={[0.06, 0.03 + open * 0.04, 0.03]} c={'#ff6f91'} />
          </group>
        )}
      </group>
    </group>
  );
};

// ---------- props ----------
export const BathScale: React.FC<{tilt?: number}> = ({tilt = 0}) => (
  <group rotation={[tilt, 0, 0]}>
    <RoundedBox args={[2.2, 0.28, 2.2]} radius={0.12} smoothness={6} castShadow receiveShadow>
      <Clay color={'#e9fbff'} />
    </RoundedBox>
    <RoundedBox args={[0.9, 0.06, 0.45]} radius={0.03} position={[0, 0.15, 0.7]}>
      <meshStandardMaterial color={'#14213d'} emissive={'#00ffa3'} emissiveIntensity={0.25} roughness={0.4} />
    </RoundedBox>
    <Ball p={[-0.5, 0.12, -0.3]} s={[0.35, 0.05, 0.5]} c={'#bde0fe'} />
    <Ball p={[0.5, 0.12, -0.3]} s={[0.35, 0.05, 0.5]} c={'#bde0fe'} />
  </group>
);

export const Drop: React.FC = () => (
  <group>
    <mesh castShadow>
      <sphereGeometry args={[0.5, 48, 32]} />
      <Clay color={'#2ec4ff'} rough={0.35} emissive={0.15} />
    </mesh>
    <mesh position={[0, 0.48, 0]} castShadow>
      <coneGeometry args={[0.36, 0.6, 40]} />
      <Clay color={'#2ec4ff'} rough={0.35} emissive={0.15} />
    </mesh>
    <Ball p={[-0.18, 0.12, 0.4]} s={[0.08, 0.14, 0.05]} c={'#ffffff'} />
  </group>
);

export const Dumbbell: React.FC = () => (
  <group rotation={[0, 0, Math.PI / 2]}>
    <Cyl rt={0.08} rb={0.08} h={1.4} c={'#adb5bd'} />
    {[-0.55, 0.55].map((y) => (
      <Cyl key={y} p={[0, y, 0]} rt={0.36} rb={0.36} h={0.22} c={'#ff006e'} />
    ))}
    {[-0.75, 0.75].map((y) => (
      <Cyl key={y} p={[0, y, 0]} rt={0.26} rb={0.26} h={0.16} c={'#ff4d94'} />
    ))}
  </group>
);

export const Burger: React.FC = () => (
  <group>
    <Ball p={[0, 0.25, 0]} s={[0.6, 0.35, 0.6]} c={'#f4a259'} />
    <Cyl p={[0, 0.02, 0]} rt={0.62} rb={0.62} h={0.08} c={'#70e000'} />
    <Cyl p={[0, -0.08, 0]} rt={0.58} rb={0.58} h={0.16} c={'#6f1d1b'} />
    <Cyl p={[0, -0.18, 0]} rt={0.64} rb={0.64} h={0.05} c={'#ffd60a'} />
    <Cyl p={[0, -0.32, 0]} rt={0.58} rb={0.55} h={0.2} c={'#f4a259'} />
    {[[-0.2, 0.5, 0.35], [0.15, 0.55, 0.38], [0.3, 0.42, 0.42], [-0.35, 0.4, 0.42]].map((p, i) => (
      <Ball key={i} p={p as V3} s={[0.04, 0.025, 0.02]} c={'#fff8e1'} />
    ))}
  </group>
);

export const SaltShaker: React.FC = () => (
  <group>
    <Cyl rt={0.36} rb={0.42} h={1.0} c={'#ffffff'} />
    <Ball p={[0, 0.5, 0]} s={[0.37, 0.28, 0.37]} c={'#c0c7d1'} />
    {[[-0.1, 0.74], [0.1, 0.74], [0, 0.78]].map(([x, y], i) => (
      <Ball key={i} p={[x, y, 0.1]} s={0.035} c={'#495057'} />
    ))}
    <Cyl p={[0, 0, 0.0]} rt={0.425} rb={0.425} h={0.25} c={'#ff4d6d'} />
  </group>
);

export const Donut: React.FC = () => (
  <group>
    <mesh castShadow>
      <torusGeometry args={[0.45, 0.24, 24, 48]} />
      <Clay color={'#e9a46a'} />
    </mesh>
    <mesh position={[0, 0, 0.07]} scale={[1, 1, 0.8]}>
      <torusGeometry args={[0.45, 0.22, 24, 48]} />
      <Clay color={'#ff70a6'} />
    </mesh>
    {Array.from({length: 14}).map((_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const rr = 0.35 + (i % 3) * 0.1;
      return (
        <Caps key={i} p={[Math.cos(a) * rr, Math.sin(a) * rr, 0.3]} r={[0, 0, a * 3]} rad={0.022} len={0.07} c={['#fff', '#70d6ff', '#ffd670', '#9bff8a'][i % 4]} />
      );
    })}
  </group>
);

export const Bread: React.FC = () => (
  <group>
    <RoundedBox args={[1.2, 0.6, 0.7]} radius={0.2} smoothness={6} castShadow>
      <Clay color={'#d4904a'} />
    </RoundedBox>
    <Ball p={[0, 0.3, 0]} s={[0.62, 0.32, 0.38]} c={'#c0782f'} />
    {[-0.3, 0, 0.3].map((x) => (
      <Caps key={x} p={[x, 0.58, 0.05]} r={[0.3, 0, 0.6]} rad={0.03} len={0.22} c={'#f6d8a8'} />
    ))}
  </group>
);

export const Molecule: React.FC = () => {
  const nodes: V3[] = [[0, 0, 0], [0.7, 0.4, 0], [-0.7, 0.35, 0.2], [0.1, -0.75, 0.2], [0.5, -0.3, -0.6]];
  return (
    <group>
      {nodes.slice(1).map((n, i) => {
        const v = new THREE.Vector3(...n);
        const len = v.length();
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize());
        const e = new THREE.Euler().setFromQuaternion(q);
        return <Cyl key={i} p={[n[0] / 2, n[1] / 2, n[2] / 2]} r={[e.x, e.y, e.z]} rt={0.06} rb={0.06} h={len} c={'#ffffff'} seg={12} />;
      })}
      {nodes.map((n, i) => (
        <Ball key={i} p={n} s={i === 0 ? 0.32 : 0.22} c={['#c77dff', '#ff006e', '#3a86ff', '#ffbe0b', '#06d6a0'][i]} />
      ))}
    </group>
  );
};

export const FatBlob: React.FC<{wob: number}> = ({wob}) => (
  <group>
    <Ball s={[0.8 + Math.sin(wob) * 0.05, 0.65 - Math.sin(wob) * 0.05, 0.6]} c={'#ffe066'} />
    <Ball p={[-0.22, 0.12, 0.55]} s={[0.07, 0.1, 0.04]} c={'#222'} />
    <Ball p={[0.22, 0.12, 0.55]} s={[0.07, 0.1, 0.04]} c={'#222'} />
    <mesh position={[0, -0.12, 0.57]} rotation={[0, 0, 0]}>
      <torusGeometry args={[0.1, 0.025, 8, 16, Math.PI]} />
      <Clay color={'#222'} />
    </mesh>
  </group>
);

export const RedX: React.FC = () => (
  <group>
    <RoundedBox args={[2.4, 0.4, 0.3]} radius={0.15} rotation={[0, 0, Math.PI / 4]} castShadow>
      <Clay color={'#ff1e3c'} emissive={0.2} />
    </RoundedBox>
    <RoundedBox args={[2.4, 0.4, 0.3]} radius={0.15} rotation={[0, 0, -Math.PI / 4]} castShadow>
      <Clay color={'#ff1e3c'} emissive={0.2} />
    </RoundedBox>
  </group>
);

export const Arrow: React.FC<{c?: string}> = ({c = '#ff1e3c'}) => (
  <group>
    <Cyl p={[0, -0.3, 0]} rt={0.18} rb={0.18} h={1} c={c} />
    <mesh position={[0, 0.45, 0]} castShadow>
      <coneGeometry args={[0.42, 0.6, 40]} />
      <Clay color={c} />
    </mesh>
  </group>
);

export const WaterJar: React.FC<{fill: number}> = ({fill}) => (
  <group>
    <mesh>
      <capsuleGeometry args={[0.8, 1.4, 16, 40]} />
      <meshPhysicalMaterial color={'#ffffff'} transparent opacity={0.25} roughness={0.1} transmission={0} />
    </mesh>
    <mesh position={[0, -1.5 + fill * 1.5, 0]} scale={[1, Math.max(0.01, fill), 1]}>
      <capsuleGeometry args={[0.74, 1.3, 16, 40]} />
      <Clay color={'#2ec4ff'} rough={0.3} emissive={0.2} transparent={0.85} />
    </mesh>
  </group>
);

export const Confetti: React.FC<{t: number; n?: number}> = ({t, n = 80}) => {
  const bits = useMemo(() => {
    let s = 3;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    return Array.from({length: n}, () => ({x: (r() - 0.5) * 9, z: (r() - 0.5) * 4, y0: 5 + r() * 6, sp: 1.5 + r() * 2.5, rot: r() * 10, c: ['#ff006e', '#ffbe0b', '#3a86ff', '#06d6a0', '#8338ec', '#ffffff'][Math.floor(r() * 6)]}));
  }, [n]);
  return (
    <group>
      {bits.map((b, i) => (
        <mesh key={i} position={[b.x + Math.sin(t * 2 + i) * 0.3, b.y0 - t * b.sp, b.z]} rotation={[t * 3 + b.rot, t * 2 + b.rot, b.rot]}>
          <boxGeometry args={[0.16, 0.08, 0.02]} />
          <meshStandardMaterial color={b.c} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
};
