// File: js/vehicles/helicopter.js
// Streamlined teardrop rescue helicopter with curved bubble canopy, tapered tail boom, landing skids, rotor hub, nav lights & solid BLACK tinted glass
import * as THREE from 'three';
import { createBlackTintedGlassMaterial } from './base-physics.js';

export const SPEC = {
  id: 'helicopter',
  name: 'Kerala Rescue Heli',
  emoji: '🚁',
  number: 'KL-00-FLY',
  width: 2.6,
  height: 3.15,
  length: 9.4,
  maxSpeedKmh: 225,
  accel: 12.5,
  brake: 14,
  isAir: true,
  isHelicopter: true,
  chaseDist: 13.5,
  chaseHeight: 4.3,
  hoodHeight: 1.85,
  hoodOffset: 2.4,
  hornPreset: 'car',
};

function createTeardropFuselageGeo() {
  // Smooth axisymmetric teardrop profile revolved along Y then rotated forward (+Z)
  const pts = [
    new THREE.Vector2(0.01, -2.5),
    new THREE.Vector2(0.32, -2.25),
    new THREE.Vector2(0.76, -1.6),
    new THREE.Vector2(1.06, -0.7),
    new THREE.Vector2(1.16, 0.3),
    new THREE.Vector2(1.08, 1.35),
    new THREE.Vector2(0.84, 2.15),
    new THREE.Vector2(0.42, 2.65),
    new THREE.Vector2(0.01, 2.82),
  ];
  const geo = new THREE.LatheGeometry(pts, 20);
  geo.rotateX(Math.PI / 2);
  geo.scale(0.95, 0.88, 1.0);
  return geo;
}

