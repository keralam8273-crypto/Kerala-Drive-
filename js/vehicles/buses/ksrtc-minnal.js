// File: js/vehicles/buses/ksrtc-minnal.js
import { buildBusModel } from './ksrtc-ordinary.js';

export const SPEC = {
  id: 'ksrtc-minnal',
  name: 'KSRTC Minnal',
  emoji: '🚌',
  number: '9400-1007',
  width: 2.58,
  height: 3.3,
  length: 11.6,
  maxSpeedKmh: 110,
  accel: 9.5,
  brake: 17.5,
  chaseDist: 17.5,
  chaseHeight: 5.9,
  hoodHeight: 2.5,
  hoodOffset: 5.1,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  return buildBusModel({
    ...SPEC,
    primary: 0x7f1d1d,
    stripe: 0xf59e0b,
    secondary: 0x1e293b,
    acPod: true,
    boardTitle: 'MINNAL',
    boardSub: 'മിന്നൽ · SUPER DELUXE',
    plate: 'KL-15-A-1007',
  });
}
