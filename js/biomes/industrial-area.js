// File: js/biomes/industrial-area.js
import * as THREE from 'three';

export const BIOME = {
  id: 'industrial-area',
  name: 'Industrial Area · വ്യവസായം',
  shortName: 'Industrial',
  groundColor: 0x5c6066,
  groundCss: '#5c6066',
  fogColor: 0xbec5cc,
  fogDensity: 0.0038,
  surfaceGrip: 1.0,
  rainDefault: 0.0,
  coastalWeight: 0.0,
  treeType: 'none',
  mapColor: '#64748b',
  buildingTypes: ['weighbridge', 'fuel-station', 'ev-charger', 'commercial-glass'],
  populate(group, zStart, length, roadX, roadHalfW) {
    const shedMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.72, metalness: 0.35 });
    const stackMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.8 });
    for (const side of [-1, 1]) {
      const wh = new THREE.Mesh(new THREE.BoxGeometry(22, 9, 28), shedMat);
      wh.position.set(roadX + side * (roadHalfW + 24), 4.5, zStart + 58);
      wh.castShadow = true;
      group.add(wh);
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.8, 22, 10), stackMat);
      stack.position.set(roadX + side * (roadHalfW + 34), 11, zStart + 82);
      group.add(stack);
    }
  },
};
