import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {Stage} from './Stage';
import {Girl, BathScale, Drop, Dumbbell, Burger, SaltShaker, Donut, Bread, Molecule, FatBlob, RedX, Arrow, WaterJar, Confetti} from './three/clay';
import {Bg, Pop, Tag, Readout, TrendChart} from './ui';
import {WORDS, FPS} from './timeline';

export type SceneProps = {mouth: number; from: number; dur: number};

const useSp = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (delay = 0, damping = 10, stiffness = 170) => spring({frame: f - delay, fps, config: {damping, stiffness, mass: 0.8}});
};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const blinkAt = (f: number, period = 70, off = 0) => {
  const p = (f + off) % period;
  return p < 3 ? 1 - Math.abs(p - 1.5) / 1.5 : 0;
};
// local frame at which a given word (searched from a segment) starts
const wordFrame = (seg: number, word: string, from: number) => {
  const w = WORDS.find((x) => x.seg === seg && x.w.toLowerCase().startsWith(word.toLowerCase()));
  return w ? Math.round(w.s * FPS) - from : 0;
};

// 0: "You can wake up two kilos heavier..."
export const S0: React.FC<SceneProps> = ({mouth}) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const hop = Math.abs(Math.sin(Math.min(f, 24) * 0.26)) * (f < 24 ? 0.9 : 0);
  const orbit = interpolate(f, [0, 110], [-0.6, 0.35], clamp);
  const dist = interpolate(f, [0, 110], [13, 8.5], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill>
      <Bg a="#ff9ec7" b="#ff5d8f" />
      <Stage cam={{pos: [Math.sin(orbit) * dist, 2.2, Math.cos(orbit) * dist], look: [0, 2.5, 0], fov: 36}}>
        <group position={[0, 0.14, 0]}>
          <BathScale />
        </group>
        <group position={[0, 0.28 + hop, 0]}>
          <Girl expr="shock" mouth={mouth} blink={blinkAt(f)} pose={{armL: 1.9 + Math.sin(f * 0.5) * 0.4, armR: 1.9 + Math.cos(f * 0.5) * 0.4, headTilt: Math.sin(f * 0.2) * 0.1, hairSway: Math.sin(f * 0.3)}} />
        </group>
      </Stage>
      <Readout from={60} to={62} start={20} end={55} y={150} color="#ff4d6d" />
      <Pop text="+2 KG" delay={45} y={330} size={210} color="#ffd60a" rot={-8} />
      <div style={{position: 'absolute', right: 70, top: 1250, transform: `scale(${sp(82, 8)}) rotate(12deg)`}}>
        <Tag text="0% FAT?!" x={0} y={0} bg="#06d6a0" color="#fff" size={80} delay={82} />
      </div>
    </AbsoluteFill>
  );
};

// 1: "WHAT?!"
export const S1: React.FC<SceneProps> = ({mouth}) => {
  const f = useCurrentFrame();
  const shake = Math.sin(f * 2.3) * 0.08;
  const z = interpolate(f, [0, 6, 25], [5, 2.6, 2.3], clamp);
  return (
    <AbsoluteFill>
      <Bg a="#ffe14d" b="#ff3c00" rayColor="rgba(255,255,255,0.14)" />
      <Stage floor={false} cam={{pos: [shake, 2.7 + shake * 0.5, z], look: [0, 2.65, 0], fov: 40, roll: shake * 0.6}}>
        <Girl expr="shock" mouth={Math.max(mouth, 0.6)} pose={{armL: 2.6, armR: 2.6, armLx: -0.6, armRx: -0.6, headTilt: -0.15}} />
      </Stage>
      <Pop text="WHAT?!" y={180} size={260} color="#fff" shadow="#ff006e" rot={6} />
    </AbsoluteFill>
  );
};

