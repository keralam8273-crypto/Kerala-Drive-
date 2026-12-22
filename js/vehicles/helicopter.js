// File: js/vehicles/helicopter.js
// Utility helicopter with spinning main & tail rotors, skids & solid BLACK tinted canopy glass (NO humans/animals)
import * as THREE from 'three';
import { createBlackTintedGlassMaterial } from './base-physics.js';

export const SPEC = {
  id: 'helicopter',
  name: 'Kerala Rescue Heli',
  emoji: '🚁',
  number: 'KL-00-FLY',
  width: 2.6,
  height: 3.1,
  length: 8.6,
  maxSpeedKmh: 220,
  accel: 12,
  brake: 14,
  isAir: true,
  isHelicopter: true,
  chaseDist: 14,
  chaseHeight: 4.5,
  hoodHeight: 1.8,
  hoodOffset: 2.2,
  hornPreset: 'car',
};

export function createVehicle() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  root.userData.bodyGroup = body;

  const paintMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.3, metalness: 0.28 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.7 });
  const glassMat = createBlackTintedGlassMaterial();

  // Main cabin body
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.55, 4.1), paintMat);
  cabin.position.set(0, 1.62, 0.75);
  cabin.userData.paintable = true;
  cabin.castShadow = true;
  body.add(cabin);

  // Solid black tinted wrap-around cockpit glass
  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.92, 1.75), glassMat);
  glass.position.set(0, 1.74, 2.02);
  body.add(glass);

  const sideWin = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.62, 1.5), glassMat);
  sideWin.position.set(0, 1.8, 0.35);
  body.add(sideWin);

  const band = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.22, 4.12), stripeMat);
  band.position.set(0, 1.24, 0.75);
  body.add(band);

  // Tail boom & stabilizer fin
  const boom = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.48, 4.8), paintMat);
  boom.position.set(0, 1.85, -3.4);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.45, 0.85), stripeMat);
  fin.position.set(0, 2.25, -5.6);
  body.add(boom, fin);

  // Landing skids
  for (const sx of [-0.95, 0.95]) {
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.8, 8), darkMat);
    skid.rotation.x = Math.PI / 2;
    skid.position.set(sx, 0.22, 0.7);
    const sF = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.82, 0.08), darkMat);
    sF.position.set(sx, 0.62, 1.65);
    const sR = sF.clone();
    sR.position.z = -0.35;
    body.add(skid, sF, sR);
  }

  // Spinning main rotor assembly
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.65, 8), darkMat);
  mast.position.set(0, 2.68, 0.65);
  body.add(mast);

  const mainRotor = new THREE.Group();
  mainRotor.position.set(0, 2.98, 0.65);
  const m1 = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.06, 0.34), darkMat);
  const m2 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 9.6), darkMat);
  mainRotor.add(m1, m2);
  body.add(mainRotor);
  root.userData.mainRotor = mainRotor;

  // Tail rotor
  const tailRotor = new THREE.Group();
  tailRotor.position.set(0.32, 2.25, -5.6);
  const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.55, 0.14), darkMat);
  const t2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 1.55), darkMat);
  tailRotor.add(t1, t2);
  body.add(tailRotor);
  root.userData.tailRotor = tailRotor;

  return root;
}
