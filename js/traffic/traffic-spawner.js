// File: js/traffic/traffic-spawner.js
// Chunk-pooled smart AI NPC traffic spawner (Indian/Kerala left-hand drive, zero human/animal meshes, solid black tinted windows)
import * as vCar from '../vehicles/car.js';
import * as vSuv from '../vehicles/suv-jeep.js';
import * as vAuto from '../vehicles/auto-rickshaw.js';
import * as vTruck from '../vehicles/truck.js';
import * as vAmbulance from '../vehicles/ambulance.js';
import * as vPolice from '../vehicles/police-cruiser.js';
import * as bOrd from '../vehicles/buses/ksrtc-ordinary.js';
import * as bSF from '../vehicles/buses/ksrtc-super-fast.js';
import * as bSwift from '../vehicles/buses/ksrtc-swift.js';

import { computeLaneTargetX } from './lane-following.js';
import { computeOncomingTargetX } from './opposite-traffic.js';
import { computeSmoothSteering } from './smooth-steering-ai.js';
import { updateNpcAnimation } from './npc-animation.js';
import { evaluateSignalStop } from './traffic-signals.js';
import { evaluateCollisionAvoidance } from './collision-avoidance.js';
import { updateOvertakingAI } from './overtaking-ai.js';
import { updateReverseUnblockAI } from './reverse-unblock-ai.js';
import { tagEmergencyStrobeMeshes, updateEmergencyNpcLights } from './emergency-npc.js';
import { getSurfaceHeightAt } from '../core/terrain-height.js';

const TRAFFIC_POOL = [
  { mod: vCar, weight: 28, cruiseMs: 14.5 },
  { mod: vSuv, weight: 16, cruiseMs: 15.0 },
  { mod: vAuto, weight: 18, cruiseMs: 9.2 },
  { mod: vTruck, weight: 10, cruiseMs: 10.6 },
  { mod: bOrd, weight: 8, cruiseMs: 12.0 },
  { mod: bSF, weight: 8, cruiseMs: 13.8 },
  { mod: bSwift, weight: 5, cruiseMs: 14.2 },
  { mod: vAmbulance, weight: 3.5, cruiseMs: 17.5, emergency: true },
  { mod: vPolice, weight: 3.5, cruiseMs: 16.5, emergency: true },
];

const DENSITY_COUNTS = {
  off: 0,
  empty: 0,
  light: 3,
  low: 4,
  moderate: 7,
  medium: 8,
  busy: 11,
  heavy: 14,
};

function pickVehicleDef(seed) {
  let total = 0;
  for (let i = 0; i < TRAFFIC_POOL.length; i++) total += TRAFFIC_POOL[i].weight;
  let r = (Math.abs(Math.sin(seed * 12.9898) * 43758.5453) % 1) * total;
  for (let i = 0; i < TRAFFIC_POOL.length; i++) {
    r -= TRAFFIC_POOL[i].weight;
    if (r <= 0) return TRAFFIC_POOL[i];
  }
  return TRAFFIC_POOL[0];
}

function stripNpcSpotLight(mesh) {
  if (mesh.userData?.lightRefs?.beam) {
    const beam = mesh.userData.lightRefs.beam;
    beam.intensity = 0;
    beam.visible = false;
    if (beam.parent) {
      if (beam.target?.parent) beam.target.parent.remove(beam.target);
      beam.parent.remove(beam);
    }
    mesh.userData.lightRefs.beam = null;
  }
}

function disposeNpcMesh(scene, mesh) {
  scene.remove(mesh);
  mesh.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
      else o.material.dispose();
    }
  });
}

