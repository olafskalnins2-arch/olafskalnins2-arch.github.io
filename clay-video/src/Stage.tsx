import React, {useLayoutEffect} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {useVideoConfig} from 'remotion';

export type Cam = {pos: [number, number, number]; look: [number, number, number]; fov?: number; roll?: number};

const Rig: React.FC<{cam: Cam}> = ({cam}) => {
  const {camera} = useThree();
  useLayoutEffect(() => {
    camera.position.set(...cam.pos);
    camera.up.set(Math.sin(cam.roll ?? 0), Math.cos(cam.roll ?? 0), 0);
    camera.lookAt(...cam.look);
    const pc = camera as any;
    if (pc.fov !== undefined) {
      pc.fov = cam.fov ?? 32;
      pc.updateProjectionMatrix();
    }
  });
  return null;
};

// Transparent 3D canvas with soft "studio clay" lighting and a shadow-catching floor.
export const Stage: React.FC<{cam: Cam; children: React.ReactNode; floor?: boolean; keyColor?: string}> = ({cam, children, floor = true, keyColor = '#fff4e6'}) => {
  const {width, height} = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} shadows gl={{alpha: true, antialias: true, preserveDrawingBuffer: true}} style={{position: 'absolute', inset: 0}}>
      <Rig cam={cam} />
      <hemisphereLight args={['#ffffff', '#d8c8ff', 1.25]} />
      <directionalLight
        position={[4, 9, 6]}
        intensity={2.4}
        color={keyColor}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={8}
        shadow-camera-bottom={-4}
        shadow-radius={6}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-6, 3, -4]} intensity={1.4} color={'#9ad8ff'} />
      <pointLight position={[0, 2, 5]} intensity={6} distance={14} color={'#ffe3f0'} />
      {floor && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[40, 40]} />
          <shadowMaterial opacity={0.28} />
        </mesh>
      )}
      {children}
    </ThreeCanvas>
  );
};
