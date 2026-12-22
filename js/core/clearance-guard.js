// File: js/core/clearance-guard.js
// Strict zero-obstacle road clearance guard: prevents trees, poles, stones,
// notice boards, footpaths, or hills from spawning on asphalt lanes or entrances.
export const DEFAULT_ROAD_CLEAR_BUFFER = 4.0;

/**
 * Returns true if (x, z) is safely outside the road centerline & buffer
 * and outside any driveway/junction/circuit entrance zone.
 */
export function isSpotClearOfRoad(x, z, roadCenterX, roadHalfW, buffer = DEFAULT_ROAD_CLEAR_BUFFER, openings = null) {
  const dx = Math.abs(x - roadCenterX);
  if (dx < roadHalfW + buffer) return false;

  if (openings && openings.length > 0) {
    for (let i = 0; i < openings.length; i++) {
      const op = openings[i];
      const odx = Math.abs(x - op.x);
      const odz = Math.abs(z - op.z);
      const halfSpanX = op.halfW ?? 8;
      const halfSpanZ = op.halfL ?? 10;
      if (odx < halfSpanX + buffer * 0.5 && odz < halfSpanZ + buffer * 0.5) {
        return false;
      }
    }
  }
  return true;
}

/**
 * Filters a candidate X position strictly outward beyond the white edge line + buffer.
 */
export function pushOutsideRoadEdge(x, roadCenterX, roadHalfW, buffer = DEFAULT_ROAD_CLEAR_BUFFER) {
  const rel = x - roadCenterX;
  const minAbs = roadHalfW + buffer;
  if (Math.abs(rel) >= minAbs) return x;
  return roadCenterX + (rel >= 0 ? minAbs : -minAbs);
}
