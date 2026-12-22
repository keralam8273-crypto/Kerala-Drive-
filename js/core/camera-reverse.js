// File: js/core/camera-reverse.js
// Auto-popup reverse backup camera with colored distance guide lines
export function createReverseCamera(panelEl, canvasEl, distLabelEl) {
  const ctx = canvasEl ? canvasEl.getContext('2d') : null;

  function update(active, vehicleState, worldState, rearDist, dayState) {
    if (!panelEl || !ctx || !canvasEl) return;
    panelEl.classList.toggle('hidden', !active);
    if (!active) return;

    const w = canvasEl.width;
    const h = canvasEl.height;
    const horizon = h * 0.36;

    // Sky/rear backdrop
    ctx.fillStyle = dayState.isNight ? '#0c1520' : '#7ba6c9';
    ctx.fillRect(0, 0, w, horizon);

    // Asphalt surface
    ctx.fillStyle = dayState.isNight ? '#1b2028' : '#30363f';
    ctx.fillRect(0, horizon, w, h - horizon);

    // Curb / grass shoulders
    const shift = -vehicleState.roadOffset * 10;
    ctx.fillStyle = worldState.biomeGroundCss || '#335c36';
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    ctx.lineTo(w * 0.24 + shift * 0.4, horizon);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(w, horizon);
    ctx.lineTo(w * 0.76 + shift * 0.4, horizon);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Approaching rear obstacle bar
    if (rearDist < 12) {
      const closeness = 1 - Math.max(0, Math.min(1, rearDist / 12));
      const y = horizon + (h - horizon) * closeness * 0.85;
      ctx.fillStyle = rearDist < 3 ? '#ef4444' : rearDist < 6 ? '#facc15' : '#64748b';
      ctx.fillRect(w * 0.32, y - 16, w * 0.36, 16);
      if (distLabelEl) distLabelEl.textContent = `${rearDist.toFixed(1)} m`;
    } else if (distLabelEl) {
      distLabelEl.textContent = 'Clear';
    }
  }

  return { update };
}
