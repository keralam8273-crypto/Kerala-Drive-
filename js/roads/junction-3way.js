// File: js/roads/junction-3way.js
// Real connected 3-way T-junction with long branching asphalt road, white lane dashes, zebra crossings & corner aprons
import * as THREE from 'three';
import { createRoadTexture } from '../core/procedural-loader.js';

export function buildJunction3Way(roadX, zPos, roadHalfW, side = 1) {
  const g = new THREE.Group();
  const branchLen = 140;
  const branchWidth = 10.5;
  const tex = createRoadTexture('branch_2', { lanes: 2, repeatY: 5 });
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.86,
    metalness: 0.05,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  // Long branching road extending seamlessly off the main corridor into neighboring 2D chunks
  const branch = new THREE.Mesh(new THREE.PlaneGeometry(branchWidth, branchLen), mat);
  branch.rotation.x = -Math.PI / 2;
  branch.rotation.z = Math.PI / 2;
  branch.position.set(roadX + side * (roadHalfW + branchLen / 2 - 2), 0.035, zPos);
  branch.receiveShadow = true;
  g.add(branch);

  // Corner apron flare blending main road into branch
  const apronMat = new THREE.MeshStandardMaterial({ color: 0x2a2f36, roughness: 0.88 });
  const apron = new THREE.Mesh(new THREE.PlaneGeometry(8, branchWidth + 8), apronMat);
  apron.rotation.x = -Math.PI / 2;
  apron.position.set(roadX + side * (roadHalfW - 0.5), 0.03, zPos);
  g.add(apron);

  // Crisp white zebra crosswalk stripes on the branch entry
  const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf1f5f9 });
  for (let i = -3; i <= 3; i++) {
    const zStripe = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.55), stripeMat);
    zStripe.rotation.x = -Math.PI / 2;
    zStripe.position.set(roadX + side * (roadHalfW + 1.8), 0.045, zPos + i * 1.35);
    g.add(zStripe);
  }

  g.userData.branch = { type: '3way', side, z: zPos, width: branchWidth, startX: roadX, dirX: side };
  return g;
}
