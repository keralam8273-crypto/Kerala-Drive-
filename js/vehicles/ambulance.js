// File: js/vehicles/ambulance.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights, attachDoorDetails } from './base-physics.js';

export const SPEC = {
  id: 'ambulance',
  name: 'Ambulance',
  emoji: '🚑',
  number: '9400-1080',
  width: 2.15,
  height: 2.48,
  length: 5.5,
  maxSpeedKmh: 132,
  accel: 11.2,
  brake: 20,
  chaseDist: 11.4,
  chaseHeight: 4.6,
  hoodHeight: 1.9,
  hoodOffset: 1.7,
  hornPreset: 'siren',
  category: 'road',
  isEmergency: true,
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const whiteMat = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.28, metalness: 0.2, clearcoat: 0.85 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 });
  const glassMat = createBlackTintedGlassMaterial();

  const body = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.85, 5.4), whiteMat);
  body.position.y = 1.45;
  body.castShadow = true;
  body.userData.paintable = true;
  bodyGroup.add(body);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.19, 0.28, 5.44), redMat);
  stripe.position.y = 1.15;
  bodyGroup.add(stripe);

  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.62, 1.4), glassMat);
  glass.position.set(0, 1.82, 2.02);
  bodyGroup.add(glass);

  const beaconRedMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.2 });
  const beaconBlueMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x2563eb, emissiveIntensity: 1.2 });
  const barRed = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.18, 0.26), beaconRedMat);
  barRed.position.set(-0.34, 2.48, 1.6);
  const barBlue = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.18, 0.26), beaconBlueMat);
  barBlue.position.set(0.34, 2.48, 1.6);
  bodyGroup.add(barRed, barBlue);
  root.userData.emergencyBeacons = { red: beaconRedMat, blue: beaconBlueMat };

  const wheels = [];
  for (const [wx, wz] of [[-1.02, 1.7], [1.02, 1.7], [-1.02, -1.7], [1.02, -1.7]]) {
    const wh = createWheelAssembly(0.4, 0.26, 0xcbd5e1);
    wh.position.set(wx, 0.4, wz);
    root.add(wh);
    wheels.push(wh);
  }
  root.userData.wheels = wheels;

  attachDoorDetails(bodyGroup, 1.07, 1.32, 1.35, -1.05);
  attachPlates(bodyGroup, 'KL-00-AMB', 2.7, 0.65);
  attachLights(bodyGroup, 1.07, 2.7, 0.85, 0.88);
  root.add(createContactShadow(2.15, 5.5));
  return root;
}
