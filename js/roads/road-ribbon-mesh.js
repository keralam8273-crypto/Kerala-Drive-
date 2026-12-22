// File: js/roads/road-ribbon-mesh.js
// Seamless continuous ribbon mesh builder for curved & straight highways with raised shoulder curbs (zero gaps, zero z-fighting)
import * as THREE from 'three';

let sharedShoulderMat = null;

function getShoulderMat() {
  if (!sharedShoulderMat) {
    sharedShoulderMat = new THREE.MeshStandardMaterial({
      color: 0x6b7280,
      roughness: 0.94,
      metalness: 0.02,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
  }
  return sharedShoulderMat;
}

/**
 * Generates one smooth continuous ribbon BufferGeometry following getCenterX(z).
 * Eliminates disconnected 12-strip seams and z-fighting flickering!
 */
export function buildRoadRibbonMesh(zStart, length, roadWidth, getCenterX, roadMat, segments = 24, shoulderExtra = 1.6) {
  const g = new THREE.Group();
  const halfW = roadWidth / 2;
  const halfS = halfW + shoulderExtra;

  // Build main asphalt ribbon geometry
  const vCount = (segments + 1) * 2;
  const positions = new Float32Array(vCount * 3);
  const uvs = new Float32Array(vCount * 2);
  const indices = [];

  const shPositions = new Float32Array(vCount * 3);
  const shUvs = new Float32Array(vCount * 2);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const z = zStart + t * length;
    const cx = getCenterX(z);
    const vIdx = i * 2;

    // Slight smooth tangent normal perpendicular to road direction
    const dx = getCenterX(z + 0.5) - getCenterX(z - 0.5);
    const len = Math.hypot(dx, 1) || 1;
    const nx = 1 / len;
    const nz = -dx / len;

    // Asphalt left & right vertices
    positions[vIdx * 3] = cx - nx * halfW;
    positions[vIdx * 3 + 1] = 0.028;
    positions[vIdx * 3 + 2] = z - nz * halfW;

    positions[(vIdx + 1) * 3] = cx + nx * halfW;
    positions[(vIdx + 1) * 3 + 1] = 0.028;
    positions[(vIdx + 1) * 3 + 2] = z + nz * halfW;

    uvs[vIdx * 2] = 0;
    uvs[vIdx * 2 + 1] = t;
    uvs[(vIdx + 1) * 2] = 1;
    uvs[(vIdx + 1) * 2 + 1] = t;

    // Slightly wider raised gravel/curb shoulder underneath asphalt
    shPositions[vIdx * 3] = cx - nx * halfS;
    shPositions[vIdx * 3 + 1] = 0.012;
    shPositions[vIdx * 3 + 2] = z - nz * halfS;

    shPositions[(vIdx + 1) * 3] = cx + nx * halfS;
    shPositions[(vIdx + 1) * 3 + 1] = 0.012;
    shPositions[(vIdx + 1) * 3 + 2] = z + nz * halfS;

    shUvs[vIdx * 2] = 0;
    shUvs[vIdx * 2 + 1] = t;
    shUvs[(vIdx + 1) * 2] = 1;
    shUvs[(vIdx + 1) * 2 + 1] = t;

    if (i < segments) {
      const a = vIdx;
      const b = vIdx + 1;
      const c = vIdx + 2;
      const d = vIdx + 3;
      indices.push(a, c, b, b, c, d);
    }
  }

  const roadGeo = new THREE.BufferGeometry();
  roadGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  roadGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  roadGeo.setIndex(indices);
  roadGeo.computeVertexNormals();

  const roadMesh = new THREE.Mesh(roadGeo, roadMat);
  roadMesh.receiveShadow = true;
  g.add(roadMesh);

  const shGeo = new THREE.BufferGeometry();
  shGeo.setAttribute('position', new THREE.BufferAttribute(shPositions, 3));
  shGeo.setAttribute('uv', new THREE.BufferAttribute(shUvs, 2));
  shGeo.setIndex(indices);
  shGeo.computeVertexNormals();

  const shMesh = new THREE.Mesh(shGeo, getShoulderMat());
  shMesh.receiveShadow = true;
  shMesh.userData.sharedMat = true;
  g.add(shMesh);

  return g;
}
