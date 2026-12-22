// File: js/map/minimap.js
import { landmarkColor } from './color-codes.js';

export function createMinimap(canvasEl, coordsEl, onExpand) {
  const ctx = canvasEl ? canvasEl.getContext('2d') : null;
  canvasEl?.parentElement?.addEventListener('click', () => onExpand?.());

  function render(vehicleState, biome, roadPreset, getRoadCenterX, landmarks) {
    if (!ctx || !canvasEl) return;
    const w = canvasEl.width;
    const h = canvasEl.height;
    const scale = 0.55; // pixels per meter
    const px = vehicleState.position.x;
    const pz = vehicleState.position.z;

    // Background biome terrain color
    ctx.fillStyle = biome.mapColor || '#2e7d32';
    ctx.fillRect(0, 0, w, h);

    // Water strip on left for coastal biomes
    if (biome.coastalWeight > 0.3) {
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(0, 0, Math.max(0, w / 2 + (-18 - px) * scale), h);
    }

    // Road spline
    ctx.strokeStyle = roadPreset.type === 'NH' ? '#374151' : roadPreset.type === 'SH' ? '#f59e0b' : '#f8fafc';
    ctx.lineWidth = Math.max(5, roadPreset.width * scale * 0.65);
    ctx.beginPath();
    for (let sy = 0; sy <= h; sy += 6) {
      const worldZ = pz + (h / 2 - sy) / scale;
      const worldX = getRoadCenterX(worldZ);
      const sx = w / 2 + (worldX - px) * scale;
      if (sy === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // Dashed railway track parallel far right
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    for (let sy = 0; sy <= h; sy += 12) {
      const worldZ = pz + (h / 2 - sy) / scale;
      const sx = w / 2 + (getRoadCenterX(worldZ) + 46 - px) * scale;
      if (sy === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Landmarks
    for (const lm of landmarks) {
      const sx = w / 2 + (lm.x - px) * scale;
      const sy = h / 2 - (lm.z - pz) * scale;
      if (sx < -6 || sx > w + 6 || sy < -6 || sy > h + 6) continue;
      ctx.fillStyle = landmarkColor(lm.type);
      ctx.beginPath();
      ctx.arc(sx, sy, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Player heading arrow
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(vehicleState.heading);
    ctx.fillStyle = '#fef08a';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(6, 7);
    ctx.lineTo(0, 3);
    ctx.lineTo(-6, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (coordsEl) {
      coordsEl.textContent = `${(vehicleState.distance / 1000).toFixed(2)} km`;
    }
  }

  return { render };
}
