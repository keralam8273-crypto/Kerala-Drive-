// File: js/vehicles/auto-drive/autodrive-normal.js
export function computeNormalAutoDrive(vehicleState, roadCenterX, roadHeading) {
  const targetSpeed = Math.min(vehicleState.spec.maxSpeedKmh || 100, 78) / 3.6;
  const laneX = roadCenterX + 2.3;
  const errX = laneX - vehicleState.position.x;
  const desiredHeading = roadHeading + Math.max(-0.4, Math.min(0.4, errX * 0.075));
  const headingErr = normalizeAngle(desiredHeading - vehicleState.heading);

  return {
    throttle: vehicleState.speed < targetSpeed - 1 ? 0.85 : 0.15,
    brake: vehicleState.speed > targetSpeed + 2 ? 0.55 : 0,
    steer: Math.max(-1, Math.min(1, headingErr * 2.8)),
    handbrake: 0,
    label: 'Normal',
  };
}

function normalizeAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}
