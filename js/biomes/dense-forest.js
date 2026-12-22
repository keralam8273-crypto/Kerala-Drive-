// File: js/biomes/dense-forest.js
import * as THREE from 'three';

export const BIOME = {
  id: 'dense-forest',
  name: 'Dense Forest / Ghats · കാട്',
  shortName: 'Forest',
  groundColor: 0x1f4d27,
  groundCss: '#1f4d27',
  fogColor: 0x6d8f75,
  fogDensity: 0.0052,
  surfaceGrip: 0.93,
  rainDefault: 0.18,
  coastalWeight: 0.0,
  treeType: 'canopy',
  mapColor: '#14532d',
  buildingTypes: ['bus-stop', 'temple'],
  populate(group, zStart, length, roadX, roadHalfW) {
    const postMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });
    for (let z = 6; z < length; z += 14) {
      for (const side of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.0, 0.24), postMat);
        post.position.set(roadX + side * (roadHalfW + 1.0), 0.5, zStart + z);
        group.add(post);
      }
    }
  },
};
