// File: js/audio/horns.js
// Procedural vehicle horns (Standard, Air Horn, KSRTC Dual, Classic Auto, Train Horn, Ship Foghorn)
export const HORN_PRESETS = [
  { id: 'car', label: 'Standard Dual', freqs: [410, 515], type: 'sawtooth', gain: 0.11 },
  { id: 'ksrtc', label: 'KSRTC Air Horn', freqs: [330, 415, 520], type: 'sawtooth', gain: 0.14 },
  { id: 'auto', label: 'Auto Electric', freqs: [620, 740], type: 'square', gain: 0.08 },
  { id: 'train', label: 'Railway Horn', freqs: [262, 330, 392], type: 'sawtooth', gain: 0.15 },
  { id: 'ship', label: 'Ship Foghorn', freqs: [98, 130], type: 'sawtooth', gain: 0.18 },
];

export function createHornAudio(audioManager) {
  let activeNodes = [];
  let currentPreset = 'car';

  function setPreset(id) {
    currentPreset = id;
  }

  function start(overrideId = null) {
    stop();
    if (!audioManager.isUnlocked()) audioManager.unlock();
    const ctx = audioManager.getContext();
    if (!ctx) return;
    const preset = HORN_PRESETS.find((p) => p.id === (overrideId || currentPreset)) || HORN_PRESETS[0];

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = preset.id === 'ship' ? 420 : 1400;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(preset.gain, ctx.currentTime + 0.03);

    filter.connect(gain);
    gain.connect(audioManager.getMasterGain());

    const oscs = preset.freqs.map((f) => {
      const o = ctx.createOscillator();
      o.type = preset.type;
      o.frequency.value = f;
      o.connect(filter);
      o.start();
      return o;
    });
    activeNodes = [{ gain, oscs }];
  }

  function stop() {
    const ctx = audioManager.getContext();
    for (const item of activeNodes) {
      if (ctx) {
        item.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.04);
      }
      for (const o of item.oscs) {
        try { o.stop(ctx ? ctx.currentTime + 0.12 : 0); } catch {}
      }
    }
    activeNodes = [];
  }

  return { start, stop, setPreset, getPreset: () => currentPreset };
}
