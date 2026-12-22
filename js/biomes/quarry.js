// File: js/biomes/quarry.js
import * as THREE from 'three';

export const BIOME = {
  id: 'quarry',
  name: 'Quarry / Rocky Hills · പാറ',
  shortName: 'Quarry',
  groundColor: 0x9a4e32,
  groundCss: '#9a4e32',
  fogColor: 0xd9c2b2,
  fogDensity: 0.0036,
  surfaceGrip: 0.85,
  rainDefault: 0.0,
  coastalWeight: 0.0,
  treeType: 'none',
  mapColor: '#92400e',
  buildingTypes: ['weighbridge', 'fuel-station', 'shop-2floor'],
  populate(group, zStart, length, roadX, roadHalfW) {
    const graniteMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.92 });
    const lateriteMat = new THREE.MeshStandardMaterial({ color: 0x8b3a2b, roughness: 0.96 });
    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const r = 6 + (i % 3) * 4;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), i % 3 === 0 ? graniteMat : lateriteMat);
      rock.position.set(roadX + side * (roadHalfW + 18 + (i % 2) * 14), r * 0.65, zStart + 16 + i * 18);
      group.add(rock);
    }
  },
};
