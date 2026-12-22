// File: js/biomes/sea-side.js
import * as THREE from 'three';

export const BIOME = {
  id: 'sea-side',
  name: 'Sea Side · കടൽത്തീരം',
  shortName: 'Sea Side',
  groundColor: 0xd6bd8d,
  groundCss: '#c2a673',
  fogColor: 0xaedcf2,
  fogDensity: 0.0021,
  surfaceGrip: 0.92,
  rainDefault: 0.0,
  coastalWeight: 1.0,
  treeType: 'palm',
  mapColor: '#2563eb',
  buildingTypes: ['shop-2floor', 'lighthouse', 'bus-stop', 'mosque', 'church', 'fuel-station'],
  populate(group, zStart, length, roadX, roadHalfW) {
    // Arabian Sea extending far to the left (-X)
    const seaMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b6fa4,
      roughness: 0.16,
      metalness: 0.28,
      clearcoat: 0.9,
      envMapIntensity: 1.25,
    });
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(340, length + 2), seaMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(-188, -0.35, zStart + length / 2);
    group.add(sea);

    // Sandy beach strip between road and sea
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xe7cfa0, roughness: 0.96 });
    const beach = new THREE.Mesh(new THREE.PlaneGeometry(24, length + 2), sandMat);
    beach.rotation.x = -Math.PI / 2;
    beach.position.set(roadX - roadHalfW - 10, 0.03, zStart + length / 2);
    group.add(beach);

    // Gentle Chinese fishing nets (ചീനവല) swaying
    if (Math.abs(Math.floor(zStart / length)) % 2 === 0) {
      const netGroup = new THREE.Group();
      const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 9, 8), woodMat);
      pole.position.set(-19, 4.2, zStart + 52);
      pole.rotation.z = 0.55;
      netGroup.add(pole);

      const net = new THREE.Mesh(
        new THREE.ConeGeometry(4.2, 2.2, 4),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, wireframe: true })
      );
      net.position.set(-22.5, 4.8, zStart + 52);
      net.rotation.x = Math.PI;
      netGroup.add(net);
      netGroup.userData.sway = true;
      group.add(netGroup);
    }
  },
};
