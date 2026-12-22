// File: js/core/controls-swipe-steer.js
// Lower-zone horizontal swipe steering for fluid thumb control
export function createSwipeSteerControl(zoneEl) {
  let enabled = false;
  let pointerId = null;
  let startX = 0;
  let steer = 0;

  function onDown(e) {
    if (!enabled) return;
    e.preventDefault();
    pointerId = e.pointerId;
    startX = e.clientX;
    zoneEl?.setPointerCapture?.(e.pointerId);
  }

  function onMove(e) {
    if (!enabled || e.pointerId !== pointerId) return;
    e.preventDefault();
    const dx = e.clientX - startX;
    steer = Math.max(-1, Math.min(1, -dx / 92));
  }

  function onUp(e) {
    if (e.pointerId !== pointerId) return;
    pointerId = null;
  }

  zoneEl?.addEventListener('pointerdown', onDown);
  zoneEl?.addEventListener('pointermove', onMove);
  zoneEl?.addEventListener('pointerup', onUp);
  zoneEl?.addEventListener('pointercancel', onUp);

  function update(dt) {
    if (pointerId === null) {
      steer *= Math.exp(-10 * dt);
      if (Math.abs(steer) < 0.008) steer = 0;
    }
    return steer;
  }

  function setEnabled(val) {
    enabled = !!val;
    if (!enabled) {
      pointerId = null;
      steer = 0;
    }
    zoneEl?.classList.toggle('hidden', !enabled);
  }

  return { update, setEnabled, getSteer: () => steer };
}
