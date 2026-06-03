import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Scene3Warp() {
  const groupRef = useRef();
  const ringCount = 85;

  const colorTeal = new THREE.Color('#00f0ff');
  const colorOrange = new THREE.Color('#ff5c00');

  // Pre-calculate ring values
  const ringsData = useMemo(() => {
    const data = [];
    for (let i = 0; i < ringCount; i++) {
      const ratio = i / (ringCount - 1);
      const z = -25 + ratio * 50; // Space rings along Z from -25 to +25 relative to tunnel origin
      // Lerp colors from Teal to Orange
      const color = colorTeal.clone().lerp(colorOrange, ratio);
      
      data.push({
        z,
        color,
        scaleOffset: Math.random() * Math.PI,
      });
    }
    return data;
  }, [ringCount]);

  // Generate particle streaks along Z axis for speed lines
  const streakCount = 150;
  const streaks = useMemo(() => {
    const temp = new Float32Array(streakCount * 6); // Line segments: start (x,y,z) & end (x,y,z)
    for (let i = 0; i < streakCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.3 + Math.random() * 0.9; // Radial position surrounding tunnel
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const zCenter = -25 + Math.random() * 50;
      const length = 1.5 + Math.random() * 3.5; // Streak line length

      // Segment start coordinate
      temp[i * 6] = x;
      temp[i * 6 + 1] = y;
      temp[i * 6 + 2] = zCenter - length / 2;

      // Segment end coordinate
      temp[i * 6 + 3] = x;
      temp[i * 6 + 4] = y;
      temp[i * 6 + 5] = zCenter + length / 2;
    }
    return temp;
  }, []);

  const ringsRef = useRef([]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Pulse and rotate each ring dynamically in loop
    ringsRef.current.forEach((ring, i) => {
      if (ring) {
        const pulse = 1.0 + Math.sin(time * 3 + i * 0.15) * 0.05;
        ring.scale.set(pulse, pulse, 1);
        ring.rotation.z = time * 0.15 + i * 0.03;
      }
    });
  });

  return (
    <group ref={groupRef} position={[0, 0, -15]}>
      {/* Warp Tunnel Ring Segments */}
      {ringsData.map((data, i) => (
        <mesh
          key={i}
          ref={(el) => (ringsRef.current[i] = el)}
          position={[0, 0, data.z]}
        >
          <ringGeometry args={[1.5, 1.52, 32]} />
          <meshBasicMaterial
            color={data.color}
            side={THREE.DoubleSide}
            transparent
            opacity={0.55}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Speed lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[streaks, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          linewidth={1}
        />
      </lineSegments>

      {/* Dynamic Lighting inside Warp tunnel */}
      <pointLight color="#00f0ff" intensity={2} distance={15} decay={2} position={[0, 0, 8]} />
      <pointLight color="#ff5c00" intensity={2} distance={15} decay={2} position={[0, 0, -8]} />
    </group>
  );
}