// 2: "Your bathroom scale doesn't measure just fat."
export const S2: React.FC<SceneProps> = ({mouth}) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const s = sp(0, 9);
  return (
    <AbsoluteFill>
      <Bg a="#8cffe0" b="#00a6a6" />
      <Stage cam={{pos: [Math.sin(f * 0.012) * 2, 3.6, 13 - f * 0.015], look: [0, 1.6, 0], fov: 36}}>
        <group position={[0.9, 0.14, 0.4]} rotation={[0, f * 0.03, 0]} scale={s * 0.8}>
          <BathScale />
        </group>
        <group position={[-0.8, 0, -0.4]} rotation={[0, 0.5, 0]}>
          <Girl expr="smirk" mouth={mouth} blink={blinkAt(f, 50)} pose={{armR: 1.2, armRx: -1.1, headTilt: 0.12, armL: 0.1}} />
        </group>
      </Stage>
      <Pop text={'SCALE\n≠\nFAT METER'} y={170} size={150} color="#fff" shadow="#00a6a6" rot={-3} />
    </AbsoluteFill>
  );
};

const ITEMS: React.FC<any>[] = [Drop, Dumbbell, Burger, Molecule, Donut, Bread];
// 3: "It measures EVERYTHING."
export const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  return (
    <AbsoluteFill>
      <Bg a="#c77dff" b="#5a189a" rayColor="rgba(255,255,255,0.1)" />
      <Stage cam={{pos: [0, 4, interpolate(f, [0, 45], [6, 10.5], clamp)], look: [0, 1.6, 0], fov: 38}}>
        <group position={[0, 0.14, 0]} rotation={[0, f * 0.05, 0]}>
          <BathScale />
        </group>
        {ITEMS.map((C, i) => {
          const a = (i / ITEMS.length) * Math.PI * 2 + f * 0.04;
          const s = sp(4 + i * 4, 8, 200);
          const r = 2.4 * s;
          return (
            <group key={i} position={[Math.cos(a) * r, 1.4 + Math.sin(a * 2) * 0.6 + s * 0.8, Math.sin(a) * r * 0.6]} scale={0.8 * s} rotation={[f * 0.05, f * 0.07 + i, 0]}>
              <C wob={f * 0.3} fill={0.5} />
            </group>
          );
        })}
      </Stage>
      <Pop text="EVERYTHING" y={220} size={150} color="#ffd60a" shadow="#3c096c" />
    </AbsoluteFill>
  );
};

