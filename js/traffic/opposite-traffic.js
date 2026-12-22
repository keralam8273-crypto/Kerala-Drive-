// File: js/traffic/opposite-traffic.js
// Assigns oncoming (-Z) NPC lanes cleanly on divided and undivided Kerala roads (-X offset)
import { getLeftHandLaneOffset } from './lane-following.js';

export function getOncomingLaneOffset(roadHalfWidth, lanes = 2, laneIndex = 0) {
  // Oncoming vehicles travel toward -Z, so their left-hand side is world -X
  return -getLeftHandLaneOffset(roadHalfWidth, lanes, laneIndex);
}

export function computeOncomingTargetX(roadCenterX, roadHalfWidth, lanes, laneIndex, lateralShift = 0) {
  return roadCenterX + getOncomingLaneOffset(roadHalfWidth, lanes, laneIndex) + lateralShift;
}

export function isOncomingLaneSafe(npcX, roadCenterX, roadHalfWidth, lanes) {
  if (lanes >= 4) {
    // Divided highway: stay strictly left of central median
    return npcX <= roadCenterX - 0.9;
  }
  return npcX <= roadCenterX + roadHalfWidth - 0.7;
}
