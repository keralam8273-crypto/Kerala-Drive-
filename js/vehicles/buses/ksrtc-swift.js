// File: js/vehicles/buses/ksrtc-swift.js
import { buildBusModel } from './ksrtc-ordinary.js';

export const SPEC = {
  id: 'ksrtc-swift',
  name: 'KSRTC Swift',
  emoji: '🚌',
  number: '9400-1008',
  width: 2.6,
  height: 3.4,
  length: 12.0,
  maxSpeedKmh: 112,
  accel: 9.8,
  brake: 18,
  chaseDist: 18,
  chaseHeight: 6.0,
  hoodHeight: 2.55,
  hoodOffset: 5.2,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  return buildBusModel({
    ...SPEC,
    primary: 0xf1f5f9,
    stripe: 0x0284c7,
    secondary: 0xf97316,
    acPod: true,
    boardTitle: 'K-SWIFT',
    boardSub: 'കെ-സ്വിഫ്റ്റ് · Gajaraj',
    plate: 'KL-15-A-1008',
  });
}
