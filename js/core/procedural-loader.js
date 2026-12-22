// File: js/core/procedural-loader.js
// Generates procedural CanvasTextures with crisp textured charcoal asphalt & subtle white dashed dividers
import * as THREE from 'three';
import { createCenteredSignTexture } from '../roads/props/sign-texture.js';

const textureCache = new Map();

export function makeCanvasTexture(key, width, height, drawFn, repeatX = 1, repeatY = 1, maxAniso = 4) {
  if (textureCache.has(key)) return textureCache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(8, maxAniso);
  textureCache.set(key, tex);
  return tex;
}

export function createRoadTexture(key, opts, maxAniso = 4) {
  return makeCanvasTexture(`road_v2_${key}`, 512, 512, (ctx, w, h) => {
    // Rich textured charcoal asphalt
    ctx.fillStyle = opts.asphalt || '#2a2f36';
    ctx.fillRect(0, 0, w, h);

    // Fine aggregate mineral grain
    for (let i = 0; i < 2000; i++) {
      const gx = (i * 73) % w;
      const gy = (i * 197) % h;
      const shade = 34 + (i % 30);
      ctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 5})`;
      ctx.fillRect(gx, gy, 2, 2);
    }

    // Subtle tire-wear wheel tracks for surface depth
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    const trackW = Math.round(w * 0.072);
    ctx.fillRect(Math.round(w * 0.19), 0, trackW, h);
    ctx.fillRect(Math.round(w * 0.34), 0, trackW, h);
    ctx.fillRect(Math.round(w * 0.59), 0, trackW, h);
    ctx.fillRect(Math.round(w * 0.74), 0, trackW, h);

    // Crisp solid white edge lines (no harsh yellow clutter)
    ctx.fillStyle = opts.edgeColor || 'rgba(241, 245, 249, 0.88)';
    ctx.fillRect(14, 0, 7, h);
    ctx.fillRect(w - 21, 0, 7, h);

    // Subtle crisp white dashed lane dividers
    const lanes = opts.lanes || 2;
    ctx.fillStyle = opts.centerColor || 'rgba(241, 245, 249, 0.80)';
    if (lanes >= 6) {
      // Narrow raised-feeling subtle double white median divider
      ctx.fillRect(w / 2 - 6, 0, 4, h);
      ctx.fillRect(w / 2 + 2, 0, 4, h);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.65)';
      for (let y = 0; y < h; y += 96) {
        ctx.fillRect(w * 0.17, y + 16, 4, 44);
        ctx.fillRect(w * 0.33, y + 16, 4, 44);
        ctx.fillRect(w * 0.67, y + 16, 4, 44);
        ctx.fillRect(w * 0.83, y + 16, 4, 44);
      }
    } else if (lanes >= 4) {
      // Crisp white median strip + dashed lane dividers
      ctx.fillRect(w / 2 - 4, 0, 3, h);
      ctx.fillRect(w / 2 + 1, 0, 3, h);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.70)';
      for (let y = 0; y < h; y += 96) {
        ctx.fillRect(w * 0.25, y + 16, 4, 46);
        ctx.fillRect(w * 0.75, y + 16, 4, 46);
      }
    } else {
      // Clean subtle white center dashes (Village / SH 2-lane)
      for (let y = 0; y < h; y += 96) {
        ctx.fillRect(w / 2 - 3, y + 18, 6, 44);
      }
    }
  }, 1, opts.repeatY || 4, maxAniso);
}

export function createShutterTexture(colorHex = '#4b5563') {
  return makeCanvasTexture(`shutter_${colorHex}`, 128, 128, (ctx, w, h) => {
    ctx.fillStyle = colorHex;
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) {
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.fillRect(0, y, w, 2);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(0, y + 2, w, 2);
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
  });
}

export function createCurtainGlassTexture() {
  return makeCanvasTexture('curtain_glass', 256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#09141d');
    grad.addColorStop(0.45, '#132838');
    grad.addColorStop(1, '#081118');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    for (let x = 0; x <= w; x += 42) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 42) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(186,230,253,0.08)';
    ctx.fillRect(10, 12, 110, 16);
    ctx.fillRect(136, 98, 96, 14);
  });
}

export function createSignTexture(key, title, subtitle, bg, fg, border = null, opts = {}) {
  return createCenteredSignTexture(key, title, subtitle, {
    bg,
    fg,
    border,
    width: opts.width || 512,
    height: opts.height || 160,
    subFg: opts.subFg,
  });
}

export function createPlateTexture(plateText) {
  const safe = String(plateText || 'KL-00-SIM').toUpperCase().slice(0, 12);
  return makeCanvasTexture(`plate_${safe}`, 256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, 0, 28, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('IND', 14, h * 0.62);
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 26px "Chakra Petch", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(safe, 28 + (w - 28) / 2, h / 2 + 1);
  });
}

export function createPaddyTexture() {
  return makeCanvasTexture('kerala_paddy_v1', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#3b8c2a';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) {
      ctx.fillStyle = y % 16 === 0 ? 'rgba(134, 239, 172, 0.24)' : 'rgba(20, 83, 45, 0.20)';
      ctx.fillRect(0, y, w, 4);
    }
    for (let i = 0; i < 420; i++) {
      const gx = (i * 59) % w;
      const gy = (i * 113) % h;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(186,230,253,0.16)' : 'rgba(22,101,52,0.28)';
      ctx.fillRect(gx, gy, 3, 6);
    }
  }, 4, 4);
}

export function createClayTileTexture() {
  return makeCanvasTexture('kerala_clay_tile_v1', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#9a3412';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, y, w, 3);
      for (let x = 0; x < w; x += 24) {
        ctx.fillStyle = (x + y) % 48 === 0 ? '#b45309' : '#7c2d12';
        ctx.fillRect(x + 2, y + 3, 20, 12);
      }
    }
  }, 3, 2);
}

export function createVillageRoadTexture() {
  return makeCanvasTexture('kerala_village_road_v1', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#474c54';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      const x = (i * 67) % w;
      const y = (i * 131) % h;
      ctx.fillStyle = i % 2 === 0 ? '#3f444c' : '#575d66';
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.fillStyle = 'rgba(241, 245, 249, 0.55)';
    ctx.fillRect(8, 0, 4, h);
    ctx.fillRect(w - 12, 0, 4, h);
  }, 1, 6);
}

export function createPocketRoadTexture() {
  return makeCanvasTexture('kerala_pocket_road_v1', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6b5e4f';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1000; i++) {
      const x = (i * 53) % w;
      const y = (i * 97) % h;
      ctx.fillStyle = i % 2 === 0 ? '#5c5042' : '#7d6e5d';
      ctx.fillRect(x, y, 3, 3);
    }
  }, 1, 6);
}

