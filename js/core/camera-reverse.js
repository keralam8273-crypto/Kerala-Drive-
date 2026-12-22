// File: js/core/camera-reverse.js
// Real smooth rear-facing 3D camera — rotates actual Three.js camera backward when reversing (zero fake overlay, strictly level)
import * as THREE from 'three';

const _revPos = new THREE.Vector3();
const _revLook = new THREE.Vector3();
let blend = 0;

export function updateRealReverseCamera(camera, vehicleState, isReversingActive, dt) {
  const targetBlend = isReversingActive ? 1 : 0;
  blend += (targetBlend - blend) * (1 - Math.exp(-5.5 * dt));
  if (blend < 0.01) {
    blend = 0;
    return false;
  }

  const { position, heading, spec } = vehicleState;
  const fwdX = Math.sin(heading);
  const fwdZ = Math.cos(heading);
  const backOffset = (spec.length || 4.6) * 0.5 + 1.8;
  const camHeight = Math.max(2.6, (spec.height || 1.5) + 1.4);

  // Place real camera just ahead of vehicle looking smoothly backward past the roof down the rear road
  _revPos.set(
    position.x + fwdX * backOffset,
    position.y + camHeight,
    position.z + fwdZ * backOffset
  );
  _revLook.set(
    position.x - fwdX * 26,
    position.y + 1.0,
    position.z - fwdZ * 26
  );

  // Blend smoothly from the current forward camera position while keeping horizon 100% level
  camera.position.lerp(_revPos, Math.min(1, blend * (1 - Math.exp(-8 * dt)) + (targetBlend === 1 ? 0.14 : 0)));
  camera.up.set(0, 1, 0);
  camera.lookAt(_revLook);
  return true;
}

export function isReverseCameraActive() {
  return blend > 0.05;
}
