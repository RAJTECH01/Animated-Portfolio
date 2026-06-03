import React from 'react';
import { EffectComposer, Bloom, Vignette, ChromaticAberration, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

export default function PostEffects() {
  return (
    <EffectComposer disableNormalPass>
      {/* Bloom Effect: Creates soft emissive glow on neon meshes */}
      <Bloom
        luminanceThreshold={0.15}
        luminanceSmoothing={0.8}
        height={300}
        intensity={1.5}
        mipmapBlur
      />
      
      {/* Chromatic Aberration: Creates RGB splits at screen edges */}
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={[0.0015, 0.0015]} // Subtle refraction
      />

      {/* Noise / Film Grain: Mimics camera analog feedback */}
      <Noise
        opacity={0.018}
        blendFunction={BlendFunction.OVERLAY}
      />

      {/* Vignette: Darkens screen corners for cinematic depth */}
      <Vignette
        eskil={false}
        offset={0.45}
        darkness={0.65}
      />
    </EffectComposer>
  );
}
