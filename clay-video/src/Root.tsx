import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {FPS, DURATION_S} from './timeline';

export const Root: React.FC = () => (
  <Composition id="ClayScale" component={Video} durationInFrames={Math.round(DURATION_S * FPS)} fps={FPS} width={1080} height={1920} />
);
