// File: js/vehicles/fire-truck.js
// Kerala Fire Force Emergency Truck — sculpted red cab & equipment body,
// aluminum roof ladders, water cannon monitor, flashing red/blue lightbar & solid glossy BLACK tinted glass
import * as THREE from 'three';
import {
  createBlackTintedGlassMaterial,
  createContactShadow,
  createWheelAssembly,
  attachPlates,
  attachLights,
  attachDoorDetails,
} from './base-physics.js';

export const SPEC = {
  id: 'fire-truck',
  name: 'Kerala Fire Force',
  emoji: '🚒',
  number: '9400-1101',
  width: 2.52,
  height: 3.18,
  length: 8.2,
  maxSpeedKmh: 112,
  accel: 8.8,
  brake: 19,
  chaseDist: 12.6,
  chaseHeight: 5.0,
  hoodHeight: 2.2,
  hoodOffset: 2.65,
  hornPreset: 'siren',
  category: 'road',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const redMat = new THREE.MeshPhysicalMaterial({
    color: 0xc81e1e,
    roughness: 0.22,
    metalness: 0.38,
    clearcoat: 0.9,
  });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
  const shutterMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.32, metalness: 0.72 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6, metalness: 0.35 });
  const glassMat = createBlackTintedGlassMaterial();

  // Chassis base
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.56, 8.05), darkMat);
  chassis.position.set(0, 0.66, 0);
  chassis.castShadow = true;
  bodyGroup.add(chassis);

  // Beveled front crew cab
  const cabShape = new THREE.Shape();
  cabShape.moveTo(1.5, 0.9);
  cabShape.lineTo(3.85, 0.9);
  cabShape.quadraticCurveTo(4.08, 1.05, 4.02, 2.15);
  cabShape.quadraticCurveTo(3.92, 2.95, 3.25, 3.02);
  cabShape.lineTo(1.5, 3.02);
  cabShape.closePath();

  const cabGeo = new THREE.ExtrudeGeometry(cabShape, {
    depth: 2.28,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 2,
  });
  cabGeo.center();
  cabGeo.rotateY(-Math.PI / 2);
  cabGeo.translate(0, 1.96, 2.75);
  const cab = new THREE.Mesh(cabGeo, redMat);
  cab.castShadow = true;
  cab.userData.paintable = true;
  bodyGroup.add(cab);

  // Rear fire pump & water tank equipment body
  const rearBox = new THREE.Mesh(new THREE.BoxGeometry(2.48, 2.12, 5.25), redMat);
  rearBox.position.set(0, 1.98, -1.32);
  rearBox.castShadow = true;
  rearBox.userData.paintable = true;
  bodyGroup.add(rearBox);

  // Reflective white safety stripe wrap
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.51, 0.24, 7.98), whiteMat);
  stripe.position.set(0, 1.38, 0.02);
  bodyGroup.add(stripe);

  // Aluminum rolling-shutter equipment bays on both sides
  for (const side of [-1, 1]) {
    for (const bz of [-0.15, -1.65, -3.1]) {
      const bay = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.32, 1.24), shutterMat);
      bay.position.set(side * 1.25, 1.96, bz);
      bodyGroup.add(bay);
    }
  }

  // Solid glossy BLACK tinted cab windows (zero interiors/drivers visible)
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.86, 0.08), glassMat);
  windshield.position.set(0, 2.38, 4.02);
  windshield.rotation.x = -0.14;
  bodyGroup.add(windshield);

  const sideWin = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.72, 1.72), glassMat);
  sideWin.position.set(0, 2.38, 2.78);
  bodyGroup.add(sideWin);

  // Front chrome bumper & recessed grille
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.56, 0.12), darkMat);
  grille.position.set(0, 1.48, 4.08);
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.34, 0.28), shutterMat);
  bumper.position.set(0, 0.78, 4.10);
  bodyGroup.add(grille, bumper);

  // Roof-mounted extension ladder (dual aluminum rails + rungs)
  const ladderGrp = new THREE.Group();
  ladderGrp.position.set(-0.55, 3.16, -1.1);
  for (const lx of [-0.26, 0.26]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.14, 4.9), shutterMat);
    rail.position.x = lx;
    ladderGrp.add(rail);
  }
  for (let rz = -2.2; rz <= 2.2; rz += 0.55) {
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.05, 0.05), shutterMat);
    rung.position.z = rz;
    ladderGrp.add(rung);
  }
  bodyGroup.add(ladderGrp);

  // Roof water cannon monitor turret
  const turretBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.34, 10), darkMat);
  turretBase.position.set(0.62, 3.22, -0.3);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.10, 0.85, 8), shutterMat);
  barrel.rotation.x = Math.PI / 2 - 0.28;
  barrel.position.set(0.62, 3.45, 0.10);
  bodyGroup.add(turretBase, barrel);

  // Flashing Red & Blue emergency lightbar
  const beaconRedMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.5 });
  const beaconBlueMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x2563eb, emissiveIntensity: 1.5 });
  const barBase = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.09, 0.34), darkMat);
  barBase.position.set(0, 3.12, 3.18);
  const barRed = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.28), beaconRedMat);
  barRed.position.set(-0.46, 3.20, 3.18);
  const barBlue = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.28), beaconBlueMat);
  barBlue.position.set(0.46, 3.20, 3.18);
  bodyGroup.add(barBase, barRed, barBlue);
  root.userData.emergencyBeacons = { red: beaconRedMat, blue: beaconBlueMat };

  // Heavy-duty dual-axle wheels seated cleanly at y = 0
  const wheels = [];
  for (const [wx, wz] of [[-1.18, 2.55], [1.18, 2.55], [-1.18, -1.55], [1.18, -1.55], [-1.18, -2.65], [1.18, -2.65]]) {
    const wh = createWheelAssembly(0.52, 0.32, 0xe2e8f0);
    wh.position.set(wx, 0.52, wz);
    root.add(wh);
    wheels.push(wh);
  }
  root.userData.wheels = wheels;

  attachDoorDetails(bodyGroup, 1.24, 1.78, 2.75, null);
  attachPlates(bodyGroup, 'KL-00-FIRE', 4.18, 0.72);
  attachLights(bodyGroup, 1.22, 4.08, 1.18, 1.15);
  root.add(createContactShadow(2.6, 8.3));
  return root;
}
