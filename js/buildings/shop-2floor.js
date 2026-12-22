// File: js/buildings/shop-2floor.js
import * as THREE from 'three';
import { createShutterTexture, createSignTexture } from '../core/procedural-loader.js';

const SHUTTER_COLORS = ['#4b5563', '#1d4ed8', '#b91c1c', '#0f766e'];
const WALL_COLORS = [0xf5efe6, 0xe8f1f5, 0xf3e8d8, 0xe9eef2];

export function buildShop2Floor(seed = 1) {
  const g = new THREE.Group();
  const wallColor = WALL_COLORS[seed % WALL_COLORS.length];
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(14, 7.6, 8.5),
    new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.9 })
  );
  body.position.y = 3.8;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Ground floor: 4 rolling metal shutters facing road (-Z or +Z facing)
  for (let i = 0; i < 4; i++) {
    const tex = createShutterTexture(SHUTTER_COLORS[(seed + i) % SHUTTER_COLORS.length]);
    const shutter = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 3.0),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.45 })
    );
    shutter.position.set(-4.95 + i * 3.3, 1.55, 4.28);
    g.add(shutter);

    // Colorful shop name board
    const signTex = createSignTexture(`shop_${seed}_${i}`, ['TEXTILES', 'BAKERY', 'HARDWARE', 'PHARMACY'][(seed + i) % 4], 'സ്റ്റോഴ്സ്', ['#0f766e', '#b91c1c', '#1e40af', '#a16207'][(seed + i) % 4], '#fef08a');
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(3.0, 0.72, 0.14),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    board.position.set(-4.95 + i * 3.3, 3.45, 4.35);
    g.add(board);
  }

  // Upper floor long corridor / veranda slab + railing
  const slab = new THREE.Mesh(
    new THREE.BoxGeometry(14.3, 0.25, 1.6),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85 })
  );
  slab.position.set(0, 3.9, 4.9);
  g.add(slab);

  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(14.3, 0.95, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.5 })
  );
  rail.position.set(0, 4.5, 5.6);
  g.add(rail);

  // Repeating upper floor doors/windows
  const winMat = new THREE.MeshStandardMaterial({ color: 0x0b1620, roughness: 0.15, metalness: 0.85 });
  for (let i = 0; i < 4; i++) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.4, 0.12), winMat);
    win.position.set(-4.95 + i * 3.3, 5.8, 4.28);
    g.add(win);
  }

  g.userData.radius = 8.5;
  return g;
}
