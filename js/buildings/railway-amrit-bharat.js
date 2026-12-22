// File: js/buildings/railway-amrit-bharat.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';
import { buildGiantIndianFlag } from '../roads/props/flags/flag-india-giant.js';

// Amrit Bharat Station Scheme architectural model (heritage facade, 10m×20m sign, FOB, kiosks, roof plaza, giant flag)
export function buildAmritBharatStation() {
  const g = new THREE.Group();
  const heritageMat = new THREE.MeshStandardMaterial({ color: 0xf5ebd6, roughness: 0.8 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.48, metalness: 0.35 });

  // Main elevated roof plaza building
  const plaza = new THREE.Mesh(new THREE.BoxGeometry(36, 11, 16), heritageMat);
  plaza.position.set(0, 5.5, 0);
  plaza.castShadow = true;
  g.add(plaza);

  const canopy = new THREE.Mesh(new THREE.BoxGeometry(40, 1.4, 20), roofMat);
  canopy.position.set(0, 11.4, 0);
  g.add(canopy);

  // Long platform representation with 16m shelter bays
  const platform = new THREE.Mesh(
    new THREE.BoxGeometry(10, 1.1, 88),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.9 })
  );
  platform.position.set(-14, 0.55, 0);
  g.add(platform);

  for (let i = -2; i <= 2; i++) {
    const shelter = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.4, 14), roofMat);
    shelter.position.set(-14, 4.6, i * 16);
    g.add(shelter);
  }

  // Foot Over Bridge (FOB)
  const fob = new THREE.Mesh(new THREE.BoxGeometry(24, 2.2, 4.2), roofMat);
  fob.position.set(-8, 7.6, 12);
  g.add(fob);

  // One Station One Product (OSOP) kiosk
  const osop = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 2.8, 3.2),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.65 })
  );
  osop.position.set(-11, 2.2, -10);
  g.add(osop);

  // Prominent large station signboard (scaled proportional to 10m×20m visual beacon)
  const tex = createSignTexture('amrit', 'AMRIT BHARAT STATION', 'അമൃത് ഭാരത് · RAILWAY', '#facc15', '#111827', '#111827');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(18, 6.2, 0.4), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(0, 15.2, 8.2);
  g.add(sign);

  // Monumental Indian National Flag outside station
  g.add(buildGiantIndianFlag(16, 16));

  g.userData.radius = 22;
  return g;
}
