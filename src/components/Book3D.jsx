import React, { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

export default function Book3D({ scale = 1.3 }) {
  const groupRef = useRef()
  const coverTexture = useTexture('/book-cover.png')

  useEffect(() => {
    if (coverTexture) {
      coverTexture.colorSpace = THREE.SRGBColorSpace
      coverTexture.anisotropy = 16
      coverTexture.generateMipmaps = true
      coverTexture.minFilter = THREE.LinearMipmapLinearFilter
      coverTexture.magFilter = THREE.LinearFilter
      coverTexture.needsUpdate = true
    }
  }, [coverTexture])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.35 + 0.2
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.08
  })

  const coverMat = new THREE.MeshStandardMaterial({ color: '#F5F1EA', roughness: 0.3, metalness: 0.1 })
  const spineMat = new THREE.MeshStandardMaterial({ color: '#C9964A', roughness: 0.2, metalness: 0.3 })
  const pageMat  = new THREE.MeshStandardMaterial({ color: '#FAFAF8', roughness: 0.8, metalness: 0 })
  
  const frontCoverMat = new THREE.MeshBasicMaterial({ 
    map: coverTexture,
    color: '#ffffff'
  })

  const W = 1.5, H = 2.0, D = 0.22

  return (
    <group ref={groupRef} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[W - 0.04, H - 0.02, D - 0.04]} />
        <primitive object={pageMat} attach="material" />
      </mesh>

      <mesh position={[0, 0, D / 2 + 0.01]}>
        <boxGeometry args={[W, H, 0.02]} />
        <primitive object={coverMat} attach="material-0" />
        <primitive object={coverMat} attach="material-1" />
        <primitive object={coverMat} attach="material-2" />
        <primitive object={coverMat} attach="material-3" />
        <primitive object={frontCoverMat} attach="material-4" />
        <primitive object={coverMat} attach="material-5" />
      </mesh>

      <mesh position={[0, 0, -D / 2 - 0.01]}>
        <boxGeometry args={[W, H, 0.02]} />
        <primitive object={coverMat} attach="material" />
      </mesh>

      <mesh position={[-W / 2 - 0.015, 0, 0]}>
        <boxGeometry args={[0.03, H, D + 0.04]} />
        <primitive object={spineMat} attach="material" />
      </mesh>
    </group>
  )
}
