// File: js/roads/props/flags/flag-inc.js
import * as THREE from 'three';
import { makeCanvasTexture } from '../../../core/procedural-loader.js';

export function buildFlagMesh() {
  const tex = makeCanvasTexture('flag_inc', 192, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f97316';
    ctx.fillRect(0, 0, w, h / 3);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, h / 3, w, h / 3);
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(0, (h * 2) / 3, w, h / 3);
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('INC', w / 2, h * 0.56);
  });
  return new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 0.9, 6, 1),
    new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.75 })
  );
}
