// File: js/roads/props/flags/flag-bjp.js
import * as THREE from 'three';
import { makeCanvasTexture } from '../../../core/procedural-loader.js';

export function buildFlagMesh() {
  const tex = makeCanvasTexture('flag_bjp', 192, 128, (ctx, w, h) => {
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, 0, w * 0.34, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('BJP', w * 0.66, h * 0.56);
  });
  return new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 0.9, 6, 1),
    new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.75 })
  );
}
