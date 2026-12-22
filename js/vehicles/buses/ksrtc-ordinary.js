// File: js/vehicles/buses/ksrtc-ordinary.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights } from '../base-physics.js';
import { createSignTexture } from '../../core/procedural-loader.js';

export function buildBusModel(opts) {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const w = opts.width || 2.55;
  const h = opts.height || 3.15;
  const l = opts.length || 10.6;
  const roofH = opts.doubleDecker ? 4.45 : h;

  const mainMat = new THREE.MeshStandardMaterial({ color: opts.primary, roughness: 0.42, metalness: 0.18 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: opts.stripe, roughness: 0.38, metalness: 0.22 });
  const glassMat = createBlackTintedGlassMaterial();

  const lower = new THREE.Mesh(new THREE.BoxGeometry(w, roofH - 0.55, l), mainMat);
  lower.position.y = 0.55 + (roofH - 0.55) / 2;
  lower.castShadow = true;
  lower.receiveShadow = true;
  lower.userData.paintable = true;
  bodyGroup.add(lower);

  // Livery waist band
  const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.52, l + 0.03), stripeMat);
  band.position.y = opts.doubleDecker ? 2.45 : 1.45;
  bodyGroup.add(band);

  if (opts.secondary) {
    const band2 = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.05, 0.24, l + 0.04),
      new THREE.MeshStandardMaterial({ color: opts.secondary, roughness: 0.4 })
    );
    band2.position.y = 1.02;
    bodyGroup.add(band2);
  }

  // Solid black tinted side windows band(s)
  const win1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.92, l - 0.7), glassMat);
  win1.position.y = opts.doubleDecker ? 1.88 : 2.28;
  bodyGroup.add(win1);
  if (opts.doubleDecker) {
    const win2 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.88, l - 0.7), glassMat);
    win2.position.y = 3.48;
    bodyGroup.add(win2);
  }

  // Solid black tinted front windshield & rear glass
  const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(w - 0.22, 1.08, 0.08), glassMat);
  frontGlass.position.set(0, 2.25, l / 2 + 0.03);
  const rearGlass = frontGlass.clone();
  rearGlass.position.z = -l / 2 - 0.03;
  bodyGroup.add(frontGlass, rearGlass);

  // Roof destination board
  const boardTex = createSignTexture(opts.id, opts.boardTitle || 'KSRTC', opts.boardSub || 'ആനവണ്ടി', '#111827', '#fde047');
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(1.7, 0.44),
    new THREE.MeshBasicMaterial({ map: boardTex })
  );
  board.position.set(0, roofH - 0.25, l / 2 + 0.04);
  bodyGroup.add(board);

  // AC pod / luggage roof rail
  if (opts.acPod) {
    const pod = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 0.38, 3.6),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45, metalness: 0.2 })
    );
    pod.position.set(0, roofH + 0.19, 0.4);
    bodyGroup.add(pod);
  }

  // Wheels
  const wheels = [];
  const wheelZ = opts.length > 11 ? [l * 0.32, -l * 0.2, -l * 0.35] : [l * 0.32, -l * 0.31];
  for (const wz of wheelZ) {
    for (const side of [-1, 1]) {
      const wh = createWheelAssembly(0.52, 0.32, 0xcbd5e1);
      wh.position.set(side * (w / 2 - 0.05), 0.52, wz);
      root.add(wh);
      wheels.push(wh);
    }
  }
  root.userData.wheels = wheels;

  attachPlates(bodyGroup, opts.plate || 'KL-15-A-1024', l / 2, 0.72);
  attachLights(bodyGroup, w / 2, l / 2, 0.92, 1.0);
  root.add(createContactShadow(w, l));
  return root;
}

export const SPEC = {
  id: 'ksrtc-ordinary',
  name: 'KSRTC Ordinary',
  emoji: '🚌',
  number: '9400-1001',
  width: 2.55,
  height: 3.15,
  length: 10.2,
  maxSpeedKmh: 76,
  accel: 6.5,
  brake: 14,
  chaseDist: 16,
  chaseHeight: 5.5,
  hoodHeight: 2.35,
  hoodOffset: 4.5,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  return buildBusModel({
    ...SPEC,
    primary: 0xb91c1c,
    stripe: 0xfacc15,
    secondary: 0x7f1d1d,
    boardTitle: 'ORDINARY',
    boardSub: 'ഓർഡിനറി · KSRTC',
    plate: 'KL-15-A-1001',
  });
}
