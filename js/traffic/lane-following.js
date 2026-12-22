// File: js/traffic/lane-following.js
// Keeps forward (+Z) NPC vehicles in authentic Kerala left-hand drive lanes (+X offset)
export function getLeftHandLaneOffset(roadHalfWidth, lanes = 2, laneIndex = 0) {
  const usableHalf = Math.max(3.2, roadHalfWidth - 0.8);
  if (lanes >= 6) {
    // 3 forward lanes on left side (+X)
    const offsets = [usableHalf * 0.24, usableHalf * 0.56, usableHalf * 0.82];
    return offsets[Math.abs(laneIndex) % offsets.length];
  }
  if (lanes >= 4) {
    // 2 forward lanes on left side (+X)
    const offsets = [usableHalf * 0.3, usableHalf * 0.72];
    return offsets[Math.abs(laneIndex) % offsets.length];
  }
  // Undivided 2-lane road: left side (+X)
  return usableHalf * 0.48;
}

export function computeLaneTargetX(roadCenterX, roadHalfWidth, lanes, laneIndex, lateralShift = 0) {
  return roadCenterX + getLeftHandLaneOffset(roadHalfWidth, lanes, laneIndex) + lateralShift;
}
