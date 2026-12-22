// File: js/roads/props/flags/flag-india-giant.js
import * as THREE from 'three';
import { makeCanvasTexture } from '../../../core/procedural-loader.js';

export function buildGiantIndianFlag(x, z) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(2.8, 3.4, 1.2, 12),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.85 })
  );
  base.position.set(x, 0.6, z);
  g.add(base);

  // Monumental 100ft+ visual scale mast (~32m tall)
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.52, 32, 12),
    new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.85, roughness: 0.25 })
  );
  mast.position.set(x, 16.5, z);
  g.add(mast);

  const tex = makeCanvasTexture('flag_india_giant', 512, 320, (ctx, w, h) => {
    ctx.fillStyle = '#ff9933';
    ctx.fillRect(0, 0, w, h / 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, h / 3, w, h / 3);
    ctx.fillStyle = '#138808';
    ctx.fillRect(0, (h * 2) / 3, w, h / 3);
    const cx = w / 2;
    const cy = h / 2;
    const r = h * 0.14;
    ctx.strokeStyle = '#000080';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.stroke();
    }
  });

  // Self-lit night visibility via emissiveMap so we never stall WebGL with excess SpotLights
  const flag = new THREE.Mesh(
    new THREE.PlaneGeometry(9.6, 6.4, 18, 4),
    new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: 0xfff7dc,
      emissiveIntensity: 0.25,
      side: THREE.DoubleSide,
      roughness: 0.72,
    })
  );
  flag.position.set(x + 4.9, 29.0, z);
  flag.userData.waveFlag = true;
  flag.userData.nightLamp = true;
  g.add(flag);

  // Upward spotlight ring fixture at base
  const uplight = new THREE.Mesh(
    new THREE.CylinderGeometry(1.4, 1.8, 0.25, 12),
    new THREE.MeshBasicMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.75 })
  );
  uplight.position.set(x + 2.2, 1.25, z + 2.2);
  g.add(uplight);

  return g;
}
