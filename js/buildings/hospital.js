// File: js/buildings/hospital.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildHospital() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(20, 14, 12),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.78 })
  );
  body.position.y = 7.0;
  body.castShadow = true;
  g.add(body);

  const crossMat = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
  const cV = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.2, 0.25), crossMat);
  cV.position.set(0, 10.5, 6.15);
  const cH = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.9, 0.25), crossMat);
  cH.position.set(0, 10.5, 6.15);
  g.add(cV, cH);

  const tex = createSignTexture('hosp', 'HOSPITAL', 'ആശുപത്രി · 24x7', '#0f766e', '#ffffff');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(8.0, 1.5, 0.2), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(0, 5.2, 6.15);
  g.add(sign);

  g.userData.radius = 13;
  return g;
}
