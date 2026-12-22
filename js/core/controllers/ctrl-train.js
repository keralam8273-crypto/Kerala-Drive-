// File: js/core/controllers/ctrl-train.js
// Transparent ghost-style Train controller: Vertical Notch Throttle Slider + Horn & Track-Switch icons
export function createTrainController(rootEl, hooks = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'vc-row vc-train';
  wrap.innerHTML = `
    <div class="vc-left-zone vc-col">
      <button class="ghost-btn ghost-icon-sm" data-btn="track" type="button" aria-label="Switch Rail Track" title="Switch Track">⇄</button>
      <button class="ghost-btn ghost-icon-sm" data-btn="horn" type="button" aria-label="Train Horn" title="Horn">🔊</button>
    </div>
    <div class="vc-right-zone">
      <div class="ghost-slider-wrap" aria-label="Train Throttle Notch">
        <span class="ghost-tag">+</span>
        <input class="ghost-v-slider" data-role="notch" type="range" min="-1" max="1" step="0.05" value="0" />
        <span class="ghost-tag">−</span>
      </div>
    </div>
  `;
  rootEl.appendChild(wrap);

  const slider = wrap.querySelector('[data-role="notch"]');
  const trackBtn = wrap.querySelector('[data-btn="track"]');
  const hornBtn = wrap.querySelector('[data-btn="horn"]');
  let notch = 0;

  const onInput = () => { notch = Number(slider.value) || 0; };
  const onTrack = (e) => { e.preventDefault(); hooks.onSwitchTrack?.(); };
  const onHornDown = (e) => { e.preventDefault(); hornBtn.classList.add('is-held'); hooks.onHornStart?.(); };
  const onHornUp = (e) => { e.preventDefault(); hornBtn.classList.remove('is-held'); hooks.onHornStop?.(); };

  slider.addEventListener('input', onInput);
  trackBtn.addEventListener('click', onTrack);
  hornBtn.addEventListener('pointerdown', onHornDown);
  hornBtn.addEventListener('pointerup', onHornUp);
  hornBtn.addEventListener('pointercancel', onHornUp);
  hornBtn.addEventListener('pointerleave', onHornUp);

  function update() {
    return {
      throttle: notch > 0.04 ? notch : 0,
      brake: notch < -0.04 ? -notch : 0,
      steer: 0,
      isTrainNotch: true,
    };
  }

  function destroy() {
    slider.removeEventListener('input', onInput);
    trackBtn.removeEventListener('click', onTrack);
    hornBtn.removeEventListener('pointerdown', onHornDown);
    hornBtn.removeEventListener('pointerup', onHornUp);
    hornBtn.removeEventListener('pointercancel', onHornUp);
    hornBtn.removeEventListener('pointerleave', onHornUp);
    hooks.onHornStop?.();
    wrap.remove();
  }

  return { id: 'train', setSteerMode: () => {}, update, destroy };
}
