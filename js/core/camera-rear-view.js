// File: js/core/camera-rear-view.js
// Draws a crisp real-time rear-view mirror reflection on the mirror canvas
export function createRearViewMirror(canvasEl) {
  const ctx = canvasEl ? canvasEl.getContext('2d') : null;

  function render(vehicleState, worldState, dayState) {
    if (!ctx || !canvasEl) return;
    const w = canvasEl.width;
    const h = canvasEl.height;
    const horizon = h * 0.44;
    const daylight = Math.max(0.08, Math.sin(dayState.sunAngle) * 0.65 + 0.45);

    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    if (daylight > 0.45) {
      sky.addColorStop(0, '#4f91c6');
      sky.addColorStop(1, '#c8e4f5');
    } else if (daylight > 0.25) {
      sky.addColorStop(0, '#413d63');
      sky.addColorStop(1, '#e09261');
    } else {
      sky.addColorStop(0, '#07111d');
      sky.addColorStop(1, '#1a2d44');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Ground behind vehicle
    ctx.fillStyle = dayState.isNight ? '#111b15' : worldState.biomeGroundCss || '#2e5d34';
    ctx.fillRect(0, horizon, w, h - horizon);

    // Road receding backward
    const roadShift = -vehicleState.roadOffset * 6;
    const curveShift = -(worldState.roadCurveAt(vehicleState.position.z - 25) || 0) * 1.4;
    ctx.fillStyle = worldState.isWet ? '#232b34' : '#31363d';
    ctx.beginPath();
    ctx.moveTo(w * 0.14 + roadShift * 0.5, h);
    ctx.lineTo(w * 0.86 + roadShift * 0.5, h);
    ctx.lineTo(w * 0.56 + curveShift, horizon);
    ctx.lineTo(w * 0.44 + curveShift, horizon);
    ctx.closePath();
    ctx.fill();

    // Dashed centerline behind
    const dashOffset = ((vehicleState.distance * 4) % 18);
    ctx.strokeStyle = dayState.isNight ? '#e5c158' : '#f8fafc';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const t0 = Math.min(1, (i * 0.25 + dashOffset / 72));
      const t1 = Math.min(1, t0 + 0.11);
      const y0 = horizon + (h - horizon) * t0 * t0;
      const y1 = horizon + (h - horizon) * t1 * t1;
      const x0 = w * 0.5 + THREE_lerp(curveShift, roadShift * 0.5, t0 * t0);
      const x1 = w * 0.5 + THREE_lerp(curveShift, roadShift * 0.5, t1 * t1);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }

    // Subtle tree silhouettes along edges
    ctx.fillStyle = dayState.isNight ? '#0a140f' : '#1b3e22';
    for (let i = 0; i < 5; i++) {
      const p = (i * 22 + ((vehicleState.distance * 3) % 22)) / 100;
      const py = horizon + (h - horizon) * p * 0.8;
      const rad = 4 + p * 12;
      ctx.beginPath();
      ctx.arc(w * (0.36 - p * 0.26) + curveShift * (1 - p), py - rad * 0.4, rad, 0, Math.PI * 2);
      ctx.arc(w * (0.64 + p * 0.26) + curveShift * (1 - p), py - rad * 0.4, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Headlight glow dots for trailing traffic at night
    if (worldState.rearVehicleDist < 90 && worldState.rearVehicleDist > 2) {
      const s = Math.max(0.2, 1 - worldState.rearVehicleDist / 90);
      const ry = horizon + (h - horizon) * s * 0.85;
      const rw = 8 + s * 28;
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(w * 0.5 - rw * 0.45, ry - 4, 4 + s * 4, 3);
      ctx.fillRect(w * 0.5 + rw * 0.45 - 5, ry - 4, 4 + s * 4, 3);
    }
  }

  return { render };
}

function THREE_lerp(a, b, t) {
  return a + (b - a) * t;
}
