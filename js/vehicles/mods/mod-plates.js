// File: js/vehicles/mods/mod-plates.js
import { createPlateTexture } from '../../core/procedural-loader.js';

export const KERALA_RTO_PREFIXES = ['KL-46', 'KL-08', 'KL-01', 'KL-07', 'KL-11', 'KL-10', 'KL-09', 'KL-13', 'KL-14'];

export function applyPlateMod(vehicleGroup, plateText) {
  const clean = (plateText || 'KL-46-K-8273').toUpperCase().slice(0, 14);
  const tex = createPlateTexture(clean);
  const plates = vehicleGroup.userData?.plates || [];
  for (const p of plates) {
    p.material.map = tex;
    p.material.needsUpdate = true;
  }
  return clean;
}
