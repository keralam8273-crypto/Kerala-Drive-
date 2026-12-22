// File: js/biomes/hill-station.js
import * as THREE from 'three';

export const BIOME = {
  id: 'hill-station',
  name: 'Hill Station · മൂന്നാർ',
  shortName: 'Hill Station',
  groundColor: 0x2f6b35,
  groundCss: '#2f6b35',
  fogColor: 0xcbdce3,
  fogDensity: 0.0068,
  surfaceGrip: 0.94,
  rainDefault: 0.25,
  coastalWeight: 0.0,
  treeType: 'pine',
  mapColor: '#1b5e20',
  buildingTypes: ['shop-2floor', 'bus-stop', 'fuel-station', 'temple', 'church'],
  populate(group, zStart, length, roadX, roadHalfW) {
    // Terraced tea plantations on sloping hills
    const teaMat = new THREE.MeshStandardMaterial({ color: 0x3b8f39, roughness: 0.92 });
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x25592b, roughness: 0.95 });
    for (let i = 0; i < 6; i++) {
      const z = zStart + 10 + i * 20;
      const moundR = new THREE.Mesh(new THREE.CylinderGeometry(8, 22, 12 + (i % 3) * 5, 10), hillMat);
      moundR.position.set(roadX + roadHalfW + 26 + (i % 2) * 6, 4.5, z);
      group.add(moundR);

      const teaRow = new THREE.Mesh(new THREE.BoxGeometry(14, 0.85, 3.2), teaMat);
      teaRow.position.set(roadX + roadHalfW + 11, 0.6 + (i % 2) * 0.4, z);
      group.add(teaRow);

      // Deep valley drop on left side with distant ridges
      const valleyRidge = new THREE.Mesh(new THREE.ConeGeometry(28, 36, 6), hillMat);
      valleyRidge.position.set(roadX - roadHalfW - 64, 10, z);
      group.add(valleyRidge);
    }
  },
};
