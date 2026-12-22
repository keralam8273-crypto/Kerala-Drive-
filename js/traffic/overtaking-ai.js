// File: js/traffic/overtaking-ai.js
// Natural lane-change overtaking of slower or stopped vehicles (including player)
export function updateOvertakingAI(npc, avoidance, roadCenterX, roadHalfWidth, allNpcs, playerState, dt) {
  // Handle active overtake cooldown
  if (npc.overtakeCooldown > 0) npc.overtakeCooldown -= dt;

  // Currently overtaking: hold lateral offset until clearly past the blocker
  if (npc.overtakeTimer > 0) {
    npc.overtakeTimer -= dt;
    const shiftSign = npc.overtakeShift >= 0 ? 1 : -1;
    // Blink toward lane we are moving into, then back when merging
    npc.indicator = npc.overtakeTimer > 1.2
      ? (shiftSign * npc.direction > 0 ? 'left' : 'right')
      : (shiftSign * npc.direction > 0 ? 'right' : 'left');

    if (npc.overtakeTimer <= 0) {
      npc.overtakeShift = 0;
      npc.indicator = 'none';
      npc.overtakeCooldown = 4.0;
    }
    return npc.overtakeShift;
  }

  const blocker = avoidance.blockerAhead;
  if (!blocker || npc.overtakeCooldown > 0 || avoidance.nearestGap > 19 || avoidance.nearestGap < 2.2) {
    return 0;
  }

  // Only overtake slow or stopped vehicles
  if (blocker.speed > npc.cruiseSpeed * 0.72) {
    return 0;
  }

  // Pick overtake side toward road center first (standard right-side overtake in left-hand drive)
  const dir = npc.direction;
  const preferredShift = -dir * 3.4;
  const altShift = dir * 3.1;

  function isLaneClear(shift) {
    const testX = npc.x + shift;
    if (testX < roadCenterX - roadHalfWidth + 1.4 || testX > roadCenterX + roadHalfWidth - 1.4) {
      return false;
    }
    if (playerState && !playerState.spec.isBoat) {
      if (Math.abs(playerState.position.x - testX) < 2.5 && Math.abs(playerState.position.z - npc.z) < 16) {
        return false;
      }
    }
    for (let i = 0; i < allNpcs.length; i++) {
      const other = allNpcs[i];
      if (other === npc) continue;
      if (Math.abs(other.x - testX) < 2.6 && Math.abs(other.z - npc.z) < 24) {
        return false;
      }
    }
    return true;
  }

  if (isLaneClear(preferredShift)) {
    npc.overtakeShift = preferredShift;
    npc.overtakeTimer = 3.8;
    npc.indicator = 'right';
    return npc.overtakeShift;
  }
  if (isLaneClear(altShift)) {
    npc.overtakeShift = altShift;
    npc.overtakeTimer = 3.8;
    npc.indicator = 'left';
    return npc.overtakeShift;
  }
  return 0;
}
