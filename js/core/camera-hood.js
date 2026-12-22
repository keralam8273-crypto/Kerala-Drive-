// File: js/core/camera-hood.js
import * as THREE from 'three';

const _pos = new THREE.Vector3();
const _look = new THREE.Vector3();
const _fwd = new THREE.Vector3();

export function updateHoodCamera(camera, vehicleState, dt) {
  const { position, heading, speed, spec } = vehicleState;
  const h = spec.hoodHeight || 1.45;
  const off = spec.hoodOffset || 0.7;

  _fwd.set(Math.sin(heading), 0, Math.cos(heading));
  _pos.set(
    position.x + _fwd.x * off,
    position.y + h,
    position.z + _fwd.z * off
  );
  _look.set(
    position.x + _fwd.x * 36,
    position.y + h - 0.18,
    position.z + _fwd.z * 36
  );

  camera.position.lerp(_pos, 1 - Math.exp(-18 * dt));
  camera.lookAt(_look);

  const targetFov = THREE.MathUtils.clamp(62 + Math.abs(speed) * 0.25, 62, 78);
  camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 1 - Math.exp(-5 * dt));
  camera.updateProjectionMatrix();
}
