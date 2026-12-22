// File: js/traffic/smooth-steering-ai.js
// Damped look-ahead steering and curve speed modulation — zero snappy turns
const TWO_PI = Math.PI * 2;

export function normalizeAngle(angle) {
  let a = angle % TWO_PI;
  if (a > Math.PI) a -= TWO_PI;
  if (a < -Math.PI) a += TWO_PI;
  return a;
}

export function computeSmoothSteering(npc, targetX, getRoadCenterX, getRoadHeading, dt) {
  const dir = npc.direction; // 1 = forward (+Z), -1 = oncoming (-Z)
  const lookDist = Math.max(9, Math.min(26, Math.abs(npc.speed) * 1.1 + 8));
  const lookZ = npc.z + dir * lookDist;
  const roadAheadX = getRoadCenterX(lookZ);
  const dx = targetX - npc.x;
  const dz = lookZ - npc.z;

  // Desired world heading aligned smoothly with target offset & look-ahead curve
  const desiredHeading = Math.atan2(dx, dz);
  const headingErr = normalizeAngle(desiredHeading - npc.heading);

  const steerTarget = Math.max(-0.55, Math.min(0.55, headingErr * 1.35));
  const steerLerp = 1 - Math.exp(-5.2 * dt);
  npc.steerAngle += (steerTarget - npc.steerAngle) * steerLerp;

  // Curve slowdown factor: slow down naturally before sharp bends
  const currentRoadH = getRoadHeading(npc.z);
  const aheadRoadH = getRoadHeading(npc.z + dir * 24);
  const curvature = Math.abs(normalizeAngle(aheadRoadH - currentRoadH));
  const roadAheadDiff = Math.abs(roadAheadX - getRoadCenterX(npc.z));
  const bendFactor = Math.max(curvature, roadAheadDiff * 0.02);

  let curveSpeedMult = 1.0;
  if (bendFactor > 0.09) curveSpeedMult = Math.max(0.52, 1.0 - (bendFactor - 0.09) * 1.8);

  return {
    steerAngle: npc.steerAngle,
    desiredHeading,
    headingErr,
    curveSpeedMult,
  };
}
