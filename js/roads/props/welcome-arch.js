// File: js/roads/props/welcome-arch.js
import * as THREE from 'three';
import { createCenteredSignTexture } from './sign-texture.js';

export function buildWelcomeArch(roadX, zPos, width, title = 'WELCOME', sub = 'സ്വാഗതം · കേരളം') {
  const g = new THREE.Group();
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.5 });
  const half = width / 2 + 2.4;
  const beamW = half * 2 + 1.4;
  const beamH = 1.9;

  const pL = new THREE.Mesh(new THREE.BoxGeometry(0.85, 7.4, 0.85), pillarMat);
  pL.position.set(roadX - half, 3.7, zPos);
  const pR = pL.clone();
  pR.position.x = roadX + half;

  const capL = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.55, 1.15), trimMat);
  capL.position.set(roadX - half, 7.55, zPos);
  const capR = capL.clone();
  capR.position.x = roadX + half;

  const backing = new THREE.Mesh(new THREE.BoxGeometry(beamW, beamH, 0.55), trimMat);
  backing.position.set(roadX, 6.6, zPos);

  // Match canvas aspect ratio directly to beamW x beamH so text is NEVER stretched or shifted
  const texW = 1024;
  const texH = Math.max(128, Math.round(texW * (beamH / beamW)));
  const tex = createCenteredSignTexture(`arch_${title}`, title, sub, {
    width: texW,
    height: texH,
    bg: '#0f766e',
    fg: '#fef08a',
    subFg: '#ffffff',
    border: '#f59e0b',
  });
  const faceMat = new THREE.MeshBasicMaterial({ map: tex });

  // Player approaches facing +Z (looking at the -Z face of the arch!)
  const backFace = new THREE.Mesh(new THREE.PlaneGeometry(beamW - 0.1, beamH - 0.1), faceMat);
  backFace.position.set(roadX, 6.6, zPos - 0.29);
  backFace.rotation.y = Math.PI;

  const frontFace = new THREE.Mesh(new THREE.PlaneGeometry(beamW - 0.1, beamH - 0.1), faceMat);
  frontFace.position.set(roadX, 6.6, zPos + 0.29);

  g.add(pL, pR, capL, capR, backing, backFace, frontFace);
  return g;
}
