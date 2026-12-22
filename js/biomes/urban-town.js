// File: js/biomes/urban-town.js
import * as THREE from 'three';

export const BIOME = {
  id: 'urban-town',
  name: 'Urban Town · പട്ടണം',
  shortName: 'Town',
  groundColor: 0x5c6368,
  groundCss: '#5c6368',
  fogColor: 0xb7d4e6,
  fogDensity: 0.0024,
  surfaceGrip: 1.02,
  rainDefault: 0.0,
  coastalWeight: 0.0,
  treeType: 'tropical',
  mapColor: '#9ca3af',
  buildingTypes: ['shop-2floor', 'commercial-glass', 'bus-stand', 'bus-stop', 'auto-stand', 'taxi-stand', 'hospital', 'police-station', 'fuel-station', 'ev-charger', 'org-district-hq', 'party-office'],
  populate(group, zStart, length, roadX, roadHalfW) {
    const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.88 });
    const curbMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.7 });
    for (const side of [-1, 1]) {
      const walk = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.2, length), sidewalkMat);
      walk.position.set(roadX + side * (roadHalfW + 1.8), 0.1, zStart + length / 2);
      walk.receiveShadow = true;
      group.add(walk);
      for (let z = 6; z < length; z += 10) {
        const curb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 4.5), curbMat);
        curb.position.set(roadX + side * (roadHalfW + 0.15), 0.12, zStart + z);
        group.add(curb);
      }
    }
  },
};
