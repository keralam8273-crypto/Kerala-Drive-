// File: js/vehicles/mods/mod-tires.js
export const TIRE_TYPES = [
  { id: 'street', label: 'Street Grip', grip: 1.0 },
  { id: 'offroad', label: 'Off-Road All-Terrain', grip: 1.18 },
  { id: 'snow', label: 'Snow Studded', grip: 1.32 },
];

export function getTireGrip(typeId) {
  return (TIRE_TYPES.find((t) => t.id === typeId) || TIRE_TYPES[0]).grip;
}
