// File: js/roads/props/sign-texture.js
// Shared centered signage generator for welcome arches, shop boards, milestones & highway signs
// Guarantees strict horizontal/vertical centering, auto-fit padding, and zero clipping
import * as THREE from 'three';

const signCache = new Map();

function fitFont(ctx, text, maxW, startPx, weight = '700', family = '"Plus Jakarta Sans", "Noto Sans Malayalam", sans-serif') {
  let px = startPx;
  ctx.font = `${weight} ${px}px ${family}`;
  while (px > 14 && ctx.measureText(text).width > maxW) {
    px -= 2;
    ctx.font = `${weight} ${px}px ${family}`;
  }
  return px;
}

export function createCenteredSignTexture(key, title, subtitle = '', opts = {}) {
  const w = opts.width || 512;
  const h = opts.height || 160;
  const cacheKey = `${key}_${w}x${h}_${title}_${subtitle}_${opts.bg || ''}`;
  if (signCache.has(cacheKey)) return signCache.get(cacheKey);

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = opts.bg || '#0f766e';
  ctx.fillRect(0, 0, w, h);

  // Subtle top highlight for painted metal board realism
  const sheen = ctx.createLinearGradient(0, 0, 0, h);
  sheen.addColorStop(0, 'rgba(255,255,255,0.12)');
  sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.18)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // Optional clean border frame
  if (opts.border) {
    const bw = Math.max(4, Math.round(h * 0.045));
    ctx.strokeStyle = opts.border;
    ctx.lineWidth = bw;
    ctx.strokeRect(bw * 0.9, bw * 0.9, w - bw * 1.8, h - bw * 1.8);
  }

  const padX = Math.max(24, Math.round(w * 0.08));
  const maxTextW = w - padX * 2;
  ctx.fillStyle = opts.fg || '#fef08a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const cleanTitle = String(title || '').trim();
  const cleanSub = String(subtitle || '').trim();

  if (cleanTitle && cleanSub) {
    fitFont(ctx, cleanTitle, maxTextW, Math.round(h * 0.34), '700');
    ctx.fillText(cleanTitle, w / 2, h * 0.36);
    fitFont(ctx, cleanSub, maxTextW, Math.round(h * 0.22), '600', '"Noto Sans Malayalam", "Plus Jakarta Sans", sans-serif');
    ctx.fillStyle = opts.subFg || opts.fg || '#f8fafc';
    ctx.fillText(cleanSub, w / 2, h * 0.7);
  } else if (cleanTitle) {
    fitFont(ctx, cleanTitle, maxTextW, Math.round(h * 0.42), '700');
    ctx.fillText(cleanTitle, w / 2, h / 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  signCache.set(cacheKey, tex);
  return tex;
}

export function clearSignTextureCache() {
  signCache.clear();
}
