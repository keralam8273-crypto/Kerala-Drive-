// File: js/traffic/reverse-unblock-ai.js
// Reverses, turns wheels, and steers smoothly around head-on player or obstacle blocks
export function updateReverseUnblockAI(npc, avoidance, roadCenterX, roadHalfWidth, dt) {
  // Active reverse-and-clear maneuver
  if (npc.reverseState === 'reversing') {
    npc.reverseTimer -= dt;
    npc.indicator = 'hazard';
    npc.isBraking = true;
    npc.isAccelerating = false;

    const targetRevSpeed = -3.8;
    npc.speed += (targetRevSpeed - npc.speed) * (1 - Math.exp(-4.5 * dt));

    // Gently angle out toward the freer side of the road while reversing
    const freeSide = npc.x >= roadCenterX ? -1 : 1;
    const steerOut = freeSide * 0.34;
    npc.steerAngle += (steerOut - npc.steerAngle) * (1 - Math.exp(-5 * dt));
    npc.heading += npc.steerAngle * -0.42 * dt;

    npc.x += Math.sin(npc.heading) * npc.speed * dt;
    npc.z += Math.cos(npc.heading) * npc.speed * dt;
    npc.x = Math.max(roadCenterX - roadHalfWidth + 1.4, Math.min(roadCenterX + roadHalfWidth - 1.4, npc.x));

    if (npc.reverseTimer <= 0) {
      npc.reverseState = 'bypassing';
      npc.reverseTimer = 2.8;
      npc.overtakeShift = freeSide * 3.4;
      npc.overtakeTimer = 2.8;
      npc.indicator = freeSide * npc.direction > 0 ? 'left' : 'right';
    }
    return true;
  }

  if (npc.reverseState === 'bypassing') {
    npc.reverseTimer -= dt;
    if (npc.reverseTimer <= 0) {
      npc.reverseState = 'none';
      npc.stuckTimer = 0;
      npc.indicator = 'none';
    }
    return false;
  }

  // Detect prolonged head-on or standstill deadlock
  if (avoidance.headOnBlock && Math.abs(npc.speed) < 0.8) {
    npc.stuckTimer += dt;
    if (npc.stuckTimer >= 1.35) {
      npc.reverseState = 'reversing';
      npc.reverseTimer = 1.9;
      npc.stuckTimer = 0;
      return true;
    }
  } else {
    npc.stuckTimer = Math.max(0, npc.stuckTimer - dt * 0.8);
  }

  return false;
}
