// File: js/vehicles/buses/ksrtc-bypass-rider.js
import { buildBusModel } from './ksrtc-ordinary.js';

export const SPEC = {
  id: 'ksrtc-bypass-rider',
  name: 'KSRTC Bypass Rider',
  emoji: '🚌',
  number: '9400-1010',
  width: 2.56,
  height: 3.2,
  length: 11.2,
  maxSpeedKmh: 105,
  accel: 9.0,
  brake: 16.5,
  chaseDist: 17,
  chaseHeight: 5.8,
  hoodHeight: 2.45,
  hoodOffset: 4.9,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  return buildBusModel({
    ...SPEC,
    primary: 0xf8fafc,
    stripe: 0xf97316,
    secondary: 0xea580c,
    boardTitle: 'BYPASS RIDER',
    boardSub: 'ബൈപാസ് റൈഡർ',
    plate: 'KL-15-A-1010',
  });
}
