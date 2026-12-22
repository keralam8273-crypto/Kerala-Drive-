// File: js/vehicles/trains/cargo-train.js
import { buildTrainModel } from './train-regular.js';

export const SPEC = {
  id: 'cargo-train',
  name: 'Cargo Train',
  emoji: '🚆',
  number: '9400-2002',
  width: 3.2,
  height: 3.8,
  length: 40,
  maxSpeedKmh: 90,
  accel: 4.0,
  brake: 8.5,
  isTrain: true,
  chaseDist: 30,
  chaseHeight: 9.0,
  hoodHeight: 2.9,
  hoodOffset: 18,
  hornPreset: 'train',
};

export function createVehicle() {
  return buildTrainModel({ ...SPEC, primary: 0x334155, stripe: 0xf59e0b, coaches: 3, cargo: true });
}
