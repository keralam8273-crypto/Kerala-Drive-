// File: js/sensors/proximity-rear.js
// Smart rear collision risk detector — active only while reversing or when something closes in behind
export function checkRearProximity(vehicleState, obstacles) {
  const { position, heading, speed, isReversing, spec } = vehicleState;
  if (spec.isAir || spec.isBoat || spec.isTrain || !obstacles || obstacles.length === 0) return Infinity;
  // Silence rear sensor while driving smoothly forward
  if (!isReversing && speed > 0.8) return Infinity;

  const fx = Math.sin(heading);
  const fz = Math.cos(heading);
  const halfLen = (spec.length || 4.4) * 0.5;
  const halfWid = (spec.width || 2.0) * 0.5 + 0.18;
  let minDist = Infinity;

  for (let i = 0; i < obstacles.length; i++) {
    const obs = obstacles[i];
    const dx = obs.x - position.x;
    const dz = obs.z - position.z;
    const backward = -(dx * fx + dz * fz);
    const radius = obs.r || 1.1;
    if (backward < halfLen - 0.2 || backward > halfLen + radius + 2.5) continue;
    const lateral = Math.abs(dx * fz - dz * fx);
    if (lateral < halfWid + radius) {
      const gap = Math.max(0, backward - halfLen - radius);
      if (gap < 2.5 && gap < minDist) minDist = gap;
    }
  }
  return minDist;
}
