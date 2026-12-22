// File: js/biomes/harbour.js
import * as THREE from 'three';

export const BIOME = {
  id: 'harbour',
  name: 'Harbour / Port · തുറമുഖം',
  shortName: 'Harbour',
  groundColor: 0x646b73,
  groundCss: '#646b73',
  fogColor: 0xaed0e4,
  fogDensity: 0.0028,
  surfaceGrip: 1.0,
  rainDefault: 0.0,
  coastalWeight: 1.0,
  treeType: 'none',
  mapColor: '#06b6d4',
  buildingTypes: ['lighthouse', 'weighbridge', 'fuel-station', 'commercial-glass'],
  populate(group, zStart, length, roadX, roadHalfW) {
    const sea = new THREE.Mesh(
      new THREE.PlaneGeometry(300, length + 2),
      new THREE.MeshPhysicalMaterial({ color: 0x0c4a6e, roughness: 0.2, metalness: 0.28 })
    );
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(-170, -0.35, zStart + length / 2);
    group.add(sea);

    // Stacked shipping containers
    const colors = [0xb91c1c, 0x0369a1, 0x15803d, 0xd97706];
    for (let i = 0; i < 4; i++) {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 2.7, 9.5),
        new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.65 })
      );
      box.position.set(roadX + roadHalfW + 12 + (i % 2) * 3.4, 1.35 + (i > 1 ? 2.7 : 0), zStart + 25 + (i % 2) * 14);
      box.castShadow = true;
      group.add(box);
    }

    // Giant gantry crane silhouette on dock
    if (Math.abs(Math.floor(zStart / length)) % 2 === 0) {
      const craneMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45, metalness: 0.4 });
      const leg1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 22, 1.1), craneMat);
      leg1.position.set(-17, 11, zStart + 52);
      const leg2 = leg1.clone();
      leg2.position.z = zStart + 64;
      const boom = new THREE.Mesh(new THREE.BoxGeometry(36, 1.4, 2.0), craneMat);
      boom.position.set(-28, 22, zStart + 58);
      group.add(leg1, leg2, boom);
    }
  },
};
