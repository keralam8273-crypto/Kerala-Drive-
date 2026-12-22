// File: js/buildings/kerala-villa-modern.js
// Contemporary modern Kerala flat-roof villa: cantilevered balcony, glass railing, teak louvers,
// modern compound wall with pillar lights, sliding gate & interlock driveway connected to road
import * as THREE from 'three';

let sharedMats = null;

function ensureMats() {
  if (sharedMats) return sharedMats;
  sharedMats = {
    stucco: new THREE.MeshStandardMaterial({ color: 0xf4f5f7, roughness: 0.78 }),
    charcoal: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x7c4a21, roughness: 0.68 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x0b1620, roughness: 0.08, metalness: 0.88, clearcoat: 1.0 }),
    railGlass: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.15, metalness: 0.6, transparent: true, opacity: 0.55 }),
    interlock: new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.92 }),
    lampGlow: new THREE.MeshBasicMaterial({ color: 0xfef3c7 }),
    gateMetal: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.75 }),
  };
  return sharedMats;
}

export function buildModernKeralaVilla(seed = 1, opts = {}) {
  const m = ensureMats();
  const g = new THREE.Group();
  const lotW = 20;
  const lotD = 18;

  // Interlock paved courtyard & driveway connecting gate straight to road (+Z)
  const yard = new THREE.Mesh(new THREE.PlaneGeometry(lotW - 0.5, lotD - 0.5), m.interlock);
  yard.rotation.x = -Math.PI / 2;
  yard.position.set(0, 0.025, 0);
  yard.receiveShadow = true;
  yard.userData.sharedMat = true;
  g.add(yard);

  const driveLen = opts.driveLen || 13;
  const drive = new THREE.Mesh(new THREE.PlaneGeometry(4.6, driveLen), m.interlock);
  drive.rotation.x = -Math.PI / 2;
  drive.position.set(0, 0.028, lotD / 2 + driveLen / 2 - 0.4);
  drive.receiveShadow = true;
  drive.userData.sharedMat = true;
  g.add(drive);

  // Modern compound wall (ചുറ്റുമതിൽ) with dark band, open sliding gate & warm pillar lights
  const mkWall = (w, d, x, z) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 1.65, d), m.stucco);
    wall.position.set(x, 0.825, z);
    wall.castShadow = true;
    wall.userData.sharedMat = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.16, d + 0.1), m.charcoal);
    cap.position.set(x, 1.72, z);
    cap.userData.sharedMat = true;
    g.add(wall, cap);
  };
  mkWall(lotW, 0.34, 0, -lotD / 2);
  mkWall(0.34, lotD, -lotW / 2, 0);
  mkWall(0.34, lotD, lotW / 2, 0);
  mkWall(7.0, 0.34, -lotW / 2 + 3.5, lotD / 2);
  mkWall(7.0, 0.34, lotW / 2 - 3.5, lotD / 2);

  for (const sx of [-2.55, 2.55]) {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.68, 2.1, 0.68), m.charcoal);
    pil.position.set(sx, 1.05, lotD / 2);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), m.lampGlow);
    globe.position.set(sx, 2.28, lotD / 2);
    pil.userData.sharedMat = true;
    globe.userData.sharedMat = true;
    g.add(pil, globe);
  }
  // Partially slid open metal gate leaf
  const gateLeaf = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.5, 0.1), m.gateMetal);
  gateLeaf.position.set(-4.7, 0.8, lotD / 2 - 0.25);
  gateLeaf.userData.sharedMat = true;
  g.add(gateLeaf);

  // Ground floor modern box mass + teak accent louver wall
  const gf = new THREE.Mesh(new THREE.BoxGeometry(11.6, 3.3, 8.8), m.stucco);
  gf.position.set(0, 1.65, -2.0);
  gf.castShadow = true;
  gf.receiveShadow = true;
  gf.userData.sharedMat = true;
  g.add(gf);

  // Upper floor cantilevered contemporary volume
  const uf = new THREE.Mesh(new THREE.BoxGeometry(10.2, 3.1, 9.6), seed % 2 === 0 ? m.charcoal : m.stucco);
  uf.position.set(0.8, 4.95, -0.8);
  uf.castShadow = true;
  uf.userData.sharedMat = true;
  g.add(uf);

  // Flat overhang roof fascia slab
  const roof = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.34, 11.2), m.charcoal);
  roof.position.set(0.6, 6.65, -0.6);
  roof.castShadow = true;
  roof.userData.sharedMat = true;
  g.add(roof);

  // Cantilevered front balcony with glass railing & warm teak soffit accents
  const balcFloor = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.26, 2.6), m.wood);
  balcFloor.position.set(-0.6, 3.35, 3.4);
  balcFloor.userData.sharedMat = true;
  const balcGlass = new THREE.Mesh(new THREE.BoxGeometry(6.7, 1.05, 0.08), m.railGlass);
  balcGlass.position.set(-0.6, 4.0, 4.65);
  balcGlass.userData.sharedMat = true;
  g.add(balcFloor, balcGlass);

  // Tall tinted architectural glass windows
  for (const [wx, wy, wz, w, h] of [
    [-3.2, 1.75, 2.44, 2.6, 2.1],
    [2.4, 1.75, 2.44, 3.0, 2.1],
    [1.8, 5.05, 4.04, 4.2, 1.9],
    [-2.4, 5.05, 4.04, 2.2, 1.9],
  ]) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), m.glass);
    win.position.set(wx, wy, wz);
    win.userData.sharedMat = true;
    g.add(win);
  }

  // Warm vertical teak facade louvers
  for (let i = 0; i < 5; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.0, 0.28), m.wood);
    slat.position.set(-4.1 + i * 0.34, 4.95, 4.08);
    slat.userData.sharedMat = true;
    g.add(slat);
  }

  g.userData.radius = 10.6;
  return g;
}
