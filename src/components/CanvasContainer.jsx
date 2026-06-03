import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Scene1Void from './scenes/Scene1Void';
import Scene2Beyond from './scenes/Scene2Beyond';
import Scene3Warp from './scenes/Scene3Warp';
import Scene4Crystal from './scenes/Scene4Crystal';
import Scene5Infinity from './scenes/Scene5Infinity';
import PostEffects from './PostEffects';

// Camera path keyframe coordinates mapping scroll percent (0.0 to 1.0)
const KEYFRAMES = [
  { progress: 0.0, pos: [0, 0, 15], target: [0, 0, 10] },        // Scene 1: Void
  { progress: 0.2, pos: [0.8, -0.4, 4], target: [2.2, -0.8, 0] }, // Scene 2: Beyond (About)
  { progress: 0.4, pos: [0, 0, -4], target: [0, 0, -15] },       // Scene 3: Warp (Skills - entrance)
  { progress: 0.6, pos: [0, 0, -22], target: [0, 0, -32] },      // Scene 3: Warp (tunnel flythrough)
  { progress: 0.8, pos: [-1.2, 0.4, -26], target: [-2.2, 0.8, -30] }, // Scene 4: Crystal (Projects)
  { progress: 1.0, pos: [0, 0.8, -38], target: [0, 0, -45] }     // Scene 5: Infinity (Timeline/Contact)
];

// Handles scroll-driven camera position & look-at vector interpolation
function CameraController({ scrollProgress }) {
  const currentTarget = useRef(new THREE.Vector3(0, 0, 10));

  useFrame((state) => {
    // 1. Locate the bounding keyframes
    let lower = KEYFRAMES[0];
    let upper = KEYFRAMES[KEYFRAMES.length - 1];

    for (let i = 0; i < KEYFRAMES.length - 1; i++) {
      if (scrollProgress >= KEYFRAMES[i].progress && scrollProgress <= KEYFRAMES[i + 1].progress) {
        lower = KEYFRAMES[i];
        upper = KEYFRAMES[i + 1];
        break;
      }
    }

    // 2. Interpolate position/look-at vectors between bounding keyframes
    const range = upper.progress - lower.progress;
    const factor = range > 0 ? (scrollProgress - lower.progress) / range : 0;

    const targetPos = new THREE.Vector3(
      THREE.MathUtils.lerp(lower.pos[0], upper.pos[0], factor),
      THREE.MathUtils.lerp(lower.pos[1], upper.pos[1], factor),
      THREE.MathUtils.lerp(lower.pos[2], upper.pos[2], factor)
    );

    const targetLook = new THREE.Vector3(
      THREE.MathUtils.lerp(lower.target[0], upper.target[0], factor),
      THREE.MathUtils.lerp(lower.target[1], upper.target[1], factor),
      THREE.MathUtils.lerp(lower.target[2], upper.target[2], factor)
    );

    // 3. Smooth lerp of camera to prevent scrolling jitters
    const ease = 0.055;
    state.camera.position.lerp(targetPos, ease);
    currentTarget.current.lerp(targetLook, ease);
    state.camera.lookAt(currentTarget.current);
  });

  return null;
}

// Renders a massive scattered starfield background
function Starfield() {
  const starCount = 1500;
  const starsPosition = useMemo(() => {
    const temp = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      // Scatter stars across a broad coordinate space
      temp[i * 3] = (Math.random() - 0.5) * 100;
      temp[i * 3 + 1] = (Math.random() - 0.5) * 80;
      temp[i * 3 + 2] = (Math.random() - 0.5) * 120 - 20; // Concentrated backwards
    }
    return temp;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[starsPosition, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ffffff"
        size={0.025}
        sizeAttenuation
        transparent
        opacity={0.3}
      />
    </points>
  );
}

export default function CanvasContainer({ scrollProgress }) {
  return (
    <div className="fixed inset-0 w-full h-full z-0 bg-[#010101] pointer-events-none">
      <Canvas
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        camera={{ fov: 60, near: 0.1, far: 100 }}
      >
        <color attach="background" args={['#010101']} />

        {/* Depth Fog */}
        <fog attach="fog" args={['#010101', 15, 60]} />

        {/* Core Lighting Rig */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 10, 5]} intensity={0.6} />
        
        {/* Camera Lerp Controller */}
        <CameraController scrollProgress={scrollProgress} />

        {/* Ambient starfield environment */}
        <Starfield />

        {/* Scene Nodes */}
        <Scene1Void />
        <Scene2Beyond />
        <Scene3Warp />
        <Scene4Crystal />
        <Scene5Infinity />

        {/* Post-processing effect pass */}
        <PostEffects />
      </Canvas>
    </div>
  );
}
