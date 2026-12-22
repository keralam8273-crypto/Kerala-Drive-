// File: js/core/controllers/ctrl-helicopter.js
// Transparent ghost-style two-handed Helicopter controller:
// - Vertical Collective/Altitude slider
// - Dedicated Hover Lock toggle button
// - Left/Right Yaw turn, Lateral Strafe, Forward/Back tilt
export function createHelicopterController(rootEl) {
  const wrap = document.createElement('div');
  wrap.className = 'vc-row vc-heli';
  wrap.innerHTML = `
    <div class="vc-left-zone vc-col">
      <div class="vc-mini-row">
        <button class="ghost-btn ghost-icon-sm" data-btn="fwd" type="button" title="Pitch Forward">▲</button>
      </div>
      <div class="vc-mini-row">
        <button class="ghost-btn ghost-icon-sm" data-btn="strafeL" type="button" title="Strafe Left">←</button>
        <button class="ghost-btn ghost-icon-sm" data-btn="back" type="button" title="Pitch Back">▼</button>
        <button class="ghost-btn ghost-icon-sm" data-btn="strafeR" type="button" title="Strafe Right">→</button>
      </div>
    </div>
    <div class="vc-right-zone">
      <div class="vc-col">
        <button class="ghost-btn ghost-icon-sm" data-btn="hover" type="button" title="Hover Lock">H</button>
        <div class="vc-mini-row">
          <button class="ghost-btn ghost-icon-sm" data-btn="yawL" type="button" title="Yaw Left">↶</button>
          <button class="ghost-btn ghost-icon-sm" data-btn="yawR" type="button" title="Yaw Right">↷</button>
        </div>
      </div>
      <div class="ghost-slider-wrap" aria-label="Collective Altitude">
        <span class="ghost-tag">UP</span>
        <input class="ghost-v-slider" data-role="collective" type="range" min="-1" max="1" step="0.05" value="0" />
        <span class="ghost-tag">DN</span>
      </div>
    </div>
  `;
  rootEl.appendChild(wrap);

  const collSlider = wrap.querySelector('[data-role="collective"]');
  const hoverBtn = wrap.querySelector('[data-btn="hover"]');
  const held = { fwd: false, back: false, strafeL: false, strafeR: false, yawL: false, yawR: false };
  let collective = 0;
  let hoverLock = false;
  const cleanups = [];

  const onColl = () => { collective = Number(collSlider.value) || 0; };
  const onHover = (e) => {
    e.preventDefault();
    hoverLock = !hoverLock;
    hoverBtn.classList.toggle('is-active', hoverLock);
    if (hoverLock) { collective = 0; collSlider.value = '0'; }
  };
  collSlider.addEventListener('input', onColl);
  hoverBtn.addEventListener('click', onHover);
  cleanups.push(() => collSlider.removeEventListener('input', onColl));
  cleanups.push(() => hoverBtn.removeEventListener('click', onHover));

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
      mode: 'helicopter',
      collective,
      hoverLock,
      forward: (held.fwd ? 1 : 0) - (held.back ? 1 : 0),
      strafe: (held.strafeL ? 1 : 0) - (held.strafeR ? 1 : 0),
      yaw: (held.yawL ? 1 : 0) - (held.yawR ? 1 : 0),
      throttle: Math.abs(held.fwd ? 1 : 0),
      brake: held.back ? 1 : 0,
      steer: 0,
    };
  }

  function destroy() {
    cleanups.forEach((fn) => fn());
    wrap.remove();
  }

  return { id: 'helicopter', setSteerMode: () => {}, update, destroy };
}

export function stepHelicopterPhysics(vehicleState, heliInput, dt) {
  const maxSpd = (vehicleState.spec.maxSpeedKmh || 220) / 3.6;
  const fwd = heliInput.forward || 0;
  const strafe = heliInput.strafe || 0;
  const yaw = heliInput.yaw || 0;
  const coll = heliInput.hoverLock ? 0 : (heliInput.collective || 0);

  vehicleState.heading += yaw * 1.15 * dt;

  const targetFwd = heliInput.hoverLock ? fwd * 8 : fwd * maxSpd * 0.65;
  const targetStrafe = heliInput.hoverLock ? strafe * 6 : strafe * 16;
  vehicleState.speed += (targetFwd - vehicleState.speed) * (1 - Math.exp(-3.0 * dt));
  vehicleState.heliStrafe = (vehicleState.heliStrafe || 0) + (targetStrafe - (vehicleState.heliStrafe || 0)) * (1 - Math.exp(-3.5 * dt));

  const targetPitch = fwd * 0.22;
  const targetRoll = strafe * 0.24;
  vehicleState.airPitch = (vehicleState.airPitch || 0) + (targetPitch - (vehicleState.airPitch || 0)) * (1 - Math.exp(-5.0 * dt));
  vehicleState.airRoll = (vehicleState.airRoll || 0) + (targetRoll - (vehicleState.airRoll || 0)) * (1 - Math.exp(-5.0 * dt));

  const fx = Math.sin(vehicleState.heading);
  const fz = Math.cos(vehicleState.heading);
  const lx = fz;
  const lz = -fx;

  vehicleState.position.x += (fx * vehicleState.speed + lx * vehicleState.heliStrafe) * dt;
  vehicleState.position.z += (fz * vehicleState.speed + lz * vehicleState.heliStrafe) * dt;
  vehicleState.position.y = Math.max(0, Math.min(180, vehicleState.position.y + coll * 12 * dt));
  vehicleState.distance += Math.hypot(vehicleState.speed, vehicleState.heliStrafe) * dt;
}
