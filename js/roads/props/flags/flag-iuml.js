// File: js/roads/props/flags/flag-iuml.js
import * as THREE from 'three';
import { makeCanvasTexture } from '../../../core/procedural-loader.js';

export function buildFlagMesh() {
  const tex = makeCanvasTexture('flag_iuml', 192, 128, (ctx, w, h) => {
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(w * 0.42, h * 0.5, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.arc(w * 0.46, h * 0.5, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('★', w * 0.58, h * 0.55);
  });
  return new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 0.9, 6, 1),
    new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.75 })
  );
}
