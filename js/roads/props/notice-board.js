// File: js/roads/props/notice-board.js
import * as THREE from 'three';
import { makeCanvasTexture } from '../../core/procedural-loader.js';

// Strictly abstract geometric posters and announcement text ONLY — NO humans or animals
export function buildNoticeBoard(x, z, label = 'NOTICE') {
  const g = new THREE.Group();
  const postMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.5 });
  const pL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.4, 0.12), postMat);
  pL.position.set(x - 1.1, 1.2, z);
  const pR = pL.clone();
  pR.position.x = x + 1.1;

  const tex = makeCanvasTexture(`notice_${label}`, 256, 160, (ctx, w, h) => {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(14, 18, 72, 118);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(20, 26, 60, 18);
    ctx.fillStyle = '#334155';
    ctx.fillRect(20, 52, 60, 6);
    ctx.fillRect(20, 64, 52, 6);
    ctx.fillRect(20, 76, 58, 6);

    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(98, 22, 68, 92);
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(132, 62, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(178, 20, 64, 114);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(184, 30, 52, 14);
    ctx.fillStyle = '#334155';
    ctx.fillRect(184, 54, 48, 6);
    ctx.fillRect(184, 68, 42, 6);
  });

  const board = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 1.4, 0.14),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 })
  );
  board.position.set(x, 1.8, z);
  g.add(pL, pR, board);
  return g;
}
