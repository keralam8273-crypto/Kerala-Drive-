// File: js/vehicles/trains/train-regular.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, attachLights } from '../base-physics.js';

export function buildTrainModel(opts) {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const w = opts.width || 3.1;
  const h = opts.height || 3.7;
  const coachLen = opts.coachLen || 13;
  const count = opts.coaches || 3;
  const glassMat = createBlackTintedGlassMaterial();

  const bodyMat = new THREE.MeshStandardMaterial({ color: opts.primary, roughness: 0.35, metalness: 0.32 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: opts.stripe, roughness: 0.3, metalness: 0.25 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.6 });

  const totalLen = count * coachLen + (count - 1) * 0.8;
  for (let i = 0; i < count; i++) {
    const zCenter = totalLen / 2 - coachLen / 2 - i * (coachLen + 0.8);
    const coach = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.6, coachLen), bodyMat);
    coach.position.set(0, 0.7 + (h - 0.6) / 2, zCenter);
    coach.castShadow = true;
    coach.userData.paintable = true;
    bodyGroup.add(coach);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, 0.42, coachLen + 0.03), stripeMat);
    stripe.position.set(0, 1.55, zCenter);
    bodyGroup.add(stripe);

    const winBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.07, 0.92, coachLen - 1.2), glassMat);
    winBand.position.set(0, 2.55, zCenter);
    bodyGroup.add(winBand);

    const bogieF = new THREE.Mesh(new THREE.BoxGeometry(w * 0.82, 0.55, 2.2), darkMat);
    bogieF.position.set(0, 0.38, zCenter + coachLen * 0.3);
    const bogieR = bogieF.clone();
    bogieR.position.z = zCenter - coachLen * 0.3;
    bodyGroup.add(bogieF, bogieR);

    if (opts.aeroNose && i === 0) {
      const nose = new THREE.Mesh(new THREE.ConeGeometry(w * 0.56, 3.8, 4), bodyMat);
      nose.rotation.x = Math.PI / 2;
      nose.rotation.y = Math.PI / 4;
      nose.position.set(0, 1.9, zCenter + coachLen / 2 + 1.85);
      bodyGroup.add(nose);

      const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(w * 0.68, 0.85, 0.5), glassMat);
      frontGlass.position.set(0, 2.5, zCenter + coachLen / 2 + 0.6);
      bodyGroup.add(frontGlass);
    }

    if (opts.pantograph && i === 0) {
      const panto = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.65, 1.4), darkMat);
      panto.position.set(0, h + 0.4, zCenter);
      bodyGroup.add(panto);
    }

    if (opts.cargo && i > 0) {
      const container = new THREE.Mesh(
        new THREE.BoxGeometry(w - 0.15, 2.2, coachLen - 1.0),
        new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0x0f766e : 0xb45309, roughness: 0.55 })
      );
      container.position.set(0, 2.4, zCenter);
      bodyGroup.add(container);
    }
  }

  attachLights(bodyGroup, w / 2, totalLen / 2 + (opts.aeroNose ? 3.5 : 0), 1.4, 1.4);
  root.add(createContactShadow(w, totalLen));
  return root;
}

export const SPEC = {
  id: 'train-regular',
  name: 'Regular Train',
  emoji: '🚆',
  number: '9400-2001',
  width: 3.1,
  height: 3.7,
  length: 36,
  maxSpeedKmh: 120,
  accel: 5.5,
  brake: 10,
  isTrain: true,
  chaseDist: 28,
  chaseHeight: 8.5,
  hoodHeight: 2.8,
  hoodOffset: 16,
  hornPreset: 'train',
};

export function createVehicle() {
  return buildTrainModel({ ...SPEC, primary: 0x1e40af, stripe: 0xe2e8f0, coaches: 3, pantograph: true });
}
