// File: js/vehicles/trains/vande-bharat-saffron.js
import { buildTrainModel } from './train-regular.js';

export const SPEC = {
  id: 'vande-bharat-saffron',
  name: 'Vande Bharat (Saffron)',
  emoji: '🚄',
  number: '9400-2005',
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
    primary: 0xea580c,
    stripe: 0x374151,
    coaches: 10,
    aeroNose: true,
    pantograph: true,
  });
}
