// File: js/roads/props/flags/flag-india-verified.js
// Verified Indian National Tricolor (exact 3:2 aspect ratio, 3 equal bands & 24-spoke Ashoka Chakra) with cloth-wave segments
import * as THREE from 'three';
import { makeCanvasTexture } from '../../../core/procedural-loader.js';

export function buildFlagMesh() {
  const tex = makeCanvasTexture('flag_india_verified_v1', 384, 256, (ctx, w, h) => {
    ctx.fillStyle = '#FF9933';
    ctx.fillRect(0, 0, w, h / 3);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, h / 3, w, h / 3);
    ctx.fillStyle = '#138808';
    ctx.fillRect(0, (h * 2) / 3, w, h / 3);

    const cx = w / 2;
    const cy = h / 2;
    const r = (h / 3) * 0.42;
    ctx.strokeStyle = '#000080';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.stroke();
    }
  });

  // High-segment plane so continuous vertex wave physics ripple cleanly
  const geo = new THREE.PlaneGeometry(1.56, 1.04, 14, 4);
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    side: THREE.DoubleSide,
    roughness: 0.72,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.waveFlag = true;
  return mesh;
}
