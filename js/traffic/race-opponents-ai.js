// File: js/traffic/race-opponents-ai.js
// Spawns 5 sleek AI racing cars on the connected Sports Circuit loop with distinct liveries, spoilers & solid black tinted glass
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createWheelAssembly, attachPlates } from '../vehicles/base-physics.js';
import { getSurfaceHeightAt } from '../core/terrain-height.js';

const LIVERIES = [
  { color: 0xef4444, plate: 'KL-00-R01', name: 'Apex Red' },
  { color: 0x2563eb, plate: 'KL-00-R02', name: 'Malabar Blue' },
  { color: 0xfacc15, plate: 'KL-00-R03', name: 'Solar Gold' },
  { color: 0x10b981, plate: 'KL-00-R04', name: 'Emerald GT' },
  { color: 0xf97316, plate: 'KL-00-R05', name: 'Spice Turbo' },
  { color: 0xe879f9, plate: 'KL-00-R06', name: 'Velvet RS' },
];

function createRaceCarMesh(livery) {
  const root = new THREE.Group();
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: livery.color,
    roughness: 0.16,
    metalness: 0.62,
    clearcoat: 1.0,
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.5 });
  const glassMat = createBlackTintedGlassMaterial();

  // Low-slung aero wedge coupe profile
  const s = new THREE.Shape();
  s.moveTo(-2.15, 0.24);
  s.lineTo(2.25, 0.24);
  s.quadraticCurveTo(2.38, 0.42, 2.2, 0.64);
  s.lineTo(0.85, 0.80);
  s.quadraticCurveTo(0.25, 1.18, -0.65, 1.16);
  s.lineTo(-1.82, 0.86);
  s.lineTo(-2.22, 0.72);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, { depth: 1.84, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 2 });
  geo.center();
  geo.rotateY(-Math.PI / 2);
  geo.translate(0, 0.68, 0);
  const body = new THREE.Mesh(geo, bodyMat);
  body.castShadow = true;
  root.add(body);

  // Solid black tinted racing canopy
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.34, 1.72), glassMat);
  canopy.position.set(0, 0.98, -0.18);
  root.add(canopy);

  // High-downforce rear wing
  const wing = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.08, 0.36), trimMat);
  wing.position.set(0, 1.24, -2.02);
  for (const sx of [-0.66, 0.66]) {
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.22), trimMat);
    pylon.position.set(sx, 1.02, -2.0);
    root.add(pylon);
  }
  root.add(wing);

  const wheels = [];
  for (const [wx, wz] of [[-0.98, 1.38], [0.98, 1.38], [-0.98, -1.38], [0.98, -1.38]]) {
    const wh = createWheelAssembly(0.34, 0.28, 0xe2e8f0);
    wh.position.set(wx, 0.34, wz);
    root.add(wh);
    wheels.push(wh);
  }
  root.userData.wheels = wheels;
  attachPlates(root, livery.plate, 2.28, 0.42);
  return root;
}

function sampleCircuitPose(meta, sNorm, laneOff = 0) {
  // Perimeter loop clockwise: straight north -> north arc -> back straight south -> south arc
  const straightLen = Math.max(20, meta.southZ - meta.northZ);
  const arcLen = Math.PI * meta.loopR;
  const total = straightLen * 2 + arcLen * 2;
  let d = (((sNorm % 1) + 1) % 1) * total;

  if (d < straightLen) {
    // Main straight going +Z
    return { x: meta.trackX + laneOff, z: meta.northZ + d, heading: 0 };
  }
  d -= straightLen;
  if (d < arcLen) {
    // South hairpin turning +X -> -Z
    const a = (d / arcLen) * Math.PI;
    const r = meta.loopR - laneOff;
    return {
      x: meta.centerX - Math.cos(a) * r,
      z: meta.southZ + Math.sin(a) * r,
      heading: a,
    };
  }
  d -= arcLen;
  if (d < straightLen) {
    // Return straight going -Z
    return { x: meta.returnX - laneOff, z: meta.southZ - d, heading: Math.PI };
  }
  d -= straightLen;
  const a = (d / arcLen) * Math.PI;
  const r = meta.loopR + laneOff;
  return {
    x: meta.centerX + Math.cos(a) * r,
    z: meta.northZ - Math.sin(a) * r,
    heading: Math.PI + a,
  };
}

