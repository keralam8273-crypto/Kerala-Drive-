// File: js/core/controls-arrows.js
// Icon-only Left/Right steering arrow buttons
export function createArrowSteerControl(containerEl, leftBtn, rightBtn) {
  let enabled = false;
  let leftDown = false;
  let rightDown = false;

  function bindBtn(btn, isLeft) {
    if (!btn) return;
    const down = (e) => {
      e.preventDefault();
      if (isLeft) leftDown = true;
      else rightDown = true;
    };
    const up = (e) => {
      e.preventDefault();
      if (isLeft) leftDown = false;
      else rightDown = false;
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('pointerleave', up);
  }

  bindBtn(leftBtn, true);
  bindBtn(rightBtn, false);

  function setEnabled(val) {
    enabled = !!val;
    if (!enabled) {
      leftDown = false;
      rightDown = false;
    }
    containerEl?.classList.toggle('hidden', !enabled);
  }

  return {
    setEnabled,
    getSteer: () => (enabled ? (leftDown ? 1 : 0) - (rightDown ? 1 : 0) : 0),
  };
}
