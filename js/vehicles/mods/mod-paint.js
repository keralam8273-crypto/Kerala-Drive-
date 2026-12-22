// File: js/vehicles/mods/mod-paint.js
export const PAINT_SWATCHES = [
  { id: 'pearl-white', label: 'Pearl White', hex: 0xf1f5f9 },
  { id: 'ksrtc-red', label: 'KSRTC Red', hex: 0xb91c1c },
  { id: 'monsoon-blue', label: 'Monsoon Blue', hex: 0x1d4ed8 },
  { id: 'emerald', label: 'Malabar Green', hex: 0x15803d },
  { id: 'saffron', label: 'Saffron Gold', hex: 0xea580c },
  { id: 'midnight', label: 'Obsidian Black', hex: 0x1f2937 },
  { id: 'taxi-yellow', label: 'Auto Yellow', hex: 0xeab308 },
  { id: 'teal', label: 'Backwater Teal', hex: 0x0f766e },
];

export function applyPaintMod(vehicleGroup, hex) {
  vehicleGroup.traverse((obj) => {
    if (obj.isMesh && obj.userData.paintable) {
      obj.material.color.setHex(hex);
    }
  });
}
