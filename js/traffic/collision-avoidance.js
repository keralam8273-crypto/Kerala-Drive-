// File: js/traffic/collision-avoidance.js
// Progressive smooth braking behind player and other NPC vehicles
export function evaluateCollisionAvoidance(npc, playerState, allNpcs) {
  const dir = npc.direction;
  const npcHalfLen = npc.length * 0.5;
  const npcHalfW = npc.width * 0.5;
  let speedCap = Infinity;
  let blockerAhead = null;
  let headOnBlock = false;
  let nearestGap = Infinity;

  // Check player vehicle
  if (playerState && !playerState.spec.isBoat) {
    const relZ = (playerState.position.z - npc.z) * dir;
    const relX = Math.abs(playerState.position.x - npc.x);
    const laneOverlap = relX < npcHalfW + playerState.spec.width * 0.55 + 0.65;

    if (laneOverlap && relZ > -2 && relZ < 36) {
      const gap = relZ - npcHalfLen - playerState.spec.length * 0.5;
      if (gap < nearestGap) {
        nearestGap = gap;
        blockerAhead = {
          kind: 'player',
          x: playerState.position.x,
          z: playerState.position.z,
          speed: playerState.speed * dir,
          width: playerState.spec.width,
        };
      }
      // Head-on check: player facing opposite NPC or stopped right in front of NPC
      const playerHeadingCos = Math.cos(playerState.heading - npc.heading);
      if (gap < 8.5 && (playerHeadingCos < -0.35 || Math.abs(playerState.speed) < 1.2)) {
        headOnBlock = true;
      }

      if (gap < 4.2) {
        speedCap = 0;
      } else if (gap < 11.5) {
        const ratio = Math.max(0, (gap - 4.2) / 7.3);
        speedCap = Math.min(speedCap, npc.cruiseSpeed * ratio * 0.65);
      } else if (gap < 24) {
        const matchSpeed = Math.max(0, playerState.speed * dir);
        speedCap = Math.min(speedCap, Math.max(matchSpeed * 0.92, npc.cruiseSpeed * 0.55));
      }
    }
  }

  // Check other NPCs
  for (let i = 0; i < allNpcs.length; i++) {
    const other = allNpcs[i];
    if (other === npc) continue;
    const relZ = (other.z - npc.z) * dir;
    const relX = Math.abs(other.x - npc.x);
    if (relX > npcHalfW + other.width * 0.5 + 0.55) continue;
    if (relZ <= 0 || relZ > 32) continue;

    const gap = relZ - npcHalfLen - other.length * 0.5;
    if (gap < nearestGap) {
      nearestGap = gap;
      blockerAhead = {
        kind: 'npc',
        x: other.x,
        z: other.z,
        speed: other.direction === dir ? other.speed : -other.speed,
        width: other.width,
      };
    }

    if (gap < 4.0) {
      speedCap = 0;
    } else if (gap < 12.0) {
      const ratio = (gap - 4.0) / 8.0;
      const otherAlong = other.direction === dir ? other.speed : 0;
      speedCap = Math.min(speedCap, Math.max(otherAlong * 0.9, npc.cruiseSpeed * ratio * 0.72));
    }
  }

  return {
    speedCap,
    blockerAhead,
    headOnBlock,
    nearestGap,
  };
}
