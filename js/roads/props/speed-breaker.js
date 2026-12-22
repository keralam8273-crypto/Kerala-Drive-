// File: js/roads/props/speed-breaker.js
// Rounded cosine speed breaker with exact terrain height zone registration
import * as THREE from 'three';

export function buildSpeedBreaker(roadX, zPos, width) {
  const g = new THREE.Group();
  const stripes = 8;
  const segW = width / stripes;
  const height = 0.22;
  const halfLen = 0.9;

  // Rounded half-cylinder profile matching terrain-height.js cosine hump
  const shape = new THREE.Shape();
  shape.moveTo(-halfLen, 0);
  const steps = 8;
  for (let s = 0; s <= steps; s++) {
    const dz = -halfLen + (s / steps) * (halfLen * 2);
    const y = height * 0.5 * (1 + Math.cos((Math.PI * dz) / halfLen));
    shape.lineTo(dz, y);
  }
  shape.lineTo(halfLen, 0);
  shape.closePath();

  const humpGeo = new THREE.ExtrudeGeometry(shape, { depth: segW, bevelEnabled: false });
  humpGeo.rotateY(Math.PI / 2);
  humpGeo.translate(-segW / 2, 0, 0);

  for (let i = 0; i < stripes; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: i % 2 === 0 ? 0xfacc15 : 0x111827,
      roughness: 0.8,
    });
    const hump = new THREE.Mesh(humpGeo, mat);
    hump.position.set(roadX - width / 2 + segW * (i + 0.5), 0.01, zPos);
    hump.receiveShadow = true;
    g.add(hump);
  }

  g.userData.speedBreakerZone = {
    x: roadX,
    z: zPos,
    halfW: width / 2,
    halfLen,
    height,
  };
  return g;
}
