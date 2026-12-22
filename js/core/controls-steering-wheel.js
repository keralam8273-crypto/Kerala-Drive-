// File: js/core/controls-steering-wheel.js
// Smooth interactive on-screen steering wheel (default) with damped return-to-center physics
export function createSteeringWheelControl(zoneEl, wheelEl, getVehicleType = () => 'car') {
  let activePointerId = null;
  let startAngle = 0;
  let startSteer = 0;
  let steerValue = 0; // -1 (right) .. +1 (left) to match vehicle heading math
  let visualAngleDeg = 0;
  let enabled = true;

  function applyVehicleStyle() {
    if (!wheelEl) return;
    const type = getVehicleType();
    wheelEl.dataset.style = type === 'scooter' || type === 'auto'
      ? 'handlebar'
      : type === 'train' || type === 'boat'
      ? 'lever'
      : 'wheel';
  }

  function pointerAngle(e) {
    if (!wheelEl) return 0;
    const rect = wheelEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return Math.atan2(e.clientY - cy, e.clientX - cx);
  }

  function onDown(e) {
    if (!enabled) return;
    e.preventDefault();
    activePointerId = e.pointerId;
    startAngle = pointerAngle(e);
    startSteer = steerValue;
    zoneEl?.setPointerCapture?.(e.pointerId);
  }

  function onMove(e) {
    if (!enabled || e.pointerId !== activePointerId) return;
    e.preventDefault();
    const cur = pointerAngle(e);
    let delta = cur - startAngle;
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;
    // Clockwise drag -> steer right (negative in our heading convention)
    const maxRad = 1.65;
    steerValue = Math.max(-1, Math.min(1, startSteer - delta / maxRad));
  }

  function onUp(e) {
    if (e.pointerId !== activePointerId) return;
    activePointerId = null;
  }

  zoneEl?.addEventListener('pointerdown', onDown);
  zoneEl?.addEventListener('pointermove', onMove);
  zoneEl?.addEventListener('pointerup', onUp);
  zoneEl?.addEventListener('pointercancel', onUp);

  function update(dt) {
    applyVehicleStyle();
    if (activePointerId === null) {
      // Smooth damped return-to-center spring
      steerValue *= Math.exp(-9.5 * dt);
      if (Math.abs(steerValue) < 0.008) steerValue = 0;
    }
    const targetDeg = -steerValue * 110;
    visualAngleDeg += (targetDeg - visualAngleDeg) * (1 - Math.exp(-16 * dt));
    if (wheelEl) {
      wheelEl.style.transform = `rotate(${visualAngleDeg.toFixed(1)}deg)`;
    }
    return steerValue;
  }

  function setEnabled(val) {
    enabled = !!val;
    if (!enabled) {
      activePointerId = null;
      steerValue = 0;
    }
    zoneEl?.classList.toggle('hidden', !enabled);
  }

  return {
    update,
    setEnabled,
    getSteer: () => steerValue,
    isActive: () => enabled && activePointerId !== null,
  };
}
