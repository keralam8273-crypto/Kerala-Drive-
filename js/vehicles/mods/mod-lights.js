// File: js/vehicles/mods/mod-lights.js
import * as THREE from 'three';

export const HEADLIGHT_TINTS = [
  { id: 'warm', label: 'Halogen Warm', hex: 0xfff3b0 },
  { id: 'white', label: 'LED Xenon', hex: 0xf0f9ff },
  { id: 'amber', label: 'Fog Amber', hex: 0xf59e0b },
];

export const UNDERGLOW_COLORS = [
  { id: 'none', label: 'Off', hex: null },
  { id: 'cyan', label: 'Coastal Teal', hex: 0x06b6d4 },
  { id: 'amber', label: 'Warm Amber', hex: 0xf59e0b },
  { id: 'red', label: 'Crimson', hex: 0xef4444 },
  { id: 'green', label: 'Malabar Green', hex: 0x22c55e },
];

export function applyLightsMod(vehicleGroup, tintId, underglowId) {
  const tint = HEADLIGHT_TINTS.find((t) => t.id === tintId) || HEADLIGHT_TINTS[0];
  const ug = UNDERGLOW_COLORS.find((u) => u.id === underglowId) || UNDERGLOW_COLORS[0];
  const refs = vehicleGroup.userData?.lightRefs;
  if (refs) {
    refs.headMat.emissive.setHex(tint.hex);
    refs.beam.color.setHex(tint.hex);
  }
  if (vehicleGroup.userData.underglow) {
    vehicleGroup.remove(vehicleGroup.userData.underglow);
    vehicleGroup.userData.underglow = null;
  }
  if (ug.hex !== null) {
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.1, 4.2),
      new THREE.MeshBasicMaterial({ color: ug.hex, transparent: true, opacity: 0.42, depthWrite: false })
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = 0.06;
    vehicleGroup.add(plane);
    vehicleGroup.userData.underglow = plane;
  }
}
