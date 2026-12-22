// File: js/map/minimap-circle.js
// Crisp circular rotating minimap (forward ALWAYS UP) with centered player arrow & pink rim destination indicator
import { landmarkColor } from './color-codes.js';
import { drawNavRimArrow } from './nav-arrow.js';

export function createCircleMinimap(canvasEl, onExpand) {
  const ctx = canvasEl ? canvasEl.getContext('2d') : null;
  canvasEl?.parentElement?.addEventListener('click', () => onExpand?.());

  function render(vehicleState, biome, roadPreset, getRoadCenterX, getRailCenterX, landmarks, navProgress) {
    if (!ctx || !canvasEl) return;
    const size = canvasEl.width;
    const half = size / 2;
    const r = half - 3;
    const scale = 0.42;
    const px = vehicleState.position.x;
    const pz = vehicleState.position.z;
    const heading = vehicleState.heading;

    ctx.clearRect(0, 0, size, size);

    ctx.save();
    // Clip to perfect circle
    ctx.beginPath();
    ctx.arc(half, half, r, 0, Math.PI * 2);
    ctx.clip();

    // Base biome terrain fill
    ctx.fillStyle = biome.mapColor || '#265c2b';
    ctx.fillRect(0, 0, size, size);

    // Rotate world around center so player forward is ALWAYS straight UP
    ctx.save();
    ctx.translate(half, half);
    ctx.rotate(heading);

    // Water strip on western side for coastal biomes
    if (biome.coastalWeight > 0.3) {
      ctx.fillStyle = '#1d4ed8';
      const waterEdge = (-20 - px) * scale;
      ctx.fillRect(-size, -size, size + waterEdge, size * 2);
    }

    // Multi-track railway corridor
    if (getRailCenterX) {
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let dz = -220; dz <= 220; dz += 16) {
        const wz = pz + dz;
        const wx = getRailCenterX(wz);
        const sx = (wx - px) * scale;
        const sy = -dz * scale;
        if (dz === -220) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Road spline
    ctx.strokeStyle = roadPreset.type === 'NH' ? '#334155' : '#e2e8f0';
    ctx.lineWidth = Math.max(5.5, roadPreset.width * scale * 0.72);
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let dz = -220; dz <= 220; dz += 12) {
      const wz = pz + dz;
      const wx = getRoadCenterX(wz);
      const sx = (wx - px) * scale;
      const sy = -dz * scale;
      if (dz === -220) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // Highlighted pink route overlay when navigation destination is active
    if (navProgress && !navProgress.arrived) {
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 3;
      ctx.beginPath();
      const maxDz = Math.min(220, Math.max(12, navProgress.dz));
      for (let dz = 0; dz <= maxDz; dz += 12) {
        const wz = pz + dz;
        const wx = getRoadCenterX(wz);
        const sx = (wx - px) * scale;
        const sy = -dz * scale;
        if (dz === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }

    // Landmarks dots
    if (landmarks) {
      for (let i = 0; i < landmarks.length; i++) {
        const lm = landmarks[i];
        const sx = (lm.x - px) * scale;
        const sy = -(lm.z - pz) * scale;
        if (sx * sx + sy * sy > r * r) continue;
        ctx.fillStyle = landmarkColor(lm.type);
        ctx.beginPath();
        ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
    ctx.restore();

    // Clean circular outer border ring
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(half, half, r, 0, Math.PI * 2);
    ctx.stroke();

    // Centered Player Directional Arrow (always points UP)
    ctx.save();
    ctx.translate(half, half);
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(5.8, 6);
    ctx.lineTo(0, 2.8);
    ctx.lineTo(-5.8, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Pink rim navigation arrow pointing toward destination
    if (navProgress && !navProgress.arrived) {
      drawNavRimArrow(ctx, half, half, r, heading, navProgress.bearing);
    }
  }

  return { render };
}
