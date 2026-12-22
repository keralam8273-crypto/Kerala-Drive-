// File: js/vehicles/auto-drive/autodrive-scenic.js
export function computeScenicAutoDrive(vehicleState, roadCenterX, roadHeading) {
  const targetSpeed = Math.min(vehicleState.spec.maxSpeedKmh || 90, 46) / 3.6;
  const laneX = roadCenterX + 2.2;
  const errX = laneX - vehicleState.position.x;
  const desiredHeading = roadHeading + Math.max(-0.35, Math.min(0.35, errX * 0.06));
  const headingErr = normalizeAngle(desiredHeading - vehicleState.heading);

  return {
    throttle: vehicleState.speed < targetSpeed - 1 ? 0.65 : 0.1,
    brake: vehicleState.speed > targetSpeed + 2 ? 0.4 : 0,
    steer: Math.max(-1, Math.min(1, headingErr * 2.2)),
    handbrake: 0,
    label: 'Scenic',
  };
}

function normalizeAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}
