// File: js/biomes/chinatown.js
import * as THREE from 'three';

export const BIOME = {
  id: 'chinatown',
  name: 'Chinatown · ചൈനടൗൺ',
  shortName: 'Chinatown',
  groundColor: 0x3b3536,
  groundCss: '#3b3536',
  fogColor: 0x4b2a2d,
  fogDensity: 0.0032,
  surfaceGrip: 1.0,
  rainDefault: 0.05,
  coastalWeight: 0.0,
  treeType: 'none',
  mapColor: '#dc2626',
  buildingTypes: ['shop-2floor', 'commercial-glass'],
  populate(group, zStart, length, roadX, roadHalfW) {
    const redMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.45 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.5 });
    const lanternMat = new THREE.MeshBasicMaterial({ color: 0xf87171 });

    // Paifang red/gold arched gate spanning road
    if (Math.abs(Math.floor(zStart / length)) % 2 === 0) {
      const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 9, 10), redMat);
      pL.position.set(roadX - roadHalfW - 1.2, 4.5, zStart + 60);
      const pR = pL.clone();
      pR.position.x = roadX + roadHalfW + 1.2;
      const beam = new THREE.Mesh(new THREE.BoxGeometry(roadHalfW * 2 + 6, 1.4, 1.2), redMat);
      beam.position.set(roadX, 8.6, zStart + 60);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(roadHalfW * 2 + 8, 0.8, 2.2), goldMat);
      roof.position.set(roadX, 9.6, zStart + 60);
      group.add(pL, pR, beam, roof);
    }

    // Hanging red lanterns
    for (let z = 12; z < length; z += 22) {
      for (const side of [-1, 1]) {
        const lan = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), lanternMat);
        lan.position.set(roadX + side * (roadHalfW + 1.0), 5.6, zStart + z);
        group.add(lan);
      }
    }
  },
};
