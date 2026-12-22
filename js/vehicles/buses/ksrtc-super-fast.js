// File: js/vehicles/buses/ksrtc-super-fast.js
import { buildBusModel } from './ksrtc-ordinary.js';

export const SPEC = {
  id: 'ksrtc-super-fast',
  name: 'KSRTC Super Fast',
  emoji: '🚌',
  number: '9400-1005',
  width: 2.58,
  height: 3.25,
  length: 11.2,
  maxSpeedKmh: 98,
  accel: 8.4,
  brake: 16,
  chaseDist: 17,
  chaseHeight: 5.8,
  hoodHeight: 2.45,
  hoodOffset: 4.9,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  return buildBusModel({
    ...SPEC,
    primary: 0xdc2626,
    stripe: 0xfacc15,
    secondary: 0x7f1d1d,
    boardTitle: 'SUPER FAST',
    boardSub: 'സൂപ്പർ ഫാസ്റ്റ്',
    plate: 'KL-15-A-1005',
  });
}
