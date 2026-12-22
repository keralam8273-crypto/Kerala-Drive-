// File: js/vehicles/mods/mod-plates.js
// Safe fictional KL-00 simulation license plates (NO real Kerala RTO registration numbers)
import { createPlateTexture } from '../../core/procedural-loader.js';

export const SAFE_FICTIONAL_PLATES = [
  'KL-00-SIM',
  'KL-00-BUS',
  'KL-00-AUTO',
  'KL-00-TRK',
  'KL-00-SUV',
  'KL-00-EV',
  'KL-00-VAN',
  'KL-00-AMB',
  'KL-00-FIRE',
  'KL-00-POL',
  'KL-00-TRC',
  'KL-00-DBL',
  'KL-00-FLY',
];

export function sanitizePlate(plateText, fallback = 'KL-00-SIM') {
  const raw = String(plateText || fallback).toUpperCase().trim().replace(/[^A-Z0-9 -]/g, '');
  // Guard against accidental real-looking Kerala RTO codes (KL-01 .. KL-99)
  if (/^KL-(?!00)[0-9]{2}/.test(raw)) {
    return fallback;
  }
  return (raw || fallback).slice(0, 12);
}

export function applyPlateMod(vehicleGroup, plateText) {
  const clean = sanitizePlate(plateText, 'KL-00-SIM');
  const tex = createPlateTexture(clean);
  const plates = vehicleGroup.userData?.plates || [];
  for (const p of plates) {
    p.material.map = tex;
    p.material.needsUpdate = true;
  }
  return clean;
}
