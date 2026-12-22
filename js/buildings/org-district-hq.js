// File: js/buildings/org-district-hq.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildOrgDistrictHq() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(16, 11, 10),
    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.8 })
  );
  body.position.y = 5.5;
  body.castShadow = true;
  const tex = createSignTexture('org_hq', 'DISTRICT HQ', 'ജില്ലാ ആസ്ഥാനം', '#1e3a8a', '#fef08a');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(10, 1.8, 0.2), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(0, 9.6, 5.15);
  g.add(body, sign);
  g.userData.radius = 11;
  return g;
}
