// File: js/core/controllers/extra-controls-drawer.js
// Single tiny transparent toggle icon opening a compact icon-only drawer for:
// Left Indicator, Right Indicator, Hazard, Wipers, Horn, and Headlights
export function createExtraControlsDrawer(hooks = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'extra-drawer-wrap';

  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'ghost-btn ghost-icon-sm extra-drawer-toggle';
  toggleBtn.title = 'Extra Controls';
  toggleBtn.setAttribute('aria-label', 'Extra Controls');
  toggleBtn.textContent = '🎛️';

  const drawer = document.createElement('div');
  drawer.className = 'extra-drawer-panel hidden';
  drawer.innerHTML = `
    <button type="button" class="extra-ico-btn" data-act="indL" title="Left Indicator" aria-label="Left Indicator">◀</button>
    <button type="button" class="extra-ico-btn" data-act="indR" title="Right Indicator" aria-label="Right Indicator">▶</button>
    <button type="button" class="extra-ico-btn" data-act="hazard" title="Hazard" aria-label="Hazard">⚠️</button>
    <button type="button" class="extra-ico-btn" data-act="wipers" title="Wipers" aria-label="Wipers">🌧️</button>
    <button type="button" class="extra-ico-btn" data-act="horn" title="Horn" aria-label="Horn">📢</button>
    <button type="button" class="extra-ico-btn" data-act="lights" title="Headlights" aria-label="Headlights">💡</button>
  `;

  function setState(btnKey, active) {
    drawer.querySelector(`[data-act="${btnKey}"]`)?.classList.toggle('is-active', !!active);
  }

  drawer.querySelector('[data-act="indL"]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const active = hooks.onIndicatorLeft?.();
    setState('indL', active);
    if (active) { setState('indR', false); setState('hazard', false); }
  });
  drawer.querySelector('[data-act="indR"]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const active = hooks.onIndicatorRight?.();
    setState('indR', active);
    if (active) { setState('indL', false); setState('hazard', false); }
  });
  drawer.querySelector('[data-act="hazard"]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const active = hooks.onHazard?.();
    setState('hazard', active);
    if (active) { setState('indL', false); setState('indR', false); }
  });
  drawer.querySelector('[data-act="wipers"]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    setState('wipers', hooks.onWipers?.());
  });
  drawer.querySelector('[data-act="lights"]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    setState('lights', hooks.onLights?.());
  });

  const hornBtn = drawer.querySelector('[data-act="horn"]');
  let hornPtr = null;
  const hornDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    hornPtr = e.pointerId;
    hornBtn.setPointerCapture?.(e.pointerId);
    hornBtn.classList.add('is-active');
    hooks.onHornStart?.();
  };
  const hornUp = (e) => {
    e.stopPropagation();
    if (hornPtr !== null && e.pointerId !== undefined && e.pointerId !== hornPtr) return;
    hornPtr = null;
    hornBtn.classList.remove('is-active');
    hooks.onHornStop?.();
  };
  hornBtn?.addEventListener('pointerdown', hornDown);
  hornBtn?.addEventListener('pointerup', hornUp);
  hornBtn?.addEventListener('pointercancel', hornUp);
  hornBtn?.addEventListener('lostpointercapture', hornUp);

  toggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    drawer.classList.toggle('hidden');
  });

  const onOutside = (e) => {
    if (!wrap.contains(e.target)) drawer.classList.add('hidden');
  };
  document.addEventListener('click', onOutside);

  wrap.appendChild(drawer);
  wrap.appendChild(toggleBtn);

  return {
    el: wrap,
    setState,
    destroy: () => {
      document.removeEventListener('click', onOutside);
      wrap.remove();
    },
  };
}
