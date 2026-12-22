// File: js/core/controllers/ctrl-car-bus.js
// Transparent ghost-style two-handed controller for Cars, SUVs, Buses, Trucks & Utility vehicles
export function createCarBusController(rootEl, hooks = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'vc-row vc-car-bus';
  wrap.innerHTML = `
    <div class="vc-left-zone">
      <div class="vc-wheel-box" data-role="wheel-zone" aria-label="Steering Wheel">
        <svg class="vc-wheel-svg" data-role="wheel-svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="48" fill="none" stroke="rgba(255,255,255,0.48)" stroke-width="10" />
          <rect x="54" y="8" width="12" height="10" rx="3" fill="rgba(255,255,255,0.82)" />
          <line x1="14" y1="60" x2="106" y2="60" stroke="rgba(255,255,255,0.38)" stroke-width="7" stroke-linecap="round" />
          <line x1="60" y1="60" x2="60" y2="106" stroke="rgba(255,255,255,0.38)" stroke-width="7" stroke-linecap="round" />
          <circle cx="60" cy="60" r="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.52)" stroke-width="2" />
        </svg>
      </div>
      <div class="vc-swipe hidden" data-role="swipe-zone" aria-label="Swipe Steer">‹ ›</div>
      <div class="vc-arrows hidden" data-role="arrows-zone">
        <button class="ghost-btn" data-btn="left" type="button" aria-label="Steer Left">◀</button>
        <button class="ghost-btn" data-btn="right" type="button" aria-label="Steer Right">▶</button>
      </div>
    </div>
    <div class="vc-right-zone">
      <button class="ghost-btn ghost-pedal" data-btn="brake" type="button" aria-label="Brake (Stop)">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="3"/><line x1="8" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="16" y2="14"/></svg>
      </button>
      <button class="ghost-btn ghost-pedal ghost-pedal-tall" data-btn="gas" type="button" aria-label="Accelerate">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 15 12 9 18 15"/><polyline points="6 19 12 13 18 19"/></svg>
      </button>
    </div>
  `;
  rootEl.appendChild(wrap);

  const wheelZone = wrap.querySelector('[data-role="wheel-zone"]');
  const wheelSvg = wrap.querySelector('[data-role="wheel-svg"]');
  const swipeZone = wrap.querySelector('[data-role="swipe-zone"]');
  const arrowsZone = wrap.querySelector('[data-role="arrows-zone"]');
  const cleanups = [];

  let wheelPtr = null, wheelStartAng = 0, wheelStartSteer = 0, wheelSteer = 0, visDeg = 0;
  let swipePtr = null, swipeStartX = 0, swipeSteer = 0;
  const held = { left: false, right: false, brake: false, gas: false };
  let mode = 'wheel';

  const listen = (el, ev, fn) => { el?.addEventListener(ev, fn); cleanups.push(() => el?.removeEventListener(ev, fn)); };

  function ptrAngle(e) {
    const r = wheelSvg.getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
  }
  listen(wheelZone, 'pointerdown', (e) => {
    e.preventDefault();
    wheelPtr = e.pointerId;
    wheelStartAng = ptrAngle(e);
    wheelStartSteer = wheelSteer;
    wheelZone.setPointerCapture?.(e.pointerId);
  });
  listen(wheelZone, 'pointermove', (e) => {
    if (e.pointerId !== wheelPtr) return;
    e.preventDefault();
    let d = ptrAngle(e) - wheelStartAng;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    wheelSteer = Math.max(-1, Math.min(1, wheelStartSteer - d / 1.55));
  });
  const wheelUp = (e) => { if (e.pointerId === wheelPtr) wheelPtr = null; };
  listen(wheelZone, 'pointerup', wheelUp);
  listen(wheelZone, 'pointercancel', wheelUp);

  listen(swipeZone, 'pointerdown', (e) => {
    e.preventDefault();
    swipePtr = e.pointerId;
    swipeStartX = e.clientX;
    swipeZone.setPointerCapture?.(e.pointerId);
  });
  listen(swipeZone, 'pointermove', (e) => {
    if (e.pointerId !== swipePtr) return;
    e.preventDefault();
    swipeSteer = Math.max(-1, Math.min(1, -(e.clientX - swipeStartX) / 90));
  });
  const swipeUp = (e) => { if (e.pointerId === swipePtr) swipePtr = null; };
  listen(swipeZone, 'pointerup', swipeUp);
  listen(swipeZone, 'pointercancel', swipeUp);

  ['left', 'right', 'brake', 'gas'].forEach((k) => {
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
    listen(btn, 'pointerdown', down);
    listen(btn, 'pointerup', up);
    listen(btn, 'pointercancel', up);
    listen(btn, 'lostpointercapture', up);
  });

  function setSteerMode(m) {
    mode = m || 'wheel';
    wheelZone.classList.toggle('hidden', mode !== 'wheel');
    swipeZone.classList.toggle('hidden', mode !== 'swipe');
    arrowsZone.classList.toggle('hidden', mode !== 'arrows');
  }
  setSteerMode(hooks.controlMode || 'wheel');

  function update(dt) {
    if (wheelPtr === null) {
      wheelSteer *= Math.exp(-9.5 * dt);
      if (Math.abs(wheelSteer) < 0.008) wheelSteer = 0;
    }
    if (swipePtr === null) {
      swipeSteer *= Math.exp(-10 * dt);
      if (Math.abs(swipeSteer) < 0.008) swipeSteer = 0;
    }
    visDeg += (-wheelSteer * 105 - visDeg) * (1 - Math.exp(-16 * dt));
    wheelSvg.style.transform = `rotate(${visDeg.toFixed(1)}deg)`;

    const steer = mode === 'wheel' ? wheelSteer : mode === 'swipe' ? swipeSteer : mode === 'arrows' ? (held.left ? 1 : 0) - (held.right ? 1 : 0) : 0;
    return {
      throttle: held.gas ? 1 : 0,
      brake: held.brake ? 1 : 0,
      steer,
    };
  }

  function destroy() {
    cleanups.forEach((fn) => fn());
    wrap.remove();
  }

  return { id: 'car-bus', setSteerMode, update, destroy };
}
