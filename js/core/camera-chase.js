// File: js/core/camera-chase.js
import * as THREE from 'three';

const _desired = new THREE.Vector3();
const _target = new THREE.Vector3();

export function updateChaseCamera(camera, vehicleState, dt, tiltRoll = 0) {
  const { position, heading, speed, spec } = vehicleState;
  const dist = spec.chaseDist || 9.2;
  const height = spec.chaseHeight || 4.1;
  const lag = THREE.MathUtils.clamp(Math.abs(speed) * 0.025, 0, 1.5);

  _desired.set(
    position.x - Math.sin(heading) * (dist + lag),
    position.y + height + (spec.isBoat ? 1.4 : 0),
    position.z - Math.cos(heading) * (dist + lag)
  );

  _target.set(
    position.x + Math.sin(heading) * 10,
    position.y + (spec.length > 8 ? 2.4 : 1.45),
    position.z + Math.cos(heading) * 10
  );

  const lerpAmt = 1 - Math.exp(-8 * dt);
  camera.position.lerp(_desired, lerpAmt);

  // STRICT ZERO-ROLL DEFAULT: only lean horizon gently when optional Tilt-to-Steer is explicitly ON
  if (Math.abs(tiltRoll) > 0.0005) {
    camera.up.set(-Math.sin(tiltRoll), Math.cos(tiltRoll), 0);
  } else {
    camera.up.set(0, 1, 0);
  }
  camera.lookAt(_target);

  const targetFov = THREE.MathUtils.clamp(58 + Math.abs(speed) * 0.24, 58, 72);
  if (Math.abs(camera.fov - targetFov) > 0.05) {
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 1 - Math.exp(-4.5 * dt));
    camera.updateProjectionMatrix();
  }
}
