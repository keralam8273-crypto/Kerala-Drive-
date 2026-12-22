// File: js/biomes/mega-city.js
import * as THREE from 'three';

export const BIOME = {
  id: 'mega-city',
  name: 'Mega City · മഹാനഗരം',
  shortName: 'Mega City',
  groundColor: 0x454c54,
  groundCss: '#454c54',
  fogColor: 0x9ebcd4,
  fogDensity: 0.0028,
  surfaceGrip: 1.05,
  rainDefault: 0.0,
  coastalWeight: 0.0,
  treeType: 'tropical',
  mapColor: '#6b7280',
  buildingTypes: ['commercial-glass', 'hospital', 'police-station', 'airport', 'railway-amrit-bharat', 'ev-charger', 'org-district-hq', 'bus-stand'],
  populate(group, zStart, length, roadX, roadHalfW) {
    const towerMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.28, metalness: 0.65 });
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const h = 28 + ((i * 17 + Math.abs(Math.floor(zStart))) % 36);
        const tower = new THREE.Mesh(new THREE.BoxGeometry(16, h, 18), towerMat);
        tower.position.set(roadX + side * (roadHalfW + 38 + (i % 2) * 14), h / 2, zStart + 22 + i * 36);
        tower.castShadow = true;
        group.add(tower);
      }
    }
  },
};
