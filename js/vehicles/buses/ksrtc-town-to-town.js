// File: js/vehicles/buses/ksrtc-town-to-town.js
import { buildBusModel } from './ksrtc-ordinary.js';

export const SPEC = {
  id: 'ksrtc-town-to-town',
  name: 'KSRTC Town to Town',
  emoji: '🚌',
  number: '9400-1002',
  width: 2.55,
  height: 3.15,
  length: 10.2,
  maxSpeedKmh: 82,
  accel: 7.0,
  brake: 14.5,
  chaseDist: 16,
  chaseHeight: 5.5,
  hoodHeight: 2.35,
  hoodOffset: 4.5,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  return buildBusModel({
    ...SPEC,
    primary: 0xc2410c,
    stripe: 0xfef08a,
    secondary: 0x7c2d12,
    boardTitle: 'TOWN TO TOWN',
    boardSub: 'ടൗൺ ടു ടൗൺ',
    plate: 'KL-15-A-1002',
  });
}
