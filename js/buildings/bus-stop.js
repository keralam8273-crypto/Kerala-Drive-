// File: js/buildings/bus-stop.js
import * as THREE from 'three';

export function buildBusStop() {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.45 });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.25, 2.2), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.5 }));
  roof.position.y = 3.0;
  const back = new THREE.Mesh(new THREE.BoxGeometry(5.0, 2.4, 0.14), metal);
  back.position.set(0, 1.7, -0.95);
  const bench = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, 0.65), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.7 }));
  bench.position.set(0, 0.65, -0.45);
  g.add(roof, back, bench);
  g.userData.radius = 3.5;
  return g;
}
