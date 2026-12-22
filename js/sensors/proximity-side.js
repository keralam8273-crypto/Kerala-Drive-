// File: js/sensors/proximity-side.js
export function checkSideProximity(vehicleState, obstacles, roadHalfWidth) {
  const { position, heading, roadOffset, spec } = vehicleState;
  const fx = Math.sin(heading);
  const fz = Math.cos(heading);
  const halfWid = (spec.width || 2.0) * 0.5;
  const halfLen = (spec.length || 4.4) * 0.5;

  let leftDist = Math.max(0, roadHalfWidth + 1.8 - (roadOffset + halfWid));
  let rightDist = Math.max(0, roadHalfWidth + 1.8 + (roadOffset - halfWid));

  for (const obs of obstacles) {
    const dx = obs.x - position.x;
    const dz = obs.z - position.z;
    const forward = Math.abs(dx * fx + dz * fz);
    if (forward > halfLen + (obs.r || 1.2)) continue;
    const signedLat = dx * fz - dz * fx;
    const gap = Math.abs(signedLat) - halfWid - (obs.r || 1.2);
    if (gap < 0) continue;
    if (signedLat < 0 && gap < leftDist) leftDist = gap;
    if (signedLat > 0 && gap < rightDist) rightDist = gap;
  }

  return { leftDist, rightDist };
}