export function createRaceOpponentsAI(scene) {
  const racers = [];
  let activeMeta = null;
  let playerLap = 1;
  let lastPlayerS = 0;
  let playerPosition = 1;
  const obsScratch = [];

  function clear() {
    for (let i = 0; i < racers.length; i++) {
      const m = racers[i].mesh;
      scene.remove(m);
      m.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
    }
    racers.length = 0;
    activeMeta = null;
    playerLap = 1;
    playerPosition = 1;
  }

  function spawnOnCircuit(meta) {
    clear();
    activeMeta = meta;
    for (let i = 0; i < LIVERIES.length; i++) {
      const mesh = createRaceCarMesh(LIVERIES[i]);
      scene.add(mesh);
      racers.push({
        mesh,
        livery: LIVERIES[i],
        s: 0.05 + i * 0.045,
        speedNorm: 0.095 + (i % 3) * 0.012,
        laneOff: (i % 2 === 0 ? -1 : 1) * 2.8,
        laps: 1,
        wheelSpin: 0,
      });
    }
  }

  function update(playerState, circuitMetas, dt) {
    // Pick nearest circuit if within 130m of it
    let nearest = null;
    let bestD = Infinity;
    for (let i = 0; i < circuitMetas.length; i++) {
      const m = circuitMetas[i];
      const midZ = (m.northZ + m.southZ) * 0.5;
      const d = Math.hypot(playerState.position.x - m.centerX, playerState.position.z - midZ);
      if (d < bestD) {
        bestD = d;
        nearest = m;
      }
    }

    if (!nearest || bestD > 195) {
      if (racers.length > 0) clear();
      return;
    }

    if (!activeMeta || Math.abs(activeMeta.gateZ - nearest.gateZ) > 20) {
      spawnOnCircuit(nearest);
    }

    const px = playerState.position.x;
    const pz = playerState.position.z;
    const inTrack = Math.abs(px - activeMeta.centerX) < activeMeta.loopR + 18 && pz > activeMeta.northZ - activeMeta.loopR - 18 && pz < activeMeta.southZ + activeMeta.loopR + 18;

    let aheadCount = 0;
    const playerProgress = inTrack ? (pz - activeMeta.northZ) / Math.max(10, activeMeta.southZ - activeMeta.northZ) : 0;
    if (inTrack && lastPlayerS > 0.75 && playerProgress < 0.25) {
      playerLap++;
    }
    if (inTrack) lastPlayerS = playerProgress;

    for (let i = 0; i < racers.length; i++) {
      const r = racers[i];
      const prevS = r.s;
      r.s = (r.s + r.speedNorm * dt) % 1;
      if (r.s < prevS) r.laps++;

      const pose = sampleCircuitPose(activeMeta, r.s, r.laneOff);
      const y = getSurfaceHeightAt(pose.x, pose.z, 0);
      r.mesh.position.set(pose.x, y, pose.z);
      r.mesh.rotation.y = pose.heading;
      r.wheelSpin += 24 * dt;
      if (r.mesh.userData.wheels) {
        for (let w = 0; w < r.mesh.userData.wheels.length; w++) {
          r.mesh.userData.wheels[w].rotation.x = r.wheelSpin;
        }
      }

      if (r.laps + r.s > playerLap + playerProgress) aheadCount++;
    }

    playerPosition = inTrack ? aheadCount + 1 : 0;
  }

  function getObstacles() {
    obsScratch.length = 0;
    for (let i = 0; i < racers.length; i++) {
      const p = racers[i].mesh.position;
      obsScratch.push({ x: p.x, z: p.z, r: 2.0 });
    }
    return obsScratch;
  }

  function getRaceStatus() {
    if (!activeMeta || racers.length === 0) return null;
    return {
      active: true,
      lap: playerLap,
      position: playerPosition || 1,
      total: racers.length + 1,
    };
  }

  return { update, clear, getObstacles, getRaceStatus };
}
