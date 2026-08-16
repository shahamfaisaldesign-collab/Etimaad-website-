'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// ========================================
// PARTICLE SYSTEM - Reusable Component
// ========================================
const ParticleField = React.forwardRef(
  ({ count = 2000, speed = 0.5, scale = 1, particleSize = 0.08 }, ref) => {
    const meshRef = useRef();
    const positionRef = useRef(new Float32Array(count * 3));
    const velocityRef = useRef(new Float32Array(count * 3));
    const targetRef = useRef(new Float32Array(count * 3));
    const groupRef = useRef();

    useEffect(() => {
      // Initialize particles randomly in a sphere
      const positions = positionRef.current;
      const velocities = velocityRef.current;
      const targets = targetRef.current;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        // Random positions in a sphere
        const radius = Math.random() * 30 * scale;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;

        positions[i3] = Math.sin(phi) * Math.cos(theta) * radius;
        positions[i3 + 1] = Math.cos(phi) * radius;
        positions[i3 + 2] = Math.sin(phi) * Math.sin(theta) * radius;

        // Target positions (same initially)
        targets[i3] = positions[i3];
        targets[i3 + 1] = positions[i3 + 1];
        targets[i3 + 2] = positions[i3 + 2];

        // Random velocities
        velocities[i3] = (Math.random() - 0.5) * 0.02;
        velocities[i3 + 1] = (Math.random() - 0.5) * 0.02;
        velocities[i3 + 2] = (Math.random() - 0.5) * 0.02;
      }

      if (meshRef.current) {
        meshRef.current.geometry.setAttribute(
          'position',
          new THREE.BufferAttribute(positions, 3)
        );
      }
    }, [count, scale]);

    useFrame((state) => {
      const positions = positionRef.current;
      const velocities = velocityRef.current;
      const targets = targetRef.current;

      // Update particle positions with attraction to targets
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;

        // Attraction to target
        const dx = targets[i3] - positions[i3];
        const dy = targets[i3 + 1] - positions[i3 + 1];
        const dz = targets[i3 + 2] - positions[i3 + 2];

        velocities[i3] += dx * 0.0005 * speed;
        velocities[i3 + 1] += dy * 0.0005 * speed;
        velocities[i3 + 2] += dz * 0.0005 * speed;

        // Damping
        velocities[i3] *= 0.99;
        velocities[i3 + 1] *= 0.99;
        velocities[i3 + 2] *= 0.99;

        // Update position
        positions[i3] += velocities[i3];
        positions[i3 + 1] += velocities[i3 + 1];
        positions[i3 + 2] += velocities[i3 + 2];

        // Keep within bounds
        const distSq =
          positions[i3] ** 2 +
          positions[i3 + 1] ** 2 +
          positions[i3 + 2] ** 2;
        if (distSq > 2000 * scale) {
          const dist = Math.sqrt(distSq);
          positions[i3] = (positions[i3] / dist) * 50 * scale;
          positions[i3 + 1] = (positions[i3 + 1] / dist) * 50 * scale;
          positions[i3 + 2] = (positions[i3 + 2] / dist) * 50 * scale;
        }
      }

      if (meshRef.current) {
        meshRef.current.geometry.attributes.position.needsUpdate = true;
      }
    });

    // Expose methods for external control
    React.useImperativeHandle(ref, () => ({
      setTargetPositions: (newTargets) => {
        const targets = targetRef.current;
        for (let i = 0; i < Math.min(newTargets.length, targets.length); i++) {
          targets[i] = newTargets[i];
        }
      },
      getPositions: () => positionRef.current.slice(),
    }));

    return (
      <group ref={groupRef}>
        <points ref={meshRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={positionRef.current}
              count={count}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={particleSize}
            color="#64b5f6"
            sizeAttenuation={true}
            fog={false}
            transparent={true}
            opacity={0.7}
          />
        </points>
      </group>
    );
  }
);

ParticleField.displayName = 'ParticleField';

// ========================================
// NETWORK NODE - Abstract Financial Node
// ========================================
const NetworkNode = ({
  position,
  label,
  size = 1,
  color = '#64b5f6',
  glowIntensity = 1,
}) => {
  const meshRef = useRef();
  const glowRef = useRef();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.0003;
      meshRef.current.rotation.y += 0.0005;
    }
  });

  return (
    <group position={position}>
      {/* Core node */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[size * 0.4, 4]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Glow shell */}
      <mesh ref={glowRef}>
        <icosahedronGeometry args={[size * 0.5, 4]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={glowIntensity * 0.2}
          transparent={true}
          opacity={0.15}
        />
      </mesh>

      {/* Label via DOM overlay (handled by parent) */}
    </group>
  );
};

// ========================================
// CINEMATIC CAMERA CONTROLLER
// ========================================
const CinematicCamera = ({ isActive = true, targetLook }) => {
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!isActive) return;

    const t = state.clock.getElapsedTime();

    // Slow cinematic movement forward into the network
    const moveForward = t * 0.15; // Very slow forward movement

    // Current camera position
    const baseZ = 35 - moveForward * 0.5;
    const baseX = 8 + moveForward * 0.3;
    const baseY = 10 + moveForward * 0.2;

    // Apply subtle mouse parallax
    const parallaxX = mouseRef.current.x * 3;
    const parallaxY = mouseRef.current.y * 2;

    camera.position.x = baseX + parallaxX;
    camera.position.y = baseY + parallaxY;
    camera.position.z = baseZ;

    // Look at center with slight dynamic targeting
    const lookX = mouseRef.current.x * 0.5;
    const lookY = mouseRef.current.y * 0.5;
    camera.lookAt(lookX, lookY, -20);
  });

  return null;
};

