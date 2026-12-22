// File: js/roads/curved-road.js
export function getCurvedRoadCenterX(z) {
  return Math.sin(z * 0.0042) * 18 + Math.sin(z * 0.0017) * 12;
}

export function getCurvedRoadHeading(z) {
  const dx = Math.cos(z * 0.0042) * 18 * 0.0042 + Math.cos(z * 0.0017) * 12 * 0.0017;
  return Math.atan(dx);
}
