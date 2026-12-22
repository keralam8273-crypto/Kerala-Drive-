// File: js/biomes/kerala-waterways.js
// Winding Kerala irrigation canals (കനാലുകൾ), concrete culvert bridges, and traditional circular Kerala wells (കിണർ)
import * as THREE from 'three';

let waterMat = null;
let bankMat = null;
let concMat = null;
let railMat = null;
let lateriteMat = null;

function ensureMats() {
  if (!waterMat) {
    waterMat = new THREE.MeshStandardMaterial({
      color: 0x0e7490,
      roughness: 0.16,
      metalness: 0.48,
    });
    bankMat = new THREE.MeshStandardMaterial({ color: 0x6b5b45, roughness: 0.94 });
    concMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.86 });
    railMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.65 });
    lateriteMat = new THREE.MeshStandardMaterial({ color: 0x8d4a36, roughness: 0.92 });
  }
}

export function buildCanalSegment(xCenter, zPos, spanLen, canalWidth = 7.4, addCulvertAtX = null) {
  ensureMats();
  const g = new THREE.Group();

  const water = new THREE.Mesh(new THREE.PlaneGeometry(spanLen + 1.5, canalWidth), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(xCenter, 0.018, zPos);
  water.userData.sharedMat = true;
  g.add(water);

  // Muddy grassy embankments on both banks
  for (const sz of [-1, 1]) {
    const bank = new THREE.Mesh(new THREE.BoxGeometry(spanLen + 1.5, 0.22, 0.9), bankMat);
    bank.position.set(xCenter, 0.09, zPos + sz * (canalWidth / 2 + 0.35));
    bank.userData.sharedMat = true;
    g.add(bank);
  }

  let culvertZone = null;
  if (addCulvertAtX !== null) {
    const halfW = 5.4;
    const halfLen = canalWidth / 2 + 2.4;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2, 0.45, halfLen * 2), concMat);
    deck.position.set(addCulvertAtX, 0.24, zPos);
    deck.receiveShadow = true;
    deck.userData.sharedMat = true;
    g.add(deck);

    for (const sx of [-1, 1]) {
      const pRail = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.72, halfLen * 2), railMat);
      pRail.position.set(addCulvertAtX + sx * (halfW - 0.16), 0.78, zPos);
      pRail.userData.sharedMat = true;
      g.add(pRail);
    }

    culvertZone = {
      x: addCulvertAtX,
      z: zPos,
      halfW,
      halfLen,
      deckY: 0.46,
    };
  }

  return { group: g, culvertZone };
}

export function buildKeralaWell(x = 0, z = 0) {
  ensureMats();
  const g = new THREE.Group();

  const apron = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.8, 0.14, 16), concMat);
  apron.position.set(x, 0.07, z);
  apron.userData.sharedMat = true;

  const parapet = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.12, 0.92, 16, 1, true), lateriteMat);
  parapet.position.set(x, 0.56, z);
  parapet.castShadow = true;
  parapet.userData.sharedMat = true;

  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.12, 8, 16), concMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.set(x, 1.02, z);
  rim.userData.sharedMat = true;

  // Deep reflective water disk inside well
  const water = new THREE.Mesh(new THREE.CircleGeometry(0.98, 14), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(x, 0.42, z);
  water.userData.sharedMat = true;

  // Minimal pulley arch frame (zero humans/animals)
  const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.45, 6), concMat);
  postL.position.set(x - 1.02, 1.72, z);
  const postR = postL.clone();
  postR.position.x = x + 1.02;
  const bar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 0.1), concMat);
  bar.position.set(x, 2.42, z);
  postL.userData.sharedMat = true;
  postR.userData.sharedMat = true;
  bar.userData.sharedMat = true;

  g.add(apron, parapet, rim, water, postL, postR, bar);
  return g;
}
