// File: js/roads/props/flags/flag-sys.js
import * as THREE from 'three';
import { makeCanvasTexture } from '../../../core/procedural-loader.js';

export function buildFlagMesh() {
  const tex = makeCanvasTexture('flag_sys', 192, 128, (ctx, w, h) => {
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, 0, w, h * 0.34);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(0, h * 0.34, w, h * 0.32);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, h * 0.66, w, h * 0.34);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SYS', w / 2, h * 0.56);
  });
  return new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 0.9, 6, 1),
    new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.75 })
  );
}