// 4: "Water, muscle, food in your stomach..."
export const S4: React.FC<SceneProps> = ({from}) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const beats = [wordFrame(4, 'water', from), wordFrame(4, 'muscle', from), wordFrame(4, 'food', from)];
  const focus = f < beats[1] ? 0 : f < beats[2] ? 1 : 2;
  const camX = interpolate(f, [beats[0], beats[1], beats[2], beats[2] + 20], [-2.6, -2.6, 0, 2.6], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const items = [
    {C: Drop as React.FC<any>, x: -2.6, label: 'WATER', bg: '#2ec4ff'},
    {C: Dumbbell, x: 0, label: 'MUSCLE', bg: '#ff006e'},
    {C: Burger, x: 2.6, label: 'FOOD', bg: '#ffb703'},
  ];
  return (
    <AbsoluteFill>
      <Bg a={['#bde0fe', '#ffc8dd', '#ffe5a0'][focus]} b={['#3a86ff', '#ff006e', '#fb8500'][focus]} />
      <Stage floor={false} cam={{pos: [camX, 1.5, 5.5], look: [camX, 1.4, 0], fov: 40, roll: Math.sin(f * 0.1) * 0.03}}>
        {items.map(({C, x}, i) => {
          const s = sp(beats[i], 7, 220);
          return (
            <group key={i} position={[x, 1.4 + Math.sin(f * 0.15 + i) * 0.12, 0]} scale={1.5 * s} rotation={[0.2, f * 0.06, Math.sin(f * 0.1) * 0.2]}>
              {React.createElement(C as React.FC<any>, {wob: 0, fill: 0})}
            </group>
          );
        })}
      </Stage>
      <Tag text={items[focus].label} x={540} y={1250} bg={items[focus].bg} color="#fff" size={110} delay={beats[focus]} />
      <div style={{position: 'absolute', top: 200, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 30}}>
        {items.map((it, i) => (
          <div key={i} style={{width: 90, height: 90, borderRadius: 45, border: '7px solid #1d1033', background: f >= beats[i] ? it.bg : '#ffffff55', transform: `scale(${f >= beats[i] ? 1 + 0.3 * (1 - sp(beats[i], 8)) : 0.8})`}} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// 5: "ALL OF IT."
export const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const drop = (i: number) => interpolate(f, [i * 2, i * 2 + 8], [7, 0.6 + i * 0.5], {...clamp, easing: Easing.in(Easing.quad)});
  const impact = f > 8 && f < 18 ? Math.sin(f * 3) * 0.12 : 0;
  return (
    <AbsoluteFill>
      <Bg a="#ff5d8f" b="#7b2cbf" rayColor="rgba(255,255,255,0.14)" />
      <Stage cam={{pos: [impact, 3.5 + impact, 7.5], look: [0, 1.4, 0], fov: 38, roll: impact}}>
        <group position={[0, 0.14, 0]} scale={[1.4, 1.4 - (f > 8 && f < 14 ? 0.15 : 0), 1.4]}>
          <BathScale />
        </group>
        {([Drop, Dumbbell, Burger] as React.FC<any>[]).map((C, i) => (
          <group key={i} position={[(i - 1) * 0.6, drop(i), 0]} scale={0.75} rotation={[0, i, 0]}>
            <C wob={0} fill={0} />
          </group>
        ))}
      </Stage>
      <Pop text={'ALL\nOF IT!'} y={200} size={230} color="#fff" shadow="#7b2cbf" rot={-6} />
    </AbsoluteFill>
  );
};

// 6: "And here's the crazy part."
export const S6: React.FC<SceneProps> = ({mouth}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg a="#3c096c" b="#10002b" rayColor="rgba(199,125,255,0.15)" />
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.12), transparent 45%)'}} />
      <Stage cam={{pos: [0.6, 2.8, interpolate(f, [0, 40], [4.2, 3.0], clamp)], look: [0, 2.55, 0], fov: 38, roll: -0.12}} keyColor="#e0aaff">
        <group rotation={[0, -0.25, 0]}>
          <Girl expr="smirk" mouth={mouth} blink={blinkAt(f, 40, 10)} pose={{armL: 2.4, armLx: -1.2, lean: 0.15, headTilt: -0.15, headTurn: 0.2}} />
        </group>
      </Stage>
      <Pop text={'THE CRAZY\nPART...'} y={230} size={140} color="#e0aaff" shadow="#7b2cbf" rot={3} />
    </AbsoluteFill>
  );
};

// 7: salty meal / carbs / hormones / extra water
export const S7: React.FC<SceneProps> = ({mouth, from, dur}) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const b1 = wordFrame(7, 'eating', from);
  const b2 = wordFrame(7, 'hormonal', from) - 4;
  const b3 = wordFrame(7, 'can', from);
  const beat = f < b1 ? 0 : f < b2 ? 1 : f < b3 ? 2 : 3;
  const st = [0, b1, b2, b3][beat];
  const lf = f - st;
  const s = sp(st, 9, 200);
  const bgs: [string, string][] = [['#ffffff', '#adb5bd'], ['#ffd6a5', '#f77f00'], ['#e0aaff', '#7209b7'], ['#a2d2ff', '#0077b6']];
  const fill = interpolate(f, [b3, dur - 5], [0.1, 0.95], clamp);
  return (
    <AbsoluteFill>
      <Bg a={bgs[beat][0]} b={bgs[beat][1]} />
      {beat === 0 && (
        <Stage cam={{pos: [Math.sin(lf * 0.02) * 2, 2.5, 6], look: [0, 1.4, 0], fov: 40}}>
          <group position={[0.6, 3 + Math.sin(lf * 0.9) * 0.25, 0]} rotation={[0, 0, 2.5 + Math.sin(lf * 0.9) * 0.3]} scale={s}>
            <SaltShaker />
          </group>
          {Array.from({length: 40}).map((_, i) => {
            const y = 2.4 - ((lf * 0.12 + i * 0.37) % 2.2);
            return (
              <mesh key={i} position={[-0.2 + ((i * 0.37) % 0.6) - 0.3, y, ((i * 0.53) % 0.6) - 0.3]} rotation={[i, i * 2, 0]}>
                <boxGeometry args={[0.06, 0.06, 0.06]} />
                <meshStandardMaterial color="#ffffff" roughness={0.2} />
              </mesh>
            );
          })}
          <group position={[-0.3, 0.6, 0]} scale={1.3 * sp(st + 6, 9)}>
            <Burger />
          </group>
        </Stage>
      )}
      {beat === 1 && (
        <Stage floor={false} cam={{pos: [0, 1.5, 9 - lf * 0.02], look: [0, 1.5, 0], fov: 40, roll: Math.sin(lf * 0.1) * 0.05}}>
          <group position={[-0.5, 2.6, 0]} rotation={[0.3, lf * 0.08, 0.2]} scale={1.2 * s}>
            <Donut />
          </group>
          <group position={[0.5, 0.4, 0]} rotation={[0.3, -lf * 0.06, -0.1]} scale={1.1 * sp(st + 5, 9)}>
            <Bread />
          </group>
        </Stage>
      )}
      {beat === 2 && (
        <Stage floor={false} cam={{pos: [0, 1.5, 5], look: [0, 1.5, 0], fov: 40}}>
          <group position={[0, 1.5, 0]} rotation={[lf * 0.05, lf * 0.09, 0]} scale={1.05 * s}>
            <Molecule />
          </group>
        </Stage>
      )}
      {beat === 3 && (
        <Stage cam={{pos: [Math.sin(lf * 0.015) * 1.2, 2.8, 11], look: [0, 2.1, 0], fov: 36}}>
          <group position={[-0.85, 0, 0]} rotation={[0, 0.35, 0]} scale={0.85}>
            <Girl expr="worried" mouth={mouth} blink={blinkAt(f, 45)} pose={{armL: 0.3, armR: 1.4, armRx: -0.5, headTilt: 0.1}} />
          </group>
          <group position={[0.95, 1.4, 0]} scale={0.6 * s}>
            <WaterJar fill={fill} />
          </group>
          {Array.from({length: 6}).map((_, i) => {
            const y = 5 - ((lf * 0.1 + i * 0.9) % 4);
            return (
              <group key={i} position={[0.95 + Math.sin(i * 2) * 0.4, y, 0.2]} scale={0.18}>
                <Drop />
              </group>
            );
          })}
        </Stage>
      )}
      {beat === 0 && <Tag text="SALTY MEAL" x={540} y={330} bg="#ff4d6d" color="#fff" size={100} delay={st} />}
      {beat === 1 && <Tag text="MORE CARBS" x={540} y={330} bg="#f77f00" color="#fff" size={100} delay={st} />}
      {beat === 2 && <Tag text="HORMONES" x={540} y={330} bg="#7209b7" color="#fff" size={100} delay={st} />}
      {beat === 3 && (
        <>
          <Tag text="= HOLDS WATER" x={540} y={250} bg="#0077b6" color="#fff" size={96} delay={st} />
          <Readout from={60} to={61.8} start={b3} end={dur - 5} y={1240} color="#2ec4ff" />
        </>
      )}
    </AbsoluteFill>
  );
};

