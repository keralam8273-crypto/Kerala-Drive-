// File: js/buildings/fuel-station.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildFuelStation() {
  const g = new THREE.Group();
  const canopy = new THREE.Mesh(
    new THREE.BoxGeometry(14, 1.0, 9),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 })
  );
  canopy.position.y = 5.4;
  canopy.castShadow = true;
  g.add(canopy);

  const tex = createSignTexture('fuel', 'FUEL STATION', 'പെട്രോൾ പമ്പ്', '#1e40af', '#fde047');
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(12, 0.9, 0.2), new THREE.MeshBasicMaterial({ map: tex }));
  fascia.position.set(0, 5.4, 4.55);
  g.add(fascia);

  const pillarMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
  for (const sx of [-4.5, 4.5]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.6, 5.4, 0.6), pillarMat);
    p.position.set(sx, 2.7, 0);
    const pump = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.9, 0.7), new THREE.MeshStandardMaterial({ color: 0x0284c7 }));
    pump.position.set(sx * 0.5, 0.95, 0);
    g.add(p, pump);
  }

  g.userData.radius = 9;
  g.userData.isFuel = true;
  return g;
}
