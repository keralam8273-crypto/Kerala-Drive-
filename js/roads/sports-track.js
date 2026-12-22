// File: js/roads/sports-track.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildSportsTrackDetour(roadX, zStart, length, roadHalfW) {
  const g = new THREE.Group();
  const trackX = roadX + roadHalfW + 18;
  const asphalt = new THREE.Mesh(
    new THREE.PlaneGeometry(14, length),
    new THREE.MeshStandardMaterial({ color: 0x22262b, roughness: 0.72 })
  );
  asphalt.rotation.x = -Math.PI / 2;
  asphalt.position.set(trackX, 0.08, zStart + length / 2);
  g.add(asphalt);

  // Red & white racing kerbs
  const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.6 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 });
  for (let z = 0; z < length; z += 4) {
    const mat = (z / 4) % 2 === 0 ? redMat : whiteMat;
    const kL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.16, 4), mat);
    kL.position.set(trackX - 7.1, 0.1, zStart + z + 2);
    const kR = kL.clone();
    kR.position.x = trackX + 7.1;
    g.add(kL, kR);
  }

  // Start/Finish arch
  const archMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.5 });
  const pL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 7.5, 0.8), archMat);
  pL.position.set(trackX - 7.6, 3.75, zStart + 18);
  const pR = pL.clone();
  pR.position.x = trackX + 7.6;
  const tex = createSignTexture('sports_start', 'RACE CIRCUIT', 'START · LAP TIMER', '#111827', '#facc15', '#dc2626');
  const banner = new THREE.Mesh(new THREE.BoxGeometry(16.2, 1.8, 0.6), new THREE.MeshBasicMaterial({ map: tex }));
  banner.position.set(trackX, 6.8, zStart + 18);
  g.add(pL, pR, banner);

  return { group: g, trackX, gateZ: zStart + 18 };
}
