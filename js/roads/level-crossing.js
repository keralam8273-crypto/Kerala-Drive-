// File: js/roads/level-crossing.js
// Animated Kerala Railway Level Crossing:
// - Yellow-and-black striped boom barriers that smoothly lower when a train is within ~150m
// - Overhead alternating flashing red warning lamps
// - Crisp white stop lines on both road approaches
import * as THREE from 'three';

function createStripedBoomMaterial() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 });
  for (let x = 0; x < 128; x += 16) {
    ctx.fillStyle = (x / 16) % 2 === 0 ? '#facc15' : '#111827';
    ctx.fillRect(x, 0, 16, 16);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42 });
}

let sharedBoomMat = null;

export function buildLevelCrossing(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const ballast = new THREE.Mesh(
    new THREE.BoxGeometry(110, 0.14, 5.2),
    new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.96 })
  );
  ballast.position.set(roadX, 0.08, zPos);
  g.add(ballast);

  const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.3 });
  for (const dz of [-0.9, 0.9]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(110, 0.12, 0.14), railMat);
    rail.position.set(roadX, 0.18, zPos + dz);
    g.add(rail);
  }

  // Crisp white stop lines on both approaches (NPCs stop behind these!)
  const stopLineMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  for (const dz of [-6.8, 6.8]) {
    const stopLine = new THREE.Mesh(new THREE.PlaneGeometry(roadHalfW * 2 - 0.6, 0.45), stopLineMat);
    stopLine.rotation.x = -Math.PI / 2;
    stopLine.position.set(roadX, 0.045, zPos + dz);
    g.add(stopLine);
  }

  if (!sharedBoomMat) sharedBoomMat = createStripedBoomMaterial();
  const postMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.45 });
  const boomLen = roadHalfW + 1.2;

  const boomPivots = [];
  const lamps = [];

  for (const [sx, dz] of [[-1, -4.4], [1, 4.4]]) {
    const px = roadX + sx * (roadHalfW + 1.5);
    const pz = zPos + dz;

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 3.6, 8), postMat);
    post.position.set(px, 1.8, pz);
    g.add(post);

    // Overhead signal arm & dual alternating flashing red warning lamps
    const crossBar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.18, 0.18), postMat);
    crossBar.position.set(px, 3.45, pz);
    g.add(crossBar);

    const lampLMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, emissive: 0xef4444, emissiveIntensity: 0 });
    const lampRMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, emissive: 0xef4444, emissiveIntensity: 0 });
    const lampL = new THREE.Mesh(new THREE.SphereGeometry(0.21, 8, 8), lampLMat);
    lampL.position.set(px - 0.36, 3.45, pz + (dz < 0 ? -0.14 : 0.14));
    const lampR = new THREE.Mesh(new THREE.SphereGeometry(0.21, 8, 8), lampRMat);
    lampR.position.set(px + 0.36, 3.45, pz + (dz < 0 ? -0.14 : 0.14));
    g.add(lampL, lampR);
    lamps.push(lampLMat, lampRMat);

    // Hinged yellow/black boom barrier pivot (starts raised upright at ~1.35 rad)
    const pivot = new THREE.Group();
    pivot.position.set(px, 1.25, pz);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(boomLen, 0.16, 0.12), sharedBoomMat);
    arm.position.set(-sx * (boomLen / 2), 0, 0);
    arm.userData.sharedMat = true;
    pivot.add(arm);
    pivot.rotation.z = sx * 1.32;
    g.add(pivot);
    boomPivots.push({ pivot, side: sx, angle: 1.32 });
  }

  let closed = false;

  function update(trainNear, blinkOn, dt) {
    closed = !!trainNear;
    const targetAng = closed ? 0.0 : 1.32;
    for (let i = 0; i < boomPivots.length; i++) {
      const bp = boomPivots[i];
      bp.angle += (targetAng - bp.angle) * (1 - Math.exp(-3.6 * dt));
      bp.pivot.rotation.z = bp.side * bp.angle;
    }
    for (let i = 0; i < lamps.length; i++) {
      const alt = (i % 2 === 0) ? blinkOn : !blinkOn;
      lamps[i].emissiveIntensity = closed && alt ? 3.2 : 0.05;
    }
    return closed;
  }

  g.userData.crossingZ = zPos;
  g.userData.crossingCtrl = { z: zPos, update, isClosed: () => closed };
  return g;
}
