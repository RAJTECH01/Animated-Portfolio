import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Scene1Void() {
  const coreRef = useRef();
  const shellRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const groupRef = useRef();

  // Generate random particles for the halo
  const particleCount = 300;
  const particles = useMemo(() => {
    const temp = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      // Spherical distribution
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.5 + Math.random() * 1.5; // Radius between 2.5 and 4.0

      temp[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      temp[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      temp[i * 3 + 2] = r * Math.cos(phi);
    }
    return temp;
  }, []);

  useFrame((state) => {
    const elapsedTime = state.clock.getElapsedTime();

    // Rotate core and shell at different speeds
    if (coreRef.current) {
      coreRef.current.rotation.y = elapsedTime * 0.25;
      coreRef.current.rotation.x = elapsedTime * 0.15;
    }
    if (shellRef.current) {
      shellRef.current.rotation.y = -elapsedTime * 0.12;
      shellRef.current.rotation.z = elapsedTime * 0.08;
    }

    // Spin orbiting rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = elapsedTime * 0.4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -elapsedTime * 0.3;
    }

    // Gentle floating of the entire group
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(elapsedTime * 0.5) * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 10]}>
      {/* Central Glowing Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00b0ff"
          emissiveIntensity={1.8}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>

      {/* Wireframe Outer Icosahedron Shell */}
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1.4, 2]} />
        <meshBasicMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Orbital Ring 1 (Tilted X) */}
      <group rotation={[Math.PI / 3, Math.PI / 6, 0]}>
        <mesh ref={ring1Ref}>
          <ringGeometry args={[1.8, 1.83, 64]} />
          <meshBasicMaterial
            color="#00f0ff"
            side={THREE.DoubleSide}
            transparent
            opacity={0.7}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Orbital Ring 2 (Tilted Y) */}
      <group rotation={[-Math.PI / 4, -Math.PI / 4, 0]}>
        <mesh ref={ring2Ref}>
          <ringGeometry args={[2.1, 2.12, 64]} />
          <meshBasicMaterial
            color="#ffffff"
            side={THREE.DoubleSide}
            transparent
            opacity={0.5}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Floating Particle Halo */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00f0ff"
          size={0.035}
          sizeAttenuation
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Subtle point light inside the object */}
      <pointLight color="#00f0ff" intensity={3} distance={8} decay={2} />
    </group>
  );
}
