// File: js/buildings/railway-station.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';
import { buildGiantIndianFlag } from '../roads/props/flags/flag-india-giant.js';

export function buildRailwayStation() {
  const g = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.85 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.72 });

  const hall = new THREE.Mesh(new THREE.BoxGeometry(24, 7.2, 10), wallMat);
  hall.position.y = 3.6;
  hall.castShadow = true;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(25, 1.2, 11.4), roofMat);
  roof.position.y = 7.6;
  const plat = new THREE.Mesh(new THREE.BoxGeometry(8, 1.0, 56), new THREE.MeshStandardMaterial({ color: 0x94a3b8 }));
  plat.position.set(-12, 0.5, 0);

  const tex = createSignTexture('rail_stn', 'RAILWAY STATION', 'റെയിൽവേ സ്റ്റേഷൻ', '#facc15', '#111827', '#111827');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(10, 2.0, 0.28), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(0, 8.8, 5.2);

  g.add(hall, roof, plat, sign, buildGiantIndianFlag(14, 10));
  g.userData.radius = 16;
  return g;
}
