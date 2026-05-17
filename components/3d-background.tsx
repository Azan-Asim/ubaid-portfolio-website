'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, PerspectiveCamera } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  const lightRef = useRef<THREE.Light>(null)
  const [time, setTime] = useState(0)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.0005
      meshRef.current.rotation.y += 0.0008
      
      const scaleVariation = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      meshRef.current.scale.set(scaleVariation, scaleVariation, scaleVariation)
    }

    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.3) * 10
      lightRef.current.position.z = Math.cos(state.clock.elapsedTime * 0.3) * 10
    }
  })

  return (
    <>
      <PerspectiveCamera position={[0, 0, 8]} makeDefault />
      
      <ambientLight intensity={0.4} color="#6366f1" />
      <pointLight
        ref={lightRef}
        position={[10, 10, 10]}
        intensity={2}
        color="#a78bfa"
        decay={2}
      />
      <pointLight
        position={[-10, -10, -10]}
        intensity={1}
        color="#7c3aed"
        decay={2}
      />

      <Sphere args={[3, 64, 64]} ref={meshRef} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#5b21b6"
          metalness={0.7}
          roughness={0.2}
          emissive="#7c3aed"
          emissiveIntensity={0.3}
        />
      </Sphere>

      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[3.3, 32, 32]} />
        <meshBasicMaterial
          color="#a78bfa"
          transparent
          opacity={0.05}
          wireframe
        />
      </mesh>
    </>
  )
}

export function ThreeDBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <Canvas
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <AnimatedSphere />
      </Canvas>
      
      {/* Gradient overlay for smooth integration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
    </div>
  )
}
