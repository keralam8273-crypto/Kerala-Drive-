// File: js/vehicles/airplane-prop.js
// Single-engine propeller aircraft with solid BLACK tinted canopy glass (NO humans/animals)
import * as THREE from 'three';
import { createBlackTintedGlassMaterial } from './base-physics.js';

export const SPEC = {
  id: 'airplane-prop',
  name: 'Cessna Prop Plane',
  emoji: '🛩️',
  number: 'KL-00-FLY',
  width: 9.8,
  height: 2.6,
  length: 7.4,
  maxSpeedKmh: 250,
  accel: 14,
  brake: 10,
  isAir: true,
  isAirplane: true,
  stallSpeed: 18,
  chaseDist: 16,
  chaseHeight: 4.8,
  hoodHeight: 1.9,
  hoodOffset: 2.4,
  hornPreset: 'car',
};

export function createVehicle() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  root.userData.bodyGroup = body;

  const paintMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28, metalness: 0.25 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.2 });
  const glassMat = createBlackTintedGlassMaterial();
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.6 });

  // Tapered fuselage
  const fuse = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.32, 6.2), paintMat);
  fuse.position.set(0, 1.35, 0.2);
  fuse.userData.paintable = true;
  fuse.castShadow = true;
  body.add(fuse);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.66, 1.4, 8), accentMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 1.25, 3.85);
  body.add(nose);

  // Solid black tinted cockpit canopy
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.68, 2.0), glassMat);
  canopy.position.set(0, 1.88, 0.75);
  body.add(canopy);

  // High main wing
  const wing = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.16, 1.55), paintMat);
  wing.position.set(0, 2.25, 0.6);
  wing.castShadow = true;
  body.add(wing);

  const wingStripe = new THREE.Mesh(new THREE.BoxGeometry(10.24, 0.18, 0.32), accentMat);
  wingStripe.position.set(0, 2.26, 0.25);
  body.add(wingStripe);

  // Tailplane & vertical fin
  const tailH = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.12, 0.85), paintMat);
  tailH.position.set(0, 1.6, -2.95);
  const tailV = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.65, 1.0), accentMat);
  tailV.position.set(0, 2.15, -2.85);
  body.add(tailH, tailV);

  // Spinning nose propeller
  const propGroup = new THREE.Group();
  propGroup.position.set(0, 1.25, 4.55);
  const blade1 = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.18, 0.06), darkMat);
  const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.15, 0.06), darkMat);
  const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.36, 8), darkMat);
  spinner.rotation.x = Math.PI / 2;
  propGroup.add(blade1, blade2, spinner);
  body.add(propGroup);
  root.userData.propeller = propGroup;

  // Tricycle landing gear
  for (const [gx, gz] of [[-1.15, 0.5], [1.15, 0.5], [0, 2.6]]) {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.85, 6), darkMat);
    strut.position.set(gx, 0.65, gz);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.16, 10), darkMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(gx, 0.28, gz);
    body.add(strut, wheel);
  }

  return root;
}
