// File: js/buildings/school.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildSchool() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(22, 8.2, 10),
    new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.88 })
  );
  body.position.y = 4.1;
  body.castShadow = true;
  g.add(body);

  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(23, 0.9, 11),
    new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.85 })
  );
  roof.position.y = 8.4;
  g.add(roof);

  const winMat = new THREE.MeshStandardMaterial({ color: 0x0b1620, roughness: 0.2, metalness: 0.8 });
  for (let i = -3; i <= 3; i++) {
    for (const fy of [2.4, 5.8]) {
      const w = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.4, 0.14), winMat);
      w.position.set(i * 2.8, fy, 5.05);
      g.add(w);
    }
  }

  const tex = createSignTexture('school', 'GOVT HIGH SCHOOL', 'സർക്കാർ ഹൈസ്കൂൾ', '#1e3a8a', '#fef08a');
  const board = new THREE.Mesh(new THREE.BoxGeometry(8.5, 1.4, 0.2), new THREE.MeshBasicMaterial({ map: tex }));
  board.position.set(0, 7.6, 5.2);
  g.add(board);

  g.userData.radius = 13;
  return g;
}
