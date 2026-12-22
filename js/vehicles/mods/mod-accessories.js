// File: js/vehicles/mods/mod-accessories.js
import * as THREE from 'three';

export const ROOF_ACCESSORIES = [
  { id: 'none', label: 'None' },
  { id: 'rack', label: 'Roof Luggage Rack' },
  { id: 'lightbar', label: 'Off-Road LED Bar' },
  { id: 'beacon', label: 'Warning Beacon' },
];

export function applyAccessoryMod(vehicleGroup, accessoryId, roofY = 1.65) {
  if (vehicleGroup.userData.accessoryGroup) {
    vehicleGroup.remove(vehicleGroup.userData.accessoryGroup);
    vehicleGroup.userData.accessoryGroup = null;
  }
  if (accessoryId === 'none') return;
  const g = new THREE.Group();
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.7 });

  if (accessoryId === 'rack') {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.12, 1.8), darkMat);
    base.position.y = roofY + 0.12;
    g.add(base);
  } else if (accessoryId === 'lightbar') {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 0.16), darkMat);
    bar.position.set(0, roofY + 0.1, 0.4);
    const lens = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.06, 0.04),
      new THREE.MeshBasicMaterial({ color: 0xfef9c3 })
    );
    lens.position.set(0, roofY + 0.1, 0.49);
    g.add(bar, lens);
  } else if (accessoryId === 'beacon') {
    const b = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.18, 0.22, 12),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.9 })
    );
    b.position.y = roofY + 0.14;
    g.add(b);
  }
  vehicleGroup.add(g);
  vehicleGroup.userData.accessoryGroup = g;
}
