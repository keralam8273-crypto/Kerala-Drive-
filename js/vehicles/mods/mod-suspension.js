// File: js/vehicles/mods/mod-suspension.js
export function applySuspensionMod(vehicleGroup, heightOffset = 0) {
  const clamped = Math.max(-0.2, Math.min(0.45, Number(heightOffset) || 0));
  if (vehicleGroup.userData.bodyGroup) {
    vehicleGroup.userData.bodyGroup.position.y = clamped;
  }
}
