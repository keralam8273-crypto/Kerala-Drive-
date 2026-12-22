// File: js/core/terrain-height.js
// Single source-of-truth pure-math surface elevation & 4-wheel chassis grounding (zero Raycaster lag)
import * as THREE from 'three';

const overbridges = [];
const speedBreakers = [];
const hills = [];
const culverts = [];

export function clearTerrainZones() {
  overbridges.length = 0;
  speedBreakers.length = 0;
  hills.length = 0;
  culverts.length = 0;
}

export function registerOverbridgeZone(zone) {
  // { x, z, halfSpanX, halfWidthZ, deckY, rampLen, underpassHalfX }
  overbridges.push(zone);
}

export function registerSpeedBreakerZone(zone) {
  // { x, z, halfW, halfLen, height }
  speedBreakers.push(zone);
}

export function registerHillMoundZone(zone) {
  // { x, z, rx, rz, peakY }
  hills.push(zone);
}

export function registerCulvertZone(zone) {
  // { x, z, halfW, halfLen, deckY }
  culverts.push(zone);
}

/**
 * Exact drivable top elevation at world (x, z).
 * refY distinguishes vehicles already elevated on a bridge deck vs driving underneath in the underpass.
 */
export function getSurfaceHeightAt(x, z, refY = 0) {
  let y = 0;

  // Off-road hillock mounds (exact smooth ellipsoid crown matching visual geometry)
  for (let i = 0; i < hills.length; i++) {
    const h = hills[i];
    const nx = (x - h.x) / h.rx;
    const nz = (z - h.z) / h.rz;
    const d2 = nx * nx + nz * nz;
    if (d2 < 1) {
      const top = h.peakY * Math.sqrt(1 - d2);
      if (top > y) y = top;
    }
  }

  // Culvert bridges crossing irrigation canals & rivers
  for (let i = 0; i < culverts.length; i++) {
    const c = culverts[i];
    const dx = Math.abs(x - c.x);
    const dz = Math.abs(z - c.z);
    if (dx <= c.halfW && dz <= c.halfLen) {
      const edge = dz / c.halfLen;
      const deck = c.deckY * (1 - edge * edge * 0.45);
      if (deck > y) y = deck;
    }
  }

  // Rounded cosine speed breakers
  for (let i = 0; i < speedBreakers.length; i++) {
    const sb = speedBreakers[i];
    if (Math.abs(x - sb.x) <= sb.halfW) {
      const dz = Math.abs(z - sb.z);
      if (dz < sb.halfLen) {
        const hump = sb.height * 0.5 * (1 + Math.cos((Math.PI * dz) / sb.halfLen));
        if (hump > y) y = hump;
      }
    }
  }

  // Driveable Overbridges & Flyovers (supports BOTH driving on top AND passing underneath)
  for (let i = 0; i < overbridges.length; i++) {
    const b = overbridges[i];
    const dx = x - b.x;
    const adx = Math.abs(dx);
    const adz = Math.abs(z - b.z);
    if (adz <= b.halfWidthZ) {
      const totalHalf = b.halfSpanX + b.rampLen;
      if (adx <= b.halfSpanX) {
        // On top deck vs underneath in the main road underpass
        if (refY >= b.deckY * 0.35 || adx >= b.underpassHalfX) {
          if (b.deckY > y) y = b.deckY;
        }
      } else if (adx <= totalHalf) {
        // Smooth sloped entry/exit ramp connecting ground y=0 up to deckY
        const t = 1 - (adx - b.halfSpanX) / b.rampLen;
        const rampY = b.deckY * (t * t * (3 - 2 * t)); // smoothstep slope
        if (rampY > y) y = rampY;
      }
    }
  }

  return y;
}

/**
 * Sample 4 wheel contact points to lift/drop vehicle body cleanly ON TOP of slopes, hills, speed breakers & bridges
 * and align vehicle pitch & roll smoothly while keeping chase camera horizon-level.
 */
export function sampleChassisPose(state, dt, isGroundVehicle = true) {
  if (!isGroundVehicle || !state) return;
  const spec = state.spec || {};
  const halfTrack = (spec.width || 1.9) * 0.42;
  const halfWheelBase = Math.min(4.2, (spec.length || 4.4) * 0.32);

  const sinH = Math.sin(state.heading);
  const cosH = Math.cos(state.heading);
  const refY = state.position.y;

  // Vehicle local +Z forward, +X right in world coordinates
  const fx = sinH * halfWheelBase;
  const fz = cosH * halfWheelBase;
  const rx = cosH * halfTrack;
  const rz = -sinH * halfTrack;

  const yFL = getSurfaceHeightAt(state.position.x + fx - rx, state.position.z + fz - rz, refY);
  const yFR = getSurfaceHeightAt(state.position.x + fx + rx, state.position.z + fz + rz, refY);
  const yRL = getSurfaceHeightAt(state.position.x - fx - rx, state.position.z - fz - rz, refY);
  const yRR = getSurfaceHeightAt(state.position.x - fx + rx, state.position.z - fz + rz, refY);
  const yCenter = getSurfaceHeightAt(state.position.x, state.position.z, refY);

  const avgWheels = (yFL + yFR + yRL + yRR) * 0.25;
  const targetY = Math.max(avgWheels, yCenter - 0.02);

  const frontAvg = (yFL + yFR) * 0.5;
  const rearAvg = (yRL + yRR) * 0.5;
  const leftAvg = (yFL + yRL) * 0.5;
  const rightAvg = (yFR + yRR) * 0.5;

  const targetPitch = THREE.MathUtils.clamp(Math.atan2(rearAvg - frontAvg, halfWheelBase * 2), -0.45, 0.45);
  const targetRoll = THREE.MathUtils.clamp(Math.atan2(rightAvg - leftAvg, halfTrack * 2), -0.35, 0.35);

  const k = 1 - Math.exp(-18 * Math.max(0.001, dt));
  state.position.y = THREE.MathUtils.lerp(state.position.y, targetY, k);
  state.pitch = THREE.MathUtils.lerp(state.pitch || 0, targetPitch, k);
  state.roll = THREE.MathUtils.lerp(state.roll || 0, targetRoll, k);
}
