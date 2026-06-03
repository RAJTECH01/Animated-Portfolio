import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Scene2Beyond() {
  const knotRef = useRef();
  const wireKnotRef = useRef();
  const ringRef = useRef();
  const groupRef = useRef();

  // Generate random particles for the surrounding space
  const particleCount = 200;
  const particles = useMemo(() => {
    const temp = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 2.0 + Math.random() * 1.5; // Radius between 2.0 and 3.5

      temp[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      temp[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      temp[i * 3 + 2] = r * Math.cos(phi);
    }
    return temp;
  }, []);

  useFrame((state) => {
    const elapsedTime = state.clock.getElapsedTime();

    // Spin torus knots
    if (knotRef.current) {
      knotRef.current.rotation.x = elapsedTime * 0.15;
      knotRef.current.rotation.y = elapsedTime * 0.22;
    }
    if (wireKnotRef.current) {
      wireKnotRef.current.rotation.x = elapsedTime * 0.15;
      wireKnotRef.current.rotation.y = elapsedTime * 0.22;
    }

    // Spin energy ring
    if (ringRef.current) {
      ringRef.current.rotation.y = elapsedTime * 0.4;
      ringRef.current.rotation.x = elapsedTime * 0.15;
    }

    // Smooth hover motion
    if (groupRef.current) {
      groupRef.current.position.y = -1 + Math.sin(elapsedTime * 0.45) * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[2.2, -0.8, 0]}>
      {/* Torus Knot Core */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[0.6, 0.18, 100, 16]} />
        <meshStandardMaterial
          color="#ff5c00"
          emissive="#ff3c00"
          emissiveIntensity={1.4}
          roughness={0.25}
          metalness={0.8}
        />
      </mesh>

      {/* Wireframe Torus Knot Overlay (Additive Blending) */}
      <mesh ref={wireKnotRef}>
        <torusKnotGeometry args={[0.62, 0.19, 100, 16]} />
        <meshBasicMaterial
          color="#ffaa00"
          wireframe
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Rotating Outer Energy Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[1.4, 0.015, 8, 64]} />
        <meshBasicMaterial
          color="#ff5c00"
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Floating Orange Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ff9000"
          size={0.035}
          sizeAttenuation
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Internal Core Light */}
      <pointLight color="#ff5c00" intensity={2.5} distance={8} decay={2} />
    </group>
  );
}
