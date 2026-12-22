// File: js/buildings/bus-stand.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildBusStand() {
  const g = new THREE.Group();
  const concMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.85 });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(24, 1.0, 12), new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.55 }));
  roof.position.y = 5.4;
  roof.castShadow = true;
  g.add(roof);

  for (const sx of [-10, 0, 10]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 5.4, 0.9), concMat);
    p.position.set(sx, 2.7, 4.5);
    const p2 = p.clone();
    p2.position.z = -4.5;
    g.add(p, p2);
  }

  const tex = createSignTexture('ksrtc_stand', 'KSRTC BUS STAND', 'ബസ് സ്റ്റാൻഡ്', '#b91c1c', '#fef08a');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(11, 1.6, 0.2), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(0, 6.4, 5.8);
  g.add(sign);

  g.userData.radius = 14;
  return g;
}
