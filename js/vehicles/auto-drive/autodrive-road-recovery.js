// File: js/vehicles/auto-drive/autodrive-road-recovery.js
// Finds the nearest good playable road & computes gentle steering back onto it (navigation-aware)
function normalizeAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export function computeRoadRecoverySteer(vehicleState, roadCenterX, roadHeading, drivingSide = 'left', navProgress = null) {
  const laneSign = drivingSide === 'right' ? -1 : 1;
  const targetLaneX = roadCenterX + laneSign * 2.5;
  const offDist = targetLaneX - vehicleState.position.x;

  // Navigation-aware off-road homing: if far off-road and a nav pin is active in that direction, head toward it gently
  if (navProgress && !navProgress.arrived && Math.abs(offDist) > 18) {
    const destBearing = navProgress.bearing;
    const bearingErr = normalizeAngle(destBearing - vehicleState.heading);
    if (Math.abs(bearingErr) < 1.15) {
      return {
        steer: Math.max(-1, Math.min(1, bearingErr * 2.2)),
        recovering: true,
        mode: 'nav-homing',
      };
    }
  }

  // Smoothly steer back onto nearest lane center of the playable road
  const approachAngle = Math.max(-0.62, Math.min(0.62, offDist * 0.08));
  const desiredHeading = roadHeading + approachAngle;
  const headingErr = normalizeAngle(desiredHeading - vehicleState.heading);
  return {
    steer: Math.max(-1, Math.min(1, headingErr * 2.6)),
    recovering: Math.abs(offDist) > 3.5,
    mode: 'road-recovery',
  };
}
