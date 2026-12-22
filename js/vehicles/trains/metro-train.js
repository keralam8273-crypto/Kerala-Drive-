// File: js/vehicles/trains/metro-train.js
import { buildTrainModel } from './train-regular.js';

export const SPEC = {
  id: 'metro-train',
  name: 'Kochi Metro Train',
  emoji: '🚆',
  number: '9400-2003',
  width: 2.95,
  height: 3.55,
  length: 34,
  maxSpeedKmh: 100,
  accel: 8.5,
  brake: 14,
  isTrain: true,
  isElectric: true,
  chaseDist: 26,
  chaseHeight: 8.0,
  hoodHeight: 2.6,
  hoodOffset: 15,
  hornPreset: 'train',
};

export function createVehicle() {
  return buildTrainModel({ ...SPEC, primary: 0xf1f5f9, stripe: 0x06b6d4, coaches: 3, aeroNose: true });
}
