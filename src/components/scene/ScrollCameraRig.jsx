import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Smoothly moves and aims the camera along a path of waypoints as the
// page scrolls. `progress` is 0–1 (passed in from scroll position),
// `waypoints` is an array of { position: [x,y,z], lookAt: [x,y,z] }.
export default function ScrollCameraRig({ progressRef, waypoints }) {
  const tmpPos = useRef(new THREE.Vector3());
  const tmpLook = useRef(new THREE.Vector3());
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state) => {
    const progress = progressRef.current;
    const segments = waypoints.length - 1;
    const scaled = progress * segments;
    const idx = Math.min(segments - 1, Math.floor(scaled));
    const t = scaled - idx;

    const a = waypoints[idx];
    const b = waypoints[Math.min(segments, idx + 1)];

    // Smoothstep easing between waypoints, rather than linear, so motion
    // settles in and out of each crystal rather than feeling mechanical.
    const eased = t * t * (3 - 2 * t);

    tmpPos.current.set(
      THREE.MathUtils.lerp(a.position[0], b.position[0], eased),
      THREE.MathUtils.lerp(a.position[1], b.position[1], eased),
      THREE.MathUtils.lerp(a.position[2], b.position[2], eased)
    );

    tmpLook.current.set(
      THREE.MathUtils.lerp(a.lookAt[0], b.lookAt[0], eased),
      THREE.MathUtils.lerp(a.lookAt[1], b.lookAt[1], eased),
      THREE.MathUtils.lerp(a.lookAt[2], b.lookAt[2], eased)
    );

    state.camera.position.copy(tmpPos.current);
    // Smooth the look-at target itself too, so even rapid scroll doesn't
    // snap the view jarringly — softens the camera's aim over time.
    currentLook.current.lerp(tmpLook.current, 0.15);
    state.camera.lookAt(currentLook.current);
  });

  return null;
}
