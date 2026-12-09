import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import '@fontsource/lilita-one';
import {SCENES} from './scenes';
import {SEGMENTS, sceneFrames} from './timeline';
import {Captions, Flash} from './ui';

const src = staticFile('voiceover.mp3');

// Each scene punches in with a zoom + slight rotation.
const Punch: React.FC<{children: React.ReactNode; i: number}> = ({children, i}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 7], [1.18, 1], {extrapolateRight: 'clamp'});
  const r = interpolate(f, [0, 7], [i % 2 ? 4 : -4, 0], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{transform: `scale(${s}) rotate(${r}deg)`}}>{children}</AbsoluteFill>;
};

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audio = useAudioData(src);
  let mouth = 0;
  if (audio) {
    const bins = visualizeAudio({fps, frame, audioData: audio, numberOfSamples: 32});
    const e = bins.slice(0, 12).reduce((a, b) => a + b, 0) / 12;
    mouth = Math.min(1, Math.max(0, (e - 0.02) * 7));
  }
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={src} />
      {SEGMENTS.map((seg, i) => {
        const {from, dur} = sceneFrames(i);
        const Scene = SCENES[i];
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <Punch i={i}>
              <Scene mouth={mouth} from={from} dur={dur} />
            </Punch>
            {i > 0 && <Flash />}
          </Sequence>
        );
      })}
      <Captions />
    </AbsoluteFill>
  );
};
