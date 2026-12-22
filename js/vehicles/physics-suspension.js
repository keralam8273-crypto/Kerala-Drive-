// File: js/vehicles/physics-suspension.js
// Lightweight spring-damper vehicle body dynamics:
// - Cornering body roll
// - Acceleration squat & braking dive
// - Subtle road micro-bounce & speed-breaker shock absorption
// Strictly zero per-frame object allocations.
export function createSuspensionState() {
  return {
    roll: 0,
    rollVel: 0,
    pitch: 0,
    pitchVel: 0,
    heave: 0,
    heaveVel: 0,
    prevSpeed: 0,
    prevHeaveTarget: 0,
  };
}

export function stepSuspensionDynamics(susp, vehicleState, input, dt) {
  if (!susp || !vehicleState || !dt || dt <= 0) return susp;
  const clampedDt = Math.min(dt, 0.05);
  const spec = vehicleState.spec || {};

  // Air/water craft skip road suspension springs
  if (spec.isAir || spec.isBoat || spec.isTrain) {
    susp.roll *= Math.exp(-6 * clampedDt);
    susp.pitch *= Math.exp(-6 * clampedDt);
    susp.heave *= Math.exp(-6 * clampedDt);
    susp.prevSpeed = vehicleState.speed || 0;
    return susp;
  }

  const speed = vehicleState.speed || 0;
  const accel = (speed - susp.prevSpeed) / clampedDt;
  susp.prevSpeed = speed;

  // Taller vehicles (buses, trucks, SUVs, fire truck) roll slightly more than low sedans
  const heightFactor = Math.min(1.65, Math.max(0.7, (spec.height || 1.5) / 1.8));
  const speedNorm = Math.min(1.3, Math.abs(speed) / 18);

  // Target cornering body roll (lean outward when turning)
  const targetRoll = (vehicleState.steerAngle || 0) * speedNorm * 0.14 * heightFactor * (speed >= -0.1 ? 1 : -1);
  // Target squat (positive pitch tilts nose up) on accel, dive (negative) on braking
  const clampedAccel = Math.max(-22, Math.min(18, accel));
  const targetPitch = Math.max(-0.075, Math.min(0.065, -clampedAccel * 0.0024 * heightFactor));
  // Subtle heave ripple while moving + damper settle from bumps
  const targetHeave = Math.abs(speed) > 1.5
    ? Math.sin((vehicleState.distance || 0) * 0.72) * 0.012 * Math.min(1, Math.abs(speed) / 15)
    : 0;

  // Spring-damper integration
  const kRoll = 34;
  const cRoll = 8.2;
  susp.rollVel += ((targetRoll - susp.roll) * kRoll - susp.rollVel * cRoll) * clampedDt;
  susp.roll = Math.max(-0.14, Math.min(0.14, susp.roll + susp.rollVel * clampedDt));

  const kPitch = 30;
  const cPitch = 7.8;
  susp.pitchVel += ((targetPitch - susp.pitch) * kPitch - susp.pitchVel * cPitch) * clampedDt;
  susp.pitch = Math.max(-0.09, Math.min(0.09, susp.pitch + susp.pitchVel * clampedDt));

  const kHeave = 48;
  const cHeave = 9.5;
  susp.heaveVel += ((targetHeave - susp.heave) * kHeave - susp.heaveVel * cHeave) * clampedDt;
  susp.heave = Math.max(-0.1, Math.min(0.1, susp.heave + susp.heaveVel * clampedDt));

  // Extra impact compression when braking sharply
  if (input && input.brake > 0.2 && Math.abs(speed) > 4) {
    susp.pitchVel -= 0.14 * input.brake * clampedDt;
  }

  return susp;
}

export function applySuspensionToBody(vehicleMesh, susp) {
  if (!vehicleMesh || !susp) return;
  const body = vehicleMesh.userData?.bodyGroup;
  if (!body) return;
  body.rotation.z = susp.roll;
  body.rotation.x = susp.pitch;
  body.position.y = (vehicleMesh.userData?.suspBaseOffset || 0) + susp.heave;
}
