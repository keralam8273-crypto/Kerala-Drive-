// File: js/roads/overbridge.js
// Driveable concrete Overbridge / Flyover with real sloped entry/exit ramps on both sides
import * as THREE from 'three';

function makeRampGeometry(rampLen, deckY, widthZ, dirX) {
  // Right-triangle extruded ramp connecting y=0 smoothly to deckY
  const s = new THREE.Shape();
  if (dirX > 0) {
    s.moveTo(0, 0);
    s.lineTo(rampLen, 0);
    s.lineTo(0, deckY);
  } else {
    s.moveTo(-rampLen, 0);
    s.lineTo(0, 0);
    s.lineTo(0, deckY);
  }
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, { depth: widthZ, bevelEnabled: false });
  geo.translate(0, 0, -widthZ / 2);
  return geo;
}

export function buildOverbridge(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const concMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.82 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.65 });

  const deckY = 7.2;
  const widthZ = 10.6;
  const spanHalfX = roadHalfW + 10;
  const rampLen = 28;
  const underpassHalfX = roadHalfW + 3.2;

  // Main elevated bridge deck slab
  const deckThickness = 1.1;
  const deck = new THREE.Mesh(new THREE.BoxGeometry(spanHalfX * 2, deckThickness, widthZ), concMat);
  deck.position.set(roadX, deckY - deckThickness / 2, zPos);
  deck.castShadow = true;
  deck.receiveShadow = true;
  g.add(deck);

  // Dark asphalt top strip on bridge deck
  const topSurface = new THREE.Mesh(new THREE.PlaneGeometry(spanHalfX * 2, widthZ - 0.8), deckMat);
  topSurface.rotation.x = -Math.PI / 2;
  topSurface.position.set(roadX, deckY + 0.02, zPos);
  topSurface.receiveShadow = true;
  g.add(topSurface);

  // Side concrete parapet guardrails along the deck
  for (const sz of [-1, 1]) {
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(spanHalfX * 2, 0.9, 0.42), railMat);
    parapet.position.set(roadX, deckY + 0.45, zPos + sz * (widthZ / 2 - 0.21));
    g.add(parapet);
  }

  // Smooth sloped driveable concrete approach ramps on West (-X) and East (+X) sides
  const rampL = new THREE.Mesh(makeRampGeometry(rampLen, deckY, widthZ, -1), concMat);
  rampL.position.set(roadX - spanHalfX, 0, zPos);
  rampL.castShadow = true;
  rampL.receiveShadow = true;
  g.add(rampL);

  const rampR = new THREE.Mesh(makeRampGeometry(rampLen, deckY, widthZ, 1), concMat);
  rampR.position.set(roadX + spanHalfX, 0, zPos);
  rampR.castShadow = true;
  rampR.receiveShadow = true;
  g.add(rampR);

  // Structural piers clearly outside the main road lanes (no road obstruction!)
  for (const sx of [-1, 1]) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(2.2, deckY - deckThickness, widthZ - 1.2), concMat);
    pier.position.set(roadX + sx * (roadHalfW + 5.8), (deckY - deckThickness) / 2, zPos);
    pier.castShadow = true;
    g.add(pier);
  }

  g.userData.bridgeZone = {
    x: roadX,
    z: zPos,
    halfSpanX: spanHalfX,
    halfWidthZ: widthZ / 2,
    deckY,
    rampLen,
    underpassHalfX,
  };
  return g;
}
