// File: js/sensors/proximity-front.js
export function checkFrontProximity(vehicleState, obstacles) {
  const { position, heading, spec } = vehicleState;
  const fx = Math.sin(heading);
  const fz = Math.cos(heading);
  const halfLen = (spec.length || 4.4) * 0.5;
  const halfWid = (spec.width || 2.0) * 0.5 + 0.6;
  let minDist = Infinity;

  for (const obs of obstacles) {
    const dx = obs.x - position.x;
    const dz = obs.z - position.z;
    const forward = dx * fx + dz * fz;
    if (forward < halfLen - 0.5) continue;
    const lateral = Math.abs(dx * fz - dz * fx);
    const radius = obs.r || 1.2;
    if (lateral < halfWid + radius) {
      const gap = forward - halfLen - radius;
      if (gap < minDist) minDist = Math.max(0, gap);
    }
  }
  return minDist;
}
