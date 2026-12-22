// File: js/buildings/police-station.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildPoliceStation() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(15, 7.6, 10),
    new THREE.MeshStandardMaterial({ color: 0xeff6ff, roughness: 0.85 })
  );
  body.position.y = 3.8;
  body.castShadow = true;
  g.add(body);

  const band = new THREE.Mesh(
    new THREE.BoxGeometry(15.2, 1.1, 10.2),
    new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.6 })
  );
  band.position.y = 4.2;
  g.add(band);

  const tex = createSignTexture('police', 'POLICE STATION', 'പോലീസ് സ്റ്റേഷൻ', '#1e3a8a', '#f8fafc', '#dc2626');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(8.5, 1.4, 0.2), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(0, 6.8, 5.2);
  g.add(sign);

  g.userData.radius = 10;
  return g;
}
