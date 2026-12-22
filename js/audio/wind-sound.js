// File: js/audio/wind-sound.js
export function createWindSound(audioManager) {
  let gain = null;
  let filter = null;
  let started = false;

  function startLoop() {
    if (started || !audioManager.isUnlocked()) return;
    const ctx = audioManager.getContext();
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let b0 = 0;
    for (let i = 0; i < len; i++) {
      b0 = 0.96 * b0 + 0.04 * (Math.random() * 2 - 1);
      data[i] = b0 * 2.5;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 340;
    filter.Q.value = 0.8;

    gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(audioManager.getMasterGain());
    src.start();
    started = true;
  }

  function update(speedKmh, windStrength) {
    startLoop();
    if (!gain) return;
    const ctx = audioManager.getContext();
    const factor = Math.min(1, Math.abs(speedKmh) / 160) * 0.65 + windStrength * 0.35;
    filter.frequency.setTargetAtTime(260 + factor * 520, ctx.currentTime, 0.25);
    gain.gain.setTargetAtTime(factor * audioManager.volumes.wind * 0.14, ctx.currentTime, 0.25);
  }

  return { update };
}
