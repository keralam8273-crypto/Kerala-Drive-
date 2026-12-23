// File: js/vehicles/auto-drive/autodrive-override.js
// Smart Auto-Drive manual override:
// - Holding Brake stops smoothly; releasing resumes Auto-Drive.
// - Holding Gas speeds up smoothly; releasing returns to Auto-Drive pace.
// - Steering manually overrides direction anywhere (even off-road); releasing gently recovers to the nearest road or nav pin.
import { computeRoadRecoverySteer } from './autodrive-road-recovery.js';

export function mergeAutoDriveWithManual(autoInput, manualInput, vehicleState, roadCenterX, roadHeading, drivingSide = 'left', navProgress = null) {
  const manualThrottle = manualInput.throttle > 0.05;
  const manualBrake = manualInput.brake > 0.05;
  const manualSteer = Math.abs(manualInput.steer) > 0.04;

  let throttle = autoInput.throttle;
  let brake = autoInput.brake;
  let steer = autoInput.steer;

  // Brake override: immediately stop/brake smoothly while held
  if (manualBrake) {
    throttle = 0;
    brake = manualInput.brake;
  } else if (manualThrottle) {
    // Accelerator override: speed up smoothly while held
    throttle = Math.max(autoInput.throttle, manualInput.throttle);
    brake = 0;
  }

  // Steering override & automatic off-road recovery upon release
  if (manualSteer) {
    steer = manualInput.steer;
  } else {
    const laneSign = drivingSide === 'right' ? -1 : 1;
    const errFromLane = Math.abs((roadCenterX + laneSign * 2.5) - vehicleState.position.x);
    if (errFromLane > 3.2 || (navProgress && !navProgress.arrived && errFromLane > 14)) {
      const rec = computeRoadRecoverySteer(vehicleState, roadCenterX, roadHeading, drivingSide, navProgress);
      steer = rec.steer;
    }
  }

  return {
    throttle,
    brake,
    reverse: manualInput.reverse || 0,
    steer,
    handbrake: manualInput.handbrake || 0,
    overridden: manualThrottle || manualBrake || manualSteer || (manualInput.reverse || 0) > 0.04,
  };
}
