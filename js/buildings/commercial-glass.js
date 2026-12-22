// File: js/buildings/commercial-glass.js
import * as THREE from 'three';
import { createCurtainGlassTexture, createShutterTexture } from '../core/procedural-loader.js';

const SIDE_WALLS = [0xe2e8f0, 0xf1f5f9, 0xded8cc, 0xdbeafe];

export function buildCommercialGlass(seed = 1) {
  const g = new THREE.Group();
  const h = seed % 2 === 0 ? 18.5 : 14.8;
  const sideMat = new THREE.MeshStandardMaterial({ color: SIDE_WALLS[seed % SIDE_WALLS.length], roughness: 0.88 });
  const finMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.72 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(16, h, 11), sideMat);
  body.position.y = h / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Architectural concrete side fins framing curtain wall
  for (const fx of [-8.0, 0, 8.0]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.45, h, 0.75), finMat);
    fin.position.set(fx, h / 2, 5.65);
    g.add(fin);
  }

  // Ground floor shutters
  for (let i = 0; i < 4; i++) {
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.2),
      new THREE.MeshStandardMaterial({ map: createShutterTexture(i % 2 === 0 ? '#374151' : '#1e40af'), roughness: 0.5, metalness: 0.5 })
    );
    sh.position.set(-5.6 + i * 3.7, 1.65, 5.54);
    g.add(sh);
  }

  // Front reflective dark-tinted glass curtain wall with aluminum grid mullions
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

  // Rooftop parapet, overhead water tank & stair room
  const parapet = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.75, 11.4), finMat);
  parapet.position.set(0, h + 0.35, 0);
  const tankMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 1.6, 12), tankMat);
  tank.position.set(-4.2, h + 1.4, -2.0);
  const tank2 = tank.clone();
  tank2.position.x = -2.2;
  g.add(parapet, tank, tank2);

  // Side AC outdoor units & exhaust louvers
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
