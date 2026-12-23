// File: js/menu/save-state.js
const SAVE_KEY = 'kerala_roads_3d_save_v1';

export function saveGameState(data) {
  try {
    const payload = {
      version: 1,
      savedAt: Date.now(),
      biomeId: data.biomeId,
      roadPresetId: data.roadPresetId,
      roadMode: data.roadMode,
      controlMode: data.controlMode,
      steerSide: data.steerSide,
      drivingSide: data.drivingSide,
      wheelSize: data.wheelSize,
      masterSoundEnabled: typeof data.masterSoundEnabled === 'boolean' ? data.masterSoundEnabled : true,
      sensorBeepEnabled: !!data.sensorBeepEnabled,
      reverseCameraEnabled: data.reverseCameraEnabled !== false,
      orbitFollow: data.orbitFollow !== false,
      timeScale: Number.isFinite(data.timeScale) ? data.timeScale : 1.0,
      vehicleId: data.vehicleId,
      position: { x: data.position.x, y: data.position.y, z: data.position.z },
      heading: data.heading,
      distance: data.distance,
      fuel: data.fuel,
      hour: data.hour,
      mods: data.mods,
      trafficDensity: data.trafficDensity,
      bookmarks: data.bookmarks || [],
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function loadGameState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function hasSavedState() {
  return loadGameState() !== null;
}

export function clearSavedState() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // ignore
  }
}
