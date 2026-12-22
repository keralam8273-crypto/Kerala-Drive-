// File: js/core/controllers/ctrl-airplane.js
// Transparent ghost-style two-handed Airplane controller:
// - Vertical Throttle Lever (thrust/takeoff vs slow/land)
// - TWO separate turning controls: Bank/Roll Lean (L/R) AND Yaw/Rudder Flat Turn (L/R)
// - Pitch Up/Down (climb/descend)
// - NO hovering: slowing below stall speed causes gentle stall descent!
export function createAirplaneController(rootEl) {
  const wrap = document.createElement('div');
  wrap.className = 'vc-row vc-airplane';
  wrap.innerHTML = `
    <div class="vc-left-zone vc-col">
      <div class="vc-mini-row" aria-label="Bank Roll Lean">
        <button class="ghost-btn ghost-icon-sm" data-btn="rollL" type="button" title="Bank Left">↶</button>
        <button class="ghost-btn ghost-icon-sm" data-btn="rollR" type="button" title="Bank Right">↷</button>
      </div>
      <div class="vc-mini-row" aria-label="Yaw Rudder Turn">
        <button class="ghost-btn ghost-icon-sm" data-btn="yawL" type="button" title="Rudder Left">◁</button>
        <button class="ghost-btn ghost-icon-sm" data-btn="yawR" type="button" title="Rudder Right">▷</button>
      </div>
    </div>
    <div class="vc-right-zone">
      <div class="vc-col">
        <button class="ghost-btn ghost-icon-sm" data-btn="pitchUp" type="button" title="Pitch Up / Climb">▲</button>
        <button class="ghost-btn ghost-icon-sm" data-btn="pitchDown" type="button" title="Pitch Down / Descend">▼</button>
      </div>
      <div class="ghost-slider-wrap" aria-label="Thrust Throttle">
        <span class="ghost-tag">MAX</span>
        <input class="ghost-v-slider" data-role="thrust" type="range" min="0" max="1" step="0.02" value="0.45" />
        <span class="ghost-tag">IDL</span>
      </div>
    </div>
  `;
  rootEl.appendChild(wrap);

  const thrustSlider = wrap.querySelector('[data-role="thrust"]');
  const held = { rollL: false, rollR: false, yawL: false, yawR: false, pitchUp: false, pitchDown: false };
  const cleanups = [];
  let thrust = 0.45;

  const onThrust = () => { thrust = Number(thrustSlider.value) || 0; };
  thrustSlider.addEventListener('input', onThrust);
  cleanups.push(() => thrustSlider.removeEventListener('input', onThrust));

  Object.keys(held).forEach((k) => {
    const btn = wrap.querySelector(`[data-btn="${k}"]`);
    let activePtr = null;
    const down = (e) => {
      e.preventDefault();
      activePtr = e.pointerId;
      held[k] = true;
      btn.classList.add('is-held');
      btn.setPointerCapture?.(e.pointerId);
    };
    const up = (e) => {
      if (activePtr !== null && e.pointerId !== undefined && e.pointerId !== activePtr) return;
      activePtr = null;
      held[k] = false;
      btn.classList.remove('is-held');
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('lostpointercapture', up);
    cleanups.push(() => {
      btn.removeEventListener('pointerdown', down);
      btn.removeEventListener('pointerup', up);
      btn.removeEventListener('pointercancel', up);
      btn.removeEventListener('lostpointercapture', up);
    });
  });

  function update() {
    return {
      isAirInput: true,
      mode: 'airplane',
      thrust,
      roll: (held.rollL ? 1 : 0) - (held.rollR ? 1 : 0),
      yaw: (held.yawL ? 1 : 0) - (held.yawR ? 1 : 0),
      pitch: (held.pitchUp ? 1 : 0) - (held.pitchDown ? 1 : 0),
      throttle: thrust,
      brake: thrust < 0.08 ? 0.5 : 0,
      steer: 0,
    };
  }

  function destroy() {
    cleanups.forEach((fn) => fn());
    wrap.remove();
  }

  return { id: 'airplane', setSteerMode: () => {}, update, destroy };
}

// Realistic forward-lift flight step (NO hovering — stalls gently if airspeed drops too low)
export function stepAirplanePhysics(vehicleState, airInput, dt) {
  const spec = vehicleState.spec;
  const maxSpd = (spec.maxSpeedKmh || 260) / 3.6;
  const stallSpd = spec.stallSpeed || 18;
  const thrust = airInput.thrust ?? 0.5;
  const targetSpd = thrust * maxSpd;
  vehicleState.speed += (targetSpd - vehicleState.speed) * (1 - Math.exp(-0.9 * dt));

  // Separate Bank/Roll (tilts wings & curves gently) and Yaw/Rudder (flat nose pivot)
  const targetRoll = (airInput.roll || 0) * 0.58;
  vehicleState.airRoll = (vehicleState.airRoll || 0) + (targetRoll - (vehicleState.airRoll || 0)) * (1 - Math.exp(-5.0 * dt));
  const targetPitch = (airInput.pitch || 0) * 0.36;
  vehicleState.airPitch = (vehicleState.airPitch || 0) + (targetPitch - (vehicleState.airPitch || 0)) * (1 - Math.exp(-4.5 * dt));

  const yawRate = (airInput.yaw || 0) * 0.72 + (vehicleState.airRoll || 0) * 0.85;
  vehicleState.heading += yawRate * dt;

  const liftFactor = Math.min(1, vehicleState.speed / stallSpd);
  let climbRate = (vehicleState.airPitch || 0) * vehicleState.speed * 0.65 * liftFactor;
  // Gentle stall descent when airborne and too slow (airplanes cannot hover!)
  if (vehicleState.position.y > 0.6 && vehicleState.speed < stallSpd) {
    climbRate -= (stallSpd - vehicleState.speed) * 0.45;
  }

  vehicleState.position.x += Math.sin(vehicleState.heading) * vehicleState.speed * dt;
  vehicleState.position.z += Math.cos(vehicleState.heading) * vehicleState.speed * dt;
  vehicleState.position.y = Math.max(0, Math.min(220, vehicleState.position.y + climbRate * dt));
  vehicleState.distance += Math.abs(vehicleState.speed) * dt;
}
