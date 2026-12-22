// File: js/weather/wet-road-reflections.js
export function updateWetRoadReflections(roadMaterials, rainIntensity) {
  const wet = Math.max(0, Math.min(1, rainIntensity));
  const roughness = 0.88 - wet * 0.58;
  const metalness = 0.04 + wet * 0.28;
  for (const mat of roadMaterials) {
    if (!mat) continue;
    mat.roughness = roughness;
    mat.metalness = metalness;
  }
}
