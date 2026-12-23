// File: js/vehicles/vehicle-category.js
// Single-responsibility helper mapping any vehicle SPEC into Road / Rail / Water / Air
export const VEHICLE_CATEGORIES = [
  { id: 'road', label: 'Road', icon: '🚗' },
  { id: 'rail', label: 'Rail', icon: '🚆' },
  { id: 'water', label: 'Water', icon: '🚢' },
  { id: 'air', label: 'Air', icon: '✈️' },
];

export function getVehicleCategory(spec) {
  if (!spec) return 'road';
  if (spec.isTrain) return 'rail';
  if (spec.isBoat) return 'water';
  if (spec.isAir || spec.isAirplane || spec.isHelicopter) return 'air';
  return 'road';
}
