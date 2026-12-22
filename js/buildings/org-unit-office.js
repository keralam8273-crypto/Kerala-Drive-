// File: js/buildings/org-unit-office.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildOrgUnitOffice() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(9.5, 4.4, 7),
    new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.85 })
  );
  body.position.y = 2.2;
  const tex = createSignTexture('org_unit', 'UNIT OFFICE', 'യൂണിറ്റ് ഓഫീസ്', '#0f766e', '#ffffff');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(6.5, 1.2, 0.16), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(0, 3.8, 3.6);
  g.add(body, sign);
  g.userData.radius = 7;
  return g;
}
