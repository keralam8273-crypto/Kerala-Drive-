// File: js/sensors/proximity-front.js
// Smart front collision risk detector — triggers ONLY on genuine obstacle proximity (< 2.5m) or fast closing rate
export function checkFrontProximity(vehicleState, obstacles) {
  const { position, heading, speed, spec } = vehicleState;
  if (spec.isAir || spec.isBoat || spec.isTrain || !obstacles || obstacles.length === 0) return Infinity;
  // Moving purely backward? Front obstacle risk is not closing.
  if (speed < -0.5) return Infinity;

  const fx = Math.sin(heading);
  const fz = Math.cos(heading);
  const halfLen = (spec.length || 4.4) * 0.5;
  const halfWid = (spec.width || 2.0) * 0.5 + 0.18;
  // Look slightly ahead ONLY when closing in fast
  const riskHorizon = speed > 4 ? Math.min(6.0, 2.5 + speed * 0.25) : 2.5;
  let minDist = Infinity;

  for (let i = 0; i < obstacles.length; i++) {
    const obs = obstacles[i];
    const dx = obs.x - position.x;
    const dz = obs.z - position.z;
    const forward = dx * fx + dz * fz;
    if (forward < halfLen - 0.2 || forward > halfLen + (obs.r || 1.1) + riskHorizon) continue;
    const lateral = Math.abs(dx * fz - dz * fx);
    const radius = obs.r || 1.1;
    if (lateral < halfWid + radius) {
      const gap = Math.max(0, forward - halfLen - radius);
      // Require either truly close (< 2.5m) or fast closing time-to-impact (< 1.1s)
      const ttc = speed > 1.2 ? gap / speed : Infinity;
      if ((gap < 2.5 || ttc < 1.1) && gap < minDist) {
        minDist = gap;
      }
    }
  }
  return minDist;
}
