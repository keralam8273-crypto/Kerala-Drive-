// File: js/roads/props/footpath.js
// Raised Kerala urban/town/junction footpaths (നടപ്പാത) with interlocking concrete paver textures,
// alternating black-and-white painted curb stones, drainage grates & safety railings (zero humans)
import * as THREE from 'three';
import { makeCanvasTexture } from '../../core/procedural-loader.js';

let sharedPaverMat = null;
let sharedCurbMat = null;
let sharedGrateMat = null;
let sharedRailMat = null;

function ensureSharedMaterials() {
  if (sharedPaverMat) return;
  const paverTex = makeCanvasTexture('footpath_paver', 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#9ca3af';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) {
      const offset = (y / 32) % 2 === 0 ? 0 : 16;
      for (let x = -16; x < w + 16; x += 32) {
        const shade = ((x + y) % 64 === 0) ? '#b6bcc5' : '#a1a8b3';
        ctx.fillStyle = shade;
        ctx.fillRect(x + offset + 2, y + 2, 28, 28);
        ctx.strokeStyle = '#6b7280';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + offset + 2, y + 2, 28, 28);
      }
    }
  }, 1, 14, 4);

  const curbTex = makeCanvasTexture('footpath_curb_bw', 256, 32, (ctx, w, h) => {
    const stripe = 32;
    for (let x = 0; x < w; x += stripe) {
      ctx.fillStyle = (x / stripe) % 2 === 0 ? '#111827' : '#f8fafc';
      ctx.fillRect(x, 0, stripe, h);
    }
  }, 1, 1, 4);
  curbTex.rotation = Math.PI / 2;

  sharedPaverMat = new THREE.MeshStandardMaterial({ map: paverTex, roughness: 0.92, metalness: 0.04 });
  sharedCurbMat = new THREE.MeshStandardMaterial({ map: curbTex, roughness: 0.85 });
  sharedGrateMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.45 });
  sharedRailMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.45, roughness: 0.4 });
}

export function buildFootpath(roadCenterX, zStart, length, roadHalfW, opts = {}) {
  ensureSharedMaterials();
  const g = new THREE.Group();
  const width = opts.width || 2.2;
  const height = 0.24;
  const includeLeft = opts.left !== false;
  const includeRight = opts.right !== false;
  const withRailing = !!opts.withRailing;
  const zMid = zStart + length / 2;

  const sides = [];
  if (includeLeft) sides.push(-1);
  if (includeRight) sides.push(1);

  for (let s = 0; s < sides.length; s++) {
    const side = sides[s];
    const centerX = roadCenterX + side * (roadHalfW + width / 2 + 0.15);

    // Interlocking paver sidewalk slab
    const slab = new THREE.Mesh(new THREE.BoxGeometry(width, height, length + 0.4), sharedPaverMat);
    slab.position.set(centerX, height / 2 - 0.02, zMid);
    slab.receiveShadow = true;
    slab.userData.sharedMat = true;
    g.add(slab);

    // Alternating black-and-white curb edge facing road
    const curb = new THREE.Mesh(new THREE.BoxGeometry(0.28, height + 0.02, length + 0.4), sharedCurbMat);
    curb.position.set(roadCenterX + side * (roadHalfW + 0.14), height / 2, zMid);
    curb.userData.sharedMat = true;
    g.add(curb);

    // Drainage grates spaced every 28m
    for (let gz = 14; gz < length; gz += 28) {
      const grate = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 0.72), sharedGrateMat);
      grate.position.set(roadCenterX + side * (roadHalfW - 0.08), 0.03, zStart + gz);
      grate.userData.sharedMat = true;
      g.add(grate);
    }

    // Safety pedestrian guardrail near junctions & bus stops
    if (withRailing) {
      const railX = roadCenterX + side * (roadHalfW + 0.35);
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, length * 0.65), sharedRailMat);
      topBar.position.set(railX, height + 0.92, zMid);
      topBar.userData.sharedMat = true;
      g.add(topBar);
      for (let rz = -length * 0.3; rz <= length * 0.3; rz += 6) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.95, 0.09), sharedRailMat);
        post.position.set(railX, height + 0.47, zMid + rz);
        post.userData.sharedMat = true;
        g.add(post);
      }
    }
  }

  return g;
}
