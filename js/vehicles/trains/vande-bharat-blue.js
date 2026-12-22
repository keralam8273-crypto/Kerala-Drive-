// File: js/vehicles/trains/vande-bharat-blue.js
import { buildTrainModel } from './train-regular.js';

export const SPEC = {
  id: 'vande-bharat-blue',
  name: 'Vande Bharat (Blue)',
  emoji: '🚄',
  number: '9400-2004',
  width: 3.15,
  height: 3.7,
  length: 40,
  maxSpeedKmh: 160,
  accel: 9.0,
  brake: 15,
  isTrain: true,
  isElectric: true,
  chaseDist: 30,
  chaseHeight: 8.5,
  hoodHeight: 2.75,
  hoodOffset: 18,
  hornPreset: 'train',
};

export function createVehicle() {
  return buildTrainModel({
    ...SPEC,
    primary: 0xf8fafc,
    stripe: 0x1e3a8a,
    coaches: 10,
    aeroNose: true,
    pantograph: true,
  });
}
