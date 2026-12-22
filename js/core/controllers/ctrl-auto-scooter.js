// File: js/core/controllers/ctrl-auto-scooter.js
// Transparent ghost-style handlebar controller for Auto-Rickshaw & Electric Scooter
export function createAutoScooterController(rootEl) {
  const wrap = document.createElement('div');
  wrap.className = 'vc-row vc-auto-scooter';
  wrap.innerHTML = `
    <div class="vc-left-zone">
      <div class="vc-handlebar" data-role="bar-wrap" aria-label="Handlebar Steering">
        <button class="ghost-btn" data-btn="left" type="button" aria-label="Turn Left">◀</button>
        <div class="vc-bar-visual" data-role="bar-vis"></div>
        <button class="ghost-btn" data-btn="right" type="button" aria-label="Turn Right">▶</button>
      </div>
    </div>
    <div class="vc-right-zone">
      <button class="ghost-btn ghost-pedal" data-btn="brake" type="button" aria-label="Brake">⏹</button>
      <button class="ghost-btn ghost-pedal ghost-pedal-tall" data-btn="gas" type="button" aria-label="Twist Throttle">▲</button>
    </div>
  `;
  rootEl.appendChild(wrap);

  const barVis = wrap.querySelector('[data-role="bar-vis"]');
  const held = { left: false, right: false, brake: false, gas: false };
  const cleanups = [];
  let steer = 0;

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

  function update(dt) {
    const target = (held.left ? 1 : 0) - (held.right ? 1 : 0);
    steer += (target - steer) * (1 - Math.exp(-12 * dt));
    barVis.style.transform = `rotate(${(-steer * 28).toFixed(1)}deg)`;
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

  return { id: 'auto-scooter', setSteerMode: () => {}, update, destroy };
}
