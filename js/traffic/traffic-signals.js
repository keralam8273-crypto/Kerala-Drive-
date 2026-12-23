// File: js/traffic/traffic-signals.js
// Stops NPC vehicles strictly at red lights, live animated level crossings, and toll barriers
export function evaluateSignalStop(npc, signalZones, simTime) {
  const dir = npc.direction;
  let mustStop = false;
  let reason = '';

  for (let i = 0; i < signalZones.length; i++) {
    const zone = signalZones[i];
    const distAlong = (zone.z - npc.z) * dir;
    if (distAlong < 0 || distAlong > 34) continue;

    if (zone.type === 'junction') {
      // Deterministic 22-second Kerala junction cycle (12s green, 2.5s amber, 7.5s red)
      const phase = ((simTime + zone.phaseOffset) % 22 + 22) % 22;
      const isRed = phase >= 14.5;
      if (isRed && distAlong > 4.5 && distAlong < 24) {
        mustStop = true;
        reason = 'red-light';
        break;
      }
    } else if (zone.type === 'crossing') {
      // Stop cleanly behind white stop line (~7m before rails) whenever real boom barriers are lowered
      const barrierDown = typeof zone.isClosed === 'function'
        ? zone.isClosed()
        : (((simTime + zone.phaseOffset) % 45 + 45) % 45) > 36;
      if (barrierDown && distAlong > 6.5 && distAlong < 28) {
        mustStop = true;
        reason = 'level-crossing';
        break;
      }
    } else if (zone.type === 'toll') {
      // Brief pause at toll plaza FASTag barrier (slow down or hold 1.8s)
      if (distAlong > 2.5 && distAlong < 14) {
        if (npc.tollPauseId !== zone.z) {
          npc.tollPauseId = zone.z;
          npc.tollTimer = 1.6;
        }
        if (npc.tollTimer > 0) {
          mustStop = true;
          reason = 'toll-barrier';
          break;
        }
      }
    }
  }

  return { mustStop, reason };
}
