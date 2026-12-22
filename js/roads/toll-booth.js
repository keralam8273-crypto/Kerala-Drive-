// File: js/roads/toll-booth.js
// Redesigned Toll Plaza: flares smoothly into 4 wide lanes (>= 5.8m each)
// Divider islands & booths sit strictly BETWEEN lanes (never blocking center lane!).
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildTollBooth(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const asphaltMat = new THREE.MeshStandardMaterial({ color: 0x26292e, roughness: 0.88 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.45 });
  const fasciaMat = new THREE.MeshStandardMaterial({ color: 0x134e4a, roughness: 0.5 });
  const boothMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 });
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });

  // Always flare wide enough for 4 full 5.8m clear lanes (minimum 27m span even from 2-lane roads)
  const laneCount = 4;
  const laneWidth = 5.8;
  const islandWidth = 1.25;
  const plazaW = Math.max(roadHalfW * 2 + 12, laneCount * laneWidth + (laneCount + 1) * islandWidth);
  const apronLen = 46;

  // Flared asphalt apron under canopy + smooth entry/exit taper pads
  const apron = new THREE.Mesh(new THREE.PlaneGeometry(plazaW, apronLen), asphaltMat);
  apron.rotation.x = -Math.PI / 2;
  apron.position.set(roadX, 0.032, zPos);
  apron.receiveShadow = true;
  g.add(apron);

  // Overhead canopy spanning all lanes
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(plazaW + 2, 1.35, 9.6), roofMat);
  canopy.position.set(roadX, 6.4, zPos);
  canopy.castShadow = true;
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(plazaW + 2.4, 0.36, 9.9), fasciaMat);
  fascia.position.set(roadX, 5.75, zPos);
  g.add(canopy, fascia);

  // Centered bilingual Toll Plaza signs on both approaches
  const tex = createSignTexture('toll', 'TOLL PLAZA · FASTag', 'ടോൾ പ്ലാസ · 50 KM', '#0f766e', '#fef08a');
  const signMat = new THREE.MeshBasicMaterial({ map: tex });
  const signBack = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(18, plazaW * 0.62), 1.25), signMat);
  signBack.position.set(roadX, 6.4, zPos - 4.86);
  signBack.rotation.y = Math.PI;
  const signFront = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(18, plazaW * 0.62), 1.25), signMat);
  signFront.position.set(roadX, 6.4, zPos + 4.86);
  g.add(signBack, signFront);

  // Place divider islands STRICTLY BETWEEN lanes (never blocking the center of a lane!)
  const leftEdge = -plazaW / 2;
  for (let i = 0; i <= laneCount; i++) {
    const ix = leftEdge + i * (laneWidth + islandWidth) + islandWidth / 2;
    const island = new THREE.Mesh(new THREE.BoxGeometry(islandWidth, 0.32, 16.0), boothMat);
    island.position.set(roadX + ix, 0.16, zPos);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(islandWidth * 0.9, 0.42, 0.8), stripeMat);
    nose.position.set(roadX + ix, 0.21, zPos - 8.2);
    const noseBack = nose.clone();
    noseBack.position.z = zPos + 8.2;
    g.add(island, nose, noseBack);

    // Booth + roof support pillar on island
    const booth = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.75, 4.0), boothMat);
    booth.position.set(roadX + ix, 1.48, zPos);
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 6.2, 0.55), boothMat);
    pillar.position.set(roadX + ix, 3.25, zPos);
    g.add(booth, pillar);

    // White lane guide strip along open driving lane to the right of this island
    if (i < laneCount) {
      const lx = ix + islandWidth / 2 + laneWidth / 2;
      const guide = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 14), lineMat);
      guide.rotation.x = -Math.PI / 2;
      guide.position.set(roadX + lx, 0.04, zPos - 14);
      const guideB = guide.clone();
      guideB.position.z = zPos + 14;
      g.add(guide, guideB);
    }
  }

  g.userData.plazaWidth = plazaW;
  g.userData.laneCount = laneCount;
  g.userData.laneWidth = laneWidth;
  return g;
}
