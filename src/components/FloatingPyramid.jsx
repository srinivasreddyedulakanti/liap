import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

export default function FloatingPyramid() {
  const groupRef = useRef()

  useFrame((state, delta) => {
    // Slow, elegant rotation
    groupRef.current.rotation.y += delta * 0.15
  })

  return (
    <group ref={groupRef} scale={0.4} position={[0, 0, 0]}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
        {/* Tier 1: Mindset (Top) */}
        <mesh position={[0, 2.2, 0]}>
          <boxGeometry args={[1.8, 0.6, 1.8]} />
          <meshStandardMaterial color="#EAB308" roughness={0.2} metalness={0.8} />
        </mesh>
      </Float>
      
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5}>
        {/* Tier 2: System (LOS) */}
        <mesh position={[0, 1.0, 0]}>
          <boxGeometry args={[3.0, 0.7, 3.0]} />
          <meshStandardMaterial color="#A8A29E" roughness={0.3} metalness={0.5} />
        </mesh>
      </Float>

      <Float speed={2.5} rotationIntensity={0.15} floatIntensity={0.8}>
        {/* Tier 3: Cycle (LPC) */}
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[4.2, 0.8, 4.2]} />
          <meshStandardMaterial color="#0D9488" roughness={0.4} metalness={0.3} />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.05} floatIntensity={0.3}>
        {/* Tier 4: Execution (L-WoW) */}
        <mesh position={[0, -1.7, 0]}>
          <boxGeometry args={[5.4, 0.9, 5.4]} />
          <meshStandardMaterial color="#1E3A8A" roughness={0.6} metalness={0.1} />
        </mesh>
      </Float>
    </group>
  )
}
