// File: js/vehicles/buses/ksrtc-fast-passenger.js
import { buildBusModel } from './ksrtc-ordinary.js';

export const SPEC = {
  id: 'ksrtc-fast-passenger',
  name: 'KSRTC Fast Passenger',
  emoji: '🚌',
  number: '9400-1003',
  width: 2.55,
  height: 3.2,
  length: 10.8,
  maxSpeedKmh: 88,
  accel: 7.4,
  brake: 15,
  chaseDist: 16.5,
  chaseHeight: 5.6,
  hoodHeight: 2.4,
  hoodOffset: 4.7,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  return buildBusModel({
    ...SPEC,
    primary: 0xd97706,
    stripe: 0x991b1b,
    secondary: 0xfde68a,
    boardTitle: 'FAST PASSENGER',
    boardSub: 'ഫാസ്റ്റ് പാസഞ്ചർ',
    plate: 'KL-15-A-1003',
  });
}
