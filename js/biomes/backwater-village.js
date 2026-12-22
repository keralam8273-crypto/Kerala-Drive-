// File: js/biomes/backwater-village.js
import * as THREE from 'three';

export const BIOME = {
  id: 'backwater-village',
  name: 'Backwater Village · കായൽ',
  shortName: 'Backwaters',
  groundColor: 0x3b7a44,
  groundCss: '#3b7a44',
  fogColor: 0xb1e0ee,
  fogDensity: 0.0025,
  surfaceGrip: 0.96,
  rainDefault: 0.05,
  coastalWeight: 0.85,
  treeType: 'palm',
  mapColor: '#0ea5e9',
  buildingTypes: ['nalukettu', 'shop-2floor', 'temple', 'church', 'bus-stop'],
  populate(group, zStart, length, roadX, roadHalfW) {
    const waterMat = new THREE.MeshPhysicalMaterial({ color: 0x0e7490, roughness: 0.18, metalness: 0.25 });
    const leftWater = new THREE.Mesh(new THREE.PlaneGeometry(240, length + 2), waterMat);
    leftWater.rotation.x = -Math.PI / 2;
    leftWater.position.set(-138, -0.25, zStart + length / 2);
    group.add(leftWater);

    // Moored Kerala Houseboat (കെട്ടുവള്ളം)
    if (Math.abs(Math.floor(zStart / length)) % 2 === 0) {
      const hb = new THREE.Group();
      const hull = new THREE.Mesh(
        new THREE.BoxGeometry(3.4, 1.1, 12),
        new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.85 })
      );
      hull.position.y = 0.4;
      const canopy = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 1.75, 8.2, 8, 1, false, 0, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0xca8a04, roughness: 0.9 })
      );
      canopy.rotation.z = Math.PI / 2;
      canopy.rotation.y = Math.PI / 2;
      canopy.position.y = 0.95;
      hb.add(hull, canopy);
      hb.position.set(-28, -0.2, zStart + 60);
      group.add(hb);
    }

    // Small Chinese fishing net
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.16, 7.5, 6),
      new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 })
    );
    pole.position.set(-16, 3.4, zStart + 26);
    pole.rotation.z = 0.6;
    group.add(pole);

    // Concrete bund edge along water
    const bund = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.7, length),
      new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.9 })
    );
    bund.position.set(roadX - roadHalfW - 0.8, 0.25, zStart + length / 2);
    group.add(bund);
  },
};
