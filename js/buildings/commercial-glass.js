// File: js/buildings/commercial-glass.js
import * as THREE from 'three';
import { createCurtainGlassTexture, createShutterTexture } from '../core/procedural-loader.js';

const SIDE_WALLS = [0xe2e8f0, 0xf1f5f9, 0xded8cc, 0xdbeafe];

export function buildCommercialGlass(seed = 1) {
  const g = new THREE.Group();
  const h = seed % 2 === 0 ? 18 : 14.5; // 4-5 floors
  const sideMat = new THREE.MeshStandardMaterial({ color: SIDE_WALLS[seed % SIDE_WALLS.length], roughness: 0.9 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(16, h, 11), sideMat);
  body.position.y = h / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Ground floor shutters
  for (let i = 0; i < 4; i++) {
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.2),
      new THREE.MeshStandardMaterial({ map: createShutterTexture(i % 2 === 0 ? '#374151' : '#1e40af'), roughness: 0.5, metalness: 0.5 })
    );
    sh.position.set(-5.6 + i * 3.7, 1.65, 5.54);
    g.add(sh);
  }

  // Front reflective dark-tinted black glass curtain wall with mullions
  const curtain = new THREE.Mesh(
    new THREE.PlaneGeometry(15.2, h - 4.2),
    new THREE.MeshPhysicalMaterial({
      map: createCurtainGlassTexture(),
      roughness: 0.08,
      metalness: 0.9,
      clearcoat: 1.0,
    })
  );
  curtain.position.set(0, 3.8 + (h - 4.2) / 2, 5.55);
  g.add(curtain);

  // AC outdoor units & exhaust fan holes on plain plastered side walls
  const acMat = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, roughness: 0.7 });
  const darkHole = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  for (let floor = 1; floor <= 3; floor++) {
    for (const side of [-1, 1]) {
      const ac = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.75, 0.95), acMat);
      ac.position.set(side * 8.22, floor * 3.6 + 1.2, 1.8 - floor * 0.6);
      const exhaust = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.55), darkHole);
      exhaust.position.set(side * 8.02, floor * 3.6 + 2.4, -2.0);
      g.add(ac, exhaust);
    }
  }

  g.userData.radius = 10.5;
  return g;
}
