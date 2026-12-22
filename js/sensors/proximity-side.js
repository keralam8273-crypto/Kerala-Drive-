// File: js/sensors/proximity-side.js
// Smart side collision detector — measures REAL obstacles only (never triggers on bare road edges)
export function checkSideProximity(vehicleState, obstacles, _roadHalfWidth) {
  const { position, heading, speed, spec } = vehicleState;
  if (spec.isAir || spec.isBoat || spec.isTrain || !obstacles || obstacles.length === 0) {
    return { leftDist: Infinity, rightDist: Infinity };
  }
  // Parked silently in open space or gentle cruise with no obstacle close
  const fx = Math.sin(heading);
  const fz = Math.cos(heading);
  const halfWid = (spec.width || 2.0) * 0.5;
  const halfLen = (spec.length || 4.4) * 0.5 + 0.15;
  const movingThreshold = Math.abs(speed) > 0.35 ? 1.8 : 1.0;

  let leftDist = Infinity;
  let rightDist = Infinity;

  for (let i = 0; i < obstacles.length; i++) {
    const obs = obstacles[i];
    const r = obs.r || 1.1;
    const dx = obs.x - position.x;
    const dz = obs.z - position.z;
    const forward = Math.abs(dx * fx + dz * fz);
    if (forward > halfLen + r) continue;
    const signedLat = dx * fz - dz * fx;
    const gap = Math.abs(signedLat) - halfWid - r;
    if (gap < 0 || gap > movingThreshold) continue;
    if (signedLat < 0 && gap < leftDist) leftDist = gap;
    if (signedLat > 0 && gap < rightDist) rightDist = gap;
  }

  return { leftDist, rightDist };
}
