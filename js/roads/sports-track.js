// File: js/roads/sports-track.js
// Connected Kerala Sports Circuit Loop linked directly to the main road via entry/exit access road
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildSportsTrackDetour(roadX, zStart, length, roadHalfW) {
  const g = new THREE.Group();
  const trackMat = new THREE.MeshStandardMaterial({ color: 0x1f242b, roughness: 0.72, metalness: 0.05 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.55 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });
  const dashMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });

  // Main straight racing strip parallel to highway
  const trackX = roadX + roadHalfW + 30;
  const zMid = zStart + length / 2;
  const trackW = 14;
  const straightLen = length - 10;

  // Wide unobstructed Entry/Exit connector road joining directly to main road edge (ZERO poles/rails/trees blocking!)
  const connectorW = trackX - roadX + 6;
  const connZ = zStart + 18;
  const connector = new THREE.Mesh(new THREE.PlaneGeometry(connectorW, 18), trackMat);
  connector.rotation.x = -Math.PI / 2;
  connector.position.set(roadX + connectorW / 2 - 2, 0.048, connZ);
  connector.receiveShadow = true;
  g.add(connector);

  const exitConn = connector.clone();
  exitConn.position.z = zStart + length - 18;
  g.add(exitConn);

  // Outer return lane forming a wide driveable oval/loop circuit
  const returnX = trackX + 58;
  const centerX = (trackX + returnX) / 2;
  const loopR = (returnX - trackX) / 2;

  const mainStraight = new THREE.Mesh(new THREE.PlaneGeometry(trackW, straightLen), trackMat);
  mainStraight.rotation.x = -Math.PI / 2;
  mainStraight.position.set(trackX, 0.05, zMid);
  mainStraight.receiveShadow = true;
  g.add(mainStraight);

  const backStraight = mainStraight.clone();
  backStraight.position.x = returnX;
  g.add(backStraight);

  // Gravel runoff apron flanking the hairpins
  const gravelMat = new THREE.MeshStandardMaterial({ color: 0xc2b280, roughness: 0.96 });
  const runoffGeo = new THREE.RingGeometry(loopR + trackW / 2, loopR + trackW / 2 + 5.5, 22, 1, 0, Math.PI);
  const runoffN = new THREE.Mesh(runoffGeo, gravelMat);
  runoffN.rotation.x = -Math.PI / 2;
  runoffN.position.set(centerX, 0.025, zStart + 6);
  const runoffS = new THREE.Mesh(runoffGeo, gravelMat);
  runoffS.rotation.x = -Math.PI / 2;
  runoffS.rotation.z = Math.PI;
  runoffS.position.set(centerX, 0.025, zStart + length - 6);
  g.add(runoffN, runoffS);

  // Sweeping semicircular north & south hairpins
  const ringGeo = new THREE.RingGeometry(loopR - trackW / 2, loopR + trackW / 2, 24, 1, 0, Math.PI);
  const northTurn = new THREE.Mesh(ringGeo, trackMat);
  northTurn.rotation.x = -Math.PI / 2;
  northTurn.position.set(centerX, 0.05, zStart + 6);
  northTurn.receiveShadow = true;
  g.add(northTurn);

  const southTurn = new THREE.Mesh(ringGeo, trackMat);
  southTurn.rotation.x = -Math.PI / 2;
  southTurn.rotation.z = Math.PI;
  southTurn.position.set(centerX, 0.05, zStart + length - 6);
  southTurn.receiveShadow = true;
  g.add(southTurn);

  // Red & white apex kerbs along both straights (skipped across entrance opening)
  for (let z = 30; z < length - 30; z += 4.5) {
    const mat = Math.floor(z / 4.5) % 2 === 0 ? redMat : whiteMat;
    const k1 = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.12, 4.4), mat);
    k1.position.set(trackX - trackW / 2 - 0.35, 0.06, zStart + z);
    const k2 = k1.clone();
    k2.position.x = trackX + trackW / 2 + 0.35;
    const k3 = k1.clone();
    k3.position.x = returnX - trackW / 2 - 0.35;
    const k4 = k1.clone();
    k4.position.x = returnX + trackW / 2 + 0.35;
    g.add(k1, k2, k3, k4);
  }

  // Starting grid white boxes
  for (let row = 0; row < 3; row++) {
    for (const lane of [-3.2, 3.2]) {
      const box = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 4.2), dashMat);
      box.rotation.x = -Math.PI / 2;
      box.position.set(trackX + lane, 0.065, zStart + 38 + row * 9);
      g.add(box);
    }
  }

  // Checkered Start/Finish arch gantry
  const archMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.55 });
  const pL = new THREE.Mesh(new THREE.BoxGeometry(0.85, 7.6, 0.85), archMat);
  pL.position.set(trackX - 8.2, 3.8, zStart + 32);
  const pR = pL.clone();
  pR.position.x = trackX + 8.2;
  const tex = createSignTexture('sports_start', 'RACE CIRCUIT', 'START · LAP TIMER', '#111827', '#facc15', '#dc2626');
  const banner = new THREE.Mesh(new THREE.BoxGeometry(17.2, 1.9, 0.55), new THREE.MeshBasicMaterial({ map: tex }));
  banner.position.set(trackX, 6.9, zStart + 32);
  g.add(pL, pR, banner);

  // Pit lane garage & grandstand positioned strictly inside infield (never blocking road entrance!)
  const standRoof = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.4, 30), redMat);
  standRoof.position.set(centerX - 12, 5.2, zMid);
  const standBase = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.4, 28), whiteMat);
  standBase.position.set(centerX - 12, 1.2, zMid);
  g.add(standRoof, standBase);

  return {
    group: g,
    trackX,
    returnX,
    centerX,
    loopR,
    gateZ: zStart + 22,
    northZ: zStart + 6,
    southZ: zStart + length - 6,
    circuitMeta: {
      centerX,
      loopR,
      trackX,
      returnX,
      northZ: zStart + 6,
      southZ: zStart + length - 6,
      gateZ: zStart + 22,
    },
  };
}
