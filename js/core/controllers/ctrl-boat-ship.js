// File: js/core/controllers/ctrl-boat-ship.js
// Transparent ghost-style Marine Helm Wheel + Vertical Throttle Lever (Fwd / Neutral / Reverse)
export function createBoatShipController(rootEl) {
  const wrap = document.createElement('div');
  wrap.className = 'vc-row vc-boat';
  wrap.innerHTML = `
    <div class="vc-left-zone">
      <div class="vc-wheel-box" data-role="helm-zone" aria-label="Ship Helm">
        <svg class="vc-wheel-svg" data-role="helm-svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="38" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="7" />
          <line x1="60" y1="8" x2="60" y2="112" stroke="rgba(255,255,255,0.45)" stroke-width="5" stroke-linecap="round" />
          <line x1="8" y1="60" x2="112" y2="60" stroke="rgba(255,255,255,0.45)" stroke-width="5" stroke-linecap="round" />
          <line x1="23" y1="23" x2="97" y2="97" stroke="rgba(255,255,255,0.35)" stroke-width="4" stroke-linecap="round" />
          <line x1="97" y1="23" x2="23" y2="97" stroke="rgba(255,255,255,0.35)" stroke-width="4" stroke-linecap="round" />
          <circle cx="60" cy="60" r="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.55)" stroke-width="2" />
        </svg>
      </div>
    </div>
    <div class="vc-right-zone">
      <div class="ghost-slider-wrap" aria-label="Marine Throttle Lever">
        <span class="ghost-tag">F</span>
        <input class="ghost-v-slider" data-role="lever" type="range" min="-1" max="1" step="0.05" value="0" />
        <span class="ghost-tag">R</span>
      </div>
    </div>
  `;
  rootEl.appendChild(wrap);

  const helmZone = wrap.querySelector('[data-role="helm-zone"]');
  const helmSvg = wrap.querySelector('[data-role="helm-svg"]');
  const lever = wrap.querySelector('[data-role="lever"]');
  const cleanups = [];

  let ptr = null, startAng = 0, startSteer = 0, steer = 0, visDeg = 0, throttleVal = 0;

  const listen = (el, ev, fn) => { el?.addEventListener(ev, fn); cleanups.push(() => el?.removeEventListener(ev, fn)); };
  const ang = (e) => {
    const r = helmSvg.getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
  };
  listen(helmZone, 'pointerdown', (e) => { e.preventDefault(); ptr = e.pointerId; startAng = ang(e); startSteer = steer; helmZone.setPointerCapture?.(e.pointerId); });
  listen(helmZone, 'pointermove', (e) => {
    if (e.pointerId !== ptr) return;
    e.preventDefault();
    let d = ang(e) - startAng;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    steer = Math.max(-1, Math.min(1, startSteer - d / 1.8));
  });
  const up = (e) => { if (e.pointerId === ptr) ptr = null; };
  listen(helmZone, 'pointerup', up);
  listen(helmZone, 'pointercancel', up);
  listen(helmZone, 'lostpointercapture', up);
  listen(lever, 'input', () => { throttleVal = Number(lever.value) || 0; });

  function update(dt) {
    if (ptr === null) {
      steer *= Math.exp(-3.5 * dt); // Slower water drag helm return
      if (Math.abs(steer) < 0.008) steer = 0;
    }
    visDeg += (-steer * 120 - visDeg) * (1 - Math.exp(-10 * dt));
    helmSvg.style.transform = `rotate(${visDeg.toFixed(1)}deg)`;
    return {
      throttle: throttleVal > 0.04 ? throttleVal : 0,
      brake: 0,
      reverse: throttleVal < -0.04 ? -throttleVal : 0,
      steer,
    };
  }

  function destroy() {
    cleanups.forEach((fn) => fn());
    wrap.remove();
  }

  return { id: 'boat-ship', setSteerMode: () => {}, update, destroy };
}
