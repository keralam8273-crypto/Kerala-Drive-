// File: js/core/camera-chase.js
import * as THREE from 'three';

const _desired = new THREE.Vector3();
const _target = new THREE.Vector3();

export function updateChaseCamera(camera, vehicleState, dt) {
  const { position, heading, speed, steerAngle, spec } = vehicleState;
  const dist = spec.chaseDist || 9.2;
  const height = spec.chaseHeight || 4.1;
  const lag = THREE.MathUtils.clamp(speed * 0.03, 0, 1.8);

  _desired.set(
    position.x - Math.sin(heading) * (dist + lag),
    position.y + height + (spec.isBoat ? 1.4 : 0),
    position.z - Math.cos(heading) * (dist + lag)
  );

  _target.set(
    position.x + Math.sin(heading) * 9,
    position.y + (spec.length > 8 ? 2.4 : 1.5),
    position.z + Math.cos(heading) * 9
  );

  const lerpAmt = 1 - Math.exp(-8 * dt);
  camera.position.lerp(_desired, lerpAmt);
  camera.lookAt(_target);

  const targetFov = THREE.MathUtils.clamp(60 + Math.abs(speed) * 0.28, 60, 76);
  camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 1 - Math.exp(-4.5 * dt));
  camera.updateProjectionMatrix();
  camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, -steerAngle * 0.035 * Math.min(1, Math.abs(speed) / 25), lerpAmt);
}
