// File: js/map/nav-routing.js
// Manages destination city/landmark/biome or target distance routing for minimap & auto-drive
export function createNavRouter() {
  let destination = null; // { label, x, z, biomeId, targetDistanceM }

  function setDestination(dest) {
    destination = dest ? { ...dest } : null;
  }

  function setDistanceTarget(playerState, km, getRoadCenterX, label = null) {
    const targetZ = playerState.position.z + km * 1000;
    destination = {
      label: label || `${km} km Route`,
      x: getRoadCenterX(targetZ),
      z: targetZ,
      biomeId: null,
      targetDistanceM: km * 1000,
    };
    return destination;
  }

  function clear() {
    destination = null;
  }

  function getProgress(playerState, getRoadCenterX) {
    if (!destination) return null;
    const dx = (destination.targetDistanceM ? getRoadCenterX(destination.z) : destination.x) - playerState.position.x;
    const dz = destination.z - playerState.position.z;
    const distM = Math.hypot(dx, dz);
    const bearing = Math.atan2(dx, dz); // world angle from +Z
    const arrived = distM < 28;
    return {
      destination,
      dx,
      dz,
      distM,
      distKm: distM / 1000,
      bearing,
      arrived,
    };
  }

  return {
    setDestination,
    setDistanceTarget,
    clear,
    getDestination: () => destination,
    getProgress,
  };
}