export function createVehicle() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  root.userData.bodyGroup = body;

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: 0xea580c,
    roughness: 0.24,
    metalness: 0.32,
    clearcoat: 0.9,
  });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28, metalness: 0.2 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.72 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.22, metalness: 0.9 });
  const glassMat = createBlackTintedGlassMaterial();

  // Streamlined teardrop fuselage shell
  const fuselage = new THREE.Mesh(createTeardropFuselageGeo(), paintMat);
  fuselage.position.set(0, 1.65, 0.55);
  fuselage.castShadow = true;
  fuselage.userData.paintable = true;
  body.add(fuselage);

  // Sleek white rescue livery stripe hugging fuselage
  const stripe = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.08, 8, 24), stripeMat);
  stripe.scale.set(1.02, 0.88, 2.3);
  stripe.position.set(0, 1.50, 0.55);
  body.add(stripe);

  // Curved bubble canopy (solid glossy BLACK tinted glass — zero interior/pilot visible)
  const canopyGeo = new THREE.SphereGeometry(1.06, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58);
  canopyGeo.rotateX(Math.PI / 2);
  const canopy = new THREE.Mesh(canopyGeo, glassMat);
  canopy.scale.set(0.92, 0.78, 1.15);
  canopy.position.set(0, 1.80, 1.98);
  body.add(canopy);

  // Side observation tinted cabin windows
  for (const sx of [-0.94, 0.94]) {
    const win = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 8), glassMat);
    win.scale.set(0.35, 0.72, 1.55);
    win.position.set(sx, 1.82, 0.55);
    body.add(win);
  }

  // Twin upper turbine engine cowling pods + exhaust nozzles
  const cowling = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.62, 2.15, 14), paintMat);
  cowling.rotation.x = Math.PI / 2;
  cowling.scale.set(1.28, 0.72, 1.0);
  cowling.position.set(0, 2.52, -0.08);
  cowling.userData.paintable = true;
  body.add(cowling);

  for (const sx of [-0.36, 0.36]) {
    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.45, 10), darkMat);
    exhaust.rotation.x = Math.PI / 2;
    exhaust.position.set(sx, 2.54, -1.25);
    body.add(exhaust);
  }

  // Tapered aerodynamic tail boom
  const boomGeo = new THREE.CylinderGeometry(0.18, 0.42, 4.9, 14);
  boomGeo.rotateX(Math.PI / 2);
  const boom = new THREE.Mesh(boomGeo, paintMat);
  boom.position.set(0, 1.92, -3.55);
  boom.castShadow = true;
  boom.userData.paintable = true;
  body.add(boom);

  // Horizontal stabilizer wing + swept endplates
  const hStab = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.08, 0.62), stripeMat);
  hStab.position.set(0, 1.98, -4.65);
  body.add(hStab);
  for (const sx of [-1.18, 1.18]) {
    const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.55, 0.48), paintMat);
    endplate.position.set(sx, 2.02, -4.65);
    body.add(endplate);
  }

  // Swept vertical tail fin
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(1.1, 0);
  finShape.lineTo(0.45, 1.65);
  finShape.lineTo(-0.25, 1.65);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 });
  finGeo.rotateY(Math.PI / 2);
  finGeo.translate(-0.07, 1.55, -5.45);
  const fin = new THREE.Mesh(finGeo, stripeMat);
  body.add(fin);

  // Fenestron tail rotor circular shroud guard
  const shroud = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.10, 10, 20), paintMat);
  shroud.rotation.y = Math.PI / 2;
  shroud.position.set(0.08, 2.28, -5.78);
  body.add(shroud);

  // Curved tubular landing skids with angled struts & crossbars
  for (const sx of [-1.05, 1.05]) {
    const skidTube = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 3.85, 10), darkMat);
    skidTube.rotation.x = Math.PI / 2;
    skidTube.position.set(sx, 0.18, 0.72);
    body.add(skidTube);

    // Upturned front ski tip
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.58, 8), darkMat);
    tip.rotation.x = 1.08;
    tip.position.set(sx, 0.31, 2.86);
    body.add(tip);

    // Angled support legs
    for (const sz of [1.62, -0.32]) {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.96, 8), chromeMat);
      strut.position.set(sx * 0.85, 0.62, sz);
      strut.rotation.z = sx > 0 ? 0.36 : -0.36;
      body.add(strut);
    }
  }
  for (const sz of [1.62, -0.32]) {
    const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.85, 8), darkMat);
    crossbar.rotation.z = Math.PI / 2;
    crossbar.position.set(0, 0.82, sz);
    body.add(crossbar);
  }

  // Under-nose rescue searchlight & nav beacons (red port, green starboard)
  const navRed = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  navRed.position.set(-1.12, 1.55, 0.75);
  const navGreen = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
  navGreen.position.set(1.12, 1.55, 0.75);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  beacon.position.set(0, 3.22, -5.58);
  const searchPod = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), darkMat);
  searchPod.position.set(0, 1.02, 2.38);
  const searchLens = new THREE.Mesh(new THREE.CircleGeometry(0.11, 10), new THREE.MeshBasicMaterial({ color: 0xfff8dc }));
  searchLens.position.set(0, 1.02, 2.54);
  body.add(navRed, navGreen, beacon, searchPod, searchLens);

  // Detailed main rotor mast, swashplate hub & 4 airfoil blades
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.72, 12), chromeMat);
  mast.position.set(0, 2.86, 0.58);
  body.add(mast);

  const mainRotor = new THREE.Group();
  mainRotor.position.set(0, 3.22, 0.58);
  const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 0.18, 12), darkMat);
  mainRotor.add(hubCap);
  for (let b = 0; b < 4; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.04, 0.30), darkMat);
    const tipBand = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.045, 0.305), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    tipBand.position.x = 2.3;
    const holder = new THREE.Group();
    holder.rotation.y = (b * Math.PI) / 2;
    blade.position.x = 2.55;
    blade.rotation.x = 0.08;
    blade.add(tipBand);
    holder.add(blade);
    mainRotor.add(holder);
  }
  body.add(mainRotor);
  root.userData.mainRotor = mainRotor;

  // Tail rotor inside circular shroud
  const tailRotor = new THREE.Group();
  tailRotor.position.set(0.08, 2.28, -5.78);
  const tHub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 8), chromeMat);
  tHub.rotation.z = Math.PI / 2;
  const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.05, 0.12), darkMat);
  const t2 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 1.05), darkMat);
  tailRotor.add(tHub, t1, t2);
  body.add(tailRotor);
  root.userData.tailRotor = tailRotor;

  return root;
}
