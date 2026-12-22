// File: js/buildings/party-office.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildPartyOffice() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(11, 6.2, 8),
    new THREE.MeshStandardMaterial({ color: 0xfef2f2, roughness: 0.85 })
  );
  body.position.y = 3.1;
  const tex = createSignTexture('party_off', 'COMMITTEE OFFICE', 'കമ്മിറ്റി ഓഫീസ്', '#b91c1c', '#f8fafc');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(7.8, 1.3, 0.16), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(0, 5.5, 4.1);
  g.add(body, sign);
  g.userData.radius = 8;
  return g;
}
