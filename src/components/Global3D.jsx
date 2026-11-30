import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles, Float } from '@react-three/drei'
import * as THREE from 'three'

function AbstractShapes() {
  const groupRef = useRef()
  
  useFrame((state, delta) => {
    groupRef.current.rotation.x += delta * 0.05
    groupRef.current.rotation.y += delta * 0.08
  })

  return (
    <group ref={groupRef} position={[0, 0, -10]}>
      {/* Abstract floating pyramid representing the concepts */}
      <Float speed={1} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[4, 2, -5]}>
          <coneGeometry args={[2, 3, 4]} />
          <meshStandardMaterial color="#C9964A" roughness={0.4} metalness={0.6} wireframe opacity={0.15} transparent />
        </mesh>
      </Float>
      
      {/* Another distant shape */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[-5, -3, -8]}>
          <octahedronGeometry args={[3]} />
          <meshStandardMaterial color="#A4A89C" roughness={0.2} metalness={0.8} wireframe opacity={0.1} transparent />
        </mesh>
      </Float>
    </group>
  )
}

export default function Global3D() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} />
        
        {/* Golden dust particles to make the scene feel magical and premium */}
        <Sparkles count={400} scale={25} size={3} speed={0.2} opacity={0.2} color="#C9964A" />
        <Sparkles count={200} scale={20} size={5} speed={0.1} opacity={0.1} color="#ffffff" />
        
        <AbstractShapes />
      </Canvas>
    </div>
  )
}
