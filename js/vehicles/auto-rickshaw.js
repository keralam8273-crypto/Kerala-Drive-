// File: js/vehicles/auto-rickshaw.js
// Authentic Kerala yellow-and-black Auto-Rickshaw with curved canopy, front mudguard, side mirrors & solid glossy BLACK tinted windshield
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'auto-rickshaw',
  name: 'Auto-Rickshaw',
  emoji: '🛺',
  number: '9400-3003',
  width: 1.42,
  height: 1.84,
  length: 2.78,
  maxSpeedKmh: 65,
  accel: 9.4,
  brake: 17,
  chaseDist: 6.7,
  chaseHeight: 3.2,
  hoodHeight: 1.38,
  hoodOffset: 0.45,
  hornPreset: 'auto',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const blackMat = new THREE.MeshPhysicalMaterial({ color: 0x111827, roughness: 0.28, metalness: 0.35, clearcoat: 0.85 });
  const yellowMat = new THREE.MeshPhysicalMaterial({ color: 0xfacc15, roughness: 0.34, metalness: 0.14, clearcoat: 0.7 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.65 });
  const glassMat = createBlackTintedGlassMaterial();

  // Lower beveled chassis body
  const chassisShape = new THREE.Shape();
  chassisShape.moveTo(-1.26, 0.28);
  chassisShape.lineTo(0.88, 0.28);
  chassisShape.quadraticCurveTo(1.28, 0.34, 1.30, 0.72);
  chassisShape.quadraticCurveTo(1.24, 0.98, 0.90, 1.02);
  chassisShape.lineTo(-1.22, 1.02);
  chassisShape.quadraticCurveTo(-1.32, 0.94, -1.26, 0.28);
  const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, {
    depth: 1.24,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2,
  });
  chassisGeo.center();
  chassisGeo.rotateY(-Math.PI / 2);
  chassisGeo.translate(0, 0.64, -0.02);
  const base = new THREE.Mesh(chassisGeo, blackMat);
  base.castShadow = true;
  base.userData.paintable = true;
  bodyGroup.add(base);

  // Curved yellow upper beltline & rounded arched canopy top
  const canopyArch = new THREE.Mesh(
    new THREE.CylinderGeometry(0.69, 0.70, 2.16, 18, 1, false, 0, Math.PI),
    yellowMat
  );
  canopyArch.rotation.z = Math.PI / 2;
  canopyArch.rotation.y = Math.PI / 2;
  canopyArch.position.set(0, 1.28, -0.14);
  canopyArch.castShadow = true;
  bodyGroup.add(canopyArch);

  const canopySkirt = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.34, 2.12), yellowMat);
  canopySkirt.position.set(0, 1.13, -0.14);
  bodyGroup.add(canopySkirt);

  // Curved solid black tinted windshield & enclosed side panels (zero interior visible)
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.56, 0.08), glassMat);
  windshield.position.set(0, 1.24, 0.95);
  windshield.rotation.x = -0.20;
  bodyGroup.add(windshield);

  const sideCurtains = new THREE.Mesh(new THREE.BoxGeometry(1.40, 0.52, 1.88), glassMat);
  sideCurtains.position.set(0, 1.24, -0.08);
  bodyGroup.add(sideCurtains);

  // Chrome A-pillar frame & front fender
  const fender = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.22, 12, 1, false, 0, Math.PI),
    yellowMat
  );
  fender.rotation.z = Math.PI / 2;
  fender.position.set(0, 0.30, 1.04);
  bodyGroup.add(fender);

  // Round front bumper & rear bumper bar
  const bumper = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.32, 8), trimMat);
  bumper.rotation.z = Math.PI / 2;
  bumper.position.set(0, 0.38, 1.34);
  bodyGroup.add(bumper);

  // Side mirrors
  for (const sx of [-0.78, 0.78]) {
    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.06), trimMat);
    mir.position.set(sx, 1.12, 0.88);
    bodyGroup.add(mir);
  }

  // Round retro central headlight
  const hlRim = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 14), trimMat);
  hlRim.rotation.x = Math.PI / 2;
  hlRim.position.set(0, 0.72, 1.33);
  bodyGroup.add(hlRim);

  const wheels = [];
  const fw = createWheelAssembly(0.24, 0.16, 0xe2e8f0);
  fw.position.set(0, 0.24, 1.04);
  root.add(fw);
  wheels.push(fw);
  for (const wx of [-0.64, 0.64]) {
    const rw = createWheelAssembly(0.24, 0.16, 0xe2e8f0);
    rw.position.set(wx, 0.24, -0.92);
    root.add(rw);
    wheels.push(rw);
  }
  root.userData.wheels = wheels;

  attachPlates(bodyGroup, 'KL-00-AUTO', 1.34, 0.44);
  attachLights(bodyGroup, 0.62, 1.33, 0.68, 0.62);
  root.add(createContactShadow(1.45, 2.8));
  return root;
}
