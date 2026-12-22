// File: js/weather/wind.js
export function createWindSystem() {
  let strength = 0.25;
  let elapsed = 0;

  return {
    setStrength(v) { strength = Math.max(0, Math.min(1, v)); },
    getStrength: () => strength,
    update(dt) {
      elapsed += dt;
      return Math.sin(elapsed * (1.2 + strength * 2.5)) * (0.04 + strength * 0.14);
    },
    getPhase: () => elapsed,
  };
}
