// File: js/buildings/kerala-house.js
// Authentic Kerala residential house: clay-tile sloping roof (ഓടിട്ട മേൽക്കൂര), plastered compound wall (ചുറ്റുമതിൽ),
// gate pillars, open gate, circular Kerala well (കിണർ), rooftop water tank & paved driveway (വീട്ടുവഴി)
import * as THREE from 'three';
import { createClayTileTexture } from '../core/procedural-loader.js';
import { buildKeralaWell } from '../biomes/kerala-waterways.js';

const WALL_COLORS = [0xf8efe1, 0xeef2f6, 0xfef3c7, 0xe7f3ea, 0xfde8e4];

let cachedTileMat = null;
let cachedCompoundMat = null;
let cachedCapMat = null;
let cachedWoodMat = null;
let cachedWinMat = null;
let cachedDriveMat = null;
let cachedTankMat = null;

function ensureMats() {
  if (!cachedTileMat) {
    cachedTileMat = new THREE.MeshStandardMaterial({ map: createClayTileTexture(), roughness: 0.78 });
    cachedCompoundMat = new THREE.MeshStandardMaterial({ color: 0xe2d8c8, roughness: 0.9 });
    cachedCapMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 });
    cachedWoodMat = new THREE.MeshStandardMaterial({ color: 0x5c3720, roughness: 0.82 });
    cachedWinMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.65 });
    cachedDriveMat = new THREE.MeshStandardMaterial({ color: 0x8b6a4d, roughness: 0.94 });
    cachedTankMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55 });
  }
}

export function buildKeralaHouse(seed = 1, opts = {}) {
  ensureMats();
  const g = new THREE.Group();
  const wallHex = WALL_COLORS[Math.abs(seed) % WALL_COLORS.length];
  const wallMat = new THREE.MeshStandardMaterial({ color: wallHex, roughness: 0.88 });

  const lotW = 20;
  const lotD = 18;
  const wallH = 1.55;

  // Paved courtyard & approach driveway strip (വീട്ടുവഴി) extending out front toward road (+Z)
  const courtyard = new THREE.Mesh(new THREE.PlaneGeometry(lotW - 0.6, lotD - 0.6), cachedDriveMat);
  courtyard.rotation.x = -Math.PI / 2;
  courtyard.position.set(0, 0.025, 0);
  courtyard.receiveShadow = true;
  courtyard.userData.sharedMat = true;
  g.add(courtyard);

  const driveLen = opts.driveLen || 14;
  const driveway = new THREE.Mesh(new THREE.PlaneGeometry(4.2, driveLen), cachedDriveMat);
  driveway.rotation.x = -Math.PI / 2;
  driveway.position.set(0, 0.028, lotD / 2 + driveLen / 2 - 0.4);
  driveway.receiveShadow = true;
  driveway.userData.sharedMat = true;
  g.add(driveway);

  // Compound Wall (ചുറ്റുമതിൽ) with coping cap & front open gate + pillars
  const makeWallSeg = (w, d, x, z) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), cachedCompoundMat);
    wall.position.set(x, wallH / 2, z);
    wall.castShadow = true;
    wall.userData.sharedMat = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.14, 0.14, d + 0.14), cachedCapMat);
    cap.position.set(x, wallH + 0.07, z);
    cap.userData.sharedMat = true;
    g.add(wall, cap);
  };

  makeWallSeg(lotW, 0.36, 0, -lotD / 2); // back
  makeWallSeg(0.36, lotD, -lotW / 2, 0); // left
  makeWallSeg(0.36, lotD, lotW / 2, 0); // right
  makeWallSeg(7.2, 0.36, -lotW / 2 + 3.6, lotD / 2); // front-left
  makeWallSeg(7.2, 0.36, lotW / 2 - 3.6, lotD / 2); // front-right

  // Gate pillars
  for (const sx of [-2.45, 2.45]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.68, 2.15, 0.68), wallMat);
    pillar.position.set(sx, 1.075, lotD / 2);
    pillar.castShadow = true;
    const pCap = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.18, 0.84), cachedCapMat);
    pCap.position.set(sx, 2.24, lotD / 2);
    pCap.userData.sharedMat = true;
    g.add(pillar, pCap);
  }

  // Elevated plinth & house body
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.62, 8.6), cachedCapMat);
  plinth.position.set(-1.2, 0.31, -1.6);
  plinth.userData.sharedMat = true;
  const body = new THREE.Mesh(new THREE.BoxGeometry(9.6, 3.65, 7.6), wallMat);
  body.position.set(-1.2, 2.44, -1.6);
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(plinth, body);

  // Sloping Mangalore clay-tile roof (ഓടിട്ട മേൽക്കൂര) with generous rain eaves
  const roof = new THREE.Mesh(new THREE.ConeGeometry(8.1, 2.85, 4), cachedTileMat);
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(1.18, 1.0, 0.96);
  roof.position.set(-1.2, 5.65, -1.6);
  roof.castShadow = true;
  roof.userData.sharedMat = true;
  g.add(roof);

  // Concrete front veranda (sit-out) with turned pillars & awning sunshade
  const porchFloor = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.56, 2.6), cachedCapMat);
  porchFloor.position.set(-1.2, 0.28, 3.3);
  porchFloor.userData.sharedMat = true;
  const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.22, 3.0), cachedTileMat);
  porchRoof.position.set(-1.2, 3.75, 3.3);
  porchRoof.rotation.x = 0.14;
  porchRoof.userData.sharedMat = true;
  g.add(porchFloor, porchRoof);

  for (const px of [-3.6, -1.2, 1.2]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 3.2, 8), cachedWoodMat);
    col.position.set(px, 2.16, 4.35);
    col.userData.sharedMat = true;
    g.add(col);
  }

  // Front wooden door & recessed dark windows with sunshade lintels
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.25, 0.12), cachedWoodMat);
  door.position.set(-1.2, 1.75, 2.23);
  door.userData.sharedMat = true;
  g.add(door);

  for (const wx of [-4.0, 1.6]) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.15, 0.12), cachedWinMat);
    win.position.set(wx, 2.35, 2.23);
    const shade = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.14, 0.55), cachedCapMat);
    shade.position.set(wx, 3.0, 2.48);
    win.userData.sharedMat = true;
    shade.userData.sharedMat = true;
    g.add(win, shade);
  }

  // Black rooftop plastic water tank beside rear slab
  const tankSlab = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.24, 2.4), cachedCapMat);
  tankSlab.position.set(2.3, 4.32, -4.1);
  tankSlab.userData.sharedMat = true;
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 1.25, 12), cachedTankMat);
  tank.position.set(2.3, 5.06, -4.1);
  tank.userData.sharedMat = true;
  g.add(tankSlab, tank);

  // Traditional circular Kerala well (കിണർ) tucked cleanly inside the compound yard
  g.add(buildKeralaWell(6.4, 3.2));

  g.userData.radius = 10.6;
  return g;
}
