// File: js/biomes/heritage-zone.js
import * as THREE from 'three';

export const BIOME = {
  id: 'heritage-zone',
  name: 'Heritage Zone · പൈതൃകം',
  shortName: 'Heritage',
  groundColor: 0x7c6a4b,
  groundCss: '#7c6a4b',
  fogColor: 0xe3d5bc,
  fogDensity: 0.0026,
  surfaceGrip: 0.98,
  rainDefault: 0.0,
  coastalWeight: 0.0,
  treeType: 'tropical',
  mapColor: '#b45309',
  buildingTypes: ['nalukettu', 'temple', 'church', 'mosque', 'shop-2floor'],
  populate(group, zStart, length, roadX, roadHalfW) {
    const fortMat = new THREE.MeshStandardMaterial({ color: 0x7f3d28, roughness: 0.94 });
    for (const side of [-1, 1]) {
      const fort = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.2, length * 0.55), fortMat);
      fort.position.set(roadX + side * (roadHalfW + 12), 1.6, zStart + length * 0.5);
      fort.castShadow = true;
      group.add(fort);
    }
  },
};
