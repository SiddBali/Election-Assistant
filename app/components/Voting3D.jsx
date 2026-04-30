"use client";

import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';

// Animated ballot box with rotating base and opening lid
function BallotBox() {
  const baseRef = useRef();
  const lidRef = useRef();

  // Animate rotation and lid opening
  useFrame((state, delta) => {
    if (baseRef.current) {
      baseRef.current.rotation.y += delta * 0.3; // slow rotation
    }
    if (lidRef.current) {
      const t = (Math.sin(state.clock.getElapsedTime() * 0.8) + 1) / 2; // 0‑1
      lidRef.current.rotation.x = -Math.PI / 2 * t;
    }
  });

  return (
    <group>
      {/* Base */}
      <mesh ref={baseRef} castShadow receiveShadow>
        <boxGeometry args={[2, 1.5, 1]} />
        <meshStandardMaterial
          color="#3b82f6"
          metalness={0.4}
          roughness={0.6}
        />
      </mesh>
      {/* Lid */}
      <mesh
        ref={lidRef}
        position={[0, 0.75, 0]}
        rotation-x={-Math.PI / 2}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2.1, 0.1, 1.1]} />
        <meshStandardMaterial
          color="#2563eb"
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}

function Voting3D() {
  return (
    <div className="voting-3d-container glass-panel">
      <Canvas camera={{ position: [3, 2, 5], fov: 50 }} style={{ width: '100%', height: '300px' }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <Suspense fallback={<Html center>Loading...</Html>}>
          <BallotBox />
        </Suspense>
        <OrbitControls enableZoom={false} />
      </Canvas>
      <div className="voting-3d-caption">
        <h3>Vote with Confidence</h3>
        <p>Secure your ballot in a trusted box.</p>
      </div>
    </div>
  );
}

export default Voting3D;
