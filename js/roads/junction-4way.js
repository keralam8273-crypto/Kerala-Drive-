// File: js/roads/junction-4way.js
// Real connected 4-way crossroad intersection with long cross-highway, zebra crossings & corner signal gantries
import * as THREE from 'three';
import { createRoadTexture } from '../core/procedural-loader.js';

export function buildJunction4Way(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const crossLen = 280;
  const crossWidth = 12.0;
  const tex = createRoadTexture('cross_2', { lanes: 2, repeatY: 10 });
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.86,
    metalness: 0.05,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  // Full east-west branching road spanning across 2D open-world chunks
  const cross = new THREE.Mesh(new THREE.PlaneGeometry(crossWidth, crossLen), mat);
  cross.rotation.x = -Math.PI / 2;
  cross.rotation.z = Math.PI / 2;
  cross.position.set(roadX, 0.036, zPos);
  cross.receiveShadow = true;
  g.add(cross);

  // Subtle intersection center box
  const boxPad = new THREE.Mesh(
    new THREE.PlaneGeometry(roadHalfW * 2 + 6, crossWidth + 6),
    new THREE.MeshStandardMaterial({ color: 0x2a2f36, roughness: 0.88 })
  );
  boxPad.rotation.x = -Math.PI / 2;
  boxPad.position.set(roadX, 0.03, zPos);
  g.add(boxPad);

  // Zebra crosswalks on all 4 arms
  const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf1f5f9 });
  for (let i = -3; i <= 3; i++) {
    for (const sz of [-1, 1]) {
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 2.5), stripeMat);
      s.rotation.x = -Math.PI / 2;
      s.position.set(roadX + i * 1.45, 0.045, zPos + sz * (crossWidth / 2 + 1.8));
      g.add(s);
    }
    for (const sx of [-1, 1]) {
      const s = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 0.58), stripeMat);
      s.rotation.x = -Math.PI / 2;
      s.position.set(roadX + sx * (roadHalfW + 1.8), 0.045, zPos + i * 1.45);
      g.add(s);
    }
  }

  // Corner traffic signal poles
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.38 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });
  const greenMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
  const amberMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  for (const sx of [-1, 1]) {
    const px = roadX + sx * (roadHalfW + 2.2);
    const pz = zPos + sx * (crossWidth / 2 + 2.2);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 5.4, 8), poleMat);
    pole.position.set(px, 2.7, pz);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.15, 0.35), headMat);
    box.position.set(px, 4.7, pz);
    const light = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), sx > 0 ? greenMat : amberMat);
    light.position.set(px, 4.45, pz + (sx > 0 ? -0.2 : 0.2));
    g.add(pole, box, light);
  }

  g.userData.branch = { type: '4way', side: 0, z: zPos, width: crossWidth, startX: roadX, dirX: 0 };
  return g;
}
