// File: js/core/camera-360.js
import * as THREE from 'three';

const _desired = new THREE.Vector3();
const _target = new THREE.Vector3();

export function createCamera360State() {
  return {
    yaw: 0,
    pitch: 0.26,
    distance: 11.5,
    dragging: false,
    lastX: 0,
    lastY: 0,
  };
}

export function attachCamera360Controls(domElement, state, is360Active) {
  domElement.addEventListener('pointerdown', (e) => {
    if (!is360Active()) return;
    state.dragging = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
  });

  window.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.yaw -= dx * 0.008;
    state.pitch = THREE.MathUtils.clamp(state.pitch + dy * 0.005, 0.06, 1.25);
  });

  window.addEventListener('pointerup', () => {
    state.dragging = false;
  });

  domElement.addEventListener('wheel', (e) => {
    if (!is360Active()) return;
    state.distance = THREE.MathUtils.clamp(state.distance + e.deltaY * 0.015, 5.5, 32);
  }, { passive: true });
}

export function updateCamera360(camera, vehicleState, state, dt) {
  const { position, heading, spec } = vehicleState;
  const r = state.distance + (spec.length > 9 ? 5 : 0);
  const angle = heading + Math.PI + state.yaw;
  const y = Math.sin(state.pitch) * r + 1.8;
  const h = Math.cos(state.pitch) * r;

  _desired.set(
    position.x + Math.sin(angle) * h,
    position.y + y,
    position.z + Math.cos(angle) * h
  );
  _target.set(position.x, position.y + 1.5, position.z);
  camera.position.lerp(_desired, 1 - Math.exp(-12 * dt));
  camera.up.set(0, 1, 0);
  camera.lookAt(_target);
}
