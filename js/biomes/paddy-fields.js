// File: js/biomes/paddy-fields.js
// Lush textured Kerala paddy fields (പാടങ്ങൾ) with raised earthen bund ridges & gentle wet shimmer
import * as THREE from 'three';
import { createPaddyTexture } from '../core/procedural-loader.js';

let cachedBundMat = null;
let cachedPaddyMat = null;

function ensureMats() {
  if (!cachedBundMat) {
    cachedBundMat = new THREE.MeshStandardMaterial({ color: 0x5c4a2e, roughness: 0.94 });
  }
  if (!cachedPaddyMat) {
    const tex = createPaddyTexture();
    cachedPaddyMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.42,
      metalness: 0.14,
    });
  }
}

export function buildPaddyFieldPlot(x, z, width = 38, length = 32) {
  ensureMats();
  const g = new THREE.Group();

  const plot = new THREE.Mesh(new THREE.PlaneGeometry(width, length), cachedPaddyMat);
  plot.rotation.x = -Math.PI / 2;
  plot.position.set(x, 0.012, z);
  plot.receiveShadow = true;
  plot.userData.sharedMat = true;
  g.add(plot);

  // Raised mud bund ridge perimeter separating plots
  const bH = 0.28;
  const bW = 0.65;
  const north = new THREE.Mesh(new THREE.BoxGeometry(width + bW, bH, bW), cachedBundMat);
  north.position.set(x, bH / 2, z + length / 2);
  north.userData.sharedMat = true;
  const south = north.clone();
  south.position.z = z - length / 2;
  const east = new THREE.Mesh(new THREE.BoxGeometry(bW, bH, length), cachedBundMat);
  east.position.set(x + width / 2, bH / 2, z);
  east.userData.sharedMat = true;
  const west = east.clone();
  west.position.x = x - width / 2;

  g.add(north, south, east, west);
  return g;
}
