// File: js/audio/engine.js
// Procedural engine tone synthesized with dual oscillators + lowpass filter
export function createEngineAudio(audioManager) {
  let osc1 = null;
  let osc2 = null;
  let filter = null;
  let gain = null;
  let started = false;

  function ensureStarted() {
    if (started || !audioManager.isUnlocked()) return;
    const ctx = audioManager.getContext();
    osc1 = ctx.createOscillator();
    osc2 = ctx.createOscillator();
    filter = ctx.createBiquadFilter();
    gain = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.value = 55;
    osc2.frequency.value = 27.5;
    filter.type = 'lowpass';
    filter.frequency.value = 240;
    gain.gain.value = 0;

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(audioManager.getMasterGain());
    osc1.start();
    osc2.start();
    started = true;
  }

  function update(speedKmh, isElectric = false, isHeavy = false) {
    ensureStarted();
    if (!started || !gain) return;
    const ctx = audioManager.getContext();
    const vol = audioManager.volumes.engine;
    const ratio = Math.min(1, Math.abs(speedKmh) / 140);

    if (isElectric) {
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setTargetAtTime(110 + ratio * 380, ctx.currentTime, 0.08);
      osc2.frequency.setTargetAtTime(220 + ratio * 520, ctx.currentTime, 0.08);
      gain.gain.setTargetAtTime(vol * (0.015 + ratio * 0.06), ctx.currentTime, 0.1);
    } else {
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';
      const base = isHeavy ? 36 : 52;
      osc1.frequency.setTargetAtTime(base + ratio * (isHeavy ? 85 : 155), ctx.currentTime, 0.07);
      osc2.frequency.setTargetAtTime((base * 0.5) + ratio * 75, ctx.currentTime, 0.07);
      filter.frequency.setTargetAtTime(180 + ratio * 520, ctx.currentTime, 0.08);
      gain.gain.setTargetAtTime(vol * (0.03 + ratio * 0.09), ctx.currentTime, 0.1);
    }
  }

  return { update };
}
