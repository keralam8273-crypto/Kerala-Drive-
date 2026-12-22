// File: js/buildings/madrasa.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildMadrasa() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(16, 7.4, 9.5),
    new THREE.MeshStandardMaterial({ color: 0xf0fdf4, roughness: 0.86 })
  );
  body.position.y = 3.7;
  body.castShadow = true;
  g.add(body);

  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(16.4, 0.8, 9.9),
    new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.72 })
  );
  trim.position.y = 7.6;
  g.add(trim);

  const tex = createSignTexture('madrasa', 'MADRASA', 'മദ്രസ · വിദ്യാകേന്ദ്രം', '#15803d', '#ffffff');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.3, 0.18), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(0, 6.8, 4.9);
  g.add(sign);

  g.userData.radius = 10.5;
  return g;
}
