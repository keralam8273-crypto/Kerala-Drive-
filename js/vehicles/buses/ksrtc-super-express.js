// File: js/vehicles/buses/ksrtc-super-express.js
import { buildBusModel } from './ksrtc-ordinary.js';

export const SPEC = {
  id: 'ksrtc-super-express',
  name: 'KSRTC Super Express',
  emoji: '🚌',
  number: '9400-1006',
  width: 2.58,
  height: 3.25,
  length: 11.4,
  maxSpeedKmh: 102,
  accel: 8.8,
  brake: 16.5,
  chaseDist: 17,
  chaseHeight: 5.8,
  hoodHeight: 2.45,
  hoodOffset: 5.0,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  return buildBusModel({
    ...SPEC,
    primary: 0x1d4ed8,
    stripe: 0xf8fafc,
    secondary: 0xfacc15,
    acPod: true,
    boardTitle: 'SUPER EXPRESS',
    boardSub: 'സൂപ്പർ എക്സ്പ്രസ്',
    plate: 'KL-15-A-1006',
  });
}
