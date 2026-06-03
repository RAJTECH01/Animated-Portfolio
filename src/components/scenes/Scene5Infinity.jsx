import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Scene5Infinity() {
  const groupRef = useRef();
  const pointsRef = useRef();
  const ringsRef = useRef([]);

  const particleCount = 3000;

  // Pre-generate particles path parameters
  const particlesData = useMemo(() => {
    const data = [];
    for (let i = 0; i < particleCount; i++) {
      const t = Math.random() * Math.PI * 2;
      const speed = 0.05 + Math.random() * 0.15;
      
      // Dispersion noise around path coordinates
      const noise = 0.18;
      const nx = (Math.random() - 0.5) * noise;
      const ny = (Math.random() - 0.5) * noise;
      const nz = (Math.random() - 0.5) * noise;

      data.push({ t, speed, nx, ny, nz });
    }
    return data;
  }, [particleCount]);

  const particlesPosition = useMemo(() => new Float32Array(particleCount * 3), []);

  // Color mix of Cyan and Purple
  const particlesColor = useMemo(() => {
    const colors = new Float32Array(particleCount * 3);
    const colorA = new THREE.Color('#00f0ff');
    const colorB = new THREE.Color('#bd00ff');
    for (let i = 0; i < particleCount; i++) {
      const mix = Math.random();
      const col = colorA.clone().lerp(colorB, mix);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    return colors;
  }, [particleCount]);

  // Rings parameters
  const ringCount = 3;
  const ringsRefData = useMemo(() => {
    return Array.from({ length: ringCount }).map((_, i) => ({
      scaleDelay: i * 1.5,
      maxScale: 6.5
    }));
  }, [ringCount]);

  useFrame((state) => {
    const elapsedTime = state.clock.getElapsedTime();
    const delta = state.delta;

    // Calculate Lemniscate trajectory at current state time
    const a = 2.8; // Radius parameter
    for (let i = 0; i < particleCount; i++) {
      const p = particlesData[i];
      p.t += p.speed * delta;
      if (p.t > Math.PI * 2) {
        p.t -= Math.PI * 2;
      }

      // Bernoulli Lemniscate equations:
      const denom = 1 + Math.sin(p.t) * Math.sin(p.t);
      const x = (a * Math.cos(p.t)) / denom + p.nx;
      const y = (a * Math.sin(p.t) * Math.cos(p.t)) / denom + p.ny;
      const z = Math.sin(2 * p.t) * 0.75 + p.nz;

      particlesPosition[i * 3] = x;
      particlesPosition[i * 3 + 1] = y;
      particlesPosition[i * 3 + 2] = z;
    }

    if (pointsRef.current) {
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Pulse concentric rings scale and fade opacity
    ringsRef.current.forEach((ring, i) => {
      if (ring) {
        const ringData = ringsRefData[i];
        const life = (elapsedTime + ringData.scaleDelay) % 4.5;
        const scale = 1.0 + (life / 4.5) * ringData.maxScale;
        const opacity = Math.max(0, 1.0 - life / 4.5) * 0.35;
        
        ring.scale.set(scale, scale, 1);
        ring.material.opacity = opacity;
      }
    });

    // Slow ambient rotation of system
    if (groupRef.current) {
      groupRef.current.rotation.z = elapsedTime * 0.04;
      groupRef.current.rotation.y = elapsedTime * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -45]}>
      {/* Lemniscate particle core */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlesPosition, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particlesColor, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Expanding Concentric Waves */}
      {ringsRefData.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (ringsRef.current[i] = el)}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.9, 0.915, 64]} />
          <meshBasicMaterial
            color="#00f0ff"
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Internal dual lighting setup */}
      <pointLight color="#00f0ff" intensity={2} distance={10} decay={2} position={[-2, 0, 0]} />
      <pointLight color="#bd00ff" intensity={2} distance={10} decay={2} position={[2, 0, 0]} />
    </group>
  );
}
