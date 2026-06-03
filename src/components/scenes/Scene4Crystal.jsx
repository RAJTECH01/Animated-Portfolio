import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Scene4Crystal() {
  const crystalRef = useRef();
  const shellRef = useRef();
  const groupRef = useRef();
  const satRefs = useRef([]);

  const satCount = 8;
  const satsData = useMemo(() => {
    const data = [];
    for (let i = 0; i < satCount; i++) {
      data.push({
        angleOffset: (i * Math.PI * 2) / satCount,
        speed: 0.8 + Math.random() * 0.4,
        radius: 1.3 + Math.random() * 0.3,
        scale: 0.12 + Math.random() * 0.08,
        yPhase: Math.random() * Math.PI
      });
    }
    return data;
  }, [satCount]);

  // Exploding particles
  const particleCount = 250;
  const particleData = useMemo(() => {
    const data = [];
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const dirX = Math.sin(phi) * Math.cos(theta);
      const dirY = Math.sin(phi) * Math.sin(theta);
      const dirZ = Math.cos(phi);

      data.push({
        dir: new THREE.Vector3(dirX, dirY, dirZ),
        speed: 0.5 + Math.random() * 1.5,
        distance: Math.random() * 2.0 // Start at random distances
      });
    }
    return data;
  }, []);

  const particlesPosition = useMemo(() => new Float32Array(particleCount * 3), []);

  useFrame((state) => {
    const elapsedTime = state.clock.getElapsedTime();

    // Rotate main crystal core
    if (crystalRef.current) {
      crystalRef.current.rotation.y = elapsedTime * 0.35;
      crystalRef.current.rotation.x = elapsedTime * 0.2;
    }
    if (shellRef.current) {
      shellRef.current.rotation.y = -elapsedTime * 0.2;
      shellRef.current.rotation.x = -elapsedTime * 0.15;
    }

    // Orbit satellites in wavy trajectory
    satsData.forEach((sat, i) => {
      const mesh = satRefs.current[i];
      if (mesh) {
        const angle = elapsedTime * sat.speed + sat.angleOffset;
        const x = Math.cos(angle) * sat.radius;
        const z = Math.sin(angle) * sat.radius;
        const y = Math.sin(elapsedTime * 2.5 + sat.yPhase) * 0.25;
        mesh.position.set(x, y, z);
        mesh.rotation.y = elapsedTime * 2;
        mesh.rotation.x = elapsedTime;
      }
    });

    // Expand exploding particles
    for (let i = 0; i < particleCount; i++) {
      const p = particleData[i];
      p.distance += state.delta * p.speed;
      if (p.distance > 3.0) {
        p.distance = 0; // Reset to core
      }
      const pos = p.dir.clone().multiplyScalar(p.distance);
      particlesPosition[i * 3] = pos.x;
      particlesPosition[i * 3 + 1] = pos.y;
      particlesPosition[i * 3 + 2] = pos.z;
    }

    // Floating animation
    if (groupRef.current) {
      groupRef.current.position.y = 0.8 + Math.sin(elapsedTime * 0.6) * 0.12;
    }
  });

  const pointsRef = useRef();

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[-2.2, 0.8, -30]}>
      {/* Refractive central crystal */}
      <mesh ref={crystalRef}>
        <octahedronGeometry args={[0.7]} />
        <meshStandardMaterial
          color="#bd00ff"
          emissive="#6a00ba"
          emissiveIntensity={1.5}
          roughness={0.15}
          metalness={0.85}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh ref={shellRef}>
        <octahedronGeometry args={[0.72]} />
        <meshBasicMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Satellites */}
      {satsData.map((sat, i) => (
        <mesh
          key={i}
          ref={(el) => (satRefs.current[i] = el)}
          scale={[sat.scale, sat.scale, sat.scale]}
        >
          <octahedronGeometry args={[1]} />
          <meshStandardMaterial
            color="#00f0ff"
            emissive="#00b0ff"
            emissiveIntensity={1.3}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      ))}

      {/* Exploding particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlesPosition, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#bd00ff"
          size={0.03}
          sizeAttenuation
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Purple internal glow light */}
      <pointLight color="#bd00ff" intensity={2.5} distance={8} decay={2} />
    </group>
  );
}
