// File: js/vehicles/mods/mod-tuning.js
export function createTuningState() {
  return {
    speedMult: 1.0,
    brakeMult: 1.0,
  };
}

export function applyTuning(state, speedMult, brakeMult) {
  state.speedMult = Math.max(0.7, Math.min(1.6, Number(speedMult) || 1.0));
  state.brakeMult = Math.max(0.7, Math.min(1.8, Number(brakeMult) || 1.0));
}
