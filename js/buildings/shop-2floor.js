// File: js/buildings/shop-2floor.js
// Authentic 2-floor Kerala shop with recessed rolling shutters, concrete sunshades, centered signboards,
// veranda pillars/railings & sloping terracotta clay-tile roof (ഓടിട്ട മേൽക്കൂര)
import * as THREE from 'three';
import { createShutterTexture } from '../core/procedural-loader.js';
import { createCenteredSignTexture } from '../roads/props/sign-texture.js';

const SHUTTER_COLORS = ['#4b5563', '#1d4ed8', '#b91c1c', '#0f766e'];
const WALL_COLORS = [0xf5efe6, 0xe8f1f5, 0xf3e8d8, 0xe9eef2];
const SHOP_TITLES = [
  ['TEXTILES', 'ടെക്സ്റ്റൈൽസ്'],
  ['BAKERY', 'ബേക്കറി'],
  ['HARDWARE', 'ഹാർഡ്‌വെയർ'],
  ['PHARMACY', 'ഫാർമസി'],
];
const BOARD_BG = ['#0f766e', '#b91c1c', '#1e40af', '#a16207'];

export function buildShop2Floor(seed = 1) {
  const g = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({ color: WALL_COLORS[seed % WALL_COLORS.length], roughness: 0.9 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.5 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(14, 7.6, 8.5), wallMat);
  body.position.y = 3.8;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Ground floor: 4 shutter bays + sunshades + strictly centered name boards
  for (let i = 0; i < 4; i++) {
    const bx = -4.95 + i * 3.3;
    const tex = createShutterTexture(SHUTTER_COLORS[(seed + i) % SHUTTER_COLORS.length]);
    const shutter = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 2.95),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.52, metalness: 0.48 })
    );
    shutter.position.set(bx, 1.5, 4.28);
    g.add(shutter);

    const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.16, 0.72), trimMat);
    lintel.position.set(bx, 3.04, 4.55);
    g.add(lintel);

    const pair = SHOP_TITLES[(seed + i) % SHOP_TITLES.length];
    const signTex = createCenteredSignTexture(`shop_${seed}_${i}`, pair[0], pair[1], {
      width: 512,
      height: 128,
      bg: BOARD_BG[(seed + i) % BOARD_BG.length],
      fg: '#fef08a',
      subFg: '#ffffff',
      border: '#f8fafc',
    });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.74), new THREE.MeshBasicMaterial({ map: signTex }));
    board.position.set(bx, 3.55, 4.38);
    g.add(board);
  }

  // Upper veranda slab, pillars & railing bars
  const slab = new THREE.Mesh(new THREE.BoxGeometry(14.4, 0.26, 1.8), trimMat);
  slab.position.set(0, 3.98, 4.98);
  g.add(slab);

  const railTop = new THREE.Mesh(new THREE.BoxGeometry(14.4, 0.08, 0.12), railMat);
  railTop.position.set(0, 4.95, 5.72);
  g.add(railTop);
  for (let i = 0; i < 5; i++) {
    const px = -6.6 + i * 3.3;
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.6, 0.28), wallMat);
    pillar.position.set(px, 5.78, 5.65);
    g.add(pillar);
  }

  // Upper windows
  const winMat = new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.1, metalness: 0.9 });
  for (let i = 0; i < 4; i++) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.38, 0.12), winMat);
    win.position.set(-4.95 + i * 3.3, 5.72, 4.28);
    g.add(win);
  }

  // Traditional sloping Kerala clay-tile roof (ഓടിട്ട മേൽക്കൂര) or parapet wall
  if (seed % 2 === 0) {
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(9.6, 2.3, 4),
      new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.88 })
    );
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.12, 1, 0.72);
    roof.position.set(0, 8.75, 0.25);
    g.add(roof);
  } else {
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.85, 8.7), trimMat);
    parapet.position.set(0, 8.0, 0);
    g.add(parapet);
  }

  g.userData.radius = 8.8;
  return g;
}
