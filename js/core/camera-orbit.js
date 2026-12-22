// File: js/core/camera-orbit.js
import * as THREE from 'three';

const _target = new THREE.Vector3();
const _desired = new THREE.Vector3();

export function createOrbitCameraState() {
  return { yaw: 0.75, pitch: 0.32, distance: 13.5, autoSpin: false, followHeading: true };
}

export function updateOrbitCamera(camera, vehicleState, orbitState, dt) {
  if (orbitState.autoSpin) {
    orbitState.yaw += dt * 0.25;
  }
  const { position, spec } = vehicleState;
  const dist = Math.max(6, Math.min(34, orbitState.distance + (spec.length > 9 ? 5 : 0)));
  const y = Math.sin(orbitState.pitch) * dist;
  const h = Math.cos(orbitState.pitch) * dist;
  const worldYaw = orbitState.followHeading === false ? orbitState.yaw : orbitState.yaw + vehicleState.heading;

  _desired.set(
    position.x + Math.sin(worldYaw) * h,
    position.y + Math.max(1.8, y + 1.5),
    position.z + Math.cos(worldYaw) * h
  );

  _target.set(position.x, position.y + 1.6, position.z);
  camera.position.lerp(_desired, 1 - Math.exp(-10 * dt));
  camera.up.set(0, 1, 0);
  camera.lookAt(_target);
}
