// File: js/map/color-codes.js
export const MAP_COLOR_CODES = [
  { label: 'NH Highways', color: '#374151' },
  { label: 'SH Highways', color: '#f59e0b' },
  { label: 'Village Roads', color: '#f8fafc' },
  { label: 'Nature / Paddy / Farmland', color: '#2e7d32' },
  { label: 'Desert', color: '#eab308' },
  { label: 'Snow', color: '#e2e8f0' },
  { label: 'Sea / Backwaters', color: '#2563eb' },
  { label: 'Schools / Madrasas', color: '#facc15' },
  { label: 'Mosques / Temples / Churches', color: '#a855f7' },
  { label: 'Fire Stations / Hospitals', color: '#dc2626' },
  { label: 'Police Stations', color: '#1e3a8a' },
  { label: 'Ration Shops', color: '#f97316' },
  { label: 'Airports / Stations / Harbours', color: '#06b6d4' },
  { label: 'Commercial Buildings', color: '#9ca3af' },
  { label: 'Railway Tracks', color: '#cbd5e1' },
];

export function landmarkColor(type) {
  if (type === 'school' || type === 'madrasa') return '#facc15';
  if (type === 'mosque' || type === 'temple' || type === 'church') return '#a855f7';
  if (type === 'fire-station' || type === 'hospital') return '#dc2626';
  if (type === 'police-station') return '#1e3a8a';
  if (type === 'ration-shop') return '#f97316';
  if (type === 'airport' || type === 'bus-stand' || type === 'railway-station' || type === 'railway-amrit-bharat' || type === 'lighthouse') return '#06b6d4';
  if (type === 'fuel-station' || type === 'ev-charger') return '#22c55e';
  return '#9ca3af';
}
