// File: js/biomes/dam-reservoir.js
import * as THREE from 'three';

export const BIOME = {
  id: 'dam-reservoir',
  name: 'Dam / Reservoir · ഇടുക്കി',
  shortName: 'Dam',
  groundColor: 0x3b6e3c,
  groundCss: '#3b6e3c',
  fogColor: 0xc2dce8,
  fogDensity: 0.0042,
  surfaceGrip: 1.0,
  rainDefault: 0.1,
  coastalWeight: 0.35,
  treeType: 'pine',
  mapColor: '#0284c7',
  buildingTypes: ['shop-2floor', 'police-station', 'bus-stop'],
  populate(group, zStart, length, roadX, roadHalfW) {
    // High reservoir lake on left
    const res = new THREE.Mesh(
      new THREE.PlaneGeometry(240, length + 2),
      new THREE.MeshPhysicalMaterial({ color: 0x0e7490, roughness: 0.18, metalness: 0.3 })
    );
    res.rotation.x = -Math.PI / 2;
    res.position.set(roadX - roadHalfW - 122, -0.5, zStart + length / 2);
    group.add(res);

    // Concrete dam parapet wall
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 1.4, length),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85 })
    );
    wall.position.set(roadX - roadHalfW - 1.2, 0.7, zStart + length / 2);
    group.add(wall);

    // Steep valley slope dropping right
    const slope = new THREE.Mesh(
      new THREE.BoxGeometry(60, 12, length),
      new THREE.MeshStandardMaterial({ color: 0x265428, roughness: 0.95 })
    );
    slope.rotation.z = -0.35;
    slope.position.set(roadX + roadHalfW + 26, -12, zStart + length / 2);
    group.add(slope);
  },
};
