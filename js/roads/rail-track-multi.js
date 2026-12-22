// File: js/roads/rail-track-multi.js
// Multi-track curved railway corridor (2-3 parallel tracks, gravel ballast, InstancedMesh concrete sleepers,
// steel rails, overhead electric catenary poles/wires & signal gantry) — NOT always glued right beside the road!
import * as THREE from 'three';
import { makeCanvasTexture } from '../core/procedural-loader.js';

let sharedBallastMat = null;
let sharedSleeperGeo = null;
let sharedSleeperMat = null;
let sharedRailMat = null;
let sharedPoleGeo = null;
let sharedPoleMat = null;
let sharedArmGeo = null;
let sharedWireMat = null;

function ensureRailAssets() {
  if (sharedBallastMat) return;
  const ballastTex = makeCanvasTexture('rail_ballast', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#57534e';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1900; i++) {
      const gx = (i * 53) % w;
      const gy = (i * 139) % h;
      const v = 68 + (i % 56);
      ctx.fillStyle = `rgb(${v},${v - 2},${v - 5})`;
      ctx.fillRect(gx, gy, 3 + (i % 2), 3 + (i % 3));
    }
  }, 3, 18, 4);

  sharedBallastMat = new THREE.MeshStandardMaterial({ map: ballastTex, roughness: 0.96, metalness: 0.04 });
  sharedSleeperGeo = new THREE.BoxGeometry(2.6, 0.14, 0.28);
  sharedSleeperMat = new THREE.MeshStandardMaterial({ color: 0xa8a29e, roughness: 0.9 });
  sharedRailMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.28 });
  sharedPoleGeo = new THREE.BoxGeometry(0.24, 7.6, 0.24);
  sharedPoleMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65, roughness: 0.42 });
  sharedArmGeo = new THREE.BoxGeometry(11.4, 0.18, 0.2);
  sharedWireMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
}

// Varying railway alignment: swings out gracefully across fields/hills and curves back periodically
export function getRailCenterX(z, getRoadCenterX) {
  const baseRoadX = getRoadCenterX(z);
  const swing = 62 + Math.sin(z * 0.0022) * 34 + Math.cos(z * 0.00095) * 18;
  return baseRoadX + swing;
}

export function getRailHeading(z, getRoadCenterX) {
  const x0 = getRailCenterX(z - 4, getRoadCenterX);
  const x1 = getRailCenterX(z + 4, getRoadCenterX);
  return Math.atan2(x1 - x0, 8);
}

const _dummy = new THREE.Object3D();

export function buildMultiTrackChunk(zStart, length, getRoadCenterX, trackCount = 2) {
  ensureRailAssets();
  const g = new THREE.Group();
  const spacing = 4.6;
  const bedWidth = trackCount * spacing + 3.8;
  const segs = 10;
  const segLen = length / segs;

  // Curved gravel ballast bed segments
  for (let s = 0; s < segs; s++) {
    const sz = zStart + (s + 0.5) * segLen;
    const rx = getRailCenterX(sz, getRoadCenterX);
    const ang = getRailHeading(sz, getRoadCenterX);

    const ballast = new THREE.Mesh(new THREE.BoxGeometry(bedWidth, 0.34, segLen + 0.7), sharedBallastMat);
    ballast.position.set(rx, 0.14, sz);
    ballast.rotation.y = ang;
    ballast.receiveShadow = true;
    ballast.userData.sharedMat = true;
    g.add(ballast);

    // Parallel steel rails for each track
    for (let t = 0; t < trackCount; t++) {
      const tOff = (t - (trackCount - 1) / 2) * spacing;
      for (const side of [-0.76, 0.76]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, segLen + 0.7), sharedRailMat);
        const off = tOff + side;
        rail.position.set(rx + Math.cos(ang) * off, 0.38, sz - Math.sin(ang) * off);
        rail.rotation.y = ang;
        rail.userData.sharedMat = true;
        g.add(rail);
      }
    }
  }

  // Instanced concrete sleepers across all tracks (ultra low draw calls)
  const sleeperSpacing = 2.5;
  const rows = Math.floor(length / sleeperSpacing);
  const totalSleepers = rows * trackCount;
  const sleepers = new THREE.InstancedMesh(sharedSleeperGeo, sharedSleeperMat, totalSleepers);
  sleepers.userData.sharedGeo = true;
  sleepers.userData.sharedMat = true;
  let si = 0;
  for (let r = 0; r < rows; r++) {
    const sz = zStart + r * sleeperSpacing + 1.0;
    const rx = getRailCenterX(sz, getRoadCenterX);
    const ang = getRailHeading(sz, getRoadCenterX);
    for (let t = 0; t < trackCount; t++) {
      const off = (t - (trackCount - 1) / 2) * spacing;
      _dummy.position.set(rx + Math.cos(ang) * off, 0.31, sz - Math.sin(ang) * off);
      _dummy.rotation.set(0, ang, 0);
      _dummy.updateMatrix();
      sleepers.setMatrixAt(si++, _dummy.matrix);
    }
  }
  sleepers.instanceMatrix.needsUpdate = true;
  g.add(sleepers);

  // Overhead electric catenary masts, arms & contact wire
  const mastStep = 40;
  for (let mz = 20; mz < length; mz += mastStep) {
    const sz = zStart + mz;
    const rx = getRailCenterX(sz, getRoadCenterX);
    const ang = getRailHeading(sz, getRoadCenterX);
    const halfSpan = bedWidth * 0.52;

    const pL = new THREE.Mesh(sharedPoleGeo, sharedPoleMat);
    pL.position.set(rx - Math.cos(ang) * halfSpan, 3.8, sz + Math.sin(ang) * halfSpan);
    pL.userData.sharedGeo = true;
    pL.userData.sharedMat = true;

    const pR = new THREE.Mesh(sharedPoleGeo, sharedPoleMat);
    pR.position.set(rx + Math.cos(ang) * halfSpan, 3.8, sz - Math.sin(ang) * halfSpan);
    pR.userData.sharedGeo = true;
    pR.userData.sharedMat = true;

    const arm = new THREE.Mesh(sharedArmGeo, sharedPoleMat);
    arm.position.set(rx, 6.9, sz);
    arm.rotation.y = ang;
    arm.scale.x = (halfSpan * 2) / 11.4;
    arm.userData.sharedGeo = true;
    arm.userData.sharedMat = true;
    g.add(pL, pR, arm);
  }

  // Overhead catenary wires per track
  for (let t = 0; t < trackCount; t++) {
    const tOff = (t - (trackCount - 1) / 2) * spacing;
    const zMid = zStart + length / 2;
    const rx = getRailCenterX(zMid, getRoadCenterX);
    const ang = getRailHeading(zMid, getRoadCenterX);
    const wire = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, length + 0.5), sharedWireMat);
    wire.position.set(rx + Math.cos(ang) * tOff, 6.65, zMid - Math.sin(ang) * tOff);
    wire.rotation.y = ang;
    wire.userData.sharedMat = true;
    g.add(wire);
  }

  return g;
}

export function getTrackLaneOffset(trackIndex, trackCount = 2) {
  return (trackIndex - (trackCount - 1) / 2) * 4.6;
}
