// File: js/map/nav-arrow.js
// Draws a crisp pink Google-Maps-style directional arrow anchored on the outer rim of the circular minimap
export function drawNavRimArrow(ctx, cx, cy, radius, playerHeading, destBearing) {
  if (typeof destBearing !== 'number' || !Number.isFinite(destBearing)) return;
  // Relative angle so player forward is straight UP (-PI/2 in canvas coords)
  const relAngle = destBearing - playerHeading;
  // Canvas angle: 0 is right, -PI/2 is up; clockwise is positive
  const canvasAngle = -Math.PI / 2 - relAngle;

  const rimR = radius - 6;
  const ax = cx + Math.cos(canvasAngle) * rimR;
  const ay = cy + Math.sin(canvasAngle) * rimR;

  ctx.save();
  ctx.translate(ax, ay);
  ctx.rotate(canvasAngle + Math.PI / 2);

  // Crisp pink rim chevron
  ctx.fillStyle = '#ec4899';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(6.5, 6);
  ctx.lineTo(0, 2.6);
  ctx.lineTo(-6.5, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
