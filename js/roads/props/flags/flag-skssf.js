// File: js/roads/props/flags/flag-skssf.js
import * as THREE from 'three';
import { makeCanvasTexture } from '../../../core/procedural-loader.js';

export function buildFlagMesh() {
  const tex = makeCanvasTexture('flag_skssf', 192, 128, (ctx, w, h) => {
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(0, 0, w, h * 0.34);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, h * 0.34, w, h * 0.32);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, h * 0.66, w, h * 0.34);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SKSSF', w / 2, h * 0.56);
  });
  return new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 0.9, 6, 1),
    new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.75 })
  );
}
