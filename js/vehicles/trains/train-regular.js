// File: js/vehicles/trains/train-regular.js
// Detailed multi-coach Indian Railways train (10+ connected bogies, rubber gangways, solid black tinted glass)
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, attachLights } from '../base-physics.js';

export function buildTrainModel(opts) {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const w = opts.width || 3.15;
  const h = opts.height || 3.85;
  const coachLen = opts.coachLen || 11.5;
  const gap = 0.72;
  const count = Math.max(10, opts.coaches || 10);
  const glassMat = createBlackTintedGlassMaterial();

  const bodyMat = new THREE.MeshStandardMaterial({ color: opts.primary, roughness: 0.32, metalness: 0.38 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.48, metalness: 0.3 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: opts.stripe, roughness: 0.28, metalness: 0.28 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.6 });
  const gangwayMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });

  const coaches = [];
  const totalLen = count * coachLen + (count - 1) * gap;
  for (let i = 0; i < count; i++) {
    const cg = new THREE.Group();
    const zCenter = totalLen / 2 - coachLen / 2 - i * (coachLen + gap);
    cg.position.set(0, 0, zCenter);

    const coach = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.85, coachLen), bodyMat);
    coach.position.y = 0.72 + (h - 0.85) / 2;
    coach.castShadow = true;
    coach.userData.paintable = true;
    cg.add(coach);

    // Curved top roof fairing
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.5, w * 0.5, coachLen, 10, 1, false, 0, Math.PI), roofMat);
    roof.rotation.z = Math.PI / 2;
    roof.rotation.y = Math.PI / 2;
    roof.scale.set(1, 0.28, 1);
    roof.position.y = h - 0.16;
    cg.add(roof);

    // Livery stripe & solid black tinted window band
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.38, coachLen + 0.02), stripeMat);
    stripe.position.y = 1.52;
    cg.add(stripe);

    const winBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.86, coachLen - 1.4), glassMat);
    winBand.position.y = 2.48;
    cg.add(winBand);

    // Twin detailed bogies with wheel axles
    for (const bz of [coachLen * 0.31, -coachLen * 0.31]) {
      const bogie = new THREE.Mesh(new THREE.BoxGeometry(w * 0.86, 0.48, 2.3), darkMat);
      bogie.position.set(0, 0.44, bz);
      cg.add(bogie);
    }

    // Rubber vestibule gangway between coaches
    if (i < count - 1) {
      const gw = new THREE.Mesh(new THREE.BoxGeometry(w * 0.58, h * 0.62, gap + 0.18), gangwayMat);
      gw.position.set(0, 2.05, -coachLen / 2 - gap / 2);
      cg.add(gw);
    }

    // Aerodynamic nose cone on leading & trailing cabs (Vande Bharat / Express)
    if (opts.aeroNose && (i === 0 || i === count - 1)) {
      const dirSign = i === 0 ? 1 : -1;
      const nose = new THREE.Mesh(new THREE.ConeGeometry(w * 0.56, 3.6, 6), bodyMat);
      nose.rotation.x = dirSign * (Math.PI / 2);
      nose.position.set(0, 1.9, dirSign * (coachLen / 2 + 1.75));
      cg.add(nose);

      const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(w * 0.68, 0.88, 0.45), glassMat);
      frontGlass.position.set(0, 2.52, dirSign * (coachLen / 2 + 0.5));
      cg.add(frontGlass);
    }

    // Overhead electric pantograph diamond frame
    if (opts.pantograph && (i === 0 || i === Math.floor(count / 2))) {
      const panto = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.72, 1.5), darkMat);
      panto.position.set(0, h + 0.68, 0);
      cg.add(panto);
    }

    // Cargo containers when cargo train
    if (opts.cargo && i > 0) {
      const container = new THREE.Mesh(
        new THREE.BoxGeometry(w - 0.16, 2.25, coachLen - 0.9),
        new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0x0f766e : i % 3 === 0 ? 0x1d4ed8 : 0xb45309, roughness: 0.55 })
      );
      container.position.y = 2.4;
      cg.add(container);
    }

    bodyGroup.add(cg);
    coaches.push(cg);
  }

  root.userData.coaches = coaches;
  root.userData.coachStep = coachLen + gap;

  attachLights(bodyGroup, w / 2, totalLen / 2 + (opts.aeroNose ? 3.2 : 0.2), 1.45, 1.45);
  root.add(createContactShadow(w, totalLen));
  return root;
}

export const SPEC = {
  id: 'train-regular',
  name: 'Regular Train',
  emoji: '🚆',
  number: '9400-2001',
  width: 3.15,
  height: 3.85,
  length: 122,
  maxSpeedKmh: 120,
  accel: 5.5,
  brake: 10,
  isTrain: true,
  chaseDist: 32,
  chaseHeight: 9.5,
  hoodHeight: 2.9,
  hoodOffset: 56,
  hornPreset: 'train',
};

export function createVehicle() {
  return buildTrainModel({ ...SPEC, primary: 0x1e40af, stripe: 0xe2e8f0, coaches: 10, pantograph: true });
}
