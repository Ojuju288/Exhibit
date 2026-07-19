import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

// A faceted crystal "gem" — built from an icosahedron (gives the
// many-faceted look without needing a custom model file) with an
// emissive glow and slow ambient rotation. Each project gets one of
// these, positioned along the scroll path, colored per category.
export default function Crystal({ position, color = '#3b82f6', scale = 1, focused = false }) {
  const meshRef = useRef(null);
  const innerGlowRef = useRef(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Gentle ambient rotation always running, speeds up slightly when focused
      meshRef.current.rotation.y += delta * (focused ? 0.25 : 0.08);
      meshRef.current.rotation.x += delta * 0.03;
    }
    if (innerGlowRef.current) {
      // Subtle pulsing glow, more pronounced when this crystal is in focus
      const pulse = Math.sin(state.clock.elapsedTime * 1.5) * 0.1 + 0.9;
      const targetScale = focused ? pulse * 1.05 : pulse * 0.85;
      innerGlowRef.current.scale.setScalar(targetScale);
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Outer faceted shell */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.1}
          roughness={0.15}
          transmission={0.85}
          thickness={1.5}
          ior={1.4}
          emissive={color}
          emissiveIntensity={focused ? 0.6 : 0.25}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Inner glow core */}
      <mesh ref={innerGlowRef}>
        <icosahedronGeometry args={[0.5, 0]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} />
      </mesh>

      {/* Point light so the crystal actually illuminates nearby fog/particles */}
      <pointLight color={color} intensity={focused ? 8 : 2} distance={6} decay={2} />
    </group>
  );
}