// 8: "So that sudden weight increase?"
export const S8: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const up = interpolate(f, [8, 30], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))});
  return (
    <AbsoluteFill>
      <Bg a="#ffbe0b" b="#fb5607" rayColor="rgba(255,255,255,0.12)" />
      <Stage cam={{pos: [interpolate(f, [0, 12], [-6, -1.5], {...clamp, easing: Easing.out(Easing.cubic)}), 3.6, 9], look: [0, 1.6, 0], fov: 38}}>
        <group position={[0, 0.14, 0]} scale={1.5} rotation={[0, -0.3, 0]}>
          <BathScale />
        </group>
        <group position={[0, 1.2 + up * 1.6, 0.5]} scale={0.9 * up} rotation={[0, f * 0.1, 0]}>
          <Arrow />
        </group>
      </Stage>
      <Readout from={60} to={62} start={4} end={22} y={260} color="#ff4d6d" />
      <Pop text="SUDDEN JUMP?" y={520} size={120} delay={6} color="#fff" shadow="#fb5607" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1220, textAlign: 'center', transform: `scale(${sp(14)})`}} />
    </AbsoluteFill>
  );
};

// 9: "It might have NOTHING to do with fat gain!"
export const S9: React.FC<SceneProps> = ({mouth, from}) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const xAt = wordFrame(9, 'nothing', from);
  const xs = sp(xAt, 8, 260);
  const shakeHead = Math.sin(f * 0.5) * 0.35;
  return (
    <AbsoluteFill>
      <Bg a="#ff8fab" b="#c9184a" />
      <Stage cam={{pos: [0, 2.8, 10.5], look: [0, 2.2, 0], fov: 36}}>
        <group position={[-0.85, 0, 0]} rotation={[0, 0.4, 0]} scale={0.85}>
          <Girl expr="determined" mouth={mouth} blink={blinkAt(f, 55)} pose={{headTurn: shakeHead, armR: 1.0, armRx: -1.2, armL: 0.2}} />
        </group>
        <group position={[0.95, 0.75, 0]} scale={0.8 * sp(0, 10)}>
          <FatBlob wob={f * 0.4} />
        </group>
        <group position={[0.95, 0.75, 1]} scale={0.5 * xs} rotation={[0, 0, (1 - xs) * 2]}>
          <RedX />
        </group>
      </Stage>
      <Pop text={'NOT\nFAT!'} delay={xAt} y={220} size={200} color="#fff" shadow="#c9184a" rot={-6} />
    </AbsoluteFill>
  );
};

