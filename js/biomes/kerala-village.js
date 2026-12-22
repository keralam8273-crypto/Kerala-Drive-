// File: js/biomes/kerala-village.js
import * as THREE from 'three';

export const BIOME = {
  id: 'kerala-village',
  name: 'Kerala Village · ഗ്രാമം',
  shortName: 'Village',
  groundColor: 0x3b7a38,
  groundCss: '#3b7a38',
  fogColor: 0x9ed0eb,
  fogDensity: 0.0022,
  surfaceGrip: 1.0,
  rainDefault: 0.12,
  coastalWeight: 0.0,
  treeType: 'palm',
  mapColor: '#2e7d32',
  buildingTypes: ['shop-2floor', 'nalukettu', 'ration-shop', 'school', 'madrasa', 'mosque', 'temple', 'church', 'org-unit-office', 'bus-stop', 'auto-stand'],
  populate(group, zStart, length, roadX, roadHalfW) {
    // Lush paddy field strips on alternating sides
    const paddyMat = new THREE.MeshStandardMaterial({ color: 0x5ca43a, roughness: 0.92 });
    const waterMat = new THREE.MeshStandardMaterial({ color: 0x3b8ea5, roughness: 0.2, metalness: 0.35 });
    const flowerColors = [0xf43f5e, 0xfacc15, 0xfb923c, 0xc084fc];

    for (const side of [-1, 1]) {
      const paddy = new THREE.Mesh(new THREE.PlaneGeometry(42, length * 0.72), paddyMat);
      paddy.rotation.x = -Math.PI / 2;
      paddy.position.set(roadX + side * (roadHalfW + 30), 0.04, zStart + length * 0.5);
      paddy.receiveShadow = true;
      group.add(paddy);

      // Small irrigation channel
      const canal = new THREE.Mesh(new THREE.PlaneGeometry(2.6, length * 0.75), waterMat);
      canal.rotation.x = -Math.PI / 2;
      canal.position.set(roadX + side * (roadHalfW + 9), 0.06, zStart + length * 0.5);
      group.add(canal);

      // Flower garden cluster near roadside
      for (let i = 0; i < 6; i++) {
        const bush = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.45, 0),
          new THREE.MeshStandardMaterial({ color: flowerColors[(i + (side > 0 ? 1 : 0)) % flowerColors.length], roughness: 0.7 })
        );
        bush.position.set(roadX + side * (roadHalfW + 3.2 + (i % 2) * 1.4), 0.42, zStart + 14 + i * 16);
        group.add(bush);
      }
    }
  },
};
