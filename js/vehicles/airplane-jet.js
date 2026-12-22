// File: js/vehicles/airplane-jet.js
// Sleek twin-engine business/passenger jet with swept wings & solid BLACK tinted windows (NO humans/animals)
import * as THREE from 'three';
import { createBlackTintedGlassMaterial } from './base-physics.js';

export const SPEC = {
  id: 'airplane-jet',
  name: 'Kerala Express Jet',
  emoji: '✈️',
  number: 'KL-00-FLY',
  width: 14.2,
  height: 3.4,
  length: 12.6,
  maxSpeedKmh: 460,
  accel: 22,
  brake: 14,
  isAir: true,
  isAirplane: true,
  stallSpeed: 28,
  chaseDist: 22,
  chaseHeight: 6.2,
  hoodHeight: 2.3,
  hoodOffset: 5.0,
  hornPreset: 'car',
};

export function createVehicle() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  root.userData.bodyGroup = body;

  const paintMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.35 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.28, metalness: 0.25 });
  const glassMat = createBlackTintedGlassMaterial();
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.78 });

  // Cylindrical fuselage
  const fuse = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 0.96, 10.6, 14), paintMat);
  fuse.rotation.x = Math.PI / 2;
  fuse.position.set(0, 1.85, 0);
  fuse.userData.paintable = true;
  fuse.castShadow = true;
  body.add(fuse);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(1.02, 2.5, 14), paintMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 1.85, 6.55);
  body.add(nose);

  // Solid black tinted cockpit windshield & passenger window bands
  const cockpit = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.56, 1.25), glassMat);
  cockpit.position.set(0, 2.28, 5.4);
  cockpit.rotation.x = 0.25;
  body.add(cockpit);

  const winBand = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.34, 7.6), glassMat);
  winBand.position.set(0, 2.02, 0.1);
  body.add(winBand);

  const livery = new THREE.Mesh(new THREE.BoxGeometry(2.07, 0.24, 9.6), stripeMat);
  livery.position.set(0, 1.66, 0);
  body.add(livery);

  // Swept wings
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.22, 2.35), paintMat);
    wing.position.set(side * 3.8, 1.62, -0.35);
    wing.rotation.y = side * -0.26;
    wing.castShadow = true;
    body.add(wing);

    const winglet = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 0.9), stripeMat);
    winglet.position.set(side * 7.0, 2.05, -1.2);
    body.add(winglet);

    // Under-wing turbofan engine pods
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 2.2, 12), metalMat);
    pod.rotation.x = Math.PI / 2;
    pod.position.set(side * 2.55, 1.22, 0.55);
    body.add(pod);
  }

  // T-tail stabilizer & fin
  const tailV = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.7, 2.1), stripeMat);
  tailV.position.set(0, 3.25, -4.45);
  const tailH = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.16, 1.2), paintMat);
  tailH.position.set(0, 4.5, -4.65);
  body.add(tailV, tailH);

  return root;
}