// 10: "Stop judging your progress by a single weigh-in."
export const S10: React.FC<SceneProps> = ({mouth}) => {
  const f = useCurrentFrame();
  const kick = interpolate(f, [8, 30], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  return (
    <AbsoluteFill>
      <Bg a="#9bf6ff" b="#06d6a0" />
      <Stage cam={{pos: [0, 3.2, interpolate(f, [0, 80], [9.5, 8.5], clamp)], look: [0, 2.9, 0], fov: 38}}>
        <group position={[-0.9, 0, 0]} rotation={[0, 0.25, 0]} scale={0.85}>
          <Girl expr="determined" mouth={mouth} blink={blinkAt(f, 60)} pose={{armR: 1.5, armRx: -1.35, headTilt: -0.08, armL: 0.25}} />
        </group>
        <group position={[1.0 + kick * 5, 0.14 + kick * 3, -kick * 2]} rotation={[kick * 4, kick * 6, kick * 3]}>
          <BathScale />
        </group>
      </Stage>
      <TrendChart delay={22} />
      <Tag text="STOP!" x={540} y={190} bg="#ff1e3c" color="#fff" size={110} delay={0} />
    </AbsoluteFill>
  );
};

// 11: "YOUR BODY IS MUCH MORE COMPLICATED THAN THAT SCALE!"
export const S11: React.FC<SceneProps> = ({mouth, dur}) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const orbit = f * 0.02 - 0.5;
  const jump = Math.max(0, Math.sin(f * 0.18)) * 0.35;
  return (
    <AbsoluteFill>
      <Bg a="#ffd6ff" b="#8338ec" rayColor="rgba(255,255,255,0.12)" />
      <Stage cam={{pos: [Math.sin(orbit) * 8.5, 2.6, Math.cos(orbit) * 8.5], look: [0, 2.9, 0], fov: 38}}>
        <group position={[0, jump, 0]}>
          <Girl expr="happy" mouth={mouth} blink={blinkAt(f, 50)} pose={{armL: 2.5 + Math.sin(f * 0.3) * 0.2, armR: 2.5 + Math.cos(f * 0.3) * 0.2, hairSway: Math.sin(f * 0.25)}} />
        </group>
        <group position={[1.8, 0.1, 0.8]} scale={interpolate(f, [0, dur], [0.5, 0.15], clamp)}>
          <BathScale />
        </group>
        <Confetti t={f / 30} />
      </Stage>
      <Pop text={'YOUR BODY'} y={160} size={160} color="#fff" shadow="#8338ec" />
      <Pop text={'>'} delay={20} y={330} size={170} color="#ffd60a" shadow="#8338ec" rot={0} />
      <div style={{transform: `scale(${sp(40)})`}} />
      <Pop text={'THE SCALE'} delay={38} y={500} size={150} color="#fff" shadow="#8338ec" rot={4} />
    </AbsoluteFill>
  );
};

export const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];
