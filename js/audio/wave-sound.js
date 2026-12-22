// File: js/audio/wave-sound.js
export function createWaveSound(audioManager) {
  let gain = null;
  let lfo = null;
  let started = false;

  function startLoop() {
    if (started || !audioManager.isUnlocked()) return;
    const ctx = audioManager.getContext();
    const len = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (last + 0.04 * white) / 1.04;
      last = data[i];
      data[i] *= 2.4;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;

    gain = ctx.createGain();
    gain.gain.value = 0;

    lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.14;
    lfoGain.gain.value = 0.04;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    lfo.start();

    src.connect(filter);
    filter.connect(gain);
    gain.connect(audioManager.getMasterGain());
    src.start();
    started = true;
  }

  function update(coastalWeight) {
    startLoop();
    if (!gain) return;
    const ctx = audioManager.getContext();
    gain.gain.setTargetAtTime(coastalWeight * audioManager.volumes.waves * 0.18, ctx.currentTime, 0.35);
  }

  return { update };
}
