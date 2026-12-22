// File: js/vehicles/buses/ksrtc-limited-stop.js
import { buildBusModel } from './ksrtc-ordinary.js';

export const SPEC = {
  id: 'ksrtc-limited-stop',
  name: 'KSRTC Limited Stop FP',
  emoji: '🚌',
  number: '9400-1004',
  width: 2.55,
  height: 3.2,
  length: 10.8,
  maxSpeedKmh: 92,
  accel: 7.8,
  brake: 15.5,
  chaseDist: 16.5,
  chaseHeight: 5.6,
  hoodHeight: 2.4,
  hoodOffset: 4.7,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  return buildBusModel({
    ...SPEC,
    primary: 0xb91c1c,
    stripe: 0xf8fafc,
    secondary: 0xfacc15,
    boardTitle: 'LIMITED STOP FP',
    boardSub: 'ലിമിറ്റഡ് സ്റ്റോപ്പ്',
    plate: 'KL-15-A-1004',
  });
}
