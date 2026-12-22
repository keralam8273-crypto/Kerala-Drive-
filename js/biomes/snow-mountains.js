// File: js/biomes/snow-mountains.js
import * as THREE from 'three';

export const BIOME = {
  id: 'snow-mountains',
  name: 'Snow Mountains · മഞ്ഞുമല',
  shortName: 'Snow Peaks',
  groundColor: 0xe2ecf5,
  groundCss: '#d5e4f0',
  fogColor: 0xdbe8f5,
  fogDensity: 0.0044,
  surfaceGrip: 0.62, // reduced icy tire grip
  rainDefault: 0.0,
  snowDefault: true,
  coastalWeight: 0.0,
  treeType: 'pine',
  mapColor: '#f1f5f9',
  buildingTypes: ['shop-2floor', 'fuel-station'],
  populate(group, zStart, length, roadX, roadHalfW) {
    const peakMat = new THREE.MeshStandardMaterial({ color: 0xeef6fc, roughness: 0.85 });
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.92 });
    for (let i = 0; i < 4; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const peak = new THREE.Mesh(new THREE.ConeGeometry(28, 46 + (i % 2) * 18, 6), i % 2 === 0 ? peakMat : rockMat);
      peak.position.set(roadX + side * (roadHalfW + 56), 20, zStart + 24 + i * 28);
      group.add(peak);
    }
  },
};
