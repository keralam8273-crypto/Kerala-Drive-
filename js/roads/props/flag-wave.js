// File: js/roads/props/flag-wave.js
// Real continuous sine-wave vertex cloth animation anchored to the flagpole edge
export function prepareClothFlagGeometry(mesh) {
  if (!mesh || !mesh.geometry?.attributes?.position) return false;
  const pos = mesh.geometry.attributes.position;
  if (!mesh.userData._baseFlagZ) {
    const baseZ = new Float32Array(pos.count);
    const normX = new Float32Array(pos.count);
    let minX = Infinity;
    let maxX = -Infinity;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      if (vx < minX) minX = vx;
      if (vx > maxX) maxX = vx;
      baseZ[i] = pos.getZ(i);
    }
    const span = Math.max(0.001, maxX - minX);
    for (let i = 0; i < pos.count; i++) {
      normX[i] = (pos.getX(i) - minX) / span; // 0 at mast edge -> 1 at trailing tip
    }
    mesh.userData._baseFlagZ = baseZ;
    mesh.userData._normFlagX = normX;
    mesh.userData._flagSpan = span;
  }
  return true;
}

export function updateWaveFlags(flags, timeSec, windStrength = 1.0) {
  if (!flags || flags.length === 0) return;
  const ampScale = Math.max(0.35, Math.min(1.6, windStrength));
  for (let f = 0; f < flags.length; f++) {
    const mesh = flags[f];
    if (!prepareClothFlagGeometry(mesh)) continue;
    const pos = mesh.geometry.attributes.position;
    const baseZ = mesh.userData._baseFlagZ;
    const normX = mesh.userData._normFlagX;
    const span = mesh.userData._flagSpan || 1.4;
    const phase = (f * 1.37) % (Math.PI * 2);
    const maxAmp = Math.min(0.62, span * 0.095) * ampScale;

    for (let i = 0; i < pos.count; i++) {
      const t = normX[i]; // strictly 0 at pole edge so flag stays anchored!
      const wave =
        Math.sin(t * 5.2 - timeSec * 4.4 + phase) * maxAmp * t +
        Math.sin(t * 10.5 - timeSec * 7.1 + phase * 1.4) * (maxAmp * 0.25) * t;
      pos.setZ(i, baseZ[i] + wave);
    }
    pos.needsUpdate = true;
  }
}
