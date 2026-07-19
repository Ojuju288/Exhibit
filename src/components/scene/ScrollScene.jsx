import { useRef, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import Crystal from './Crystal';
import ParticleField from './ParticleField';
import ScrollCameraRig from './ScrollCameraRig';

// Each "station" the camera visits as you scroll. Position is where the
// camera sits, lookAt is what it's aimed at (the crystal for that project).
// Spaced along -z so scrolling reads as moving "into" the scene.
export function buildWaypoints(projects) {
  const waypoints = [
    // Opening waypoint: pulled back, looking at the first crystal
    { position: [0, 0.5, 6], lookAt: [0, 0, 0] },
  ];
  projects.forEach((_, i) => {
    const z = -i * 8;
    waypoints.push({ position: [i % 2 === 0 ? -1.5 : 1.5, 0.3, z + 4], lookAt: [0, 0, z] });
  });
  // Closing waypoint: pull back out past the last crystal
  const lastZ = -((projects.length - 1) * 8);
  waypoints.push({ position: [0, 1, lastZ - 6], lookAt: [0, 0, lastZ - 10] });
  return waypoints;
}

export default function ScrollScene({ projects, progressRef, focusedIndex }) {
  const waypoints = useMemo(() => buildWaypoints(projects), [projects]);

  return (
    <Canvas
      camera={{ position: [0, 0.5, 6], fov: 50, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: false }}
      dpr={[1, 1.75]}
    >
      <color attach="background" args={['#050810']} />
      <fog attach="fog" args={['#050810', 8, 38]} />

      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 8, 5]} intensity={0.4} color="#9bbdfb" />

      <ScrollCameraRig progressRef={progressRef} waypoints={waypoints} />
      <ParticleField count={350} depth={projects.length * 8 + 20} />

      {projects.map((project, i) => (
        <Crystal
          key={project.id}
          position={[0, 0, -i * 8]}
          color={project.color}
          scale={1.4}
          focused={i === focusedIndex}
        />
      ))}
    </Canvas>
  );
}
