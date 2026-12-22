// File: js/map/fast-travel.js
export function executeFastTravel(vehicleState, x, z, onBiomeHint = null, biomeId = null) {
  vehicleState.position.set(x, 0, z);
  vehicleState.speed = 0;
  vehicleState.heading = 0;
  if (biomeId && onBiomeHint) {
    onBiomeHint(biomeId);
  }
}
