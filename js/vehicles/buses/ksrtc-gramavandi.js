// File: js/vehicles/buses/ksrtc-gramavandi.js
import { buildBusModel } from './ksrtc-ordinary.js';

export const SPEC = {
  id: 'ksrtc-gramavandi',
  name: 'KSRTC Gramavandi',
  emoji: '🚌',
  number: '9400-1009',
  width: 2.4,
  height: 2.95,
  length: 8.6,
  maxSpeedKmh: 72,
  accel: 6.8,
  brake: 14.5,
  chaseDist: 14,
  chaseHeight: 5.0,
  hoodHeight: 2.2,
  hoodOffset: 3.8,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  return buildBusModel({
    ...SPEC,
    primary: 0xf8fafc,
    stripe: 0x15803d,
    secondary: 0xfacc15,
    boardTitle: 'GRAMAVANDI',
    boardSub: 'ഗ്രാമവണ്ടി',
    plate: 'KL-15-A-1009',
  });
}
