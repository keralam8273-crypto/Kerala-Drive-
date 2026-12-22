// File: js/biomes/desert.js
import * as THREE from 'three';

export const BIOME = {
  id: 'desert',
  name: 'Desert / Canyon · മരുഭൂമി',
  shortName: 'Desert',
  groundColor: 0xd9a863,
  groundCss: '#d9a863',
  fogColor: 0xe8c996,
  fogDensity: 0.0031,
  surfaceGrip: 0.86,
  rainDefault: 0.0,
  coastalWeight: 0.0,
  treeType: 'cactus',
  mapColor: '#eab308',
  buildingTypes: ['fuel-station', 'ev-charger', 'shop-2floor'],
  populate(group, zStart, length, roadX, roadHalfW) {
    const duneMat = new THREE.MeshStandardMaterial({ color: 0xe2b670, roughness: 0.96 });
    const mesaMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.92 });
    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const dune = new THREE.Mesh(new THREE.ConeGeometry(16 + (i % 3) * 6, 8 + (i % 2) * 5, 8), duneMat);
      dune.position.set(roadX + side * (roadHalfW + 32 + i * 4), 2.5, zStart + 18 + i * 18);
      group.add(dune);
    }
    if (Math.abs(Math.floor(zStart / length)) % 3 === 0) {
      const mesa = new THREE.Mesh(new THREE.CylinderGeometry(14, 22, 24, 7), mesaMat);
      mesa.position.set(roadX + roadHalfW + 58, 12, zStart + 60);
      group.add(mesa);
    }
  },
};
