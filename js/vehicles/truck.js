// File: js/vehicles/truck.js
// Detailed Kerala cargo lorry with beveled aero cab, roof deflector, ribbed container, side fuel tanks, exhaust stacks & black tinted glass
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'truck',
  name: 'Heavy Truck / Lorry',
  emoji: '🚚',
  number: '9400-3004',
  width: 2.55,
  height: 3.65,
  length: 9.8,
  maxSpeedKmh: 88,
  accel: 6.0,
  brake: 14,
  chaseDist: 15.5,
  chaseHeight: 5.8,
  hoodHeight: 2.4,
  hoodOffset: 3.6,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const cabMat = new THREE.MeshPhysicalMaterial({ color: 0xea580c, roughness: 0.34, metalness: 0.25, clearcoat: 0.7 });
  const cargoMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.58, metalness: 0.3 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.65, metalness: 0.4 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.22, metalness: 0.88 });
  const glassMat = createBlackTintedGlassMaterial();

  // Chassis rails
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.28, 9.2), trimMat);
  frame.position.set(0, 0.72, 0);
  bodyGroup.add(frame);

  // Beveled truck cab profile
  const s = new THREE.Shape();
  s.moveTo(-1.25, 0.75);
  s.lineTo(1.25, 0.75);
  s.lineTo(1.25, 1.95);
  s.quadraticCurveTo(1.20, 2.75, 0.85, 2.86);
  s.lineTo(-1.25, 2.86);
  s.closePath();
  const cabGeo = new THREE.ExtrudeGeometry(s, { depth: 2.26, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.06, bevelSegments: 2 });
  cabGeo.center();
  cabGeo.rotateY(-Math.PI / 2);
  cabGeo.translate(0, 1.82, 3.28);
  const cab = new THREE.Mesh(cabGeo, cabMat);
  cab.castShadow = true;
  cab.userData.paintable = true;
  bodyGroup.add(cab);

  // Aero roof wind deflector fairing
  const fairing = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.58, 1.1), cabMat);
  fairing.position.set(0, 3.12, 2.65);
  fairing.rotation.x = 0.42;
  bodyGroup.add(fairing);

  // Solid black tinted windshield & side cab windows
  const cabWin = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.78, 1.52), glassMat);
  cabWin.position.set(0, 2.22, 3.80);
  bodyGroup.add(cabWin);

  // Chrome front grille & heavy steel bumper
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.62, 0.10), chromeMat);
  grille.position.set(0, 1.32, 4.56);
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.34, 0.32), trimMat);
  bumper.position.set(0, 0.78, 4.54);
  bodyGroup.add(grille, bumper);

  // Twin vertical chrome exhaust stacks behind cab
  for (const sx of [-1.24, 1.24]) {
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 2.4, 8), chromeMat);
    stack.position.set(sx, 2.25, 1.98);
    bodyGroup.add(stack);

    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.10), trimMat);
    mir.position.set(sx * 1.12, 2.2, 4.18);
    bodyGroup.add(mir);
  }

  // Side diesel tank cylinders
  for (const sx of [-1.05, 1.05]) {
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.6, 10), chromeMat);
    tank.rotation.x = Math.PI / 2;
    tank.position.set(sx, 0.76, 0.9);
    bodyGroup.add(tank);
  }

  // Ribbed cargo container box
  const cargo = new THREE.Mesh(new THREE.BoxGeometry(2.55, 2.75, 6.45), cargoMat);
  cargo.position.set(0, 2.25, -1.42);
  cargo.castShadow = true;
  cargo.receiveShadow = true;
  bodyGroup.add(cargo);

  // Subtle vertical corrugation ribs along container sides
  for (let z = -4.2; z <= 1.4; z += 0.92) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(2.60, 2.66, 0.12), new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.5 }));
    rib.position.set(0, 2.25, z);
    bodyGroup.add(rib);
  }

  const wheels = [];
  for (const wz of [3.35, -1.65, -3.25]) {
    for (const wx of [-1.22, 1.22]) {
      const wh = createWheelAssembly(0.52, 0.34, 0xcbd5e1);
      wh.position.set(wx, 0.52, wz);
      root.add(wh);
      wheels.push(wh);
    }
  }
  root.userData.wheels = wheels;

  attachPlates(bodyGroup, 'KL-00-TRK', 4.68, 0.72);
  attachLights(bodyGroup, 1.25, 4.60, 0.98, 1.0);
  root.add(createContactShadow(2.6, 9.8));
  return root;
}
