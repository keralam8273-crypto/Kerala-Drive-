// File: js/vehicles/police-cruiser.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights, attachDoorDetails } from './base-physics.js';

export const SPEC = {
  id: 'police-cruiser',
  name: 'Police Cruiser',
  emoji: '🚓',
  number: '9400-1000',
  width: 1.98,
  height: 1.72,
  length: 4.65,
  maxSpeedKmh: 162,
  accel: 14.5,
  brake: 24,
  chaseDist: 9.8,
  chaseHeight: 4.1,
  hoodHeight: 1.5,
  hoodOffset: 0.8,
  hornPreset: 'siren',
  category: 'road',
  isEmergency: true,
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const whiteMat = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.35, clearcoat: 0.8 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.35 });
  const glassMat = createBlackTintedGlassMaterial();

  const lower = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.68, 4.65), whiteMat);
  lower.position.y = 0.72;
  lower.castShadow = true;
  lower.userData.paintable = true;
  bodyGroup.add(lower);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.2, 4.68), navyMat);
  stripe.position.y = 0.68;
  bodyGroup.add(stripe);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.58, 2.35), whiteMat);
  cabin.position.set(0, 1.32, -0.2);
  bodyGroup.add(cabin);

  const win = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.44, 2.15), glassMat);
  win.position.set(0, 1.3, -0.2);
  bodyGroup.add(win);

  const beaconRedMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.2 });
  const beaconBlueMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x2563eb, emissiveIntensity: 1.2 });
  const lightRed = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.22), beaconRedMat);
  lightRed.position.set(-0.26, 1.68, -0.1);
  const lightBlue = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.22), beaconBlueMat);
  lightBlue.position.set(0.26, 1.68, -0.1);
  bodyGroup.add(lightRed, lightBlue);
  root.userData.emergencyBeacons = { red: beaconRedMat, blue: beaconBlueMat };

  const wheels = [];
  for (const [wx, wz] of [[-0.95, 1.44], [0.95, 1.44], [-0.95, -1.44], [0.95, -1.44]]) {
    const wh = createWheelAssembly(0.39, 0.25, 0x1e293b);
    wh.position.set(wx, 0.39, wz);
    root.add(wh);
    wheels.push(wh);
  }
  root.userData.wheels = wheels;

  attachDoorDetails(bodyGroup, 0.99, 0.9, 0.25, -0.78);
  attachPlates(bodyGroup, 'KL-00-POL', 2.33, 0.6);
  attachLights(bodyGroup, 0.98, 2.33, 0.78, 0.8);
  root.add(createContactShadow(1.98, 4.65));
  return root;
}
