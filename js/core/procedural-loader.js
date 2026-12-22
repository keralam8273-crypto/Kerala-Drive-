// File: js/core/procedural-loader.js
// Generates procedural CanvasTextures with proper SRGBColorSpace & anisotropy
import * as THREE from 'three';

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
  return makeCanvasTexture(`road_${key}`, 512, 512, (ctx, w, h) => {
    ctx.fillStyle = opts.asphalt || '#2d3238';
    ctx.fillRect(0, 0, w, h);

    // Subtle aggregate grain
    for (let i = 0; i < 1600; i++) {
      const gx = (i * 73) % w;
      const gy = (i * 197) % h;
      const shade = 36 + (i % 28);
      ctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 4})`;
      ctx.fillRect(gx, gy, 2, 2);
    }

    // Edge lines
    ctx.fillStyle = opts.edgeColor || '#e5e7eb';
    ctx.fillRect(14, 0, 8, h);
    ctx.fillRect(w - 22, 0, 8, h);

    // Lane dividers
    const lanes = opts.lanes || 2;
    ctx.fillStyle = opts.centerColor || '#f5c542';
    if (lanes >= 4) {
      // Median double yellow
      ctx.fillRect(w / 2 - 8, 0, 5, h);
      ctx.fillRect(w / 2 + 3, 0, 5, h);
      // Dashed inner lane stripes
      ctx.fillStyle = '#e5e7eb';
      for (let y = 0; y < h; y += 90) {
        ctx.fillRect(w * 0.25, y + 12, 5, 48);
        ctx.fillRect(w * 0.75, y + 12, 5, 48);
      }
      if (lanes >= 6) {
        for (let y = 0; y < h; y += 90) {
          ctx.fillRect(w * 0.16, y + 12, 4, 46);
          ctx.fillRect(w * 0.84, y + 12, 4, 46);
        }
      }
    } else {
      for (let y = 0; y < h; y += 84) {
        ctx.fillRect(w / 2 - 4, y + 10, 8, 44);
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
    // Subtle sky sheen bands
    ctx.fillStyle = 'rgba(186,230,253,0.08)';
    ctx.fillRect(10, 12, 110, 16);
    ctx.fillRect(136, 98, 96, 14);
  });
}

export function createSignTexture(key, title, subtitle, bg, fg, border = null) {
  return makeCanvasTexture(`sign_${key}_${title}`, 512, 192, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 10;
      ctx.strokeRect(8, 8, w - 16, h - 16);
    }
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.font = 'bold 52px "Plus Jakarta Sans", "Noto Sans Malayalam", sans-serif';
    ctx.fillText(title, w / 2, subtitle ? h * 0.48 : h * 0.58);
    if (subtitle) {
      ctx.font = '600 32px "Noto Sans Malayalam", "Plus Jakarta Sans", sans-serif';
      ctx.fillText(subtitle, w / 2, h * 0.78);
    }
  });
}

export function createPlateTexture(plateText) {
  return makeCanvasTexture(`plate_${plateText}`, 256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, 0, 26, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('IND', 13, 44);
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 28px "Chakra Petch", monospace';
    ctx.fillText(plateText, w * 0.55, 42);
  });
}
