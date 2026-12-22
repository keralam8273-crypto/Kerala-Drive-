// File: js/vehicles/auto-drive/autodrive-sports.js
export function computeSportsAutoDrive(vehicleState, roadCenterX, roadHeading) {
  const targetSpeed = (vehicleState.spec.maxSpeedKmh || 130) * 0.96 / 3.6;
  const laneX = roadCenterX + 1.8;
  const errX = laneX - vehicleState.position.x;
  const desiredHeading = roadHeading + Math.max(-0.48, Math.min(0.48, errX * 0.11));
  const headingErr = normalizeAngle(desiredHeading - vehicleState.heading);

  return {
    throttle: vehicleState.speed < targetSpeed - 0.5 ? 1.0 : 0.25,
    brake: vehicleState.speed > targetSpeed + 3 ? 0.85 : 0,
    steer: Math.max(-1, Math.min(1, headingErr * 3.8)),
    handbrake: 0,
    label: 'Sports',
  };
}

function normalizeAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}
