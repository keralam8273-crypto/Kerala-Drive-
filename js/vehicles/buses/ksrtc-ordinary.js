// File: js/vehicles/buses/ksrtc-ordinary.js
// Upgraded shared builder for all 10 KSRTC Buses + Double Decker with rounded beveled coach body, sloped tinted windshield, side mirrors & wheel arches
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights, attachDoorDetails } from '../base-physics.js';
import { createSignTexture } from '../../core/procedural-loader.js';

export function buildBusModel(opts) {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const w = opts.width || 2.55;
  const h = opts.height || 3.18;
  const l = opts.length || 10.6;
  const roofH = opts.doubleDecker ? 4.48 : h;

  const mainMat = new THREE.MeshPhysicalMaterial({ color: opts.primary, roughness: 0.32, metalness: 0.22, clearcoat: 0.75 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: opts.stripe, roughness: 0.34, metalness: 0.22 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55, metalness: 0.4 });
  const glassMat = createBlackTintedGlassMaterial();

  // Beveled rounded coach shell profile
  const s = new THREE.Shape();
  s.moveTo(-l / 2 + 0.14, 0.52);
  s.lineTo(l / 2 - 0.14, 0.52);
  s.quadraticCurveTo(l / 2, 0.60, l / 2, 0.85);
  s.lineTo(l / 2, roofH - 0.32);
  s.quadraticCurveTo(l / 2 - 0.08, roofH, l / 2 - 0.42, roofH);
  s.lineTo(-l / 2 + 0.32, roofH);
  s.quadraticCurveTo(-l / 2, roofH, -l / 2, roofH - 0.3);
  s.lineTo(-l / 2, 0.62);
  s.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(s, {
    depth: w - 0.16,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 2,
  });
  bodyGeo.center();
  bodyGeo.rotateY(-Math.PI / 2);
  bodyGeo.translate(0, 0.52 + (roofH - 0.52) / 2, 0);

  const lower = new THREE.Mesh(bodyGeo, mainMat);
  lower.castShadow = true;
  lower.receiveShadow = true;
  lower.userData.paintable = true;
  bodyGroup.add(lower);

  // Livery waist band(s)
  const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.48, l + 0.04), stripeMat);
  band.position.y = opts.doubleDecker ? 2.45 : 1.44;
  bodyGroup.add(band);

  if (opts.secondary) {
    const band2 = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.07, 0.22, l + 0.05),
      new THREE.MeshStandardMaterial({ color: opts.secondary, roughness: 0.38 })
    );
    band2.position.y = 1.02;
    bodyGroup.add(band2);
  }

  // Heavy dark bumpers front & rear
  for (const sz of [-1, 1]) {
    const bmp = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.24, 0.24), trimMat);
    bmp.position.set(0, 0.62, sz * (l / 2 + 0.04));
    bodyGroup.add(bmp);
  }

  // Front chrome grille vents
  const grille = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, 0.34, 0.08), trimMat);
  grille.position.set(0, 0.96, l / 2 + 0.08);
  bodyGroup.add(grille);

  // Solid black tinted side windows band(s)
  const win1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.90, l - 0.8), glassMat);
  win1.position.y = opts.doubleDecker ? 1.88 : 2.28;
  bodyGroup.add(win1);
  if (opts.doubleDecker) {
    const win2 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.88, l - 0.8), glassMat);
    win2.position.y = 3.48;
    bodyGroup.add(win2);
  }

  // Solid black tinted front windshield & rear glass
  const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(w - 0.24, 1.06, 0.08), glassMat);
  frontGlass.position.set(0, 2.24, l / 2 + 0.07);
  frontGlass.rotation.x = -0.04;
  const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(w - 0.28, 0.88, 0.08), glassMat);
  rearGlass.position.set(0, 2.24, -l / 2 - 0.07);
  bodyGroup.add(frontGlass, rearGlass);

  // Extended coach wing mirrors
  for (const sx of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.06), trimMat);
    arm.position.set(sx * (w / 2 + 0.1), 2.35, l / 2 + 0.08);
    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.36, 0.10), trimMat);
    mir.position.set(sx * (w / 2 + 0.24), 2.18, l / 2 + 0.14);
    bodyGroup.add(arm, mir);
  }

  // Roof destination LED board
  const boardTex = createSignTexture(opts.id, opts.boardTitle || 'KSRTC', opts.boardSub || 'ആനവണ്ടി', '#111827', '#fde047');
  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.50, 0.08), trimMat);
  boardFrame.position.set(0, roofH - 0.32, l / 2 + 0.06);
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(1.74, 0.42),
    new THREE.MeshBasicMaterial({ map: boardTex })
  );
  board.position.set(0, roofH - 0.32, l / 2 + 0.11);
  bodyGroup.add(boardFrame, board);

  // AC pod / luggage roof rail
  if (opts.acPod) {
    const pod = new THREE.Mesh(
      new THREE.BoxGeometry(1.68, 0.40, 3.8),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4, metalness: 0.22 })
    );
    pod.position.set(0, roofH + 0.18, 0.35);
    bodyGroup.add(pod);
  }

  // Wheels seated flush on road
  const wheels = [];
  const wheelZ = opts.length > 11 ? [l * 0.32, -l * 0.2, -l * 0.35] : [l * 0.32, -l * 0.31];
  for (const wz of wheelZ) {
    for (const side of [-1, 1]) {
      const wh = createWheelAssembly(0.52, 0.32, 0xd1d5db);
      wh.position.set(side * (w / 2 - 0.06), 0.52, wz);
      root.add(wh);
      wheels.push(wh);
    }
  }
  root.userData.wheels = wheels;

  attachDoorDetails(bodyGroup, w / 2 - 0.02, 1.52, l * 0.36, -l * 0.30);
  attachPlates(bodyGroup, opts.plate || 'KL-00-BUS', l / 2 + 0.07, 0.68);
  attachLights(bodyGroup, w / 2, l / 2 + 0.06, 0.90, 1.0);
  root.add(createContactShadow(w, l));
  return root;
}

export const SPEC = {
  id: 'ksrtc-ordinary',
  name: 'KSRTC Ordinary',
  emoji: '🚌',
  number: '9400-1001',
  width: 2.55,
  height: 3.18,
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
    plate: 'KL-00-BUS',
  });
}
