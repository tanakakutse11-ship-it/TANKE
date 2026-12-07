




import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, Text, Torus } from '@react-three/drei'
import * as THREE from 'three'

function AnimatedLogo() {
  const logo = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (logo.current) {
      logo.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.35) * 0.07
    }

    if (ring.current) {
      ring.current.rotation.z += delta * 0.12
    }
  })

  return (
    <>
      <Float
        speed={0.8}
        floatIntensity={0.1}
        rotationIntensity={0.025}
      >
        <group ref={logo}>
          <Text
            fontSize={1.5}
            letterSpacing={0.025}
            anchorX="center"
            anchorY="middle"
            position={[0, 0, 0.25]}
            outlineWidth={0.012}
            outlineColor="#a56bff"
            maxWidth={5.5}
          >
            TANKE
            <meshPhysicalMaterial
              color="#b982ff"
              metalness={0.8}
              roughness={0.2}
              clearcoat={1}
              clearcoatRoughness={0.12}
              emissive="#5720a5"
              emissiveIntensity={0.35}
            />
          </Text>
        </group>
      </Float>

      <Torus
        ref={ring}
        args={[2.25, 0.012, 16, 120]}
        rotation={[0.65, 0.25, 0]}
        position={[0, 0, -0.35]}
      >
        <meshStandardMaterial
          color="#8738d6"
          metalness={1}
          roughness={0.25}
          emissive="#6120a8"
          emissiveIntensity={0.55}
        />
      </Torus>

      <Sparkles
        count={28}
        scale={[5.2, 2.4, 1.2]}
        size={1.5}
        speed={0.2}
        color="#bd91ff"
      />
    </>
  )
}

export default function Tanke3D() {
  return (
    <div className="tanke-3d-scene">
      <div className="tanke-3d-glow" />

      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 4, 5]} intensity={3} />
        <pointLight
          position={[-3, -1, 3]}
          color="#963cff"
          intensity={16}
        />
        <pointLight
          position={[3, 2, 4]}
          color="#ffffff"
          intensity={6}
        />
        <AnimatedLogo />
      </Canvas>
    </div>
  )
}
