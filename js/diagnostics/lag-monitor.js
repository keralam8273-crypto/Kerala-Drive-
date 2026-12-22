// File: js/diagnostics/lag-monitor.js
export function createLagMonitor(onLowFpsWarning, isSoftwareGl = false) {
  let frames = 0;
  let elapsed = 0;
  let currentFps = 60;
  let lowStreak = 0;
  let warned = false;

  function sample(dt) {
    if (dt <= 0 || dt > 1) return currentFps;
    frames++;
    elapsed += dt;
    if (elapsed >= 1.0) {
      currentFps = Math.round(frames / elapsed);
      frames = 0;
      elapsed = 0;

      // Skip false warnings on intentionally paced software WebGL headless rendering
      if (!isSoftwareGl && currentFps < 15) {
        lowStreak++;
        if (lowStreak >= 4 && !warned) {
          warned = true;
          onLowFpsWarning?.(currentFps);
        }
      } else {
        lowStreak = 0;
      }
    }
    return currentFps;
  }

  return {
    sample,
    getFps: () => currentFps,
    resetWarning: () => { warned = false; lowStreak = 0; },
  };
}
