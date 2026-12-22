// File: js/vehicles/houseboat.js
// Authentic Kerala Kettuvallam backwater houseboat with curved wooden hull, woven arched bamboo canopy & black tinted windows (NO humans/animals)
import * as THREE from 'three';
import { createBlackTintedGlassMaterial } from './base-physics.js';

export const SPEC = {
  id: 'houseboat',
  name: 'Kerala Houseboat',
  emoji: '🛶',
  number: 'KL-00-KVL',
  width: 3.4,
  height: 3.1,
  length: 13.8,
  maxSpeedKmh: 34,
  accel: 4.2,
  brake: 7.5,
  isBoat: true,
  chaseDist: 18,
  chaseHeight: 6.0,
  hoodHeight: 2.4,
  hoodOffset: 4.2,
  hornPreset: 'ship',
};

export function createVehicle() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  root.userData.bodyGroup = body;

  const hullMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.78, metalness: 0.08 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x7c4a21, roughness: 0.72 });
  const bambooMat = new THREE.MeshStandardMaterial({ color: 0xc29251, roughness: 0.88 });
  const bandMat = new THREE.MeshStandardMaterial({ color: 0x5c3818, roughness: 0.82 });
  const glassMat = createBlackTintedGlassMaterial();

  // Curved traditional Kettuvallam wooden hull profile
  const s = new THREE.Shape();
  s.moveTo(-6.2, 0.25);
  s.quadraticCurveTo(-7.1, 0.55, -7.2, 1.35);
  s.lineTo(-6.6, 1.2);
  s.lineTo(6.4, 1.2);
  s.lineTo(7.1, 1.55); // upturned prow
  s.quadraticCurveTo(6.8, 0.45, 5.8, 0.25);
  s.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(s, {
    depth: 3.0,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.12,
    bevelSegments: 2,
  });
  hullGeo.center();
  hullGeo.rotateY(-Math.PI / 2);
  hullGeo.translate(0, 0.65, 0);
  const hull = new THREE.Mesh(hullGeo, hullMat);
  hull.castShadow = true;
  hull.userData.paintable = true;
  body.add(hull);

  // Teak plank deck surface
  const deck = new THREE.Mesh(new THREE.BoxGeometry(3.05, 0.12, 12.2), deckMat);
  deck.position.set(0, 1.15, 0);
  body.add(deck);

  // Arched woven bamboo Kettuvallam cabin canopy (Valavara)
  const canopy = new THREE.Mesh(
    new THREE.CylinderGeometry(1.48, 1.56, 8.2, 18, 1, false, 0, Math.PI),
    bambooMat
  );
  canopy.rotation.z = Math.PI / 2;
  canopy.rotation.y = Math.PI / 2;
  canopy.scale.set(1.0, 1.1, 1.0);
  canopy.position.set(0, 1.22, -0.75);
  canopy.castShadow = true;
  body.add(canopy);

  // Decorative dark coir-rope rib bands over the woven canopy
  for (let z = -4.2; z <= 2.6; z += 1.35) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.055, 6, 20, Math.PI), bandMat);
    rib.position.set(0, 1.22, z);
    body.add(rib);
  }

  // Solid black tinted cabin windows along sides & front facade
  const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.05, 0.08), glassMat);
  frontGlass.position.set(0, 1.82, 3.36);
  const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(3.02, 0.72, 6.2), glassMat);
  sideGlass.position.set(0, 1.82, -0.75);
  body.add(frontGlass, sideGlass);

  // Front wooden veranda railings & subtle warm deck lanterns
  for (const sx of [-1.42, 1.42]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 3.0), deckMat);
    rail.position.set(sx, 1.88, 4.95);
    const lantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xfde68a })
    );
    lantern.position.set(sx, 2.02, 3.6);
    body.add(rail, lantern);
  }

  return root;
}
