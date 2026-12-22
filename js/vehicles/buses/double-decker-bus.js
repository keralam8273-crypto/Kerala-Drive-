// File: js/vehicles/buses/double-decker-bus.js
import { buildBusModel } from './ksrtc-ordinary.js';

export const SPEC = {
  id: 'double-decker-bus',
  name: 'Double-Decker Bus',
  emoji: '🚌',
  number: '9400-1011',
  width: 2.6,
  height: 4.45,
  length: 11.5,
  maxSpeedKmh: 76,
  accel: 6.2,
  brake: 15,
  chaseDist: 18.5,
  chaseHeight: 7.0,
  hoodHeight: 2.4,
  hoodOffset: 5.1,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  return buildBusModel({
    ...SPEC,
    doubleDecker: true,
    primary: 0xb91c1c,
    stripe: 0xfacc15,
    secondary: 0x0f172a,
    boardTitle: 'DOUBLE DECKER',
    boardSub: 'ഡബിൾ ഡെക്കർ',
    plate: 'KL-15-A-1011',
  });
}