// ========================================
// DATA STREAM - Animated particles along path
// ========================================
const DataStream = ({ fromPosition, toPosition, particleCount = 50 }) => {
  const groupRef = useRef();
  const particleRefs = useRef([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Animate particles along the path
      const from = new THREE.Vector3(...fromPosition);
      const to = new THREE.Vector3(...toPosition);

      for (let i = 0; i < particleCount; i++) {
        if (!particleRefs.current[i]) {
          const mesh = new THREE.Mesh(
            new THREE.SphereGeometry(0.15, 8, 8),
            new THREE.MeshStandardMaterial({
              color: '#4db8ff',
              emissive: '#4db8ff',
              emissiveIntensity: 0.5,
            })
          );
          groupRef.current.add(mesh);
          particleRefs.current[i] = mesh;
        }

        const particle = particleRefs.current[i];
        const progress = ((t * 0.5 + (i / particleCount)) % 1.0);

        from.lerp(to, progress);
        particle.position.copy(from);
      }
    }
  });

  return <group ref={groupRef} />;
};

// ========================================
// NARRATIVE TEXT COMPONENT
// ========================================
const NarrativeText = ({ show = true }) => {
  const [visibleTexts, setVisibleTexts] = useState([]);

  useEffect(() => {
    if (!show) return;

    // First text appears after 2 seconds
    const timer1 = setTimeout(() => {
      setVisibleTexts(['money']);
    }, 2000);

    // Second text appears after 5 seconds
    const timer2 = setTimeout(() => {
      setVisibleTexts(['money', 'trust']);
    }, 5000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [show]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center pointer-events-none">
      {/* Text 1 */}
      <div
        className={`text-center transition-opacity duration-1000 ${
          visibleTexts.includes('money') ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white">
          Money moves fast.
        </h1>
      </div>

      {/* Text 2 */}
      <div
        className={`text-center transition-opacity duration-1000 mt-8 ${
          visibleTexts.includes('trust') ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <h2 className="text-5xl md:text-7xl font-light tracking-tight text-blue-300">
          Trust needs to move faster.
        </h2>
      </div>
    </div>
  );
};

// ========================================
// SCENE COMPONENT
// ========================================
const Scene = ({ onScroll }) => {
  const particleRef = useRef();
  const groupRef = useRef();
  const networkNodesRef = useRef([]);
  const [nodePositions, setNodePositions] = useState({
    bank_a: [-15, 5, 0],
    bank_b: [15, 5, 0],
    fintech: [-10, -10, 5],
    payment_network: [0, 0, 10],
    merchant: [10, -10, 5],
  });

  // Network connections
  const connections = [
    ['bank_a', 'payment_network'],
    ['bank_b', 'payment_network'],
    ['fintech', 'payment_network'],
    ['payment_network', 'merchant'],
  ];

  return (
    <group ref={groupRef}>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[20, 20, 20]}
        intensity={0.5}
        color="#ffffff"
      />
      <directionalLight
        position={[-20, -20, -20]}
        intensity={0.2}
        color="#4db8ff"
      />

      {/* Particle field */}
      <ParticleField ref={particleRef} count={2000} speed={0.8} scale={1.2} />

      {/* Network nodes */}
      {Object.entries(nodePositions).map(([key, pos]) => (
        <NetworkNode
          key={key}
          position={pos}
          label={key.toUpperCase().replace('_', ' ')}
          size={1.5}
          color="#64b5f6"
          glowIntensity={1}
        />
      ))}

      {/* Data streams between nodes */}
      {connections.map((conn, idx) => (
        <DataStream
          key={`stream-${idx}`}
          fromPosition={nodePositions[conn[0]]}
          toPosition={nodePositions[conn[1]]}
          particleCount={30}
        />
      ))}

      {/* Cinematic camera */}
      <CinematicCamera isActive={true} />
    </group>
  );
};

// ========================================
// MAIN APPLICATION
// ========================================
export default function EtimaadPhase1() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setScrollProgress(Math.min(scrolled / 1000, 1)); // Normalize to 0-1
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // The R3F canvas can mount before its ResizeObserver measurement settles
    // (dynamic ssr:false import) and get stuck at the default 300x150 size.
    // Nudging a resize shortly after mount forces it to re-measure.
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950">
      {/* 3D Canvas - Full screen, no controls */}
      <Canvas
        camera={{
          position: [8, 10, 35],
          fov: 60,
          near: 0.1,
          far: 2000,
        }}
        dpr={Math.min(window.devicePixelRatio, 1.5)} // Responsive DPR
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <color attach="background" args={['#000a14']} />

        {/* Fog for depth */}
        <fog attach="fog" args={['#000a14', 50, 150]} />

        <Scene onScroll={scrollProgress} />
      </Canvas>

      {/* Narrative Typography Overlay */}
      <NarrativeText show={true} />

      {/* Scroll indicator (subtle) */}
      <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 text-center pointer-events-none">
        <div className="text-xs text-white/40 animate-pulse">
          Scroll to continue →
        </div>
      </div>

      {/* Hidden scroll anchor spacer */}
      <div className="h-screen flex items-center justify-center bg-slate-950 opacity-0 pointer-events-none" />
    </div>
  );
}
