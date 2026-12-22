// File: js/biomes/farmland.js
import * as THREE from 'three';

export const BIOME = {
  id: 'farmland',
  name: 'Farmland · കൃഷിയിടം',
  shortName: 'Farmland',
  groundColor: 0x6f9937,
  groundCss: '#6f9937',
  fogColor: 0xc2e3f0,
  fogDensity: 0.0019,
  surfaceGrip: 0.94,
  rainDefault: 0.0,
  coastalWeight: 0.0,
  treeType: 'tropical',
  mapColor: '#4ade80',
  buildingTypes: ['shop-2floor', 'ration-shop', 'bus-stop', 'nalukettu'],
  populate(group, zStart, length, roadX, roadHalfW) {
    const baleMat = new THREE.MeshStandardMaterial({ color: 0xd4a346, roughness: 0.95 });
    const barnMat = new THREE.MeshStandardMaterial({ color: 0x8b2f24, roughness: 0.85 });
    for (let i = 0; i < 6; i++) {
      const bale = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 1.4, 10), baleMat);
      bale.rotation.z = Math.PI / 2;
      bale.position.set(roadX + (i % 2 === 0 ? -1 : 1) * (roadHalfW + 14 + (i % 3) * 4), 1.0, zStart + 18 + i * 16);
      group.add(bale);
    }
    if (Math.abs(Math.floor(zStart / length)) % 2 === 0) {
      const barn = new THREE.Mesh(new THREE.BoxGeometry(11, 6.2, 16), barnMat);
      barn.position.set(roadX + roadHalfW + 26, 3.1, zStart + 58);
      group.add(barn);
    }
  },
};
