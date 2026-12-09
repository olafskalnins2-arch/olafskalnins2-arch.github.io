import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing, random} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import '@fontsource/lilita-one';
import {SCENES} from './scenes';
import {SEGMENTS, sceneFrames} from './timeline';
import {Captions} from './ui';
import {HITS} from './sfx';

const voice = staticFile('voiceover.mp3');

// Whip-pan entrance: slides in from alternating sides with motion blur, then settles.
const Whip: React.FC<{children: React.ReactNode; i: number}> = ({children, i}) => {
  const f = useCurrentFrame();
  if (i === 0) return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = interpolate(f, [0, 7], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const dir = [1, -1, 0, 1, -1, 0][i % 6];
  const tx = dir * (1 - p) * 700;
  const ty = dir === 0 ? (1 - p) * 900 : 0;
  const blur = (1 - p) * 28;
  const s = 1 + (1 - p) * 0.12;
  return <AbsoluteFill style={{transform: `translate(${tx}px, ${ty}px) scale(${s})`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined}}>{children}</AbsoluteFill>;
};

// Cinematic finishing layer: vignette, light grain, progress bar.
const Finish: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(10,0,30,0.45) 100%)', pointerEvents: 'none'}} />
      <AbsoluteFill style={{opacity: 0.07, mixBlendMode: 'overlay'}}>
        <svg width="100%" height="100%">
          <filter id="g">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(random(f) * 1000)} />
          </filter>
          <rect width="100%" height="100%" filter="url(#g)" />
        </svg>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 50, right: 50, top: 60, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.25)'}}>
        <div style={{width: `${(f / durationInFrames) * 100}%`, height: '100%', borderRadius: 6, background: '#ffd60a', boxShadow: '0 0 16px #ffd60a'}} />
      </div>
    </>
  );
};

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const audio = useAudioData(voice);
  let mouth = 0;
  if (audio) {
    const bins = visualizeAudio({fps, frame, audioData: audio, numberOfSamples: 32});
    const e = bins.slice(0, 12).reduce((a, b) => a + b, 0) / 12;
    mouth = Math.min(1, Math.max(0, (e - 0.02) * 7));
  }
  return (
    <AbsoluteFill style={{background: '#10002b'}}>
      <Audio src={voice} />
      <Audio src={staticFile('music.wav')} volume={(f) => interpolate(f, [0, 10, durationInFrames - 30, durationInFrames], [0, 0.07, 0.07, 0], {extrapolateRight: 'clamp'})} />
      {HITS.map((hit, k) => (
        <Sequence key={k} from={hit.f} durationInFrames={60}>
          <Audio src={staticFile(`sfx/${hit.s}.wav`)} volume={(hit.v ?? 0.5) * 0.7} />
        </Sequence>
      ))}
      {SEGMENTS.map((seg, i) => {
        const {from, dur} = sceneFrames(i);
        const Scene = SCENES[i];
        return (
          <Sequence key={i} from={from} durationInFrames={i === SEGMENTS.length - 1 ? dur : dur + 8}>
            <Whip i={i}>
              <Scene mouth={mouth} from={from} dur={dur} />
            </Whip>
          </Sequence>
        );
      })}
      <Captions />
      <Finish />
    </AbsoluteFill>
  );
};
