// File: js/map/full-map.js
import { MAP_COLOR_CODES, landmarkColor } from './color-codes.js';
import { getRailCenterX } from '../roads/rail-track-multi.js';

export function createFullMap(bookmarks, onFastTravel) {
  const overlay = document.getElementById('full-map-overlay');
  const canvas = document.getElementById('full-map-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const legendList = document.getElementById('map-legend-list');
  const bookmarksList = document.getElementById('map-bookmarks-list');
  const closeBtn = document.getElementById('btn-map-close');
  const centerBtn = document.getElementById('btn-map-center');

  let viewOffset = { x: 0, z: 0 };
  let lastCtx = null;

  if (legendList) {
    legendList.innerHTML = MAP_COLOR_CODES.map(
      (c) => `<div class="legend-item"><span class="legend-swatch" style="background:${c.color}"></span><span>${c.label}</span></div>`
    ).join('');
  }

  function renderBookmarks() {
    if (!bookmarksList) return;
    bookmarksList.innerHTML = '';
    for (const pin of bookmarks.getAll()) {
      const row = document.createElement('div');
      row.className = 'bookmark-row';
      row.innerHTML = `<span>${pin.label}</span><button class="phone-action-btn" type="button">Go</button>`;
      row.querySelector('button').addEventListener('click', () => {
        onFastTravel?.(pin.x, pin.z, pin.biomeId);
        toggle(false);
      });
      bookmarksList.appendChild(row);
    }
  }

  function draw(vehicleState, biome, roadPreset, getRoadCenterX, landmarks) {
    if (!ctx || !canvas || overlay.classList.contains('hidden')) return;
    lastCtx = { vehicleState, biome, roadPreset, getRoadCenterX, landmarks };
    const w = canvas.width;
    const h = canvas.height;
    const scale = 0.25;
    const cx = vehicleState.position.x + viewOffset.x;
    const cz = vehicleState.position.z + viewOffset.z;

    ctx.fillStyle = biome.mapColor || '#2e7d32';
    ctx.fillRect(0, 0, w, h);

    if (biome.coastalWeight > 0.2) {
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(0, 0, Math.max(0, w / 2 + (-18 - cx) * scale), h);
    }

    // Highway spline
    ctx.strokeStyle = roadPreset.type === 'NH' ? '#374151' : roadPreset.type === 'SH' ? '#f59e0b' : '#f8fafc';
    ctx.lineWidth = Math.max(7, roadPreset.width * scale * 1.4);
    ctx.beginPath();
    for (let sy = 0; sy <= h; sy += 8) {
      const wz = cz + (h / 2 - sy) / scale;
      const sx = w / 2 + (getRoadCenterX(wz) - cx) * scale;
      if (sy === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // Dashed Railway Track
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    for (let sy = 0; sy <= h; sy += 12) {
      const wz = cz + (h / 2 - sy) / scale;
      const sx = w / 2 + (getRailCenterX(wz, getRoadCenterX) - cx) * scale;
      if (sy === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Landmarks
    for (const lm of landmarks) {
      const sx = w / 2 + (lm.x - cx) * scale;
      const sy = h / 2 - (lm.z - cz) * scale;
      if (sx < 0 || sx > w || sy < 0 || sy > h) continue;
      ctx.fillStyle = landmarkColor(lm.type);
      ctx.beginPath();
      ctx.arc(sx, sy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '10px sans-serif';
      ctx.fillText(lm.label || lm.type, sx + 9, sy + 3);
    }

    // Bookmark pins
    for (const pin of bookmarks.getAll()) {
      const sx = w / 2 + (pin.x - cx) * scale;
      const sy = h / 2 - (pin.z - cz) * scale;
      ctx.fillStyle = '#facc15';
      ctx.fillRect(sx - 5, sy - 5, 10, 10);
      ctx.fillStyle = '#fff';
      ctx.fillText(pin.label, sx + 8, sy + 4);
    }

    // Player Marker
    const px = w / 2 + (vehicleState.position.x - cx) * scale;
    const py = h / 2 - (vehicleState.position.z - cz) * scale;
    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    renderBookmarks();
  }

  canvas?.addEventListener('click', (e) => {
    if (!lastCtx) return;
    const rect = canvas.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const sy = ((e.clientY - rect.top) / rect.height) * canvas.height;
    const scale = 0.25;
    const wx = lastCtx.vehicleState.position.x + viewOffset.x + (sx - canvas.width / 2) / scale;
    const wz = lastCtx.vehicleState.position.z + viewOffset.z - (sy - canvas.height / 2) / scale;
    bookmarks.add(`Pin ${bookmarks.getAll().length + 1}`, wx, wz, lastCtx.biome.id);
    draw(lastCtx.vehicleState, lastCtx.biome, lastCtx.roadPreset, lastCtx.getRoadCenterX, lastCtx.landmarks);
  });

  function toggle(forceState = null) {
    const show = forceState !== null ? forceState : overlay.classList.contains('hidden');
    overlay.classList.toggle('hidden', !show);
    return show;
  }

  closeBtn?.addEventListener('click', () => toggle(false));
  centerBtn?.addEventListener('click', () => {
    viewOffset = { x: 0, z: 0 };
    if (lastCtx) draw(lastCtx.vehicleState, lastCtx.biome, lastCtx.roadPreset, lastCtx.getRoadCenterX, lastCtx.landmarks);
  });

  return { toggle, isOpen: () => overlay && !overlay.classList.contains('hidden'), draw };
}
