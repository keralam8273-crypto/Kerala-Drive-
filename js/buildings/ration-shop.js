// File: js/buildings/ration-shop.js
import * as THREE from 'three';
import { createShutterTexture, createSignTexture } from '../core/procedural-loader.js';

export function buildRationShop() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(9, 4.5, 6.5),
    new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.9 })
  );
  body.position.y = 2.25;
  g.add(body);

  const sh = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 2.6),
    new THREE.MeshStandardMaterial({ map: createShutterTexture('#15803d'), roughness: 0.5, metalness: 0.4 })
  );
  sh.position.set(0, 1.35, 3.28);
  g.add(sh);

  const tex = createSignTexture('ration', 'RATION SHOP', 'റേഷൻ കട · PDS', '#ea580c', '#ffffff');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.1, 0.16), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(0, 3.8, 3.35);
  g.add(sign);

  g.userData.radius = 7;
  return g;
}
