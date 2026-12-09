import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {WORDS} from './timeline';

export const FONT = "'Lilita One', 'Inter Display', sans-serif";

export const Bg: React.FC<{a: string; b: string; rays?: boolean; rayColor?: string; dots?: boolean}> = ({a, b, rays = true, rayColor = 'rgba(255,255,255,0.07)', dots = true}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 42%, ${a} 0%, ${b} 75%)`, overflow: 'hidden'}}>
      {rays && (
        <div
          style={{
            position: 'absolute', left: '50%', top: '42%', width: 3200, height: 3200, marginLeft: -1600, marginTop: -1600,
            background: `repeating-conic-gradient(${rayColor} 0deg 9deg, transparent 9deg 22.5deg)`,
            transform: `rotate(${f * 0.6}deg)`,
            maskImage: 'radial-gradient(circle, black 10%, transparent 60%)',
            WebkitMaskImage: 'radial-gradient(circle, black 10%, transparent 60%)',
          }}
        />
      )}
      {dots &&
        Array.from({length: 14}).map((_, i) => {
          const x = (i * 137) % 1080;
          const y = ((i * 263 - f * (2 + (i % 4))) % 2100 + 2100) % 2100 - 100;
          const s = 18 + (i % 5) * 14;
          return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: 'rgba(255,255,255,0.09)', filter: 'blur(3px)'}} />;
        })}
    </AbsoluteFill>
  );
};

// Chunky pop-in headline with optional delay (frames).
export const Pop: React.FC<{text: string; delay?: number; y?: number; size?: number; color?: string; stroke?: string; rot?: number; shadow?: string}> = ({text, delay = 0, y = 260, size = 150, color = '#fff', stroke = '#1d1033', rot = -4, shadow = '#ff006e'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - delay, fps, config: {damping: 9, stiffness: 180, mass: 0.7}});
  const wig = Math.sin(f * 0.25) * 1.5;
  if (f < delay) return null;
  return (
    <div
      style={{
        position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: FONT, fontSize: size, lineHeight: 0.95, color,
        WebkitTextStroke: `${size * 0.09}px ${stroke}`, paintOrder: 'stroke fill',
        textShadow: `0 ${size * 0.07}px 0 ${shadow}, 0 ${size * 0.12}px 30px rgba(0,0,0,0.35)`,
        transform: `scale(${s}) rotate(${rot * s + wig}deg)`, letterSpacing: 2, padding: '0 40px', whiteSpace: 'pre-line',
      }}
    >
      {text}
    </div>
  );
};

// Pill-shaped label that slides in.
export const Tag: React.FC<{text: string; delay?: number; x: number; y: number; bg?: string; color?: string; size?: number}> = ({text, delay = 0, x, y, bg = '#fff', color = '#1d1033', size = 64}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - delay, fps, config: {damping: 10, stiffness: 200}});
  if (f < delay) return null;
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${(1 - s) * -20}deg)`,
        background: bg, color, fontFamily: FONT, fontSize: size, padding: '14px 38px', borderRadius: 999, border: '6px solid #1d1033',
        boxShadow: '0 10px 0 #1d1033', whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
  );
};

// Digital scale readout.
export const Readout: React.FC<{from: number; to: number; start: number; end: number; y?: number; color?: string}> = ({from, to, start, end, y = 1240, color = '#00ffa3'}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [start, end], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const done = f > end;
  const sc = done ? 1 + Math.max(0, 0.25 - (f - end) * 0.03) : 1;
  return (
    <div style={{position: 'absolute', left: '50%', top: y, transform: `translateX(-50%) scale(${sc})`, background: '#14213d', borderRadius: 36, padding: '18px 48px', border: '8px solid #1d1033', boxShadow: `0 0 60px ${color}88, 0 12px 0 #1d1033`}}>
      <span style={{fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, fontSize: 120, color, textShadow: `0 0 24px ${color}`}}>{v.toFixed(1)}</span>
      <span style={{fontFamily: FONT, fontSize: 60, color, marginLeft: 16}}>KG</span>
    </div>
  );
};

export const Flash: React.FC<{color?: string}> = ({color = '#fff'}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 5], [0.85, 0], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: color, opacity: o, pointerEvents: 'none'}} />;
};

// Word-by-word karaoke captions, grouped in chunks of 3.
export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const idx = WORDS.findIndex((w) => t >= w.s && t < w.e + 0.25);
  if (idx < 0) return null;
  const cur = WORDS[idx];
  const segWords = WORDS.filter((w) => w.seg === cur.seg);
  const local = segWords.indexOf(cur);
  const chunkStart = Math.floor(local / 3) * 3;
  const chunk = segWords.slice(chunkStart, chunkStart + 3);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 1500, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '6px 36px'}}>
      {chunk.map((w, i) => {
        const active = w === cur;
        const sp = spring({frame: f - Math.round(w.s * fps), fps, config: {damping: 12, stiffness: 260}});
        const shown = t >= w.s - 0.02;
        return (
          <span
            key={i}
            style={{
              fontFamily: FONT, fontSize: 96, textTransform: 'uppercase', color: w.hot ? '#ffd60a' : '#fff',
              WebkitTextStroke: '14px #1d1033', paintOrder: 'stroke fill', textShadow: '0 9px 0 #1d1033, 0 18px 30px rgba(0,0,0,0.35)',
              transform: `scale(${shown ? (active ? 1.08 + (1 - sp) * 0.25 : 1) : 0.6}) translateY(${shown ? 0 : 30}px)`,
              opacity: shown ? 1 : 0, display: 'inline-block',
            }}
          >
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

// Daily weigh-ins (noisy) vs. the real trend line.
export const TrendChart: React.FC<{delay?: number}> = ({delay = 0}) => {
  const f = useCurrentFrame() - delay;
  if (f < 0) return null;
  const W = 820, H = 440;
  const pts = Array.from({length: 14}, (_, i) => {
    const trend = 300 - i * 14;
    const noise = [0, 60, -30, 80, 10, -40, 70, -10, 50, -50, 30, 90, -20, 20][i];
    return {x: 40 + i * 57, y: H - (trend + noise) + 60, ty: H - trend + 60};
  });
  const prog = interpolate(f, [0, 40], [0, 1], {extrapolateRight: 'clamp'});
  const visible = Math.max(1, Math.floor(prog * pts.length));
  const s = spring({frame: f, fps: 30, config: {damping: 12}});
  return (
    <div style={{position: 'absolute', left: 130, top: 330, width: W, height: H + 120, background: '#fff', borderRadius: 40, border: '8px solid #1d1033', boxShadow: '0 14px 0 #1d1033', transform: `scale(${s})`}}>
      <svg width={W} height={H + 100}>
        <polyline points={pts.slice(0, visible).map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#ff4d6d" strokeWidth={8} strokeLinejoin="round" />
        {pts.slice(0, visible).map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={11} fill="#ff4d6d" stroke="#1d1033" strokeWidth={4} />)}
        <line x1={pts[0].x} y1={pts[0].ty} x2={pts[0].x + (pts[13].x - pts[0].x) * prog} y2={pts[0].ty + (pts[13].ty - pts[0].ty) * prog} stroke="#06d6a0" strokeWidth={16} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', left: 30, top: 18, fontFamily: FONT, fontSize: 46, color: '#ff4d6d'}}>DAILY WEIGH-INS</div>
      <div style={{position: 'absolute', right: 30, bottom: 18, fontFamily: FONT, fontSize: 46, color: '#06a07a', opacity: prog}}>REAL TREND ↓</div>
    </div>
  );
};