export function createTrafficSpawner(scene, initialDensity = 'moderate') {
  let density = DENSITY_COUNTS[initialDensity] !== undefined ? initialDensity : 'moderate';
  let drivingSide = 'left'; // 'left' (Kerala/India) | 'right'
  let spawnCounter = 1;
  const npcs = [];
  const obstacleScratch = [];

  function spawnOne(playerZ, getRoadCenterX, getRoadHeading, roadHalfWidth, lanes, preferredDir = null, offsetZ = null) {
    spawnCounter++;
    const def = pickVehicleDef(spawnCounter * 1.7 + playerZ * 0.013);
    const direction = preferredDir !== null ? preferredDir : (spawnCounter % 2 === 0 ? 1 : -1);
    const laneIndex = spawnCounter % Math.max(1, Math.floor(lanes / 2));

    const zSpawn = offsetZ !== null
      ? playerZ + offsetZ
      : (direction === 1
        ? playerZ + (spawnCounter % 3 === 0 ? -45 : 70 + (spawnCounter % 5) * 32)
        : playerZ + 115 + (spawnCounter % 5) * 34);

    // Ensure adequate longitudinal spacing from existing NPCs in same direction
    for (let i = 0; i < npcs.length; i++) {
      if (npcs[i].direction === direction && Math.abs(npcs[i].z - zSpawn) < 22) {
        return false;
      }
    }

    const mesh = def.mod.createVehicle();
    stripNpcSpotLight(mesh);

    // Slight natural paint tint variation on non-emergency cars
    if (def.mod === vCar || def.mod === vSuv) {
      const carColors = [0xf1f5f9, 0x334155, 0x991b1b, 0x1d4ed8, 0x0f766e, 0xd97706, 0x475569];
      const tint = carColors[spawnCounter % carColors.length];
      mesh.traverse((o) => {
        if (o.userData?.paintable && o.material?.color) {
          o.material.color.setHex(tint);
        }
      });
    }

    const roadCX = getRoadCenterX(zSpawn);
    const sideSign = drivingSide === 'left' ? 1 : -1;
    const rawOffset = direction === 1
      ? computeLaneTargetX(0, roadHalfWidth, lanes, laneIndex, 0)
      : computeOncomingTargetX(0, roadHalfWidth, lanes, laneIndex, 0);
    const xSpawn = roadCX + rawOffset * sideSign;
    const baseHeading = getRoadHeading(zSpawn) + (direction === 1 ? 0 : Math.PI);

    mesh.position.set(xSpawn, 0, zSpawn);
    mesh.rotation.y = baseHeading;
    scene.add(mesh);

    const npc = {
      id: spawnCounter,
      mesh,
      spec: def.mod.SPEC,
      width: def.mod.SPEC.width || 1.9,
      length: def.mod.SPEC.length || 4.6,
      direction,
      laneIndex,
      x: xSpawn,
      z: zSpawn,
      heading: baseHeading,
      speed: def.cruiseMs * 0.85,
      cruiseSpeed: def.cruiseMs + ((spawnCounter % 3) - 1) * 0.9,
      steerAngle: 0,
      wheelSpin: 0,
      indicator: 'none',
      isBraking: false,
      isAccelerating: false,
      isEmergency: !!def.emergency,
      strobeRefs: def.emergency ? tagEmergencyStrobeMeshes(mesh) : null,
      overtakeShift: 0,
      overtakeTimer: 0,
      overtakeCooldown: 0,
      reverseState: 'none',
      reverseTimer: 0,
      stuckTimer: 0,
      tollPauseId: null,
      tollTimer: 0,
    };

    npcs.push(npc);
    return true;
  }

  function clearAll() {
    for (let i = 0; i < npcs.length; i++) {
      disposeNpcMesh(scene, npcs[i].mesh);
    }
    npcs.length = 0;
  }

  function setDensity(next) {
    if (DENSITY_COUNTS[next] === undefined) return;
    density = next;
    const cap = DENSITY_COUNTS[density];
    while (npcs.length > cap) {
      const removed = npcs.pop();
      disposeNpcMesh(scene, removed.mesh);
    }
  }

  function update(playerState, getRoadCenterX, getRoadHeading, roadHalfWidth, lanes, signalZones, simTime, blinkOn, nightActive, dt) {
    const targetCount = DENSITY_COUNTS[density] || 0;
    const playerZ = playerState.position.z;

    // Despawn NPCs far behind/ahead of the player chunk window
    for (let i = npcs.length - 1; i >= 0; i--) {
      const n = npcs[i];
      if (n.z < playerZ - 110 || n.z > playerZ + 290 || targetCount === 0) {
        disposeNpcMesh(scene, n.mesh);
        npcs.splice(i, 1);
      }
    }

    // Spawn smoothly up to density target
    if (npcs.length < targetCount) {
      spawnOne(playerZ, getRoadCenterX, getRoadHeading, roadHalfWidth, lanes);
    }

    // Step each NPC AI
    for (let i = 0; i < npcs.length; i++) {
      const npc = npcs[i];
      if (npc.tollTimer > 0) npc.tollTimer -= dt;

      const avoidance = evaluateCollisionAvoidance(npc, playerState, npcs);
      const roadCX = getRoadCenterX(npc.z);

      // Head-on reverse-and-unblock maneuver takes full control briefly
      const reversingHandled = updateReverseUnblockAI(npc, avoidance, roadCX, roadHalfWidth, dt);
      if (!reversingHandled) {
        const signal = evaluateSignalStop(npc, signalZones, simTime);
        const overtakeShift = updateOvertakingAI(npc, avoidance, roadCX, roadHalfWidth, npcs, playerState, dt);

        const lookRoadX = getRoadCenterX(npc.z + npc.direction * 14);
        const sideSign = drivingSide === 'left' ? 1 : -1;
        const baseOff = npc.direction === 1
          ? computeLaneTargetX(0, roadHalfWidth, lanes, npc.laneIndex, 0)
          : computeOncomingTargetX(0, roadHalfWidth, lanes, npc.laneIndex, 0);
        const targetX = lookRoadX + baseOff * sideSign + overtakeShift;

        const steerInfo = computeSmoothSteering(npc, targetX, getRoadCenterX, getRoadHeading, dt);

        let desiredSpeed = npc.cruiseSpeed * steerInfo.curveSpeedMult;
        if (signal.mustStop) desiredSpeed = 0;
        desiredSpeed = Math.min(desiredSpeed, avoidance.speedCap);

        const prevSpeed = npc.speed;
        const rate = desiredSpeed < prevSpeed ? 4.4 : 2.1;
        npc.speed += (desiredSpeed - npc.speed) * (1 - Math.exp(-rate * dt));
        if (npc.speed < 0.08 && desiredSpeed === 0) npc.speed = 0;

        npc.isBraking = desiredSpeed < prevSpeed - 0.6 || (signal.mustStop && npc.speed < 0.5);
        npc.isAccelerating = desiredSpeed > prevSpeed + 0.6;

        // Smooth heading integration based on speed & steered front wheels
        const speedFactor = Math.min(1, Math.abs(npc.speed) / 6.0);
        npc.heading += npc.steerAngle * 1.15 * speedFactor * dt;

        npc.x += Math.sin(npc.heading) * npc.speed * dt;
        npc.z += Math.cos(npc.heading) * npc.speed * dt;

        // Hard safety clamp to keep wheels on road surface
        const clampMin = getRoadCenterX(npc.z) - roadHalfWidth + 1.1;
        const clampMax = getRoadCenterX(npc.z) + roadHalfWidth - 1.1;
        if (npc.x < clampMin) npc.x = clampMin;
        if (npc.x > clampMax) npc.x = clampMax;
      }

      const prevY = npc.y || 0;
      const frontY = getSurfaceHeightAt(npc.x + Math.sin(npc.heading) * 1.4, npc.z + Math.cos(npc.heading) * 1.4, prevY);
      const rearY = getSurfaceHeightAt(npc.x - Math.sin(npc.heading) * 1.4, npc.z - Math.cos(npc.heading) * 1.4, prevY);
      const targetY = (frontY + rearY) * 0.5;
      const kY = 1 - Math.exp(-16 * dt);
      npc.y = prevY + (targetY - prevY) * kY;
      npc.mesh.position.set(npc.x, npc.y, npc.z);
      npc.mesh.rotation.y = npc.heading;
      npc.mesh.rotation.x = Math.atan2(rearY - frontY, 2.8);

      updateNpcAnimation(npc, dt, blinkOn, nightActive);
      updateEmergencyNpcLights(npc, simTime);
    }
  }

  function getObstacles() {
    obstacleScratch.length = 0;
    for (let i = 0; i < npcs.length; i++) {
      const n = npcs[i];
      obstacleScratch.push({ x: n.x, z: n.z, r: Math.max(n.width, n.length) * 0.42 });
    }
    return obstacleScratch;
  }

  function getNearestRearDistance(playerZ) {
    let minD = 999;
    for (let i = 0; i < npcs.length; i++) {
      const d = Math.abs(playerZ - npcs[i].z);
      if (npcs[i].z < playerZ && d < minD) minD = d;
    }
    return minD;
  }

  function getCount() {
    return npcs.length;
  }

  function getDensity() {
    return density;
  }

  function seedInitial(playerZ, getRoadCenterX, getRoadHeading, roadHalfWidth, lanes) {
    clearAll();
    const target = DENSITY_COUNTS[density] || 0;
    const offsets = [38, 72, 110, 148, 185, 220, 56, 95, 134, 170, 205, 240, -28, -56];
    for (let i = 0; i < Math.min(target, offsets.length); i++) {
      spawnOne(playerZ, getRoadCenterX, getRoadHeading, roadHalfWidth, lanes, i % 2 === 0 ? -1 : 1, offsets[i]);
    }
  }

  function setDrivingSide(side) {
    drivingSide = side === 'right' ? 'right' : 'left';
  }

  return {
    update,
    setDensity,
    getDensity,
    setDrivingSide,
    getDrivingSide: () => drivingSide,
    getCount,
    getObstacles,
    getNearestRearDistance,
    clearAll,
    seedInitial,
  };
}
