// File: js/core/controls-touch.js
export function createTouchControls() {
  const state = { throttle: 0, brake: 0, left: 0, right: 0 };

  function bind(id, key) {
    const el = document.getElementById(id);
    if (!el) return;
    const down = (e) => {
      e.preventDefault();
      state[key] = 1;
    };
    const up = (e) => {
      e.preventDefault();
      state[key] = 0;
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', up);
  }

  bind('touch-steer-left', 'left');
  bind('touch-steer-right', 'right');
  bind('touch-throttle', 'throttle');
  bind('touch-brake', 'brake');

  return {
    getInput() {
      return {
        throttle: state.throttle,
        brake: state.brake,
        steer: state.left - state.right,
        handbrake: 0,
      };
    },
  };
}
