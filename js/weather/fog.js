// File: js/weather/fog.js
export function createFogController() {
  let extraDensity = 0;
  return {
    setExtraFog(v) { extraDensity = Math.max(0, Math.min(0.015, v)); },
    getExtraFog: () => extraDensity,
  };
}
