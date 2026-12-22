// File: js/phone/apps/audio-app.js
// Separate sliders for Engine, Rain, Wind, Ocean Waves + optional Vocal-Only Humming (NO instrumental music)
export function renderAudioApp(container, ctx) {
  const { audioManager } = ctx;
  const rows = [
    { key: 'engine', label: 'Engine Audio' },
    { key: 'rain', label: 'Rain Sound' },
    { key: 'wind', label: 'Wind Noise' },
    { key: 'waves', label: 'Ocean Waves' },
    { key: 'humming', label: 'Vocal Humming (No Music)' },
  ];
  container.innerHTML = `<div style="font-size:11px;color:rgba(255,255,255,0.62);margin-bottom:10px;">Procedural Web Audio channels — zero instrumental music.</div>`;
  for (const r of rows) {
    const field = document.createElement('div');
    field.className = 'phone-field';
    field.innerHTML = `
      <label><span>${r.label}</span><span class="tabular">${Math.round(audioManager.volumes[r.key] * 100)}%</span></label>
      <input type="range" min="0" max="1" step="0.05" value="${audioManager.volumes[r.key]}" />
    `;
    const valSpan = field.querySelector('span.tabular');
    field.querySelector('input').addEventListener('input', (e) => {
      audioManager.unlock();
      audioManager.setVolume(r.key, e.target.value);
      valSpan.textContent = `${Math.round(Number(e.target.value) * 100)}%`;
    });
    container.appendChild(field);
  }
}
