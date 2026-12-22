// File: js/sensors/sensor-beep-audio.js
// Collision-risk-only audio alarm — completely silent during normal driving, cruising, or open parking
export function createSensorBeepAudio(audioManager) {
  let accum = 0;
  let prevDist = Infinity;

  function update(minDist, dt, active, isClosing = false) {
    // Hard silence guard: only beep on genuine close obstacle (< 2.5m) or fast closing (< 3.8m)
    const dangerActive = active && (minDist < 2.5 || (isClosing && minDist < 3.8));
    if (!dangerActive || !audioManager.isUnlocked()) {
      accum = 0;
      prevDist = minDist;
      return false;
    }

    // Stop immediately if steering away and gap widened meaningfully
    if (minDist > prevDist + 0.08 && minDist > 1.8) {
      accum = 0;
      prevDist = minDist;
      return false;
    }
    prevDist = minDist;

    const interval = minDist < 0.9 ? 0.12 : minDist < 1.7 ? 0.24 : 0.42;
    accum += dt;
    if (accum >= interval) {
      accum = 0;
      const ctx = audioManager.getContext();
      if (!ctx) return true;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = minDist < 0.9 ? 1480 : minDist < 1.7 ? 1240 : 980;
      gain.gain.setValueAtTime(0.055, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
      osc.connect(gain);
      gain.connect(audioManager.getMasterGain());
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    }
    return true;
  }

  return { update };
}
